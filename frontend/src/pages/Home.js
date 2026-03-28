import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MapPin, Star } from 'lucide-react';
import Navigation from '../components/Navigation';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';
import axios from 'axios';

gsap.registerPlugin(ScrollTrigger);

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const heroRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [festiveOffers, setFestiveOffers] = useState([]);

  useEffect(() => {
    // Hero animation
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
      });
      
      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
      });
      
      gsap.from('.hero-cta', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.6,
        stagger: 0.2,
        ease: 'power3.out'
      });

      gsap.from('.hero-image', {
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        delay: 0.4,
        ease: 'power3.out'
      });
    }, heroRef);

    // Scroll-triggered animations
    gsap.utils.toArray('.fade-up').forEach((element) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: 'power3.out'
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Fetch data
    const fetchData = async () => {
      try {
        const [productsRes, testimonialsRes, offersRes] = await Promise.all([
          axios.get(`${API}/products`),
          axios.get(`${API}/testimonials`),
          axios.get(`${API}/festive-offers`)
        ]);
        setProducts(productsRes.data.slice(0, 6));
        setTestimonials(testimonialsRes.data);
        setFestiveOffers(offersRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div ref={heroRef} className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-24 pt-24 pb-16" data-testid="hero-section">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C] hero-subtitle" data-testid="hero-label">
                  20+ Years of Sweet Tradition
                </p>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-tight font-bold hero-title" data-testid="hero-title">
                  Shakti Sweets
                </h1>
                <p className="text-xl sm:text-2xl text-[#5C4A42] leading-relaxed hero-subtitle" data-testid="hero-description">
                  Shamli's most trusted name for authentic Indian sweets. Where tradition meets taste.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://maps.google.com/?q=Shamli,Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-cta inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] shadow-lg"
                  data-testid="get-directions-btn"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </a>
                <a
                  href="https://wa.me/919999999999?text=Hello%20Shakti%20Sweets%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-cta inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-[#C89B3C] border-2 border-[#C89B3C] rounded-full font-semibold hover:bg-[#C89B3C] hover:text-white"
                  data-testid="whatsapp-cta-btn"
                >
                  <Phone className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>
            
            {/* Right Image */}
            <div className="hero-image relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/5c0df1ec-2082-4c18-a992-fbbee428baf0/images/b78b0eced41c6bdbab86f1709a37dd2990af620a612a81e13cc008a140ae1196.png"
                  alt="Traditional Indian Sweets Thali"
                  className="w-full h-auto object-cover"
                  data-testid="hero-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/20 to-transparent" />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#C89B3C]/10 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Today's Special Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F5EFE6]" data-testid="todays-special-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-up">
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C] mb-4" data-testid="special-label">
              Fresh Today
            </p>
            <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold mb-6" data-testid="special-title">
              Today's Special
            </h2>
            <p className="text-lg text-[#5C4A42] max-w-2xl mx-auto" data-testid="special-description">
              Freshly prepared with premium ingredients, just for you
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="fade-up image-hover-scale rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://static.prod-images.emergentagent.com/jobs/5c0df1ec-2082-4c18-a992-fbbee428baf0/images/f9b208839a57b78efcb459f8c402aaa135319bd3ce0dadfe2b8fa4bd4107edc6.png"
                alt="Premium Sweets Box"
                className="w-full h-full object-cover"
                data-testid="special-image"
              />
            </div>
            <div className="fade-up space-y-6">
              <h3 className="text-3xl sm:text-4xl font-bold" data-testid="special-product-name">
                Premium Gift Box
              </h3>
              <p className="text-lg text-[#5C4A42] leading-relaxed" data-testid="special-product-description">
                An exquisite collection of our finest sweets, beautifully packaged for your special moments. Perfect for gifting on festivals, weddings, and celebrations.
              </p>
              <div className="space-y-3">
                <p className="flex items-center gap-2 text-[#2C1A12]">
                  <span className="w-2 h-2 bg-[#C89B3C] rounded-full" />
                  Assorted Premium Sweets
                </p>
                <p className="flex items-center gap-2 text-[#2C1A12]">
                  <span className="w-2 h-2 bg-[#C89B3C] rounded-full" />
                  Elegant Gift Packaging
                </p>
                <p className="flex items-center gap-2 text-[#2C1A12]">
                  <span className="w-2 h-2 bg-[#C89B3C] rounded-full" />
                  Made Fresh Daily
                </p>
              </div>
              <a
                href="https://wa.me/919999999999?text=I%20am%20interested%20in%20the%20Premium%20Gift%20Box"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] shadow-lg"
                data-testid="order-special-btn"
              >
                Order Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="about-preview-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Images */}
            <div className="fade-up relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/5c0df1ec-2082-4c18-a992-fbbee428baf0/images/22fe016cc98658300df39cc31ac9c94f817dd9080326d47e7e7fdcb4a98ef583.png"
                  alt="Shakti Sweets Shop Interior"
                  className="w-full h-[500px] object-cover"
                  data-testid="about-image"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-[#C89B3C]/10 rounded-full blur-3xl -z-10" />
            </div>
            
            {/* Content */}
            <div className="fade-up space-y-6">
              <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C]" data-testid="about-label">
                Our Legacy
              </p>
              <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold" data-testid="about-title">
                20+ Years of Sweet Tradition
              </h2>
              <p className="text-lg text-[#5C4A42] leading-relaxed" data-testid="about-description">
                Since decades, Shakti Sweets has been serving the finest quality traditional Indian sweets to the people of Shamli. Our commitment to authentic taste, premium ingredients, and time-honored recipes has made us the most trusted name in the region.
              </p>
              <p className="text-lg text-[#5C4A42] leading-relaxed">
                Every sweet is crafted with care, using pure ghee and the finest ingredients. Our master halwais bring generations of expertise to create sweets that remind you of home and tradition.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] shadow-lg"
                data-testid="learn-more-btn"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F5EFE6]" data-testid="products-preview-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-up">
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C] mb-4" data-testid="products-label">
              Our Menu
            </p>
            <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold mb-6" data-testid="products-title">
              Popular Sweets
            </h2>
            <p className="text-lg text-[#5C4A42] max-w-2xl mx-auto" data-testid="products-description">
              Explore our delicious range of traditional Indian sweets
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-12">
            {products.slice(0, 6).map((product, index) => (
              <div
                key={product.id}
                className={`fade-up product-card bg-white rounded-2xl lg:rounded-3xl overflow-hidden shadow-lg group ${
                  index === 0 ? 'col-span-2 row-span-2' : ''
                }`}
                data-testid={`product-card-${index}`}
              >
                <div className="image-hover-scale relative h-full">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className={`w-full object-cover ${
                      index === 0 ? 'h-full' : 'h-48 lg:h-64'
                    }`}
                    data-testid={`product-image-${index}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6">
                    <p className="text-xs tracking-[0.15em] uppercase font-bold text-[#C89B3C] mb-1" data-testid={`product-category-${index}`}>
                      {product.category}
                    </p>
                    <h3 className={`font-bold text-white ${
                      index === 0 ? 'text-2xl lg:text-3xl' : 'text-lg lg:text-xl'
                    }`} data-testid={`product-name-${index}`}>
                      {product.name}
                    </h3>
                    {index === 0 && (
                      <p className="text-sm text-white/90 mt-2" data-testid={`product-description-${index}`}>
                        {product.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center fade-up">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] shadow-lg"
              data-testid="view-all-products-btn"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Festive Offers Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#6A040F] text-white" data-testid="festive-offers-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-up">
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C] mb-4" data-testid="festive-label">
              Special Occasions
            </p>
            <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold mb-6" data-testid="festive-title">
              Festival Offers
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto" data-testid="festive-description">
              Celebrate every occasion with our special gift collections
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {festiveOffers.map((offer, index) => (
              <div
                key={offer.id}
                className="fade-up bg-white/10 backdrop-blur-sm rounded-2xl lg:rounded-3xl overflow-hidden border-2 border-[#C89B3C]/30 hover:border-[#C89B3C] transition-all group"
                data-testid={`festive-card-${index}`}
              >
                <div className="image-hover-scale">
                  <img
                    src={offer.image_url}
                    alt={offer.title}
                    className="w-full h-64 object-cover"
                    data-testid={`festive-image-${index}`}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3" data-testid={`festive-title-${index}`}>
                    {offer.title}
                  </h3>
                  <p className="text-white/80 mb-4" data-testid={`festive-description-${index}`}>
                    {offer.description}
                  </p>
                  <a
                    href={`https://wa.me/919999999999?text=I%20am%20interested%20in%20${encodeURIComponent(offer.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] shadow-lg"
                    data-testid={`festive-cta-${index}`}
                  >
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-up">
            <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C] mb-4" data-testid="testimonials-label">
              Customer Love
            </p>
            <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold mb-6" data-testid="testimonials-title">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="fade-up bg-[#F5EFE6] rounded-2xl lg:rounded-3xl p-8 shadow-lg"
                data-testid={`testimonial-card-${index}`}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C89B3C] text-[#C89B3C]" data-testid={`testimonial-star-${index}-${i}`} />
                  ))}
                </div>
                <p className="text-lg text-[#2C1A12] mb-6 leading-relaxed" data-testid={`testimonial-message-${index}`}>
                  "{testimonial.message}"
                </p>
                <p className="font-semibold text-[#C89B3C]" data-testid={`testimonial-name-${index}`}>
                  {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F5EFE6]" data-testid="cta-section">
        <div className="max-w-4xl mx-auto text-center fade-up">
          <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold mb-6" data-testid="cta-title">
            Visit Us Today
          </h2>
          <p className="text-xl text-[#5C4A42] mb-8 leading-relaxed" data-testid="cta-description">
            Experience the authentic taste of tradition. We're open daily and ready to serve you the finest sweets in Shamli.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://maps.google.com/?q=Shamli,Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] shadow-lg"
              data-testid="cta-directions-btn"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-[#C89B3C] border-2 border-[#C89B3C] rounded-full font-semibold hover:bg-[#C89B3C] hover:text-white"
              data-testid="cta-contact-btn"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
};

export default Home;