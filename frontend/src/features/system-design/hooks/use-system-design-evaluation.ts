'use client'

import { useCallback, useEffect, useReducer, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { readSSE } from '@/lib/sse'
import type { SystemDesignEvaluation } from '../types/system-design.types'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

type DesignStatus = 'idle' | 'evaluating' | 'error'

interface DesignState {
  status: DesignStatus
  progress: number
  message: string
  error: string | null
}

type DesignAction =
  | { type: 'START' }
  | { type: 'PROGRESS'; progress: number; message: string }
  | { type: 'ERROR'; message: string }
  | { type: 'RESET' }

const initialState: DesignState = {
  status: 'idle',
  progress: 0,
  message: '',
  error: null,
}

function reducer(state: DesignState, action: DesignAction): DesignState {
  switch (action.type) {
    case 'START':
      return { status: 'evaluating', progress: 10, message: 'Preparing your diagram…', error: null }
    case 'PROGRESS':
      return { ...state, progress: action.progress, message: action.message, error: null }
    case 'ERROR':
      return { ...state, status: 'error', error: action.message }
    case 'RESET':
      return initialState
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export interface DesignSubmission {
  title: string
  brief: string
  elements: unknown[]
}

export function useSystemDesignEvaluation() {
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

  const submit = useCallback(async (submission: DesignSubmission): Promise<SystemDesignEvaluation | null> => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    dispatch({ type: 'START' })

    const outcome: { result: SystemDesignEvaluation | null; error: string | null } = {
      result: null,
      error: null,
    }

    try {
      const supabase = createClient()
      const { data } = await supabase.auth.getSession()
      const token = data.session?.access_token

      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      if (token) headers.Authorization = `Bearer ${token}`

      const response = await fetch(`${API_URL}/api/system-design/evaluate`, {
        method: 'POST',
        headers,
        body: JSON.stringify(submission),
        signal: controller.signal,
      })

      if (!response.ok) {
        const message = response.status === 401 ? 'Your session expired. Sign in again.' : `Evaluation failed (${response.status})`
        dispatch({ type: 'ERROR', message })
        return null
      }

      const finished = await readSSE(response, ({ event, data }) => {
        if (!isRecord(data)) return false
        if (event === 'progress') {
          dispatch({
            type: 'PROGRESS',
            progress: typeof data.progress === 'number' ? data.progress : 0,
            message: typeof data.message === 'string' ? data.message : 'Running the interview…',
          })
        }
        if (event === 'done') {
          outcome.result = data as unknown as SystemDesignEvaluation
          return true
        }
        if (event === 'error') {
          outcome.error = typeof data.message === 'string' ? data.message : 'Could not evaluate the design. Try again.'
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

  return {
    status: state.status,
    progress: state.progress,
    message: state.message,
    error: state.error,
    isLoading: state.status === 'evaluating',
    submit,
    reset,
  }
}
