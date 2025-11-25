'use client';

import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Content Creator",
      avatar: "https://i.pravatar.cc/150?img=47",
      content: "HotOrNot completely transformed how I engage with my audience. The instant feedback and authentic interactions helped me grow my following by 300% in just 3 months. It's the most genuine social platform I've used.",
      rating: 5
    },
    {
      name: "Marcus Chen",
      role: "Digital Marketer",
      avatar: "https://i.pravatar.cc/150?img=12",
      content: "The community on HotOrNot is incredibly supportive and real. No fake engagement, just honest opinions that help you improve. It's refreshing to be on a platform that values authenticity over algorithms.",
      rating: 5
    },
    {
      name: "Emma Rodriguez",
      role: "Lifestyle Influencer",
      avatar: "https://i.pravatar.cc/150?img=45",
      content: "I've tried every social media platform out there, but HotOrNot stands out for its simplicity and effectiveness. The feedback I get here is constructive and helps me create better content every single day.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            Loved by Creators Worldwide
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Join thousands of users who have transformed their social media presence with HotOrNot
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white shadow-lg border border-gray-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-emerald-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-8 font-normal">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-slate-100">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
