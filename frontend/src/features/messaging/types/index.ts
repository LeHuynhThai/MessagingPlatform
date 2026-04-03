export interface User {
  id: string
  username: string
  displayName: string
  avatarUrl?: string
  status: 'online' | 'offline' | 'away'
  lastSeen?: string
}

export interface GroupChat {
  id: string
  name: string
  avatarUrl?: string
  memberCount: number
  lastMessage?: string
}

export interface Message {
  id: string
  senderId: string
  content: string
  timestamp: string
  isOwn: boolean
}

export interface Conversation {
  id: string
  type: 'direct' | 'group'
  participant?: User
  group?: GroupChat
  messages: Message[]
  unreadCount: number
}
