import { useState } from 'react'
import { cn } from '@/utils/cn'
import type { Conversation } from '@/features/messaging/types'

interface SidebarProps {
  conversations: Conversation[]
  activeId: string | null
  onSelect: (id: string) => void
}

const statusColor: Record<string, string> = {
  online: 'bg-emerald-400',
  away: 'bg-amber-400',
  offline: 'bg-slate-300',
}

function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  const colors = [
    'bg-violet-500', 'bg-indigo-500', 'bg-sky-500',
    'bg-emerald-500', 'bg-rose-500', 'bg-amber-500',
  ]
  const color = colors[name.charCodeAt(0) % colors.length]
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full font-semibold text-white flex-shrink-0 select-none',
        size === 'md' ? 'w-10 h-10 text-sm' : 'w-8 h-8 text-xs',
        color
      )}
    >
      {initials}
    </div>
  )
}

export default function Sidebar({ conversations, activeId, onSelect }: SidebarProps) {
  const [search, setSearch] = useState('')

  const directs = conversations.filter(
    (c) =>
      c.type === 'direct' &&
      (c.participant?.displayName.toLowerCase().includes(search.toLowerCase()) || search === '')
  )
  const groups = conversations.filter(
    (c) =>
      c.type === 'group' &&
      (c.group?.name.toLowerCase().includes(search.toLowerCase()) || search === '')
  )

  return (
    <aside className="w-72 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col h-full">
      {/* Search */}
      <div className="p-4 border-b border-slate-100">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Direct Messages */}
        <div className="pt-4">
          <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Direct Messages
          </p>
          {directs.map((conv) => {
            const user = conv.participant!
            return (
              <button
                key={conv.id}
                onClick={() => onSelect(conv.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2.5 transition-all duration-150 text-left group',
                  activeId === conv.id
                    ? 'bg-indigo-50 border-r-2 border-indigo-500'
                    : 'hover:bg-slate-50'
                )}
              >
                <div className="relative flex-shrink-0">
                  <Avatar name={user.displayName} />
                  <span
                    className={cn(
                      'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white',
                      statusColor[user.status]
                    )}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={cn('text-sm font-medium truncate', activeId === conv.id ? 'text-indigo-700' : 'text-slate-700')}>
                      {user.displayName}
                    </span>
                    {conv.unreadCount > 0 && (
                      <span className="ml-1 flex-shrink-0 bg-indigo-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 truncate">
                    {user.status === 'online' ? 'Active now' : `Last seen ${user.lastSeen ?? 'a while ago'}`}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Group Chats */}
        <div className="pt-4 pb-4">
          <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Group Chats
          </p>
          {groups.map((conv) => {
            const group = conv.group!
            return (
              <button
                key={conv.id}
                onClick={() => onSelect(conv.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2.5 transition-all duration-150 text-left group',
                  activeId === conv.id
                    ? 'bg-indigo-50 border-r-2 border-indigo-500'
                    : 'hover:bg-slate-50'
                )}
              >
                <div className="relative flex-shrink-0">
                  <Avatar name={group.name} />
                  <span className="absolute -bottom-0.5 -right-0.5 bg-violet-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white">
                    G
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={cn('text-sm font-medium truncate', activeId === conv.id ? 'text-indigo-700' : 'text-slate-700')}>
                      {group.name}
                    </span>
                    {conv.unreadCount > 0 && (
                      <span className="ml-1 flex-shrink-0 bg-violet-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 truncate">{group.lastMessage ?? `${group.memberCount} members`}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
