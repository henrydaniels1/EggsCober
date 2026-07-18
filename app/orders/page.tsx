'use client'

import { useAuth } from '@/lib/auth/use-auth'
import { useApiQuery } from '@/lib/hooks/use-api'
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils/helpers'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth()
  const { data, isLoading, error } = useApiQuery(
    ['orders'],
    '/orders',
    { enabled: !!user }
  )

  if (!authLoading && !user) {
    return (
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Sign in required</h1>
            <p className="text-gray-600 mb-6">Sign in to view your orders</p>
            <Link
              href="/auth/login"
              className="inline-block px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const orders = data?.data || []

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
            <p className="text-gray-600">Track your purchases</p>
          </div>
          <Link
            href="/products"
            className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading your orders...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <p className="text-red-700">Error loading orders</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-5xl mb-4">📦</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-600 mb-6">You haven&apos;t placed any orders yet</p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order: any) => (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="font-semibold text-gray-900">Order #{order.id.slice(0, 8)}</h3>
                      <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {formatDate(order.created_at)} • {order.order_items?.length || 0} items
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-semibold text-amber-600">
                      {formatCurrency(order.total)}
                    </p>
                    <p className="text-sm text-gray-600 capitalize">
                      Payment: {order.payment_status}
                    </p>
                  </div>

                  <ChevronRight className="text-gray-400 ml-4" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
