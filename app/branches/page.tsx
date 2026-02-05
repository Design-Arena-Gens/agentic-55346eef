'use client'

import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock, FiNavigation } from 'react-icons/fi'
import Image from 'next/image'

export default function BranchesPage() {
  const branches = [
    {
      id: 1,
      name: 'Downtown - Luxury Avenue',
      address: '123 Luxury Avenue, Downtown District, NY 10001',
      phone: '+1 (234) 567-8901',
      hours: 'Mon-Sun: 11:00 AM - 11:00 PM',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070',
      coordinates: { lat: 40.7589, lng: -73.9851 },
      features: ['Private Dining', 'Valet Parking', 'Bar', 'Outdoor Seating'],
    },
    {
      id: 2,
      name: 'Uptown - Garden District',
      address: '456 Garden Boulevard, Uptown, NY 10002',
      phone: '+1 (234) 567-8902',
      hours: 'Mon-Sun: 11:00 AM - 11:00 PM',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070',
      coordinates: { lat: 40.7829, lng: -73.9654 },
      features: ['Garden Patio', 'Wine Cellar', 'Event Space'],
    },
    {
      id: 3,
      name: 'Waterfront - Marina Bay',
      address: '789 Marina Drive, Waterfront, NY 10003',
      phone: '+1 (234) 567-8903',
      hours: 'Mon-Sun: 11:00 AM - 12:00 AM',
      image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070',
      coordinates: { lat: 40.7069, lng: -74.0113 },
      features: ['Ocean View', 'Seafood Bar', 'Live Music'],
    },
    {
      id: 4,
      name: 'Historic - Old Town Square',
      address: '321 Heritage Street, Old Town, NY 10004',
      phone: '+1 (234) 567-8904',
      hours: 'Mon-Sun: 11:00 AM - 11:00 PM',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074',
      coordinates: { lat: 40.7282, lng: -73.9942 },
      features: ['Historic Building', 'Wine Pairing', 'Chef\'s Table'],
    },
  ]

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-white to-gold-50 dark:from-dark-950 dark:to-dark-900">
      <div className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-heading">Our Locations</h1>
          <p className="section-subheading">
            Visit any of our beautifully designed branches across the city
          </p>
        </motion.div>

        {/* Map Section - Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 rounded-lg overflow-hidden shadow-2xl"
        >
          <div className="bg-dark-200 dark:bg-dark-800 h-96 flex items-center justify-center">
            <div className="text-center">
              <FiMapPin className="w-16 h-16 text-gold-600 mx-auto mb-4" />
              <p className="text-dark-700 dark:text-dark-300 text-lg">
                Interactive Map Coming Soon
              </p>
              <p className="text-dark-500 dark:text-dark-400 text-sm mt-2">
                Scroll down to view all locations and get directions
              </p>
            </div>
          </div>
        </motion.div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="card overflow-hidden"
            >
              <div className="relative h-64">
                <Image
                  src={branch.image}
                  alt={branch.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-serif font-bold text-white mb-1">
                    {branch.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <FiMapPin className="w-5 h-5 text-gold-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-dark-700 dark:text-dark-200">{branch.address}</p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(branch.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold-600 hover:text-gold-700 text-sm font-medium inline-flex items-center mt-1"
                    >
                      <FiNavigation className="w-4 h-4 mr-1" />
                      Get Directions
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <FiPhone className="w-5 h-5 text-gold-600 flex-shrink-0" />
                  <a
                    href={`tel:${branch.phone}`}
                    className="text-dark-700 dark:text-dark-200 hover:text-gold-600"
                  >
                    {branch.phone}
                  </a>
                </div>

                <div className="flex items-center space-x-3">
                  <FiClock className="w-5 h-5 text-gold-600 flex-shrink-0" />
                  <p className="text-dark-700 dark:text-dark-200">{branch.hours}</p>
                </div>

                <div className="pt-4 border-t border-dark-200 dark:border-dark-700">
                  <p className="text-sm font-semibold text-dark-600 dark:text-dark-400 mb-2">
                    Features:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {branch.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs bg-gold-50 dark:bg-dark-800 text-gold-700 dark:text-gold-400 px-3 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <a href="/reservations" className="flex-1 btn-primary text-center text-sm py-2">
                    Reserve Table
                  </a>
                  <a href="/menu" className="flex-1 btn-outline text-center text-sm py-2">
                    View Menu
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center bg-gradient-to-r from-gold-50 to-gold-100 dark:from-dark-800 dark:to-dark-900 p-8 rounded-lg"
        >
          <h3 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-4">
            Can't decide which location to visit?
          </h3>
          <p className="text-dark-600 dark:text-dark-300 mb-6 max-w-2xl mx-auto">
            Each of our branches offers a unique dining experience while maintaining the same
            exceptional quality and service. Contact us and we'll help you choose the perfect
            location for your occasion.
          </p>
          <a href="/contact" className="btn-primary">
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  )
}
