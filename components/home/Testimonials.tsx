'use client'

import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import Image from 'next/image'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      role: 'Food Critic',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200',
      rating: 5,
      text: 'Absolutely extraordinary! Every dish was a masterpiece. The attention to detail and flavor combinations are unmatched. Cafe Nine has raised the bar for fine dining.',
    },
    {
      id: 2,
      name: 'James Rodriguez',
      role: 'Business Executive',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200',
      rating: 5,
      text: 'The perfect venue for both business dinners and romantic evenings. Impeccable service, stunning ambiance, and cuisine that exceeds all expectations.',
    },
    {
      id: 3,
      name: 'Emma Chen',
      role: 'Travel Blogger',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200',
      rating: 5,
      text: 'I\'ve dined at restaurants around the world, and Cafe Nine stands among the very best. The wagyu beef was sublime, and the wine pairing was perfection.',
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
          <h2 className="section-heading">What Our Guests Say</h2>
          <p className="section-subheading">
            Hear from those who have experienced culinary excellence at Cafe Nine
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar
                    key={i}
                    className="w-5 h-5 text-gold-600 fill-current"
                  />
                ))}
              </div>

              <p className="text-dark-700 dark:text-dark-200 mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="flex items-center space-x-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-dark-900 dark:text-dark-50">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-dark-500 dark:text-dark-400">
                    {testimonial.role}
                  </p>
                </div>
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
          <div className="inline-flex items-center space-x-2 bg-gold-50 dark:bg-dark-800 px-6 py-3 rounded-full">
            <FiStar className="w-5 h-5 text-gold-600 fill-current" />
            <span className="font-semibold text-dark-900 dark:text-dark-50">
              4.9/5 Average Rating
            </span>
            <span className="text-dark-600 dark:text-dark-300">
              from 2,847+ reviews
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
