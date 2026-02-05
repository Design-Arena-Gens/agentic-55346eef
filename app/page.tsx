'use client'

import { motion } from 'framer-motion'
import Hero from '@/components/home/Hero'
import FeaturedDishes from '@/components/home/FeaturedDishes'
import Testimonials from '@/components/home/Testimonials'
import QuickActions from '@/components/home/QuickActions'
import ChefRecommendations from '@/components/home/ChefRecommendations'

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <QuickActions />
      <FeaturedDishes />
      <ChefRecommendations />
      <Testimonials />

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-gradient-to-br from-gold-50 to-gold-100 dark:from-dark-900 dark:to-dark-800"
      >
        <div className="container-custom text-center">
          <h2 className="section-heading">Ready to Experience Excellence?</h2>
          <p className="section-subheading max-w-2xl mx-auto">
            Book your table now and indulge in an unforgettable dining experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a href="/reservations" className="btn-primary">
              Make a Reservation
            </a>
            <a href="/menu" className="btn-outline">
              View Our Menu
            </a>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
