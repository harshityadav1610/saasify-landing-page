import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-gray-300 dark:text-gray-400 py-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} SaaSify. All rights reserved.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a
            href="https://github.com/harshityadav1610"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white dark:hover:text-gray-200 transition-colors"
          >
            GitHub
          </a>
          <a
            href="#"
            className="hover:text-white dark:hover:text-gray-200 transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-white dark:hover:text-gray-200 transition-colors"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
