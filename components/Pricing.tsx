'use client';

import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg font-normal leading-relaxed text-gray-600">
            Join the HotOrNot revolution with our exclusive pre-order offer. 
            Be among the first to experience the future of social rating.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="rounded-2xl bg-white shadow-2xl border border-gray-100 p-8 md:p-10 relative overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            {/* Accent Badge */}
            <div className="absolute top-0 right-0 bg-emerald-500 text-white px-6 py-2 rounded-bl-2xl font-semibold text-sm">
              Limited Offer
            </div>

            {/* Plan Name */}
            <div className="mt-4 mb-8">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
                Founding Member
              </h3>
              <p className="text-gray-600 font-normal leading-relaxed">
                Get lifetime access at a special pre-order price
              </p>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900">
                  $29
                </span>
                <span className="text-gray-600 font-normal">one-time</span>
              </div>
              <p className="text-sm text-emerald-500 font-semibold mt-2">
                Regular price $99 after launch
              </p>
            </div>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-slate-700 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl mb-8"
            >
              Pre-Order Now - $29
            </button>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-gray-600 font-normal leading-relaxed">
                  Unlimited photo ratings and submissions
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-gray-600 font-normal leading-relaxed">
                  Advanced analytics and insights dashboard
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-gray-600 font-normal leading-relaxed">
                  Priority access to new features and updates
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-gray-600 font-normal leading-relaxed">
                  Exclusive founding member badge and profile flair
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-gray-600 font-normal leading-relaxed">
                  Ad-free experience forever
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-gray-600 font-normal leading-relaxed">
                  Dedicated customer support and community access
                </p>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="mt-8 pt-8 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">
                🔒 Secure payment powered by Stripe
              </p>
            </div>
          </div>

          {/* Money Back Guarantee */}
          <div className="text-center mt-8">
            <p className="text-gray-600 font-normal leading-relaxed">
              <span className="font-semibold text-gray-900">30-day money-back guarantee.</span> Not satisfied? Get a full refund, no questions asked.
            </p>
          </div>
        </div>

        {/* FAQ Teaser */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <p className="text-gray-600 font-normal leading-relaxed mb-4">
            Have questions about pricing or features?
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-800 font-semibold transition-colors duration-300"
          >
            Contact our team
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
