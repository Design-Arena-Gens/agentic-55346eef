'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCalendar, FiClock, FiUsers, FiMapPin } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ReservationsPage() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    branch: '',
    name: '',
    email: '',
    phone: '',
    tablePreference: '',
    specialRequests: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate API call
    toast.loading('Processing reservation...')
    setTimeout(() => {
      toast.dismiss()
      toast.success('Reservation confirmed! Check your email for details.')
      setFormData({
        date: '',
        time: '',
        guests: '2',
        branch: '',
        name: '',
        email: '',
        phone: '',
        tablePreference: '',
        specialRequests: '',
      })
    }, 2000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const timeSlots = [
    '11:00 AM',
    '11:30 AM',
    '12:00 PM',
    '12:30 PM',
    '1:00 PM',
    '1:30 PM',
    '6:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
    '8:00 PM',
    '8:30 PM',
    '9:00 PM',
    '9:30 PM',
  ]

  const branches = [
    'Downtown - Luxury Avenue',
    'Uptown - Garden District',
    'Waterfront - Marina Bay',
    'Historic - Old Town Square',
  ]

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-white to-gold-50 dark:from-dark-950 dark:to-dark-900">
      <div className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-heading">Reserve Your Table</h1>
          <p className="section-subheading">
            Book your unforgettable dining experience at Cafe Nine
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-8 md:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                    <FiCalendar className="w-5 h-5 text-gold-600" />
                    <span>Select Date</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                    <FiClock className="w-5 h-5 text-gold-600" />
                    <span>Select Time</span>
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="input-field"
                  >
                    <option value="">Choose a time</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guests and Branch */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                    <FiUsers className="w-5 h-5 text-gold-600" />
                    <span>Number of Guests</span>
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="input-field"
                  >
                    {[...Array(12)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                    <FiMapPin className="w-5 h-5 text-gold-600" />
                    <span>Select Branch</span>
                  </label>
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                    className="input-field"
                  >
                    <option value="">Choose a location</option>
                    {branches.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+1 (234) 567-890"
                  className="input-field"
                />
              </div>

              {/* Preferences */}
              <div>
                <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                  Table Preference
                </label>
                <select
                  name="tablePreference"
                  value={formData.tablePreference}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">No preference</option>
                  <option value="window">Window seating</option>
                  <option value="outdoor">Outdoor patio</option>
                  <option value="private">Private dining room</option>
                  <option value="bar">Bar area</option>
                </select>
              </div>

              <div>
                <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                  Special Requests
                </label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  placeholder="Dietary restrictions, allergies, special occasions, etc."
                  rows={4}
                  className="input-field resize-none"
                />
              </div>

              <div className="bg-gold-50 dark:bg-dark-800 p-4 rounded-lg">
                <p className="text-sm text-dark-700 dark:text-dark-300">
                  <strong>Note:</strong> Reservations are held for 15 minutes past the booking time.
                  For parties of 8 or more, please contact us directly at{' '}
                  <a href="tel:+1234567890" className="text-gold-600 hover:underline">
                    +1 (234) 567-890
                  </a>
                </p>
              </div>

              <button type="submit" className="w-full btn-primary py-4 text-lg">
                Confirm Reservation
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-center"
          >
            <p className="text-dark-600 dark:text-dark-300">
              Need to modify or cancel? Contact us at{' '}
              <a href="mailto:reservations@cafenine.com" className="text-gold-600 hover:underline">
                reservations@cafenine.com
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
