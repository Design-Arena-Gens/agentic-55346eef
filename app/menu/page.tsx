'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiShoppingCart, FiHeart, FiFilter } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cart, setCart] = useState<number[]>([])

  const categories = ['All', 'Appetizers', 'Mains', 'Seafood', 'Desserts', 'Beverages', 'Bar Menu']

  const menuItems = [
    {
      id: 1,
      name: 'Bruschetta Trio',
      category: 'Appetizers',
      description: 'Three varieties of artisan bread with fresh toppings',
      price: 16,
      image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=2070',
      dietary: ['Vegetarian'],
    },
    {
      id: 2,
      name: 'Truffle Risotto',
      category: 'Mains',
      description: 'Creamy arborio rice with black truffle and parmesan',
      price: 42,
      image: 'https://images.unsplash.com/photo-1476124369976-9e0ba52f6f38?q=80&w=2070',
      dietary: ['Vegetarian', 'Gluten-Free'],
    },
    {
      id: 3,
      name: 'Wagyu Beef Tenderloin',
      category: 'Mains',
      description: 'Premium Japanese wagyu with roasted vegetables',
      price: 89,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2070',
      dietary: [],
    },
    {
      id: 4,
      name: 'Mediterranean Sea Bass',
      category: 'Seafood',
      description: 'Pan-seared with lemon butter and seasonal greens',
      price: 54,
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070',
      dietary: ['Gluten-Free'],
    },
    {
      id: 5,
      name: 'Lobster Thermidor',
      category: 'Seafood',
      description: 'Whole lobster with brandy cream sauce',
      price: 78,
      image: 'https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?q=80&w=2070',
      dietary: [],
    },
    {
      id: 6,
      name: 'Chocolate Soufflé',
      category: 'Desserts',
      description: 'Warm dark chocolate with vanilla ice cream',
      price: 18,
      image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=2070',
      dietary: ['Vegetarian'],
    },
    {
      id: 7,
      name: 'Tiramisu',
      category: 'Desserts',
      description: 'Classic Italian dessert with espresso and mascarpone',
      price: 14,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=2070',
      dietary: ['Vegetarian'],
    },
    {
      id: 8,
      name: 'Craft Cocktails',
      category: 'Bar Menu',
      description: 'Signature mixology creations by our master bartender',
      price: 16,
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070',
      dietary: ['Vegan'],
    },
  ]

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory)

  const addToCart = (itemId: number) => {
    setCart([...cart, itemId])
    toast.success('Added to cart!')
  }

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-white to-gold-50 dark:from-dark-950 dark:to-dark-900">
      <div className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-heading">Our Menu</h1>
          <p className="section-subheading">
            Explore our carefully curated selection of exquisite dishes
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center mb-12 flex-wrap gap-3"
        >
          <FiFilter className="w-5 h-5 text-gold-600" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gold-600 text-white shadow-lg'
                  : 'bg-white dark:bg-dark-800 text-dark-700 dark:text-dark-200 hover:bg-gold-100 dark:hover:bg-dark-700'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button
                  className="absolute top-4 right-4 p-3 bg-white/90 dark:bg-dark-900/90 rounded-full hover:bg-gold-600 hover:text-white transition-colors"
                  aria-label="Add to favorites"
                >
                  <FiHeart className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-xs text-gold-600 font-semibold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-dark-900 dark:text-dark-50 mt-1">
                      {item.name}
                    </h3>
                  </div>
                  <span className="text-2xl font-bold text-gold-600">${item.price}</span>
                </div>

                <p className="text-dark-600 dark:text-dark-300 text-sm mb-4">
                  {item.description}
                </p>

                {item.dietary.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.dietary.map((diet) => (
                      <span
                        key={diet}
                        className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-1 rounded"
                      >
                        {diet}
                      </span>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => addToCart(item.id)}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <FiShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-dark-600 dark:text-dark-400">
              No items found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
