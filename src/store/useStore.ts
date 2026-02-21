import { create } from 'zustand';
import {
  attendees as initialAttendees,
  questions as initialQuestions,
  connections as initialConnections,
  currentAttendee as initialCurrentAttendee,
  type Attendee,
  type Question,
  type Connection,
} from '../data/mockData';

interface AppState {
  // Role
  role: 'organizer' | 'attendee';
  setRole: (role: 'organizer' | 'attendee') => void;

  // Current attendee (logged in user)
  currentUser: Attendee;
  addXP: (amount: number) => void;

  // Attendees
  attendees: Attendee[];
  checkInAttendee: (id: string) => void;

  // Questions
  questions: Question[];
  addQuestion: (sessionId: string, text: string) => void;
  upvoteQuestion: (questionId: string) => void;
  downvoteQuestion: (questionId: string) => void;

  // Connections
  connections: Connection[];
  myConnections: string[];
  connectWith: (userId: string) => void;
  isConnected: (userId: string) => boolean;

  // UI State
  toasts: Toast[];
  addToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
  showConfetti: boolean;
  triggerConfetti: () => void;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'xp';
}

export const useStore = create<AppState>((set, get) => ({
  // Role
  role: 'organizer',
  setRole: (role) => set({ role }),

  // Current User
  currentUser: initialCurrentAttendee,
  addXP: (amount) =>
    set((state) => ({
      currentUser: { ...state.currentUser, xp: state.currentUser.xp + amount },
    })),

  // Attendees
  attendees: initialAttendees,
  checkInAttendee: (id) =>
    set((state) => ({
      attendees: state.attendees.map((a) =>
        a.id === id
          ? { ...a, checkedIn: true, checkInTime: new Date().toISOString() }
          : a
      ),
    })),

  // Questions
  questions: initialQuestions,
  addQuestion: (sessionId, text) =>
    set((state) => {
      const user = state.currentUser;
      const newQ: Question = {
        id: `q-${Date.now()}`,
        sessionId,
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        text,
        upvotes: 0,
        downvotes: 0,
        timestamp: new Date().toISOString(),
        isAnswered: false,
      };
      return { questions: [newQ, ...state.questions] };
    }),
  upvoteQuestion: (questionId) =>
    set((state) => ({
      questions: state.questions.map((q) =>
        q.id === questionId ? { ...q, upvotes: q.upvotes + 1 } : q
      ),
    })),
  downvoteQuestion: (questionId) =>
    set((state) => ({
      questions: state.questions.map((q) =>
        q.id === questionId ? { ...q, downvotes: q.downvotes + 1 } : q
      ),
    })),

  // Connections
  connections: initialConnections,
  myConnections: [],
  connectWith: (userId) => {
    const state = get();
    if (state.myConnections.includes(userId)) return;

    const targetUser = state.attendees.find((a) => a.id === userId);
    const newConn: Connection = {
      id: `conn-${Date.now()}`,
      fromUserId: state.currentUser.id,
      toUserId: userId,
      timestamp: new Date().toISOString(),
    };

    set((s) => ({
      myConnections: [...s.myConnections, userId],
      connections: [...s.connections, newConn],
      currentUser: {
        ...s.currentUser,
        xp: s.currentUser.xp + 10,
        connectionsCount: s.currentUser.connectionsCount + 1,
      },
    }));

    // Trigger toast + confetti
    if (targetUser) {
      get().addToast(`Connected with ${targetUser.name}! +10 XP`, 'xp');
    }
    get().triggerConfetti();
  },
  isConnected: (userId) => get().myConnections.includes(userId),

  // Toasts
  toasts: [],
  addToast: (message, type = 'info') => {
    const id = `toast-${Date.now()}`;
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }],
    }));
    setTimeout(() => {
      get().removeToast(id);
    }, 3500);
  },
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  // Confetti
  showConfetti: false,
  triggerConfetti: () => {
    set({ showConfetti: true });
    setTimeout(() => set({ showConfetti: false }), 2500);
  },
}));
