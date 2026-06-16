"use client";

import { useState } from "react";

export default function QuotationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Umrah",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMsg = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/923445863686?text=${whatsappMsg}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 bg-bg-soft">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Get Your Free Quote
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-base sm:text-lg">
            Fill out the form below and our team will get back to you within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 sm:p-10 space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-primary mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors text-primary placeholder:text-gray-400"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors text-primary placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-primary mb-2">
                Phone / WhatsApp
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+92 300 1234567"
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors text-primary placeholder:text-gray-400"
              />
            </div>
            <div>
              <label htmlFor="service" className="block text-sm font-semibold text-primary mb-2">
                Service Required
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors text-primary bg-white"
              >
                <option value="Umrah">Umrah</option>
                <option value="Hajj">Hajj</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your requirements..."
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors text-primary placeholder:text-gray-400 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-accent hover:bg-accent-light text-primary font-bold py-4 rounded-md text-lg transition-all duration-300 shadow-md hover:shadow-xl"
          >
            Submit Request
          </button>
        </form>
      </div>
    </section>
  );
}
