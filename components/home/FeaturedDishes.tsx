'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiStar } from 'react-icons/fi'

export default function FeaturedDishes() {
  const dishes = [
    {
      id: 1,
      name: 'Truffle Risotto',
      description: 'Creamy arborio rice with black truffle, parmesan, and wild mushrooms',
      image: 'https://images.unsplash.com/photo-1476124369976-9e0ba52f6f38?q=80&w=2070',
      price: 42,
      rating: 4.9,
      category: 'Main Course',
      tags: ['Vegetarian', 'Chef\'s Special'],
    },
    {
      id: 2,
      name: 'Wagyu Beef Tenderloin',
      description: 'Premium Japanese wagyu with roasted vegetables and red wine reduction',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2070',
      price: 89,
      rating: 5.0,
      category: 'Main Course',
      tags: ['Premium', 'Signature'],
    },
    {
      id: 3,
      name: 'Mediterranean Sea Bass',
      description: 'Pan-seared sea bass with lemon butter sauce and seasonal greens',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070',
      price: 54,
      rating: 4.8,
      category: 'Seafood',
      tags: ['Fresh', 'Healthy'],
    },
    {
      id: 4,
      name: 'Chocolate Soufflé',
      description: 'Warm dark chocolate soufflé with vanilla bean ice cream',
      image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=2070',
      price: 18,
      rating: 4.9,
      category: 'Dessert',
      tags: ['Popular', 'Sweet'],
    },
  ]

  return (
    <section className="py-20 bg-white dark:bg-dark-900">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Featured Dishes</h2>
          <p className="section-subheading">
            Discover our most beloved creations, handcrafted with passion and precision
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-gold-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ${dish.price}
                </div>
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-dark-900/90 px-3 py-1 rounded-full flex items-center space-x-1">
                  <FiStar className="w-4 h-4 text-gold-600 fill-current" />
                  <span className="text-sm font-semibold">{dish.rating}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="text-xs text-gold-600 font-semibold mb-2 uppercase tracking-wider">
                  {dish.category}
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 text-dark-900 dark:text-dark-50 group-hover:text-gold-600 transition-colors">
                  {dish.name}
                </h3>
                <p className="text-dark-600 dark:text-dark-300 text-sm mb-4 line-clamp-2">
                  {dish.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {dish.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gold-50 dark:bg-dark-800 text-gold-700 dark:text-gold-400 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="w-full btn-outline text-sm py-2">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="/menu" className="btn-primary">
            View Full Menu
          </a>
        </motion.div>
      </div>
    </section>
  )
}
