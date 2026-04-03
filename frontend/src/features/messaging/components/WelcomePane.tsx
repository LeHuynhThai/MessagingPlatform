export default function WelcomePane() {
  return (
    <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/40 to-violet-50/50 p-8">
      <div className="max-w-lg text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-200 mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-3">
          Messaging Platform
        </h1>

        <p className="text-slate-500 text-base leading-relaxed mb-8">
          A modern, real-time messaging experience. Connect with friends, teammates, and communities — all in one place.
        </p>

        {/* Feature cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: '⚡', title: 'Real-time', desc: 'Instant message delivery' },
            { icon: '👥', title: 'Group Chats', desc: 'Collaborate with teams' },
            { icon: '🔒', title: 'Secure', desc: 'End-to-end encrypted' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-sm font-semibold text-slate-700">{title}</div>
              <div className="text-xs text-slate-400 mt-0.5">{desc}</div>
            </div>
          ))}
        </div>

        <p className="text-sm text-slate-400">
          Select a conversation from the sidebar to start chatting.
        </p>
      </div>
    </div>
  )
}
