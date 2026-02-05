'use client'

import { motion } from 'framer-motion'
import { FiUser, FiMapPin, FiCreditCard, FiPackage, FiHeart, FiCalendar } from 'react-icons/fi'
import Link from 'next/link'

export default function ProfilePage() {
  const menuItems = [
    {
      icon: FiUser,
      title: 'Personal Info',
      description: 'Update your profile details',
      href: '/profile/edit',
    },
    {
      icon: FiMapPin,
      title: 'Addresses',
      description: 'Manage delivery addresses',
      href: '/profile/addresses',
    },
    {
      icon: FiCreditCard,
      title: 'Payment Methods',
      description: 'Saved cards and payment info',
      href: '/profile/payments',
    },
    {
      icon: FiPackage,
      title: 'Order History',
      description: 'View past orders and track current',
      href: '/profile/orders',
    },
    {
      icon: FiCalendar,
      title: 'Reservations',
      description: 'Your table bookings',
      href: '/profile/reservations',
    },
    {
      icon: FiHeart,
      title: 'Favorites',
      description: 'Your saved dishes',
      href: '/profile/favorites',
    },
  ]

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-white to-gold-50 dark:from-dark-950 dark:to-dark-900">
      <div className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="section-heading">My Account</h1>
          <p className="section-subheading">Manage your profile and preferences</p>
        </motion.div>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              JD
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-1">
                John Doe
              </h2>
              <p className="text-dark-600 dark:text-dark-300 mb-2">john.doe@example.com</p>
              <p className="text-dark-500 dark:text-dark-400 text-sm">
                Member since January 2024
              </p>
            </div>
            <Link href="/profile/edit" className="btn-outline text-sm px-6 py-2">
              Edit Profile
            </Link>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-6 text-center"
          >
            <FiPackage className="w-10 h-10 text-gold-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-dark-900 dark:text-dark-50 mb-1">12</div>
            <p className="text-dark-600 dark:text-dark-300">Total Orders</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-6 text-center"
          >
            <FiCalendar className="w-10 h-10 text-gold-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-dark-900 dark:text-dark-50 mb-1">5</div>
            <p className="text-dark-600 dark:text-dark-300">Reservations</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card p-6 text-center"
          >
            <FiHeart className="w-10 h-10 text-gold-600 mx-auto mb-3" />
            <div className="text-3xl font-bold text-dark-900 dark:text-dark-50 mb-1">8</div>
            <p className="text-dark-600 dark:text-dark-300">Favorite Dishes</p>
          </motion.div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
            >
              <Link href={item.href}>
                <div className="card p-6 hover:shadow-2xl transition-all duration-300 h-full cursor-pointer group">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gold-100 dark:bg-gold-900 rounded-lg group-hover:bg-gold-600 transition-colors">
                      <item.icon className="w-6 h-6 text-gold-600 dark:text-gold-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-serif font-bold text-dark-900 dark:text-dark-50 mb-1 group-hover:text-gold-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-dark-600 dark:text-dark-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Account Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-12 text-center"
        >
          <button className="text-red-600 hover:text-red-700 font-medium">
            Sign Out
          </button>
        </motion.div>
      </div>
    </div>
  )
}
