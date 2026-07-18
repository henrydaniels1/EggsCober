import { useQuery, useMutation, UseQueryOptions, UseMutationOptions } from '@tanstack/react-query'
import { apiClient } from '@/lib/api/client'
import { ApiResponse } from '@/lib/types/api'

// Queries
export const useApiQuery = <T,>(
  key: string[],
  url: string,
  options?: UseQueryOptions<ApiResponse<T>>
) => {
  return useQuery<ApiResponse<T>>({
    queryKey: key,
    queryFn: async () => {
      return apiClient.get<T>(url)
    },
    ...options,
  })
}

// Mutations
export const useApiMutation = <T,>(
  mutationFn: (data: any) => Promise<ApiResponse<T>>,
  options?: UseMutationOptions<ApiResponse<T>, Error, any>
) => {
  return useMutation({
    mutationFn,
    ...options,
  })
}

// Specific hooks for products
export const useProducts = (options?: any) => {
  return useApiQuery(['products'], '/products', options)
}

export const useProduct = (id: string, options?: any) => {
  return useApiQuery(['product', id], `/products/${id}`, options)
}

// Specific hooks for orders
export const useOrders = (options?: any) => {
  return useApiQuery(['orders'], '/orders', options)
}

export const useOrder = (id: string, options?: any) => {
  return useApiQuery(['order', id], `/orders/${id}`, options)
}

export const useCreateOrder = (options?: any) => {
  return useApiMutation((data) => apiClient.post('/orders', data), options)
}

// Specific hooks for profile
export const useProfile = (options?: any) => {
  return useApiQuery(['profile'], '/profile', options)
}

export const useUpdateProfile = (options?: any) => {
  return useApiMutation((data) => apiClient.put('/profile', data), options)
}
