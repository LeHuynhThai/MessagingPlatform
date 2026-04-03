import { useConversations } from '@/features/messaging/hooks/useConversations'
import Sidebar from '@/features/messaging/components/Sidebar'
import WelcomePane from '@/features/messaging/components/WelcomePane'
import ChatPane from '@/features/messaging/components/ChatPane'

interface HomePageProps {
  username: string
  onLogout: () => void
}

export default function HomePage({ username, onLogout }: HomePageProps) {
  const { conversations, activeConversation, activeId, selectConversation, sendMessage } = useConversations()

  return (
    <div className="h-screen flex flex-col bg-slate-100">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-slate-200 shadow-sm px-6 py-3 flex items-center justify-between flex-shrink-0">
        <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
          Messaging Platform
        </span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1.5">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
              {username[0]?.toUpperCase() ?? 'U'}
            </div>
            <span className="text-sm font-medium text-indigo-700">{username}</span>
          </div>
          <button
            onClick={onLogout}
            className="px-4 py-1.5 text-sm font-medium text-slate-600 hover:text-red-600 border border-slate-200 hover:border-red-200 hover:bg-red-50 rounded-lg transition-all duration-200"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Body: Sidebar + Main */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          conversations={conversations}
          activeId={activeId}
          onSelect={selectConversation}
        />

        {activeConversation ? (
          <ChatPane conversation={activeConversation} onSend={sendMessage} />
        ) : (
          <WelcomePane />
        )}
      </div>
    </div>
  )
}
