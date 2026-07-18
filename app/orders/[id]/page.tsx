'use client'

import { useAuth } from '@/lib/auth/use-auth'
import { useApiQuery } from '@/lib/hooks/use-api'
import { formatCurrency, formatDateTime, getStatusColor } from '@/lib/utils/helpers'
import Link from 'next/link'
import { ArrowLeft, Printer } from 'lucide-react'

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const { user, loading: authLoading } = useAuth()
  const { data, isLoading, error } = useApiQuery(
    ['order', params.id],
    `/orders/${params.id}`,
    { enabled: !!user }
  )

  if (!authLoading && !user) {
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

  const order = data?.data

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">Loading...</div>
      </main>
    )
  }

  if (error || !order) {
    return (
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <p className="text-red-600 mb-4">Order not found</p>
            <Link href="/orders" className="text-amber-600 hover:text-amber-700">
              Back to Orders
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const orderItems = order.order_items || []
  const shippingAddress = order.shipping_address || {}

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/orders" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Order #{order.id.slice(0, 8)}
              </h1>
              <p className="text-gray-600">{formatDateTime(order.created_at)}</p>
            </div>
          </div>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer size={18} />
            Print
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Status</h2>
              <div className="flex items-center gap-4">
                <div>
                  <p className={`inline-block px-4 py-2 rounded-lg text-sm font-medium ${getStatusColor(order.status)}`}>
                    {order.status.toUpperCase()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Payment Status</p>
                  <p className="font-medium text-gray-900 capitalize">{order.payment_status}</p>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
              <div className="divide-y">
                {orderItems.map((item: any, index: number) => (
                  <div key={index} className="py-4 flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-900">Item #{index + 1}</p>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <p className="text-lg font-semibold text-gray-900">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping Address</h2>
              <div className="text-gray-700 space-y-1">
                <p className="font-medium">{shippingAddress.fullName}</p>
                <p>{shippingAddress.address}</p>
                <p>{shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}</p>
                {shippingAddress.phone && <p>Phone: {shippingAddress.phone}</p>}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 sticky top-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="border-t pt-3 flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-amber-600">{formatCurrency(order.total)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-gray-600 uppercase tracking-wide">Payment Method</div>
                <p className="font-medium text-gray-900 capitalize">
                  {order.payment_method || 'Paystack'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex gap-4 justify-center">
          <Link
            href="/orders"
            className="px-6 py-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            Back to Orders
          </Link>
          <Link
            href="/products"
            className="px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors font-medium"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  )
}
