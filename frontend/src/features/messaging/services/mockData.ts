import type { User, GroupChat, Conversation } from '../types'

export const MOCK_USERS: User[] = [
  { id: 'u1', username: 'alice', displayName: 'Alice Nguyen', status: 'online' },
  { id: 'u2', username: 'bob', displayName: 'Bob Tran', status: 'away', lastSeen: '5m ago' },
  { id: 'u3', username: 'charlie', displayName: 'Charlie Le', status: 'offline', lastSeen: '2h ago' },
  { id: 'u4', username: 'diana', displayName: 'Diana Pham', status: 'online' },
  { id: 'u5', username: 'eric', displayName: 'Eric Hoang', status: 'offline', lastSeen: '1d ago' },
]

export const MOCK_GROUPS: GroupChat[] = [
  { id: 'g1', name: 'Team Alpha', memberCount: 8, lastMessage: 'Alice: Great work today!' },
  { id: 'g2', name: 'Project Beta', memberCount: 5, lastMessage: 'Bob: Meeting at 3pm' },
  { id: 'g3', name: 'General Chat', memberCount: 24, lastMessage: 'Charlie: Hello everyone!' },
]

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'u1',
    type: 'direct',
    participant: MOCK_USERS[0],
    unreadCount: 2,
    messages: [
      { id: 'm1', senderId: 'u1', content: 'Hey! How are you?', timestamp: '10:30 AM', isOwn: false },
      { id: 'm2', senderId: 'me', content: 'I\'m doing great, thanks!', timestamp: '10:31 AM', isOwn: true },
      { id: 'm3', senderId: 'u1', content: 'Are you free for a call later?', timestamp: '10:32 AM', isOwn: false },
    ],
  },
  {
    id: 'u2',
    type: 'direct',
    participant: MOCK_USERS[1],
    unreadCount: 0,
    messages: [
      { id: 'm4', senderId: 'u2', content: 'Did you check the PR?', timestamp: '9:15 AM', isOwn: false },
      { id: 'm5', senderId: 'me', content: 'Yes, looks good!', timestamp: '9:20 AM', isOwn: true },
    ],
  },
  {
    id: 'u3',
    type: 'direct',
    participant: MOCK_USERS[2],
    unreadCount: 1,
    messages: [
      { id: 'm6', senderId: 'u3', content: 'Catch up soon?', timestamp: 'Yesterday', isOwn: false },
    ],
  },
  {
    id: 'u4',
    type: 'direct',
    participant: MOCK_USERS[3],
    unreadCount: 0,
    messages: [],
  },
  {
    id: 'u5',
    type: 'direct',
    participant: MOCK_USERS[4],
    unreadCount: 0,
    messages: [],
  },
  {
    id: 'g1',
    type: 'group',
    group: MOCK_GROUPS[0],
    unreadCount: 3,
    messages: [
      { id: 'mg1', senderId: 'u1', content: 'Great work today!', timestamp: '2:00 PM', isOwn: false },
      { id: 'mg2', senderId: 'me', content: 'Thanks team!', timestamp: '2:05 PM', isOwn: true },
    ],
  },
  {
    id: 'g2',
    type: 'group',
    group: MOCK_GROUPS[1],
    unreadCount: 0,
    messages: [
      { id: 'mg3', senderId: 'u2', content: 'Meeting at 3pm', timestamp: 'Yesterday', isOwn: false },
    ],
  },
  {
    id: 'g3',
    type: 'group',
    group: MOCK_GROUPS[2],
    unreadCount: 0,
    messages: [],
  },
]
