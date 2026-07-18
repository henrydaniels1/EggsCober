import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from './auth-context'

export const authService = {
  async signUp(email: string, password: string, fullName: string) {
    const supabase = createClient()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: 'customer',
        },
      },
    })

    if (error) throw error
    return data
  },

  async signIn(email: string, password: string) {
    const supabase = createClient()
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
    const { setSession, setUser } = useAuthStore.getState()
    setSession(data.session)
    setUser(data.user)
    return data
  },

  async signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    const { signOut } = useAuthStore.getState()
    signOut()
  },

  async getCurrentUser() {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return user
  },

  async updateProfile(fullName: string, phone?: string) {
    const supabase = createClient()
    const { data, error } = await supabase.auth.updateUser({
      data: {
        full_name: fullName,
        phone,
      },
    })

    if (error) throw error
    const { setUser } = useAuthStore.getState()
    setUser(data.user)
    return data.user
  },
}
