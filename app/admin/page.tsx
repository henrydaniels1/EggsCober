'use client'

import { useAuth } from '@/lib/auth/use-auth'
import Link from 'next/link'
import { Package, ShoppingBag, Users, BarChart3 } from 'lucide-react'

export default function AdminDashboard() {
  const { user, loading } = useAuth()

  if (!loading && (!user || user.user_metadata?.role !== 'admin')) {
    return (
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
            <p className="text-gray-600">You do not have permission to access this area</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your store</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Stats */}
          <Link
            href="/admin/products"
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md hover:border-amber-300 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Products</p>
                <p className="text-3xl font-bold text-gray-900">--</p>
              </div>
              <Package className="text-amber-500" size={32} />
            </div>
          </Link>

          <Link
            href="/admin/orders"
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Orders</p>
                <p className="text-3xl font-bold text-gray-900">--</p>
              </div>
              <ShoppingBag className="text-blue-500" size={32} />
            </div>
          </Link>

          <Link
            href="/admin/customers"
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md hover:border-green-300 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Customers</p>
                <p className="text-3xl font-bold text-gray-900">--</p>
              </div>
              <Users className="text-green-500" size={32} />
            </div>
          </Link>

          <Link
            href="/admin/analytics"
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md hover:border-purple-300 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Revenue</p>
                <p className="text-3xl font-bold text-gray-900">₦--</p>
              </div>
              <BarChart3 className="text-purple-500" size={32} />
            </div>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/admin/products/new"
              className="px-4 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors font-medium text-center"
            >
              Add New Product
            </Link>
            <Link
              href="/admin/orders"
              className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium text-center"
            >
              View All Orders
            </Link>
            <Link
              href="/admin/customers"
              className="px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium text-center"
            >
              Manage Customers
            </Link>
            <Link
              href="/"
              className="px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium text-center"
            >
              Back to Store
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
