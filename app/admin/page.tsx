'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  FiShoppingBag,
  FiUsers,
  FiDollarSign,
  FiTrendingUp,
  FiPackage,
  FiCalendar,
  FiMessageSquare,
  FiSettings,
  FiBook,
  FiMapPin,
} from 'react-icons/fi'

export default function AdminDashboard() {
  const stats = [
    {
      icon: FiDollarSign,
      label: 'Today\'s Revenue',
      value: '$8,450',
      change: '+12.5%',
      positive: true,
    },
    {
      icon: FiShoppingBag,
      label: 'Orders Today',
      value: '67',
      change: '+8.2%',
      positive: true,
    },
    {
      icon: FiUsers,
      label: 'Active Users',
      value: '2,847',
      change: '+15.3%',
      positive: true,
    },
    {
      icon: FiCalendar,
      label: 'Reservations',
      value: '34',
      change: '-2.1%',
      positive: false,
    },
  ]

  const quickActions = [
    {
      icon: FiBook,
      title: 'Menu Management',
      description: 'Add, edit, or remove menu items',
      href: '/admin/menu',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FiPackage,
      title: 'Order Management',
      description: 'View and update order status',
      href: '/admin/orders',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FiCalendar,
      title: 'Reservations',
      description: 'Manage table bookings',
      href: '/admin/reservations',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FiUsers,
      title: 'User Management',
      description: 'View and manage customers',
      href: '/admin/users',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FiMapPin,
      title: 'Branches',
      description: 'Manage locations',
      href: '/admin/branches',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FiMessageSquare,
      title: 'Support',
      description: 'Customer queries and feedback',
      href: '/admin/support',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: FiTrendingUp,
      title: 'Analytics',
      description: 'Sales and performance data',
      href: '/admin/analytics',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: FiSettings,
      title: 'Settings',
      description: 'System configuration',
      href: '/admin/settings',
      color: 'from-gray-500 to-gray-600',
    },
  ]

  const recentOrders = [
    { id: '#12345', customer: 'John Doe', total: '$45.50', status: 'Preparing' },
    { id: '#12344', customer: 'Jane Smith', total: '$89.00', status: 'Delivered' },
    { id: '#12343', customer: 'Mike Johnson', total: '$125.75', status: 'On the way' },
  ]

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-dark-900 to-dark-950">
      <div className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-serif font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-dark-300">Welcome back! Here's what's happening today.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-dark-800 rounded-lg p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gold-600 rounded-lg">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span
                  className={`text-sm font-semibold ${
                    stat.positive ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-dark-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-serif font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
              >
                <Link href={action.href}>
                  <div
                    className={`bg-gradient-to-br ${action.color} p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105`}
                  >
                    <action.icon className="w-10 h-10 text-white mb-4" />
                    <h3 className="text-lg font-bold text-white mb-2">{action.title}</h3>
                    <p className="text-white/80 text-sm">{action.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-dark-800 rounded-lg p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif font-bold text-white">Recent Orders</h2>
            <Link href="/admin/orders" className="text-gold-400 hover:text-gold-300 text-sm font-medium">
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-dark-700">
                  <th className="pb-3 text-dark-300 font-medium">Order ID</th>
                  <th className="pb-3 text-dark-300 font-medium">Customer</th>
                  <th className="pb-3 text-dark-300 font-medium">Total</th>
                  <th className="pb-3 text-dark-300 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-dark-700 last:border-0">
                    <td className="py-4 text-white font-mono">{order.id}</td>
                    <td className="py-4 text-white">{order.customer}</td>
                    <td className="py-4 text-white font-semibold">{order.total}</td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          order.status === 'Delivered'
                            ? 'bg-green-500/20 text-green-400'
                            : order.status === 'On the way'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
