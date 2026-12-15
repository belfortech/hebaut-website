import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type Role = 'admin' | 'customer'

interface SessionState {
  token: string | null
  role: Role | null
  email: string
  name: string
  signIn: (payload: { token: string; role: Role; email: string; name: string }) => void
  /** Updates the signed-in user's own name/email after a profile save. */
  updateIdentity: (payload: { name?: string; email?: string }) => void
  signOut: () => void
}

/**
 * Authenticated session (replaces the Hive "heb_auto" box from the Flutter app:
 * isLogin / isAdmin / token / email / name).
 */
export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      token: null,
      role: null,
      email: '',
      name: '',
      signIn: ({ token, role, email, name }) => set({ token, role, email, name }),
      updateIdentity: ({ name, email }) =>
        set((s) => ({ name: name ?? s.name, email: email ?? s.email })),
      signOut: () => set({ token: null, role: null, email: '', name: '' }),
    }),
    {
      name: 'heb-auto-session',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

export const sessionSelectors = {
  isAuthenticated: (s: SessionState) => Boolean(s.token),
}
