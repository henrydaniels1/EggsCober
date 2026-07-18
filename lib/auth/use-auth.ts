'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from './auth-context'

export const useAuth = () => {
  const { user, session, loading, setUser, setSession, setLoading } = useAuthStore()

  useEffect(() => {
    const initializeAuth = async () => {
      const supabase = createClient()

      // Get current session
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (session) {
        setSession(session)
        setUser(session.user)
      }

      setLoading(false)

      // Listen for auth changes
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event, session) => {
        if (session) {
          setSession(session)
          setUser(session.user)
        } else {
          setSession(null)
          setUser(null)
        }
        setLoading(false)
      })

      return () => {
        subscription?.unsubscribe()
      }
    }

    initializeAuth()
  }, [setUser, setSession, setLoading])

  return { user, session, loading }
}
