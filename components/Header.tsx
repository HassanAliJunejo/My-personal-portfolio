'use client'

import { useState } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md border-b border-gray-800 z-50">
      <nav className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-blue-500">
          Hassan Ali Junejo
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-gray-300 hover:text-blue-500 transition">About</a>
          <a href="#skills" className="text-gray-300 hover:text-blue-500 transition">Skills</a>
          <a href="#projects" className="text-gray-300 hover:text-blue-500 transition">Projects</a>
          <a href="#services" className="text-gray-300 hover:text-blue-500 transition">Services</a>
          <a href="#contact" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
            Hire Me
          </a>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-gray-800">
          <div className="px-6 py-4 space-y-4">
            <a href="#about" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-blue-500">About</a>
            <a href="#skills" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-blue-500">Skills</a>
            <a href="#projects" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-blue-500">Projects</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-blue-500">Services</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-center">
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
