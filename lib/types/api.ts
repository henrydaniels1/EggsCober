// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  code?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

// Payment Response
export interface PaymentResponse {
  status: 'success' | 'failed'
  reference: string
  message: string
}

// Order Response
export interface OrderResponse {
  id: string
  status: string
  paymentStatus: string
  total: number
  createdAt: string
}
