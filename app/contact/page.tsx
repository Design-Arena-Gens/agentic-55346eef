'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiMessageCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    toast.loading('Sending message...')
    setTimeout(() => {
      toast.dismiss()
      toast.success('Message sent! We\'ll get back to you soon.')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 2000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const faqs = [
    {
      question: 'What are your operating hours?',
      answer: 'We are open Monday through Sunday from 11:00 AM to 11:00 PM at all locations.',
    },
    {
      question: 'Do you accommodate dietary restrictions?',
      answer: 'Yes! We offer vegetarian, vegan, and gluten-free options. Please inform your server of any allergies or dietary requirements.',
    },
    {
      question: 'How far in advance should I make a reservation?',
      answer: 'We recommend booking at least 1-2 weeks in advance, especially for weekends and special occasions.',
    },
    {
      question: 'Do you offer private dining or event spaces?',
      answer: 'Yes, we have private dining rooms available at select locations. Contact us for availability and pricing.',
    },
    {
      question: 'Is there parking available?',
      answer: 'Most locations offer valet parking. Street parking and nearby garages are also available.',
    },
    {
      question: 'Can I order online for delivery?',
      answer: 'Yes! You can order through our website or major delivery platforms. Visit our menu page to get started.',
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
          <h1 className="section-heading">Contact Us</h1>
          <p className="section-subheading">
            We'd love to hear from you. Get in touch with our team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card p-6 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-100 dark:bg-gold-900 text-gold-600 dark:text-gold-400 rounded-full mb-4">
              <FiPhone className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-2">
              Call Us
            </h3>
            <a
              href="tel:+1234567890"
              className="text-gold-600 hover:text-gold-700 font-medium"
            >
              +1 (234) 567-890
            </a>
            <p className="text-sm text-dark-500 dark:text-dark-400 mt-2">
              Mon-Sun: 11:00 AM - 11:00 PM
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-6 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-100 dark:bg-gold-900 text-gold-600 dark:text-gold-400 rounded-full mb-4">
              <FiMail className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-2">
              Email Us
            </h3>
            <a
              href="mailto:info@cafenine.com"
              className="text-gold-600 hover:text-gold-700 font-medium"
            >
              info@cafenine.com
            </a>
            <p className="text-sm text-dark-500 dark:text-dark-400 mt-2">
              We'll respond within 24 hours
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-6 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-100 dark:bg-gold-900 text-gold-600 dark:text-gold-400 rounded-full mb-4">
              <FiMapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-2">
              Visit Us
            </h3>
            <p className="text-dark-600 dark:text-dark-300 text-sm">
              123 Luxury Avenue<br />Downtown District, NY 10001
            </p>
            <a href="/branches" className="text-gold-600 hover:text-gold-700 text-sm font-medium mt-2 inline-block">
              View All Locations
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="card p-8">
              <div className="flex items-center space-x-2 mb-6">
                <FiMessageCircle className="w-6 h-6 text-gold-600" />
                <h2 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50">
                  Send Us a Message
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                    Your Name *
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                      Email *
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

                  <div>
                    <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (234) 567-890"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="input-field"
                  >
                    <option value="">Select a subject</option>
                    <option value="reservation">Reservation Inquiry</option>
                    <option value="event">Private Event</option>
                    <option value="feedback">Feedback</option>
                    <option value="complaint">Complaint</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-dark-700 dark:text-dark-200 font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell us how we can help..."
                    className="input-field resize-none"
                  />
                </div>

                <button type="submit" className="w-full btn-primary flex items-center justify-center space-x-2">
                  <FiSend className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="card p-8">
              <h2 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-6">
                Frequently Asked Questions
              </h2>

              <div className="space-y-6" id="faq">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="border-b border-dark-200 dark:border-dark-700 pb-4 last:border-0"
                  >
                    <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-gold-50 dark:bg-dark-800 rounded-lg">
                <p className="text-sm text-dark-700 dark:text-dark-300">
                  <strong>Still have questions?</strong> Our customer support team is here to help.
                  Call us or fill out the contact form and we'll get back to you promptly.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Live Chat Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center bg-gradient-to-r from-gold-100 to-gold-50 dark:from-dark-800 dark:to-dark-900 p-8 rounded-lg"
        >
          <FiMessageCircle className="w-12 h-12 text-gold-600 mx-auto mb-4" />
          <h3 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-2">
            Need Immediate Assistance?
          </h3>
          <p className="text-dark-600 dark:text-dark-300 mb-4">
            Our live chat support will be available soon for instant help with your inquiries.
          </p>
          <p className="text-sm text-dark-500 dark:text-dark-400">
            In the meantime, please call us at{' '}
            <a href="tel:+1234567890" className="text-gold-600 hover:underline font-medium">
              +1 (234) 567-890
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
