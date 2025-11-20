import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Reviews from './components/Reviews'
import Gallery from './components/Gallery'
import Contact from './components/Contact'

export default function App(){
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Hero />
      <main>
        <About />
        <Services />
        <Reviews />
        <Gallery />
        <Contact />
      </main>
      <footer className="bg-gray-900 text-gray-200 py-6 text-center">
        © {new Date().getFullYear()} Алишер Каримов
      </footer>
    </div>
  )
}
