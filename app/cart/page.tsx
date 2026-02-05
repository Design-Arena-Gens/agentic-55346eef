'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Truffle Risotto',
      price: 42,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1476124369976-9e0ba52f6f38?q=80&w=400',
      notes: '',
    },
    {
      id: 2,
      name: 'Wagyu Beef Tenderloin',
      price: 89,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400',
      notes: 'Medium rare',
    },
  ])

  const updateQuantity = (id: number, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
    toast.success('Item removed from cart')
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08
  const deliveryFee = 5
  const total = subtotal + tax + deliveryFee

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-white to-gold-50 dark:from-dark-950 dark:to-dark-900">
      <div className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="section-heading">Shopping Cart</h1>
          <p className="section-subheading">Review your order before checkout</p>
        </motion.div>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <FiShoppingBag className="w-24 h-24 text-dark-300 mx-auto mb-6" />
            <h2 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-4">
              Your cart is empty
            </h2>
            <p className="text-dark-600 dark:text-dark-300 mb-8">
              Start adding delicious items to your cart
            </p>
            <Link href="/menu" className="btn-primary">
              Browse Menu
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card p-6"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="relative w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-xl font-serif font-bold text-dark-900 dark:text-dark-50">
                            {item.name}
                          </h3>
                          {item.notes && (
                            <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">
                              Note: {item.notes}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-500 transition-colors"
                          title="Remove item"
                        >
                          <FiTrash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-2 border-2 border-gold-600 text-gold-600 rounded-lg hover:bg-gold-50 dark:hover:bg-gold-900/20 transition-colors"
                          >
                            <FiMinus className="w-4 h-4" />
                          </button>
                          <span className="text-lg font-semibold text-dark-900 dark:text-dark-50 w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-2 border-2 border-gold-600 text-gold-600 rounded-lg hover:bg-gold-50 dark:hover:bg-gold-900/20 transition-colors"
                          >
                            <FiPlus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="text-2xl font-bold text-gold-600">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                          <div className="text-sm text-dark-500 dark:text-dark-400">
                            ${item.price} each
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="card p-6 sticky top-24">
                <h2 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-dark-600 dark:text-dark-300">
                    <span>Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-dark-600 dark:text-dark-300">
                    <span>Tax (8%)</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-dark-600 dark:text-dark-300">
                    <span>Delivery Fee</span>
                    <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-dark-200 dark:border-dark-700 pt-4 flex justify-between text-xl font-bold text-dark-900 dark:text-dark-50">
                    <span>Total</span>
                    <span className="text-gold-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full btn-primary py-4 mb-4">
                  Proceed to Checkout
                </button>

                <Link
                  href="/menu"
                  className="block text-center text-gold-600 hover:text-gold-700 font-medium"
                >
                  Continue Shopping
                </Link>

                <div className="mt-6 p-4 bg-gold-50 dark:bg-dark-800 rounded-lg">
                  <p className="text-sm text-dark-700 dark:text-dark-300">
                    <strong>Free delivery</strong> on orders over $50
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
