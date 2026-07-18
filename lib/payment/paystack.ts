import axios from 'axios'
import { generatePaymentReference } from '@/lib/utils/helpers'

const PAYSTACK_BASE_URL = 'https://api.paystack.co'

export interface PaystackInitializeResponse {
  status: boolean
  message: string
  data: {
    authorization_url: string
    access_code: string
    reference: string
  }
}

export interface PaystackVerifyResponse {
  status: boolean
  message: string
  data: {
    reference: string
    amount: number
    status: string
    customer: {
      customer_code: string
      email: string
    }
  }
}

export const paystackService = {
  async initializePayment(
    email: string,
    amount: number,
    orderId: string
  ): Promise<PaystackInitializeResponse> {
    const reference = generatePaymentReference()

    try {
      const response = await axios.post(
        `${PAYSTACK_BASE_URL}/transaction/initialize`,
        {
          email,
          amount: amount * 100, // Paystack uses kobo
          reference,
          metadata: {
            order_id: orderId,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      )

      return response.data
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Payment initialization failed')
    }
  },

  async verifyPayment(reference: string): Promise<PaystackVerifyResponse> {
    try {
      const response = await axios.get(
        `${PAYSTACK_BASE_URL}/transaction/verify/${reference}`,
        {
          headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          },
        }
      )

      return response.data
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Payment verification failed')
    }
  },

  getPublicKey(): string {
    return process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || ''
  },
}
