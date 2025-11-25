import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const navigation = {
    platform: [
      { name: 'How It Works', href: '#services' },
      { name: 'Features', href: '#services' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Community', href: '#testimonials' }
    ],
    company: [
      { name: 'About Us', href: '#contact' },
      { name: 'Careers', href: '#contact' },
      { name: 'Press', href: '#contact' },
      { name: 'Contact', href: '#contact' }
    ],
    resources: [
      { name: 'Blog', href: '#contact' },
      { name: 'Help Center', href: '#contact' },
      { name: 'Safety Tips', href: '#contact' },
      { name: 'Community Guidelines', href: '#contact' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#contact' },
      { name: 'Terms of Service', href: '#contact' },
      { name: 'Cookie Policy', href: '#contact' },
      { name: 'GDPR', href: '#contact' }
    ]
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#contact' },
    { name: 'Twitter', icon: Twitter, href: '#contact' },
    { name: 'Instagram', icon: Instagram, href: '#contact' },
    { name: 'LinkedIn', icon: Linkedin, href: '#contact' },
    { name: 'YouTube', icon: Youtube, href: '#contact' }
  ];

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">
          {/* Brand Column - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block group">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-slate-700 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">H</span>
                </div>
                <span className="text-2xl font-bold tracking-tight">HotOrNot</span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
              The ultimate social platform where authenticity meets community. Rate, connect, and discover what's trending in real-time.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-gray-400 hover:text-emerald-500 transition-colors duration-300">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:hello@hotornot.com" className="text-sm">hello@hotornot.com</a>
              </div>
              <div className="flex items-center gap-3 text-gray-400 hover:text-emerald-500 transition-colors duration-300">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-sm">+1 (234) 567-890</a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">San Francisco, CA</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-emerald-500 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/50"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 tracking-tight">Platform</h3>
            <ul className="space-y-4">
              {navigation.platform.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-emerald-500 transition-colors duration-300 text-sm inline-block hover:translate-x-1 transform"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 tracking-tight">Company</h3>
            <ul className="space-y-4">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-emerald-500 transition-colors duration-300 text-sm inline-block hover:translate-x-1 transform"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 tracking-tight">Resources</h3>
            <ul className="space-y-4">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-emerald-500 transition-colors duration-300 text-sm inline-block hover:translate-x-1 transform"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 tracking-tight">Legal</h3>
            <ul className="space-y-4">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-emerald-500 transition-colors duration-300 text-sm inline-block hover:translate-x-1 transform"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold tracking-tight mb-3">Stay in the loop</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Get the latest updates, trends, and exclusive content delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
              />
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-emerald-500/30 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} HotOrNot. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#contact" className="text-gray-400 hover:text-emerald-500 transition-colors duration-300 text-sm">
                Accessibility
              </a>
              <a href="#contact" className="text-gray-400 hover:text-emerald-500 transition-colors duration-300 text-sm">
                Sitemap
              </a>
              <a href="#contact" className="text-gray-400 hover:text-emerald-500 transition-colors duration-300 text-sm">
                Trust & Safety
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
