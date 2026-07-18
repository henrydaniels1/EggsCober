import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem } from '@/lib/types/schemas'

interface CartState {
  items: CartItem[]
  total: number
  addItem: (item: CartItem) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,

      addItem: (item: CartItem) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.productId === item.productId)

          if (existingItem) {
            const updatedItems = state.items.map((i) =>
              i.productId === item.productId
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
            return {
              items: updatedItems,
              total: get().getTotal(),
            }
          }

          const updatedItems = [...state.items, item]
          return {
            items: updatedItems,
            total: get().getTotal(),
          }
        })
      },

      removeItem: (productId: string) => {
        set((state) => {
          const updatedItems = state.items.filter((i) => i.productId !== productId)
          return {
            items: updatedItems,
            total: get().getTotal(),
          }
        })
      },

      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            return get().removeItem(productId) as any
          }

          const updatedItems = state.items.map((i) =>
            i.productId === productId ? { ...i, quantity } : i
          )
          return {
            items: updatedItems,
            total: get().getTotal(),
          }
        })
      },

      clearCart: () => {
        set({ items: [], total: 0 })
      },

      getTotal: () => {
        return get().items.reduce((sum, item) => sum + item.total, 0)
      },
    }),
    {
      name: 'cart-storage',
    }
  )
)
