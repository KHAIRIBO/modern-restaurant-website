import React from 'react'
import { ArrowRight, Star } from 'lucide-react'

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 pt-16">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Star className="w-5 h-5 text-primary fill-primary" />
          <Star className="w-5 h-5 text-primary fill-primary" />
          <Star className="w-5 h-5 text-primary fill-primary" />
          <Star className="w-5 h-5 text-primary fill-primary" />
          <Star className="w-5 h-5 text-primary fill-primary" />
          <span className="ml-2 text-gray-600 font-medium">5-Star Rated Restaurant</span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Experience Authentic
          <span className="text-primary block mt-2">Italian Cuisine</span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Indulge in handcrafted pasta, wood-fired pizzas, and exquisite wines in an elegant atmosphere. 
          Where every meal tells a story of tradition and passion.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#menu"
            className="group bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            View Our Menu
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl border border-gray-200"
          >
            Reserve a Table
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div>
            <div className="text-3xl font-bold text-primary">15+</div>
            <div className="text-gray-600 text-sm">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">50+</div>
            <div className="text-gray-600 text-sm">Signature Dishes</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">10K+</div>
            <div className="text-gray-600 text-sm">Happy Customers</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
