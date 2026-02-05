'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiFilter, FiImage } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function AdminMenuPage() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Appetizers', 'Mains', 'Seafood', 'Desserts', 'Beverages', 'Bar Menu']

  const menuItems = [
    {
      id: 1,
      name: 'Truffle Risotto',
      category: 'Mains',
      price: 42,
      available: true,
      image: '/placeholder.jpg',
    },
    {
      id: 2,
      name: 'Wagyu Beef Tenderloin',
      category: 'Mains',
      price: 89,
      available: true,
      image: '/placeholder.jpg',
    },
    {
      id: 3,
      name: 'Chocolate Soufflé',
      category: 'Desserts',
      price: 18,
      available: false,
      image: '/placeholder.jpg',
    },
  ]

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this item?')) {
      toast.success('Item deleted successfully')
    }
  }

  const toggleAvailability = (id: number) => {
    toast.success('Availability updated')
  }

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-dark-900 to-dark-950">
      <div className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-serif font-bold text-white mb-2">Menu Management</h1>
            <p className="text-dark-300">Add, edit, and manage your menu items</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 md:mt-0 bg-gold-600 hover:bg-gold-700 text-white font-semibold px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <FiPlus className="w-5 h-5" />
            <span>Add New Item</span>
          </button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-dark-800 rounded-lg p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div className="flex items-center space-x-2">
              <FiFilter className="text-dark-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex-1 px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Menu Items Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-dark-800 rounded-lg shadow-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-700">
                <tr>
                  <th className="px-6 py-4 text-left text-dark-300 font-medium">Image</th>
                  <th className="px-6 py-4 text-left text-dark-300 font-medium">Name</th>
                  <th className="px-6 py-4 text-left text-dark-300 font-medium">Category</th>
                  <th className="px-6 py-4 text-left text-dark-300 font-medium">Price</th>
                  <th className="px-6 py-4 text-left text-dark-300 font-medium">Status</th>
                  <th className="px-6 py-4 text-left text-dark-300 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {menuItems.map((item) => (
                  <tr key={item.id} className="border-b border-dark-700 hover:bg-dark-750">
                    <td className="px-6 py-4">
                      <div className="w-16 h-16 bg-dark-700 rounded-lg flex items-center justify-center">
                        <FiImage className="w-6 h-6 text-dark-500" />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-white font-medium">{item.name}</td>
                    <td className="px-6 py-4 text-dark-300">{item.category}</td>
                    <td className="px-6 py-4 text-white font-semibold">${item.price}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleAvailability(item.id)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.available
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {item.available ? 'Available' : 'Unavailable'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <button
                          className="p-2 hover:bg-dark-700 rounded-lg text-blue-400 hover:text-blue-300 transition-colors"
                          title="Edit"
                        >
                          <FiEdit2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 hover:bg-dark-700 rounded-lg text-red-400 hover:text-red-300 transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Add/Edit Modal (simplified) */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-dark-800 rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-2xl font-serif font-bold text-white mb-6">Add New Menu Item</h2>

              <form className="space-y-4">
                <div>
                  <label className="block text-dark-300 mb-2">Item Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                    placeholder="e.g., Truffle Risotto"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-dark-300 mb-2">Category</label>
                    <select className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold-500">
                      {categories.slice(1).map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-dark-300 mb-2">Price ($)</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                      placeholder="42.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-dark-300 mb-2">Description</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold-500 resize-none"
                    placeholder="Describe the dish..."
                  />
                </div>

                <div>
                  <label className="block text-dark-300 mb-2">Image URL</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                    placeholder="https://..."
                  />
                </div>

                <div className="flex items-center space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      toast.success('Item added successfully')
                      setShowAddModal(false)
                    }}
                    className="flex-1 bg-gold-600 hover:bg-gold-700 text-white font-semibold py-3 rounded-lg transition-colors"
                  >
                    Add Item
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 bg-dark-700 hover:bg-dark-600 text-white font-semibold py-3 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
