import React from 'react'
import { Sun, Server, ShieldCheck, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: <Sun className="w-8 h-8 text-primary" />,
    title: 'Dark & Light Mode',
    description: 'Automatically adapts to user preference for a seamless experience.',
  },
  {
    icon: <Server className="w-8 h-8 text-primary" />,
    title: 'Cloud Powered',
    description: 'Highly scalable and secure backend infrastructure for fast performance.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: 'Secure by Default',
    description: 'Built with modern security best practices and regular audits.',
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: 'Lightning Fast',
    description: 'Optimized assets and code to guarantee speedy load times.',
  },
]

export default function Features() {
  return (
    <motion.section
      id="features"
      className="py-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.2 }}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 40 },
      }}
    >
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
        Features
      </h2>
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map(({ icon, title, description }) => (
          <motion.div
            key={title}
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-sm flex flex-col items-center text-center transition-colors"
            variants={{
              visible: { opacity: 1, y: 0 },
              hidden: { opacity: 0, y: 40 },
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 10px 20px rgba(79, 70, 229, 0.25)',
            }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="mb-4">{icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
