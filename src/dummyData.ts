import { User, Client, Note, Session, ChatMessage } from './types';

export const currentUser: User = {
  id: 'user-1',
  name: 'Dr. Sarah Mitchell',
  email: 'sarah.mitchell@unmute.com',
  phone: '+1 (555) 123-4567',
  profilePicture: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
  rating: 4.8,
  qualification: 'PhD in Clinical Psychology',
  age: 32,
  gender: 'Female',
  affiliation: 'Stanford University',
  description: 'Specialized in student mental health and academic stress management. Passionate about helping students navigate their college journey.',
  subscribers: 47,
  sessionsScheduled: 8,
  sessionsAttended: 156,
  moneyEarned: 12450
};

export const clients: Client[] = [
  {
    id: 'client-1',
    name: 'Anonymous Student A',
    profilePicture: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=200',
    isSubscribed: true
  },
  {
    id: 'client-2',
    name: 'Anonymous Student B',
    profilePicture: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=200',
    isSubscribed: true
  },
  {
    id: 'client-3',
    name: 'Anonymous Student C',
    profilePicture: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    isSubscribed: false
  },
  {
    id: 'client-4',
    name: 'Anonymous Student D',
    profilePicture: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    isSubscribed: true
  },
  {
    id: 'client-5',
    name: 'Anonymous Student E',
    profilePicture: 'https://images.pexels.com/photos/1468379/pexels-photo-1468379.jpeg?auto=compress&cs=tinysrgb&w=200',
    isSubscribed: false
  }
];

export const initialNotes: Note[] = [
  {
    id: 'note-1',
    clientId: 'client-1',
    content: 'Initial session: Student struggling with exam anxiety. Discussed breathing techniques and time management strategies. Follow-up scheduled.',
    lastUpdated: new Date('2024-01-15')
  },
  {
    id: 'note-2',
    clientId: 'client-2',
    content: 'Third session: Significant improvement in managing social anxiety. Student is actively participating in study groups now.',
    lastUpdated: new Date('2024-01-20')
  }
];

const now = new Date();
const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
const in30mins = new Date(now.getTime() + 30 * 60 * 1000);
const in2hours = new Date(now.getTime() + 2 * 60 * 60 * 1000);

export const sessions: Session[] = [
  {
    id: 'session-1',
    clientId: 'client-1',
    scheduledTime: in30mins,
    endTime: new Date(in30mins.getTime() + 60 * 60 * 1000),
    mode: 'Text',
    status: 'Upcoming'
  },
  {
    id: 'session-2',
    clientId: 'client-2',
    scheduledTime: in2hours,
    endTime: new Date(in2hours.getTime() + 60 * 60 * 1000),
    mode: 'Video',
    status: 'Upcoming'
  },
  {
    id: 'session-3',
    clientId: 'client-4',
    scheduledTime: tomorrow,
    endTime: new Date(tomorrow.getTime() + 60 * 60 * 1000),
    mode: 'Audio',
    status: 'Upcoming'
  },
  {
    id: 'session-4',
    clientId: 'client-1',
    scheduledTime: nextWeek,
    endTime: new Date(nextWeek.getTime() + 60 * 60 * 1000),
    mode: 'Text',
    status: 'Upcoming'
  },
  {
    id: 'session-5',
    clientId: 'client-2',
    scheduledTime: yesterday,
    endTime: new Date(yesterday.getTime() + 60 * 60 * 1000),
    mode: 'Video',
    status: 'Attended'
  },
  {
    id: 'session-6',
    clientId: 'client-3',
    scheduledTime: lastWeek,
    endTime: new Date(lastWeek.getTime() + 60 * 60 * 1000),
    mode: 'Audio',
    status: 'Attended'
  }
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    senderId: 'client-1',
    recipientId: 'user-1',
    message: 'Hi, I wanted to discuss some concerns about my upcoming exams.',
    timestamp: new Date(now.getTime() - 10 * 60 * 1000)
  },
  {
    id: 'msg-2',
    senderId: 'user-1',
    recipientId: 'client-1',
    message: 'Hello! I\'m here to help. What specific concerns do you have?',
    timestamp: new Date(now.getTime() - 8 * 60 * 1000)
  },
  {
    id: 'msg-3',
    senderId: 'client-1',
    recipientId: 'user-1',
    message: 'I feel overwhelmed with the amount of material to cover.',
    timestamp: new Date(now.getTime() - 5 * 60 * 1000)
  }
];

export const motivationalQuotes = [
  "Your mental health is a priority. Your happiness is essential. Your self-care is a necessity.",
  "It's okay to not be okay. Asking for help is a sign of strength.",
  "Progress, not perfection. Every small step counts.",
  "You are not alone in this journey. We're here to support you.",
  "Taking care of yourself doesn't mean me first, it means me too.",
  "Mental health is not a destination, but a process. It's about how you drive, not where you're going."
];
