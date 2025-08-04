import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} SaaSify. All rights reserved.</p>
        <div className="space-x-4 mt-4 md:mt-0">
          <a
            href="https://github.com/harshityadav1610"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            GitHub
          </a>
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  )
}