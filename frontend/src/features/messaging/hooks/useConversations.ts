import { useState, useCallback } from 'react'
import type { Conversation, Message } from '../types'
import { MOCK_CONVERSATIONS } from '../services/mockData'

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS)
  const [activeId, setActiveId] = useState<string | null>(null)

  const activeConversation = conversations.find((c) => c.id === activeId) ?? null

  const selectConversation = useCallback((id: string) => {
    setActiveId(id)
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    )
  }, [])

  const sendMessage = useCallback((content: string) => {
    if (!activeId || !content.trim()) return
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: 'me',
      content: content.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true,
    }
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, messages: [...c.messages, newMsg] } : c
      )
    )
  }, [activeId])

  return { conversations, activeConversation, activeId, selectConversation, sendMessage }
}
