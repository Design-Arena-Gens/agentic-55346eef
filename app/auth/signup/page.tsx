'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiMail, FiLock, FiUser, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function SignUpPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    toast.loading('Creating account...')
    setTimeout(() => {
      toast.dismiss()
      toast.success('Account created successfully!')
      router.push('/')
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gold-50 to-white dark:from-dark-950 dark:to-dark-900 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-dark-900 dark:text-dark-50 mb-2">
            Create Account
          </h1>
          <p className="text-dark-600 dark:text-dark-300">
            Join Cafe Nine and start your culinary journey
          </p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                <FiUser className="w-5 h-5 text-gold-600" />
                <span>Full Name</span>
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
              <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                <FiMail className="w-5 h-5 text-gold-600" />
                <span>Email Address</span>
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
              <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                <FiPhone className="w-5 h-5 text-gold-600" />
                <span>Phone Number</span>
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

            <div>
              <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                <FiLock className="w-5 h-5 text-gold-600" />
                <span>Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="input-field pr-12"
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-dark-400 hover:text-dark-600"
                >
                  {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="flex items-center space-x-2 text-dark-700 dark:text-dark-200 font-medium mb-2">
                <FiLock className="w-5 h-5 text-gold-600" />
                <span>Confirm Password</span>
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="input-field"
                minLength={8}
              />
            </div>

            <div>
              <label className="flex items-start space-x-2 cursor-pointer">
                <input type="checkbox" required className="mt-1 rounded" />
                <span className="text-sm text-dark-600 dark:text-dark-300">
                  I agree to the{' '}
                  <Link href="/terms" className="text-gold-600 hover:underline">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-gold-600 hover:underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </div>

            <button type="submit" className="w-full btn-primary py-3">
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-dark-600 dark:text-dark-300">
              Already have an account?{' '}
              <Link href="/auth/signin" className="text-gold-600 hover:text-gold-700 font-medium">
                Sign in
              </Link>
            </p>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-dark-300 dark:border-dark-600" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white dark:bg-dark-800 text-dark-500 dark:text-dark-400">
                Or sign up with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="btn-outline text-sm py-2">Google</button>
            <button className="btn-outline text-sm py-2">Facebook</button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
