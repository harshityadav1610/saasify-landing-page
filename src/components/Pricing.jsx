import React from 'react'
import { motion } from 'framer-motion'

const pricingPlans = [
  {
    name: 'Starter',
    price: '$19',
    features: ['1 Project', 'Basic Support', 'All Core Features'],
  },
  {
    name: 'Pro',
    price: '$49',
    features: ['10 Projects', 'Priority Support', 'Advanced Analytics'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Contact Us',
    features: ['Unlimited Projects', 'Dedicated Support', 'Custom Integrations'],
  },
]

export default function Pricing() {
  return (
    <motion.section
      id="pricing"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
        Pricing Plans
      </h2>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row gap-8 justify-center">
        {pricingPlans.map(({ name, price, features, popular }) => (
          <div
            key={name}
            className={`flex flex-col rounded-xl shadow-md p-8 bg-white dark:bg-gray-800 border ${
              popular ? 'border-primary scale-105' : 'border-transparent'
            } transform transition-all duration-300`}
          >
            {popular && (
              <span className="self-center mb-4 bg-primary text-white text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full">
                Most Popular
              </span>
            )}
            <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4">{name}</h3>
            <p className="text-4xl font-bold text-primary mb-6">{price}</p>
            <ul className="mb-8 space-y-3 text-gray-700 dark:text-gray-300 flex-1">
              {features.map((feature) => (
                <li key={feature} className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2 text-primary flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-3 rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                popular
                  ? 'bg-primary text-white hover:bg-indigo-700'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
              } transition`}
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
