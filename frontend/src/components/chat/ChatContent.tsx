'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAnalysisSSE } from '@/hooks/useAnalysisSSE'
import { ProjectSourceForm } from '@/components/chat/ProjectSourceForm'
import { ChatEmptyState } from '@/components/chat/ChatEmptyState'
import { AnalysisResultCard } from '@/components/chat/AnalysisResultCard'
import type { AnalysisResult } from '@/types/analysis'

type AnalysisStatus = 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error'

interface ChatContentProps {
  conversationId: string
  initialStatus?: AnalysisStatus
  initialResult?: AnalysisResult | null
}

export function ChatContent({ conversationId, initialStatus, initialResult }: ChatContentProps) {
  const { progress, status, result, error, startAnalysis } = useAnalysisSSE()
  const effectiveStatus = status === 'idle' ? (initialStatus ?? 'idle') : status
  const effectiveResult = result ?? initialResult
  const [sourceName, setSourceName] = useState('')
  const hasExistingAnalysis = effectiveStatus === 'complete' && Boolean(effectiveResult)
  const isLoading = effectiveStatus === 'uploading' || effectiveStatus === 'analyzing'

  function submitProject(source: File | string) {
    setSourceName(typeof source === 'string' ? source : source.name)
    startAnalysis(source, conversationId)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-9rem)] min-h-[540px] lg:h-[calc(100vh-5rem)]">
      <div className="flex-1 overflow-y-auto px-1 py-2">
      <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-body font-medium text-muted hover:text-accent transition-colors mb-6"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          Back to dashboard
        </Link>
        <div className="max-w-4xl mx-auto">
          {effectiveStatus === 'complete' && effectiveResult ? (
            <>
              <AnalysisResultCard result={effectiveResult} />
            </>
            ) : (
            <ChatEmptyState />
          )}
        </div>
      </div>

      <div className="border-t border-surface-700/50 bg-surface-950/80 backdrop-blur-md p-4">
        <div className="max-w-3xl mx-auto">
          {hasExistingAnalysis ? (
            <div className="flex items-center justify-center gap-3 px-4 py-3 bg-surface-900/50 border border-surface-700/30 rounded-xl">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-muted">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-muted">
              This conversation already has a complete analysis
            </p>
          </div>
          ) : (
            <ProjectSourceForm onSubmit={submitProject} disabled={isLoading} />
          )}

          {isLoading && (
            <div className="mt-3 flex items-center gap-3">
              <div className="relative w-8 h-8">
                <svg className="animate-spin w-8 h-8" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                  {progress}%
                </span>
              </div>
              <p role="status" className="min-w-0 text-sm text-muted-light">
                {effectiveStatus === 'uploading' ? 'Preparing project…' : 'Evaluating project…'}
                {sourceName && <span className="block truncate text-xs text-muted">{sourceName}</span>}
              </p>
            </div>
          )}

          {effectiveStatus === 'error' && (
            <div role="alert" className="mt-3 text-sm text-red-400">
              {error || 'Could not evaluate the project. Try again.'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}