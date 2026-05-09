'use client';

import { useState } from 'react';
import { Header, Footer } from '@/app/components/main';
import { Container, Input, Button } from '@/app/components/support';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-black text-white py-16 md:py-24">
          <Container>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-300">
              We'd love to hear from you. Get in touch with our team.
            </p>
          </Container>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16 bg-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-black mb-8">Get In Touch</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="font-bold text-black mb-2">Email</h3>
                    <a href="mailto:info@ecommerce.com" className="text-gray-600 hover:text-black">
                      info@ecommerce.com
                    </a>
                  </div>

                  <div>
                    <h3 className="font-bold text-black mb-2">Phone</h3>
                    <a href="tel:+621234567890" className="text-gray-600 hover:text-black">
                      +62 123 456 789
                    </a>
                  </div>

                  <div>
                    <h3 className="font-bold text-black mb-2">Address</h3>
                    <p className="text-gray-600">
                      123 Fashion Street<br />
                      Jakarta 12345<br />
                      Indonesia
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-black mb-4">Business Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-black mb-8">Send us a Message</h2>

                <div className="space-y-6">
                  <Input
                    label="Name"
                    type="text"
                    placeholder="Your name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <Input
                    label="Email"
                    type="email"
                    placeholder="your@email.com"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <Input
                    label="Subject"
                    type="text"
                    placeholder="What is this about?"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />

                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Message</label>
                    <textarea
                      name="message"
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-black transition-colors"
                      required
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Send Message
                  </Button>
                </div>

                {isSubmitted && (
                  <div className="mt-6 p-4 bg-green-50 border-2 border-green-500 rounded">
                    <p className="text-green-700 font-semibold">
                      ● Thank you for your message! We'll get back to you soon.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </Container>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <Container>
            <h2 className="text-3xl font-bold text-black mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6 max-w-3xl">
              <details className="bg-white border-2 border-gray-300 rounded p-6 cursor-pointer">
                <summary className="font-bold text-black text-lg">
                  How long does shipping take?
                </summary>
                <p className="text-gray-700 mt-4">
                  Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business days.
                </p>
              </details>

              <details className="bg-white border-2 border-gray-300 rounded p-6 cursor-pointer">
                <summary className="font-bold text-black text-lg">What is your return policy?</summary>
                <p className="text-gray-700 mt-4">
                  We offer 30-day returns for unworn items in original condition. Contact us for more details.
                </p>
              </details>

              <details className="bg-white border-2 border-gray-300 rounded p-6 cursor-pointer">
                <summary className="font-bold text-black text-lg">Do you offer international shipping?</summary>
                <p className="text-gray-700 mt-4">
                  Yes, we ship to most countries. Shipping costs and delivery times vary by location.
                </p>
              </details>

              <details className="bg-white border-2 border-gray-300 rounded p-6 cursor-pointer">
                <summary className="font-bold text-black text-lg">How can I track my order?</summary>
                <p className="text-gray-700 mt-4">
                  You'll receive a tracking number via email once your order ships.
                </p>
              </details>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
