import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import Navigation from '../components/Navigation';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitSuccess(true);
      setFormData({ name: '', phone: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('Failed to send message. Please try WhatsApp instead.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center px-6 md:px-12 lg:px-24 pt-32 pb-16 bg-[#F5EFE6]" data-testid="contact-hero-section">
        <div className="max-w-7xl mx-auto w-full text-center">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C] mb-4" data-testid="contact-hero-label">
            Get In Touch
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-tight font-bold mb-6" data-testid="contact-hero-title">
            Contact Us
          </h1>
          <p className="text-xl text-[#5C4A42] max-w-3xl mx-auto leading-relaxed" data-testid="contact-hero-description">
            Visit our shop or reach out to us. We're here to serve you!
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-24 px-6 md:px-12 lg:px-24" data-testid="contact-main-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8" data-testid="contact-info">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="contact-info-title">
                  Visit Our Shop
                </h2>
                <p className="text-lg text-[#5C4A42] mb-8" data-testid="contact-info-description">
                  Come experience the authentic taste of tradition at our Shamli location.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-6">
                <div className="bg-[#F5EFE6] rounded-2xl p-6 flex gap-4" data-testid="contact-address-card">
                  <div className="w-12 h-12 bg-[#C89B3C] rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1" data-testid="contact-address-title">Address</h3>
                    <p className="text-[#5C4A42]" data-testid="contact-address-text">
                      Shakti Sweets<br />
                      Main Market, Shamli<br />
                      Shamli District, Uttar Pradesh 247776
                    </p>
                    <a
                      href="https://maps.google.com/?q=Shamli,Uttar+Pradesh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-[#C89B3C] font-semibold hover:underline"
                      data-testid="contact-get-directions-link"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] rounded-2xl p-6 flex gap-4" data-testid="contact-phone-card">
                  <div className="w-12 h-12 bg-[#C89B3C] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1" data-testid="contact-phone-title">Phone</h3>
                    <a
                      href="tel:+919999999999"
                      className="text-[#5C4A42] hover:text-[#C89B3C] transition-colors"
                      data-testid="contact-phone-link"
                    >
                      +91 99999 99999
                    </a>
                    <p className="text-sm text-[#5C4A42] mt-1">Call us for orders and inquiries</p>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] rounded-2xl p-6 flex gap-4" data-testid="contact-hours-card">
                  <div className="w-12 h-12 bg-[#C89B3C] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1" data-testid="contact-hours-title">Business Hours</h3>
                    <p className="text-[#5C4A42]" data-testid="contact-hours-text">
                      Monday - Sunday<br />
                      8:00 AM - 10:00 PM
                    </p>
                    <p className="text-sm text-[#5C4A42] mt-1">Open all days including festivals</p>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] rounded-2xl p-6 flex gap-4" data-testid="contact-whatsapp-card">
                  <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1" data-testid="contact-whatsapp-title">WhatsApp</h3>
                    <p className="text-[#5C4A42] mb-2">Quick orders and instant responses</p>
                    <a
                      href="https://wa.me/919999999999?text=Hello%20Shakti%20Sweets"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-6 py-2 bg-[#25D366] text-white rounded-full font-semibold hover:bg-[#20BA5A] transition-colors"
                      data-testid="contact-whatsapp-btn"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#F5EFE6] rounded-3xl p-8 lg:p-10" data-testid="contact-form-container">
              <h2 className="text-3xl font-bold mb-6" data-testid="contact-form-title">
                Send Us a Message
              </h2>
              <p className="text-[#5C4A42] mb-8" data-testid="contact-form-description">
                Have a question or special request? Fill out the form below and we'll get back to you soon.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2" data-testid="contact-form-name-label">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DCC8] focus:border-[#C89B3C] focus:outline-none bg-white transition-colors"
                    placeholder="Your full name"
                    data-testid="contact-form-name-input"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2" data-testid="contact-form-phone-label">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DCC8] focus:border-[#C89B3C] focus:outline-none bg-white transition-colors"
                    placeholder="Your phone number"
                    data-testid="contact-form-phone-input"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2" data-testid="contact-form-message-label">
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#E8DCC8] focus:border-[#C89B3C] focus:outline-none bg-white transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                    data-testid="contact-form-message-input"
                  />
                </div>

                {submitSuccess && (
                  <div className="bg-green-50 border-2 border-green-200 text-green-800 px-4 py-3 rounded-xl" data-testid="contact-form-success">
                    Thank you! We'll contact you soon.
                  </div>
                )}

                {submitError && (
                  <div className="bg-red-50 border-2 border-red-200 text-red-800 px-4 py-3 rounded-xl" data-testid="contact-form-error">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-8 py-4 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] disabled:bg-[#C89B3C]/50 disabled:cursor-not-allowed transition-colors shadow-lg"
                  data-testid="contact-form-submit-btn"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#F5EFE6]" data-testid="contact-map-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="contact-map-title">
              Find Us on Map
            </h2>
            <p className="text-lg text-[#5C4A42]" data-testid="contact-map-description">
              Located in the heart of Shamli, easily accessible from all parts of the city
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl" data-testid="contact-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55583.02842266952!2d77.2666!3d29.4500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390db0e9e9b9e9e9%3A0x9e9e9e9e9e9e9e9e!2sShamli%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shakti Sweets Location"
              data-testid="contact-map-iframe"
            />
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
};

export default Contact;