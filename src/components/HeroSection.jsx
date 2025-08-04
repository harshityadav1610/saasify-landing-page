import React from 'react'
import { MousePointerClick, Code, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <motion.section
      id="hero"
      className="flex flex-col items-center text-center pt-20 pb-32 px-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white max-w-4xl leading-tight">
        Build your SaaS landing page in minutes,
        <br />
        not days.
      </h1>
      <p className="mt-6 text-lg max-w-2xl text-gray-600 dark:text-gray-400">
        Fully responsive, accessible, and dark mode ready with smooth animations powered by React, Tailwind CSS, and Framer Motion.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
        <a
          href="#pricing"
          className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-semibold rounded-md shadow-sm text-white bg-primary hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition"
        >
          Get Started
        </a>
        <a
          href="#features"
          className="inline-flex items-center justify-center px-8 py-3 border border-primary text-primary font-semibold rounded-md hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition"
        >
          Learn More
        </a>
      </div>

      <motion.div
        className="mt-16 flex flex-col sm:flex-row sm:space-x-12 space-y-8 sm:space-y-0 text-gray-700 dark:text-gray-300"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
      >
        <div className="flex flex-col items-center">
          <CheckCircle2 className="w-8 h-8 text-primary mb-2" />
          <span className="font-semibold">Easy Setup</span>
        </div>
        <div className="flex flex-col items-center">
          <Code className="w-8 h-8 text-primary mb-2" />
          <span className="font-semibold">Modern Tech Stack</span>
        </div>
        <div className="flex flex-col items-center">
          <MousePointerClick className="w-8 h-8 text-primary mb-2" />
          <span className="font-semibold">Intuitive UI</span>
        </div>
      </motion.div>
    </motion.section>
  )
}
