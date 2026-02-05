'use client'

import { motion } from 'framer-motion'
import { FiCalendar, FiShoppingBag, FiBook } from 'react-icons/fi'
import Link from 'next/link'

export default function QuickActions() {
  const actions = [
    {
      icon: FiBook,
      title: 'View Menu',
      description: 'Explore our exquisite dishes',
      href: '/menu',
      color: 'from-gold-500 to-gold-600',
    },
    {
      icon: FiCalendar,
      title: 'Book a Table',
      description: 'Reserve your dining experience',
      href: '/reservations',
      color: 'from-gold-600 to-gold-700',
    },
    {
      icon: FiShoppingBag,
      title: 'Order Online',
      description: 'Enjoy Cafe Nine at home',
      href: '/menu',
      color: 'from-gold-700 to-gold-800',
    },
  ]

  return (
    <section className="py-16 -mt-20 relative z-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {actions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={action.href}>
                <div className={`card bg-gradient-to-br ${action.color} p-8 text-white transform hover:scale-105 transition-all duration-300 cursor-pointer h-full`}>
                  <action.icon className="w-12 h-12 mb-4" />
                  <h3 className="text-2xl font-serif font-bold mb-2">{action.title}</h3>
                  <p className="text-white/90">{action.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
