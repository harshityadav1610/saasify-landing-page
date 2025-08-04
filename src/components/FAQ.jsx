import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'Is this landing page template free to use?',
    answer: 'Yes, this starter template is free to use and customize for your SaaS project.',
  },
  {
    question: 'Does it support dark mode?',
    answer: 'Dark mode is supported and can be enabled by toggling the theme manually.',
  },
  {
    question: 'Can I deploy this on Vercel?',
    answer: 'Absolutely! This React + Vite + Tailwind project is optimized for deployment on Vercel.',
  },
  {
    question: 'Which browsers are supported?',
    answer: 'Modern browsers like Chrome, Firefox, Edge, and Safari are fully supported.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      id="faq"
      className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map(({ question, answer }, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={question}
              className="border border-gray-200 dark:border-gray-700 rounded-lg"
              aria-expanded={isOpen}
            >
              <button
                onClick={() => toggleIndex(index)}
                className="flex justify-between w-full px-6 py-4 text-left text-gray-900 dark:text-white font-medium hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
                aria-controls={`faq-panel-${index}`}
                aria-expanded={isOpen}
              >
                <span>{question}</span>
                <span className="ml-4 flex-shrink-0">
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${index}`}
                    key="content"
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: 'auto' },
                      collapsed: { opacity: 0, height: 0 },
                    }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="px-6 pb-4 text-gray-700 dark:text-gray-300 overflow-hidden"
                  >
                    <p>{answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
