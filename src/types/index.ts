export interface Video {
  id: string
  title: string
  description?: string
  thumbnail: string
  duration: string
  url: string
  transcript?: string
  createdAt: Date
  updatedAt: Date
}

export interface Collection {
  id: string
  name: string
  description?: string
  videoIds: string[]
  color: string
  createdAt: Date
  updatedAt: Date
}

export interface User {
  uid: string
  email: string
  displayName?: string
  photoURL?: string
}

export interface ChatMessage {
  id: string
  videoId: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}
