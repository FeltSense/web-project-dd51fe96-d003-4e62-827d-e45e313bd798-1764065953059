'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      {/* Background Video Effect - Static Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1920&q=80"
          alt="Social connection background"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-transparent to-emerald-500/20"></div>
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-700/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 md:py-40">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-gray-100">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-semibold text-gray-900">
              The Most Engaging Social Platform
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-tight">
            Rate. Connect. <br />
            <span className="bg-gradient-to-r from-slate-700 via-slate-800 to-emerald-500 bg-clip-text text-transparent">
              Discover What's Hot
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl font-normal leading-relaxed text-gray-600 max-w-3xl mx-auto">
            Join millions discovering connections through authentic ratings. 
            Share your photos, get real feedback, and find people who truly stand out.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="#contact"
              className="bg-slate-700 hover:bg-slate-800 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto text-center"
            >
              Get Started Free
            </Link>
            <Link
              href="#services"
              className="border-2 border-slate-700 text-slate-700 hover:bg-slate-700 hover:text-white rounded-xl px-8 py-4 transition-all duration-300 font-semibold w-full sm:w-auto text-center bg-white/80 backdrop-blur-sm"
            >
              Learn More
            </Link>
          </div>

          {/* Social Proof */}
          <div className="pt-12 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-4xl font-bold tracking-tight text-gray-900">10M+</div>
              <div className="text-sm font-medium text-gray-600 mt-1">Active Users</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-4xl font-bold tracking-tight text-gray-900">50M+</div>
              <div className="text-sm font-medium text-gray-600 mt-1">Ratings Given</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-4xl font-bold tracking-tight text-gray-900">4.8★</div>
              <div className="text-sm font-medium text-gray-600 mt-1">App Store Rating</div>
            </div>
          </div>

          {/* Feature Images Preview */}
          <div className="pt-16 relative">
            <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
              <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80"
                  alt="User profile"
                  width={400}
                  height={500}
                  className="object-cover w-full h-48 md:h-64"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 border-4 border-white mt-8">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
                  alt="User profile"
                  width={400}
                  height={500}
                  className="object-cover w-full h-48 md:h-64"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                  alt="User profile"
                  width={400}
                  height={500}
                  className="object-cover w-full h-48 md:h-64"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center space-y-2 animate-bounce">
          <span className="text-sm font-medium text-gray-600">Scroll to explore</span>
          <svg
            className="w-6 h-6 text-slate-700"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  )
}
