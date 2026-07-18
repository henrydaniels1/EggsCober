'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart-store'
import { formatCurrency } from '@/lib/utils/helpers'
import { cn } from '@/lib/utils/helpers'

interface ProductCardProps {
  id: string
  name: string
  description?: string
  price: number
  image?: string
  quantity?: number
}

export function ProductCard({
  id,
  name,
  description,
  price,
  image,
  quantity,
}: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsAdding(true)
    
    addItem({
      productId: id,
      quantity: 1,
      price,
      total: price,
    })

    setTimeout(() => setIsAdding(false), 500)
  }

  return (
    <Link href={`/products/${id}`}>
      <div className="group flex flex-col h-full bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 overflow-hidden hover:border-amber-300">
        {/* Image Container */}
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <div className="text-center">
                <div className="text-4xl mb-2">🥚</div>
                <p className="text-sm">No image</p>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-4 flex flex-col">
          <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1">{name}</h3>
          
          {description && (
            <p className="text-sm text-gray-600 line-clamp-2 mb-3">{description}</p>
          )}

          <div className="mt-auto space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-amber-600">{formatCurrency(price)}</span>
              {quantity !== undefined && quantity > 0 && (
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  {quantity} in stock
                </span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isAdding || !quantity || quantity === 0}
              className={cn(
                'w-full py-2 px-3 rounded-lg flex items-center justify-center gap-2 font-medium transition-all',
                isAdding
                  ? 'bg-green-500 text-white'
                  : quantity && quantity > 0
                  ? 'bg-amber-500 text-white hover:bg-amber-600'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              )}
            >
              <ShoppingCart size={16} />
              {isAdding ? 'Added!' : quantity && quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
