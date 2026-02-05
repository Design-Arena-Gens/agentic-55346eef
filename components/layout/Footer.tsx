'use client'

import Link from 'next/link'
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 text-dark-100">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-gold-500 mb-4">Cafe Nine</h3>
            <p className="text-dark-300 mb-4">
              Experience exquisite fine dining with globally inspired cuisine crafted by world-class chefs.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-500 transition-colors"
                aria-label="Facebook"
              >
                <FiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-500 transition-colors"
                aria-label="Instagram"
              >
                <FiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-500 transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-500">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/menu" className="hover:text-gold-500 transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/reservations" className="hover:text-gold-500 transition-colors">
                  Reservations
                </Link>
              </li>
              <li>
                <Link href="/branches" className="hover:text-gold-500 transition-colors">
                  Our Locations
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-500">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/profile" className="hover:text-gold-500 transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/profile/orders" className="hover:text-gold-500 transition-colors">
                  Order History
                </Link>
              </li>
              <li>
                <Link href="/contact#faq" className="hover:text-gold-500 transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-gold-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-gold-500 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-500">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FiMapPin className="w-5 h-5 text-gold-500 mt-1 flex-shrink-0" />
                <span className="text-dark-300">123 Luxury Avenue, Downtown District</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-dark-300 hover:text-gold-500">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <a href="mailto:info@cafenine.com" className="text-dark-300 hover:text-gold-500">
                  info@cafenine.com
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm text-dark-400">Open Daily</p>
              <p className="text-dark-300">11:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-700 mt-8 pt-8 text-center">
          <p className="text-dark-400">
            &copy; {currentYear} Cafe Nine. All rights reserved. Crafted with passion for excellence.
          </p>
        </div>
      </div>
    </footer>
  )
}
