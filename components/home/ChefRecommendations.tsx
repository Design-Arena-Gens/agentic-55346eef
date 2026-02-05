'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiAward } from 'react-icons/fi'

export default function ChefRecommendations() {
  return (
    <section className="py-20 bg-gradient-to-br from-gold-50 to-white dark:from-dark-800 dark:to-dark-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=2077"
              alt="Chef recommendation"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center space-x-2 mb-2">
                <FiAward className="w-6 h-6 text-gold-400" />
                <span className="text-gold-400 font-semibold">Chef's Special</span>
              </div>
              <h3 className="text-3xl font-serif font-bold text-white mb-2">
                Executive Chef's Selection
              </h3>
              <p className="text-white/90">
                Curated by Chef Marcus Chen - Michelin Star Winner
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-heading text-left">Chef's Recommendations</h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 mb-8">
              Our executive chef personally selects the finest ingredients and creates unique
              flavor combinations that showcase seasonal excellence. Each dish tells a story of
              culinary artistry and passion.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 bg-white dark:bg-dark-800 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-20 h-20 relative rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069"
                    alt="Dish"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-serif text-xl font-bold text-dark-900 dark:text-dark-50 mb-1">
                    Seared Scallops
                  </h4>
                  <p className="text-sm text-dark-600 dark:text-dark-300 mb-2">
                    With cauliflower purée, crispy pancetta, and lemon butter
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold-600 font-bold text-lg">$38</span>
                    <button className="text-sm text-gold-600 hover:text-gold-700 font-semibold">
                      Order Now →
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-white dark:bg-dark-800 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-20 h-20 relative rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src="https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?q=80&w=2070"
                    alt="Dish"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-serif text-xl font-bold text-dark-900 dark:text-dark-50 mb-1">
                    Lamb Wellington
                  </h4>
                  <p className="text-sm text-dark-600 dark:text-dark-300 mb-2">
                    Herb-crusted lamb with duxelles and puff pastry
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold-600 font-bold text-lg">$52</span>
                    <button className="text-sm text-gold-600 hover:text-gold-700 font-semibold">
                      Order Now →
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-white dark:bg-dark-800 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-20 h-20 relative rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src="https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=2070"
                    alt="Dish"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-serif text-xl font-bold text-dark-900 dark:text-dark-50 mb-1">
                    Tasting Menu
                  </h4>
                  <p className="text-sm text-dark-600 dark:text-dark-300 mb-2">
                    7-course journey through seasonal flavors
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold-600 font-bold text-lg">$125</span>
                    <button className="text-sm text-gold-600 hover:text-gold-700 font-semibold">
                      Reserve →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
