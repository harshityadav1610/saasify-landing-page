import React from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Emily Johnson',
    role: 'CEO, TechCorp',
    text:
      'SaaSify saved us countless hours building our landing page. The components are beautiful and easy to customize.',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'Michael Lee',
    role: 'Product Manager, StartupX',
    text:
      'Integrating animations and responsive layouts was a breeze. Our conversion rates improved!',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Sara Kim',
    role: 'Designer, Creatives Inc.',
    text:
      'The Tailwind + Framer Motion combo makes styling and interactivity so seamless.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
]

export default function Testimonials() {
  return (
    <motion.section
      id="testimonials"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
        What Our Customers Say
      </h2>
      <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-3 max-w-6xl mx-auto px-4 sm:px-6">
        {testimonials.map(({ name, role, text, avatar }) => (
          <div
            key={name}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md flex flex-col items-center text-center transition-colors"
          >
            <img
              src={avatar}
              alt={`Avatar of ${name}`}
              className="w-20 h-20 rounded-full mb-4 object-cover border-2 border-primary"
              loading="lazy"
            />
            <p className="text-gray-700 dark:text-gray-300 italic mb-4">
              &ldquo;{text}&rdquo;
            </p>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
