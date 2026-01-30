export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  profilePicture: string;
  rating: number;
  qualification: string;
  age: number;
  gender: string;
  affiliation: string;
  description: string;
  subscribers: number;
  sessionsScheduled: number;
  sessionsAttended: number;
  moneyEarned: number;
}

export interface Client {
  id: string;
  name: string;
  profilePicture: string;
  isSubscribed: boolean;
}

export interface Note {
  id: string;
  clientId: string;
  content: string;
  lastUpdated: Date;
}

export interface Session {
  id: string;
  clientId: string;
  scheduledTime: Date;
  endTime: Date;
  mode: 'Text' | 'Audio' | 'Video';
  status: 'Attended' | 'Unattended' | 'Upcoming';
}

export interface ChatMessage {
  id: string;
  senderId: string;
  recipientId: string;
  message: string;
  timestamp: Date;
}

export type Screen = 'login' | 'home' | 'notes' | 'sessions' | 'chat' | 'settings';
