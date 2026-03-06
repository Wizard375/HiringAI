"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-black mb-4">
            Contact <span className="text-primary italic">Us</span>
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions about Hiring Bazaar AI? Our team is here to help you
            discover the best candidates faster with AI-powered recruitment.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white border border-gray-100 shadow-lg rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-6 text-black">
              Send us a message
            </h2>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              />

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <Mail size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-black">Email</h3>
                <p className="text-gray-600">support@hiringbazaar.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <Phone size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-black">Phone</h3>
                <p className="text-gray-600">+91 93194 79654</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <MapPin size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-black">Office</h3>
                <p className="text-gray-600">
                  Noida Sector 62, Uttar Pradesh, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
