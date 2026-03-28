import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#2C1A12] text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div data-testid="footer-brand">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#C89B3C] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Shakti Sweets</h3>
                <p className="text-sm text-[#C89B3C]">Since 20+ Years</p>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed">
              Shamli's most trusted name for authentic Indian sweets. Tradition meets taste.
            </p>
          </div>

          {/* Quick Links */}
          <div data-testid="footer-links">
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/70 hover:text-[#C89B3C] transition-colors" data-testid="footer-link-home">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/70 hover:text-[#C89B3C] transition-colors" data-testid="footer-link-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-white/70 hover:text-[#C89B3C] transition-colors" data-testid="footer-link-products">
                  Our Sweets
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/70 hover:text-[#C89B3C] transition-colors" data-testid="footer-link-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div data-testid="footer-contact">
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#C89B3C] flex-shrink-0 mt-1" />
                <span className="text-white/70 text-sm">
                  Main Market, Shamli<br />
                  Shamli District, UP 247776
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#C89B3C]" />
                <a href="tel:+919999999999" className="text-white/70 hover:text-[#C89B3C] transition-colors text-sm" data-testid="footer-phone">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-[#C89B3C] flex-shrink-0 mt-1" />
                <span className="text-white/70 text-sm">
                  Mon - Sun: 8:00 AM - 10:00 PM
                </span>
              </li>
            </ul>
          </div>

          {/* Social & CTA */}
          <div data-testid="footer-social">
            <h4 className="text-lg font-bold mb-4">Connect With Us</h4>
            <div className="flex gap-3 mb-6">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C89B3C] transition-colors"
                data-testid="footer-facebook"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C89B3C] transition-colors"
                data-testid="footer-instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <a
              href="https://wa.me/919999999999?text=Hello%20Shakti%20Sweets"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] transition-colors shadow-lg text-sm"
              data-testid="footer-whatsapp-cta"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/50 text-sm" data-testid="footer-copyright">
            © {new Date().getFullYear()} Shakti Sweets. All rights reserved. | Made with love in Shamli 🧡
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;