'use client'

import { useReducer, useCallback, useRef, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { AnalysisResult } from '@/types/analysis'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

type AnalysisStatus = 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error'


interface UseAnalysisSSEReturn {
  progress: number
  status: AnalysisStatus
  result: AnalysisResult | null
  error: string | null
  startAnalysis: (source: File | string, conversationId: string) => void
  loadLatestAnalysis: (conversationId: string) => Promise<void>
  reset: () => void
}

type AnalysisState = {  
  progress: number
  status: 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error'
  result: AnalysisResult | null
  error: string | null
}

type Action =
  |{ type: 'RESET' }
  | { type: 'UPLOADING' }
  | { type: 'ANALYZING' }
  | { type: 'PROGRESS'; payload: number } // progress percentage
  | { type: 'COMPLETE'; payload: AnalysisResult } 
  | { type: 'ERROR'; payload: string }

const initialState: AnalysisState = {
  progress: 0,
  status: 'idle',
  result: null,
  error: null,
}

function reducer(state: AnalysisState, action: Action): AnalysisState {
  switch (action.type) {
    case 'RESET':     return initialState
    case 'UPLOADING': return { ...initialState, status: 'uploading' }
    case 'ANALYZING': return { ...state, status: 'analyzing' }
    case 'PROGRESS':  return { ...state, progress: action.payload }
    case 'COMPLETE':  return { ...state, status: 'complete', result: action.payload }
    case 'ERROR':     return { ...state, status: 'error', error: action.payload }
  }
}

export function useAnalysisSSE(): UseAnalysisSSEReturn {
  const [state, dispatch] = useReducer(reducer, initialState)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return () => { abortRef.current?.abort() }
  }, [])

  const reset = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    dispatch({ type: 'RESET' })
  }, [])

  const loadLatestAnalysis = useCallback(async (conversationId: string) => {
    const supabase = createClient()
    const { data: sessionData } = await supabase.auth.getSession()
    const token = sessionData.session?.access_token

    const headers: Record<string, string> = {}
    if (token) headers['Authorization'] = `Bearer ${token}`

    try {
      const response = await fetch(`${API_URL}/api/analysis/${conversationId}`, {
        method: 'GET',
        headers,
      })

      if (!response.ok) {
        return
      }

      const json: { success: boolean; data: AnalysisResult | null } = await response.json()
      if (json.success && json.data) {
        dispatch({ type: 'COMPLETE', payload: json.data })
      }
    } catch {
      return
    }
  }, [])

  const startAnalysis = useCallback(async (source: File | string, conversationId: string) => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    dispatch({ type: 'UPLOADING' })

    try {
      const supabase = createClient()
      const { data } = await supabase.auth.getSession()
      const token = data.session?.access_token

      const formData = new FormData()
      if (typeof source === 'string') formData.append('github_url', source)
      else formData.append('project', source)
      formData.append('conversation_id', conversationId)

      const headers: Record<string, string> = {}
      if (token) headers['Authorization'] = `Bearer ${token}`

      const response = await fetch(`${API_URL}/api/analysis/upload`, {
        method: 'POST',
        headers,
        body: formData,
        signal: controller.signal,
      })

      if (!response.ok) {
        dispatch({ type: 'ERROR', payload: `Upload failed: ${response.status}` })
        return
      }

      dispatch({ type: 'ANALYZING' })

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      if (!reader) {
        dispatch({ type: 'ERROR', payload: 'Could not read the server response.' })
        return
      }

      let buffer = ''
      let currentEvent = ''
      let finished = false

      while (!finished) {
        const { done, value } = await reader.read()
        if (done || controller.signal.aborted) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''

        for (const line of lines) {
          if (!line.trim()) {
            currentEvent = ''
            continue
          }
          if (line.startsWith('event: ')) {
            currentEvent = line.slice(7).trim()
            continue
          }
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              if (currentEvent === 'progress') {
                dispatch({ type: 'PROGRESS', payload: data.progress })
              } else if (currentEvent === 'done') {
                dispatch({ type: 'COMPLETE', payload: data })
                finished = true
                break
              } else if (currentEvent === 'error') {
                dispatch({ type: 'ERROR', payload: data.message })
                finished = true
                break
              }
            } catch {
              continue
            }
          }
        }
      }
      if (finished) await reader.cancel()
      else if (!controller.signal.aborted) {
        dispatch({ type: 'ERROR', payload: 'The evaluation ended before a result was received. Try again.' })
      }
    } catch (err) {
      if (!controller.signal.aborted && (err as Error).name !== 'AbortError') {
        dispatch({ type: 'ERROR', payload: 'Connection error. Try again.' })
      }
    }
  }, [])

  return {
    progress: state.progress,
    status: state.status,
    result: state.result,
    error: state.error,
    startAnalysis,
    loadLatestAnalysis,
    reset,
  }
}
