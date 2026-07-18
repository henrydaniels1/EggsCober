'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { paystackService } from '@/lib/payment/paystack'
import { apiClient } from '@/lib/api/client'
import Link from 'next/link'
import { CheckCircle, XCircle } from 'lucide-react'

function PaymentCallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const reference = searchParams.get('reference')

  const [status, setStatus] = useState<'loading' | 'success' | 'failed'>('loading')
  const [message, setMessage] = useState('')
  const [orderId, setOrderId] = useState<string | null>(null)

  useEffect(() => {
    if (!reference) {
      setStatus('failed')
      setMessage('No payment reference provided')
      return
    }

    const verifyPayment = async () => {
      try {
        // Verify payment with Paystack
        const paystackResult = await paystackService.verifyPayment(reference)

        if (paystackResult.status && paystackResult.data.status === 'success') {
          // Update order payment status in backend
          const orderId = paystackResult.data.metadata?.order_id

          if (orderId) {
            // You would call an API endpoint here to update payment status
            await apiClient.put(`/orders/${orderId}/payment`, {
              paymentStatus: 'completed',
              reference,
            })

            setOrderId(orderId)
            setStatus('success')
            setMessage('Payment successful! Your order has been confirmed.')
          } else {
            throw new Error('Order ID not found in payment metadata')
          }
        } else {
          setStatus('failed')
          setMessage(
            paystackResult.data.status === 'failed'
              ? 'Payment failed. Please try again.'
              : 'Payment is pending. Please check back later.'
          )
        }
      } catch (err: any) {
        setStatus('failed')
        setMessage(err.message || 'Error verifying payment')
      }
    }

    verifyPayment()
  }, [reference])

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          {status === 'loading' && (
            <>
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto mb-4"></div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Verifying Payment</h1>
              <p className="text-gray-600">Please wait while we confirm your payment...</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="text-5xl mb-4">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful</h1>
              <p className="text-gray-600 mb-6">{message}</p>
              {orderId && (
                <p className="text-sm text-gray-500 mb-6">Order ID: {orderId}</p>
              )}
              <div className="space-y-3">
                <Link
                  href={orderId ? `/orders/${orderId}` : '/orders'}
                  className="inline-block px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
                >
                  View Order
                </Link>
                <br />
                <Link
                  href="/products"
                  className="inline-block px-6 py-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </>
          )}

          {status === 'failed' && (
            <>
              <div className="text-5xl mb-4">
                <XCircle className="w-16 h-16 text-red-500 mx-auto" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h1>
              <p className="text-gray-600 mb-6">{message}</p>
              <div className="space-y-3">
                <Link
                  href="/checkout"
                  className="inline-block px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
                >
                  Try Again
                </Link>
                <br />
                <Link
                  href="/cart"
                  className="inline-block px-6 py-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Back to Cart
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}

export default function PaymentCallbackPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto mb-4"></div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Verifying Payment</h1>
            <p className="text-gray-600">Please wait while we confirm your payment...</p>
          </div>
        </div>
      </main>
    }>
      <PaymentCallbackContent />
    </Suspense>
  )
}
