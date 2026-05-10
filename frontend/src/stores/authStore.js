import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      role: null,
      firstName: null,
      lastName: null,
      setAuth: ({ token, role, firstName, lastName }) =>
        set({ token, role, firstName, lastName }),
      logout: () => set({ token: null, role: null, firstName: null, lastName: null }),
    }),
    { name: 'auth' }
  )
)
