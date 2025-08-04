import React from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Emily Johnson',
    role: 'CEO, TechCorp',
    text:
      '"SaaSify saved us countless hours building our landing page. The components are beautiful and easy to customize."',
    avatar:
      'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'Michael Lee',
    role: 'Product Manager, StartupX',
    text:
      '"Integrating animations and responsive layouts was a breeze. Our conversion rates improved!"',
    avatar:
      'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Sara Kim',
    role: 'Designer, Creatives Inc.',
    text:
      '"The Tailwind + Framer Motion combo makes styling and interactivity so seamless."',
    avatar:
      'https://randomuser.me/api/portraits/women/44.jpg',
  },
]

export default function Testimonials() {
  return (
    <motion.section
      id="testimonials"
      className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">What Our Customers Say</h2>
      <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-3">
        {testimonials.map(({ name, role, text, avatar }) => (
          <div
            key={name}
            className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center"
          >
            <img
              src={avatar}
              alt={`Avatar of ${name}`}
              className="w-20 h-20 rounded-full mb-4 object-cover"
              loading="lazy"
            />
            <p className="text-gray-700 italic mb-4">&ldquo;{text}&rdquo;</p>
            <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
            <p className="text-sm text-gray-500">{role}</p>
          </div>
        ))}
      </div>
    </motion.section>
  )
}