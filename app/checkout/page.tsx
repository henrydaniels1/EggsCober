'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth/use-auth'
import { useCartStore } from '@/lib/store/cart-store'
import { apiClient } from '@/lib/api/client'
import { paystackService } from '@/lib/payment/paystack'
import { CheckoutForm } from '@/components/checkout/checkout-form'
import { ProfileInput } from '@/lib/types/schemas'
import Link from 'next/link'

export default function CheckoutPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const { items, getTotal, clearCart } = useCartStore()
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Redirect if not logged in
  if (!loading && !user) {
    return (
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Sign in required</h1>
            <p className="text-gray-600 mb-6">You need to sign in to checkout</p>
            <Link
              href="/auth/login"
              className="inline-block px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>
    )
  }

  // Redirect if cart is empty
  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
            <p className="text-gray-600 mb-6">Add some products before checking out</p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const handleCheckout = async (shippingAddress: ProfileInput) => {
    if (!user) return

    setIsProcessing(true)
    setError(null)

    try {
      // Create order
      const orderResponse = await apiClient.post('/orders', {
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        })),
        total: getTotal(),
        shippingAddress,
      })

      if (!orderResponse.success) {
        throw new Error(orderResponse.error || 'Failed to create order')
      }

      const orderId = orderResponse.data.id

      // Initialize Paystack payment
      const paystackResponse = await paystackService.initializePayment(
        user.email!,
        getTotal(),
        orderId
      )

      if (paystackResponse.status) {
        // Clear cart
        clearCart()

        // Redirect to Paystack
        window.location.href = paystackResponse.data.authorization_url
      } else {
        throw new Error('Payment initialization failed')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during checkout')
      setIsProcessing(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your purchase</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading...</p>
          </div>
        ) : (
          <CheckoutForm onSubmit={handleCheckout} isLoading={isProcessing} />
        )}
      </div>
    </main>
  )
}
