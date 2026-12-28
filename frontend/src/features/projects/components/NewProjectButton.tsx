'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { fetchFromApi } from '@/lib/api'
import type { Conversation } from '@/types/conversation'

export function NewProjectButton() {
  const router = useRouter()
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setIsCreating(true)
    setError(null)
    try {
      const conversation = await fetchFromApi<Conversation>('/api/conversations', {
        method: 'POST',
        credentials: 'include',
      })
      router.push(`/chat/${conversation.id}`)
    } catch (err) {
      const message = err instanceof Error && err.message
        ? err.message
        : 'Could not start a new project review. Try again.'
      setError(message)
      setIsCreating(false)
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={isCreating}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-surface-950 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-glow focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isCreating ? 'Creating…' : 'New project review'}
        {!isCreating && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m-7-7h14" />
          </svg>
        )}
      </button>
      {error && <p role="alert" className="text-xs text-rose-300">{error}</p>}
    </div>
  )
}
