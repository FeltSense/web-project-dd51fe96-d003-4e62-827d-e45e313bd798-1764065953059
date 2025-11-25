'use client';

import { Flame, Users, TrendingUp, Shield } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Flame,
      title: "Rate & Discover",
      description: "Express your opinion on trending content and discover what's hot in real-time. Your votes shape the community's taste.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Users,
      title: "Social Connections",
      description: "Connect with like-minded users, build your profile, and engage with a vibrant community of trend-setters.",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: TrendingUp,
      title: "Trending Analytics",
      description: "Track what's gaining momentum with real-time analytics, popularity scores, and community-driven rankings.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Safe & Moderated",
      description: "Enjoy a respectful environment with AI-powered moderation and community guidelines that keep interactions positive.",
      gradient: "from-blue-500 to-indigo-500"
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-6">
            What Makes HotOrNot Different
          </h2>
          <p className="text-lg leading-relaxed text-gray-600">
            Join millions discovering and rating what's trending. Our platform combines social engagement with real-time insights to keep you connected to what matters.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-2xl bg-white shadow-lg border border-gray-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Icon with Gradient */}
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="font-normal leading-relaxed text-gray-600 mb-6">
                {service.description}
              </p>

              {/* Decorative Gradient Line */}
              <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${service.gradient} rounded-full transition-all duration-500`}></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-slate-700 hover:bg-slate-800 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}
