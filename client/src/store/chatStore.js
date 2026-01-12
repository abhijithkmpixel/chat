import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useChatStore = create(
  persist(
    (set, get) => ({
      // User state
      currentUser: null,
      
      // Messages state
      messages: [],
      
      // Users state
      users: [],
      
      // UI state
      isConnected: false,
      typingUsers: [],
      
      // Actions
      setCurrentUser: (user) => set({ currentUser: user }),
      
      setMessages: (messages) => set({ messages }),
      
      addMessage: (message) => set((state) => ({
        messages: [...state.messages, message]
      })),
      
      setUsers: (users) => set({ users }),
      
      setConnected: (isConnected) => set({ isConnected }),
      
      addTypingUser: (username) => set((state) => ({
        typingUsers: state.typingUsers.includes(username) 
          ? state.typingUsers 
          : [...state.typingUsers, username]
      })),
      
      removeTypingUser: (username) => set((state) => ({
        typingUsers: state.typingUsers.filter(user => user !== username)
      })),
      
      // Clear all data (for testing)
      clearStore: () => set({
        currentUser: null,
        messages: [],
        users: [],
        isConnected: false,
        typingUsers: []
      })
    }),
    {
      name: 'chat-storage',
      partialize: (state) => ({
        // Only persist current user, not messages
        // Messages should come from server each session
        currentUser: state.currentUser
      })
    }
  )
);

export default useChatStore;
