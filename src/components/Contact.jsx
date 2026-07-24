import React from 'react'
import { MessageCircle, Mail, Send } from 'lucide-react'

const Contact = () => {
  const whatsappNumber = '15551234567'
  const whatsappMessage = encodeURIComponent('Hello! I would like to make a reservation at La Bella Cucina.')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  const handleEmailSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
  }

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Reserve your table or ask us anything
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-500 hover:bg-green-600 text-white p-6 rounded-2xl transition-all shadow-lg hover:shadow-xl group"
            >
              <div className="p-4 bg-white/20 rounded-xl">
                <MessageCircle className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold mb-1">
                  Chat on WhatsApp
                </h3>
                <p className="text-green-100">
                  Get instant responses for reservations
                </p>
              </div>
              <Send className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="mailto:info@labellacucina.com"
              className="flex items-center gap-4 bg-primary hover:bg-amber-700 text-white p-6 rounded-2xl transition-all shadow-lg hover:shadow-xl group"
            >
              <div className="p-4 bg-white/20 rounded-xl">
                <Mail className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold mb-1">
                  Email Us
                </h3>
                <p className="text-amber-100">
                  info@labellacucina.com
                </p>
              </div>
              <Send className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <form onSubmit={handleEmailSubmit} className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your reservation or inquiry..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-4 rounded-xl font-semibold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400">
            © 2024 La Bella Cucina. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
