'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiAward, FiHeart, FiTrendingUp } from 'react-icons/fi'

export default function AboutPage() {
  const values = [
    {
      icon: FiAward,
      title: 'Excellence',
      description: 'We strive for perfection in every dish, every service, every moment.',
    },
    {
      icon: FiHeart,
      title: 'Passion',
      description: 'Our love for culinary arts drives us to create unforgettable experiences.',
    },
    {
      icon: FiTrendingUp,
      title: 'Innovation',
      description: 'We blend traditional techniques with modern creativity and flair.',
    },
  ]

  const chefs = [
    {
      name: 'Chef Marcus Chen',
      role: 'Executive Chef & Founder',
      image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=400',
      bio: 'Michelin-starred chef with 20 years of experience in fine dining across Europe and Asia.',
    },
    {
      name: 'Chef Isabella Rodriguez',
      role: 'Head Pastry Chef',
      image: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?q=80&w=400',
      bio: 'Award-winning pastry chef known for innovative dessert creations and artistry.',
    },
    {
      name: 'Chef Thomas Laurent',
      role: 'Sous Chef',
      image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?q=80&w=400',
      bio: 'Classically trained in French cuisine with a passion for global flavors.',
    },
  ]

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070"
            alt="Restaurant interior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white container-custom"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">About Cafe Nine</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Where passion meets perfection in every culinary creation
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-dark-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="section-heading text-left">Our Story</h2>
              <div className="space-y-4 text-dark-600 dark:text-dark-300 leading-relaxed">
                <p>
                  Founded in 2010, Cafe Nine began as a dream to create a dining destination that
                  celebrates the finest ingredients and culinary techniques from around the world.
                  Our name reflects our commitment to perfection—striving for that perfect nine
                  out of nine experience with every guest.
                </p>
                <p>
                  Executive Chef Marcus Chen, after training in Michelin-starred kitchens across
                  Europe and Asia, returned home with a vision: to create a restaurant that honors
                  traditional fine dining while embracing global influences and modern innovation.
                </p>
                <p>
                  Today, Cafe Nine has grown to four locations, each offering the same unwavering
                  commitment to quality, service, and culinary excellence. We source the finest
                  seasonal ingredients, work with local farmers and artisans, and craft every dish
                  with meticulous attention to detail.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070"
                alt="Fine dining"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gold-50 to-white dark:from-dark-800 dark:to-dark-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-heading">Our Core Values</h2>
            <p className="section-subheading">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gold-600 text-white rounded-full mb-6">
                  <value.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-4">
                  {value.title}
                </h3>
                <p className="text-dark-600 dark:text-dark-300">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Team Section */}
      <section className="py-20 bg-white dark:bg-dark-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-heading">Meet Our Chefs</h2>
            <p className="section-subheading">
              World-class culinary artists dedicated to your experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefs.map((chef, index) => (
              <motion.div
                key={chef.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden">
                  <Image src={chef.image} alt={chef.name} fill className="object-cover" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-2">
                  {chef.name}
                </h3>
                <p className="text-gold-600 font-semibold mb-4">{chef.role}</p>
                <p className="text-dark-600 dark:text-dark-300 px-4">{chef.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="py-20 bg-gradient-to-br from-gold-50 to-white dark:from-dark-800 dark:to-dark-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="section-heading">Our Commitment to Quality</h2>
            <div className="space-y-6 text-dark-600 dark:text-dark-300 text-lg leading-relaxed">
              <p>
                At Cafe Nine, we believe that exceptional dining begins with exceptional
                ingredients. We partner with local farmers, sustainable fisheries, and artisan
                producers who share our commitment to quality and environmental responsibility.
              </p>
              <p>
                Every ingredient is carefully selected, every technique is precisely executed, and
                every plate is a work of art. Our seasonal menus reflect the best of what nature
                offers, showcasing flavors at their peak freshness.
              </p>
              <p>
                From the moment you step through our doors to the final bite of dessert, we are
                dedicated to creating an unforgettable dining experience that exceeds your highest
                expectations.
              </p>
            </div>
            <div className="mt-12">
              <a href="/menu" className="btn-primary mr-4">
                Explore Our Menu
              </a>
              <a href="/reservations" className="btn-outline">
                Reserve Your Table
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
