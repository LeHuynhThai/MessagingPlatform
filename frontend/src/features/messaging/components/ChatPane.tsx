import { useState, useRef, useEffect } from 'react'
import { cn } from '@/utils/cn'
import type { Conversation } from '@/features/messaging/types'

interface ChatPaneProps {
  conversation: Conversation
  onSend: (content: string) => void
}

const statusColor: Record<string, string> = {
  online: 'bg-emerald-400',
  away: 'bg-amber-400',
  offline: 'bg-slate-300',
}

export default function ChatPane({ conversation, onSend }: ChatPaneProps) {
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  const name = conversation.type === 'direct'
    ? conversation.participant!.displayName
    : conversation.group!.name

  const subtitle = conversation.type === 'direct'
    ? (conversation.participant!.status === 'online' ? 'Active now' : `Last seen ${conversation.participant!.lastSeen ?? 'a while ago'}`)
    : `${conversation.group!.memberCount} members`

  const status = conversation.type === 'direct' ? conversation.participant!.status : null

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation.messages])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return
    onSend(input)
    setInput('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!input.trim()) return
      onSend(input)
      setInput('')
    }
  }

  const initials = name.split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase()
  const avatarColors = ['bg-violet-500', 'bg-indigo-500', 'bg-sky-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500']
  const avatarColor = avatarColors[name.charCodeAt(0) % avatarColors.length]

  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      {/* Chat Header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-white shadow-sm">
        <div className="relative flex-shrink-0">
          <div className={cn('w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white', avatarColor)}>
            {initials}
          </div>
          {status && (
            <span className={cn('absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white', statusColor[status])} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-slate-800 truncate">{name}</h3>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-150">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
          <button className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-150">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.845v6.31a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
            </svg>
          </button>
          <button className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-150">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 bg-slate-50/50">
        {conversation.messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center py-16">
            <div className={cn('w-16 h-16 rounded-full flex items-center justify-center text-lg font-semibold text-white mb-4', avatarColor)}>
              {initials}
            </div>
            <p className="text-slate-600 font-medium">{name}</p>
            <p className="text-slate-400 text-sm mt-1">No messages yet. Say hi! 👋</p>
          </div>
        )}
        {conversation.messages.map((msg) => (
          <div key={msg.id} className={cn('flex', msg.isOwn ? 'justify-end' : 'justify-start')}>
            <div
              className={cn(
                'max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm shadow-sm',
                msg.isOwn
                  ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white rounded-br-sm'
                  : 'bg-white text-slate-700 rounded-bl-sm border border-slate-100'
              )}
            >
              <p className="leading-relaxed">{msg.content}</p>
              <p className={cn('text-[10px] mt-1', msg.isOwn ? 'text-indigo-200' : 'text-slate-400')}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="px-4 py-4 border-t border-slate-100 bg-white">
        <div className="flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${name}...`}
            rows={1}
            className="flex-1 text-sm bg-transparent text-slate-700 placeholder-slate-400 resize-none focus:outline-none py-1 max-h-32"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-sm hover:shadow-indigo-200 hover:shadow-md transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed mb-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-1.5 pl-1">Enter to send · Shift+Enter for new line</p>
      </form>
    </div>
  )
}
