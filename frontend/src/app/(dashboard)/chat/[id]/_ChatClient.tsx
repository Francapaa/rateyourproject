'use client'

import { ChatContent } from '@/components/chat/ChatContent'
import { useAnalysisSSE } from '@/hooks/useAnalysisSSE'
import { useEffect } from 'react'
import { isValidUUID } from '@/lib/utils'

interface ChatClientProps {
  conversationId: string
}

export function ChatClient({ conversationId }: ChatClientProps) {
  const { loadLatestAnalysis, status, result } = useAnalysisSSE()
  const validConversationId = isValidUUID(conversationId) ? conversationId : ''

  useEffect(() => {
    if (!validConversationId) return
    void loadLatestAnalysis(validConversationId)
  }, [validConversationId, loadLatestAnalysis])

  return (
    <ChatContent
      conversationId={validConversationId}
      initialStatus={status}
      initialResult={result}
    />
  )
}
