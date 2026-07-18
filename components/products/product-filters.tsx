'use client'

import { useState } from 'react'

const CATEGORIES = [
  { id: 'all', name: 'All Products' },
  { id: 'layers', name: 'Layers' },
  { id: 'broilers', name: 'Broilers' },
  { id: 'feed', name: 'Feed' },
  { id: 'equipment', name: 'Equipment' },
]

interface ProductFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export function ProductFilters({
  selectedCategory,
  onCategoryChange,
}: ProductFiltersProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

      <div>
        <h4 className="font-medium text-gray-700 mb-3">Category</h4>
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <label
              key={category.id}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={selectedCategory === category.id}
                onChange={() => onCategoryChange(category.id)}
                className="w-4 h-4 accent-amber-500"
              />
              <span className="text-gray-700 group-hover:text-amber-600 transition-colors">
                {category.name}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
