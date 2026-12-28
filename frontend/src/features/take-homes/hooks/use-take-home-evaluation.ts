'use client'

import { useCallback, useEffect, useReducer, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { readSSE } from '@/lib/sse'
import type { TakeHomeEvaluation, TakeHomeSubmission } from '../types/take-home.types'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

type EvaluationStatus = 'idle' | 'uploading' | 'evaluating' | 'error'

interface EvaluationState {
  status: EvaluationStatus
  progress: number
  message: string
  error: string | null
}

type EvaluationAction =
  | { type: 'START' }
  | { type: 'PROGRESS'; progress: number; message: string }
  | { type: 'ERROR'; message: string }
  | { type: 'RESET' }

const initialState: EvaluationState = {
  status: 'idle',
  progress: 0,
  message: '',
  error: null,
}

function reducer(state: EvaluationState, action: EvaluationAction): EvaluationState {
  switch (action.type) {
    case 'START':
      return { status: 'uploading', progress: 5, message: 'Uploading your files…', error: null }
    case 'PROGRESS':
      return { status: state.status === 'uploading' ? 'evaluating' : state.status, progress: action.progress, message: action.message, error: null }
    case 'ERROR':
      return { ...state, status: 'error', error: action.message }
    case 'RESET':
      return initialState
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function useTakeHomeEvaluation() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return () => abortRef.current?.abort()
  }, [])

  const reset = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    dispatch({ type: 'RESET' })
  }, [])

  const submit = useCallback(async (submission: TakeHomeSubmission): Promise<TakeHomeEvaluation | null> => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    dispatch({ type: 'START' })

    try {
      const supabase = createClient()
      const { data } = await supabase.auth.getSession()
      const token = data.session?.access_token

      const formData = new FormData()
      formData.append('assignment', submission.assignmentFile)
      if (submission.title.trim()) formData.append('title', submission.title.trim())
      if (submission.githubUrl?.trim()) formData.append('github_url', submission.githubUrl.trim())
      if (submission.solutionFile) formData.append('solution_file', submission.solutionFile)

      const headers: Record<string, string> = {}
      if (token) headers.Authorization = `Bearer ${token}`

      const response = await fetch(`${API_URL}/api/take-homes/upload`, {
        method: 'POST',
        headers,
        body: formData,
        signal: controller.signal,
      })

      if (!response.ok) {
        const message = response.status === 401 ? 'Your session expired. Sign in again.' : `Upload failed (${response.status})`
        dispatch({ type: 'ERROR', message })
        return null
      }

      const outcome: { result: TakeHomeEvaluation | null; error: string | null } = {
        result: null,
        error: null,
      }

      const finished = await readSSE(response, ({ event, data }) => {
        if (!isRecord(data)) return false
        if (event === 'progress') {
          dispatch({
            type: 'PROGRESS',
            progress: typeof data.progress === 'number' ? data.progress : 0,
            message: typeof data.message === 'string' ? data.message : 'Working on your review…',
          })
        }
        if (event === 'done') {
          outcome.result = data as unknown as TakeHomeEvaluation
          return true
        }
        if (event === 'error') {
          outcome.error = typeof data.message === 'string' ? data.message : 'Could not evaluate the take-home. Try again.'
          return true
        }
        return false
      })

      if (outcome.error) {
        dispatch({ type: 'ERROR', message: outcome.error })
        return null
      }
      if (!outcome.result) {
        dispatch({
          type: 'ERROR',
          message: finished ? 'The evaluation ended without a result. Try again.' : 'The evaluation ended before a result was received. Try again.',
        })
        return null
      }
      return outcome.result
    } catch (cause) {
      if (!controller.signal.aborted && (cause as Error).name !== 'AbortError') {
        dispatch({ type: 'ERROR', message: 'Connection error. Check your network and try again.' })
      }
      return null
    }
  }, [])

  const isLoading = state.status === 'uploading' || state.status === 'evaluating'

  return {
    status: state.status,
    progress: state.progress,
    message: state.message,
    error: state.error,
    isLoading,
    submit,
    reset,
  }
}
