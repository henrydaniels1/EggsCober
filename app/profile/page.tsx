'use client'

import { useAuth } from '@/lib/auth/use-auth'
import { authService } from '@/lib/auth/auth-service'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LogOut, ShoppingBag } from 'lucide-react'
import { useState } from 'react'

export default function ProfilePage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const handleSignOut = async () => {
    setIsSigningOut(true)
    try {
      await authService.signOut()
      router.push('/')
    } catch (error) {
      console.error('Sign out error:', error)
      setIsSigningOut(false)
    }
  }

  if (!loading && !user) {
    return (
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Sign in required</h1>
            <Link href="/auth/login" className="text-amber-600 hover:text-amber-700">
              Sign In
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading...</p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
              <p className="text-gray-600">Manage your account information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Profile Info */}
              <div className="md:col-span-2 bg-white rounded-lg shadow-sm p-8 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Information</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <p className="text-gray-900 px-4 py-2 bg-gray-50 rounded-lg">
                      {user?.email}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <p className="text-gray-900 px-4 py-2 bg-gray-50 rounded-lg">
                      {user?.user_metadata?.full_name || 'Not set'}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Account Created
                    </label>
                    <p className="text-gray-900 px-4 py-2 bg-gray-50 rounded-lg">
                      {new Date(user?.created_at || '').toLocaleDateString()}
                    </p>
                  </div>

                  <button
                    className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors font-medium"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <Link
                  href="/orders"
                  className="block bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md hover:border-amber-300 transition-all"
                >
                  <ShoppingBag className="text-amber-500 mb-3" size={24} />
                  <h3 className="font-semibold text-gray-900">My Orders</h3>
                  <p className="text-sm text-gray-600">View and track orders</p>
                </Link>

                <button
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="w-full bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md hover:border-red-300 transition-all text-left disabled:opacity-50"
                >
                  <LogOut className="text-red-500 mb-3" size={24} />
                  <h3 className="font-semibold text-gray-900">Sign Out</h3>
                  <p className="text-sm text-gray-600">
                    {isSigningOut ? 'Signing out...' : 'Log out of your account'}
                  </p>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
