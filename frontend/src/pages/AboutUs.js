import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Heart, Users, Sparkles } from 'lucide-react';
import Navigation from '../components/Navigation';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const pageRef = useRef(null);

  useEffect(() => {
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
  }, []);

  const features = [
    {
      icon: Award,
      title: '20+ Years Legacy',
      description: 'Over two decades of serving authentic traditional sweets to Shamli and beyond'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every sweet is crafted with care using time-honored recipes and pure ingredients'
    },
    {
      icon: Users,
      title: 'Family Tradition',
      description: 'Generations of master halwais bringing their expertise to every creation'
    },
    {
      icon: Sparkles,
      title: 'Premium Quality',
      description: 'Only the finest ingredients - pure ghee, fresh milk, and authentic spices'
    }
  ];

  return (
    <div ref={pageRef} className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center px-6 md:px-12 lg:px-24 pt-32 pb-16" data-testid="about-hero-section">
        <div className="max-w-7xl mx-auto w-full text-center">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C] mb-4 fade-up" data-testid="about-hero-label">
            Our Story
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-tight font-bold mb-6 fade-up" data-testid="about-hero-title">
            A Legacy of Sweet Tradition
          </h1>
          <p className="text-xl text-[#5C4A42] max-w-3xl mx-auto leading-relaxed fade-up" data-testid="about-hero-description">
            For over 20 years, Shakti Sweets has been the heart of celebration in Shamli, bringing joy to countless families with authentic Indian sweets.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="story-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-up space-y-6">
              <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold" data-testid="story-title">
                The Shakti Sweets Journey
              </h2>
              <p className="text-lg text-[#5C4A42] leading-relaxed" data-testid="story-paragraph-1">
                Shakti Sweets began as a small mithai shop with a big dream - to bring the authentic taste of traditional Indian sweets to the people of Shamli. What started as a humble endeavor has grown into the region's most trusted name in quality sweets.
              </p>
              <p className="text-lg text-[#5C4A42] leading-relaxed" data-testid="story-paragraph-2">
                Our founder believed that every sweet should tell a story of tradition, quality, and care. This philosophy continues to guide us today as we prepare each sweet with the same dedication and attention to detail.
              </p>
              <p className="text-lg text-[#5C4A42] leading-relaxed" data-testid="story-paragraph-3">
                Over the years, we've had the privilege of being part of countless celebrations - from Diwali festivities to wedding ceremonies, from Raksha Bandhan to Holi celebrations. Each occasion has strengthened our commitment to excellence.
              </p>
            </div>
            
            <div className="fade-up grid grid-cols-2 gap-4">
              <div className="col-span-2 image-hover-scale rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/5c0df1ec-2082-4c18-a992-fbbee428baf0/images/22fe016cc98658300df39cc31ac9c94f817dd9080326d47e7e7fdcb4a98ef583.png"
                  alt="Shakti Sweets Shop"
                  className="w-full h-80 object-cover"
                  data-testid="story-image-main"
                />
              </div>
              <div className="image-hover-scale rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/5c0df1ec-2082-4c18-a992-fbbee428baf0/images/b78b0eced41c6bdbab86f1709a37dd2990af620a612a81e13cc008a140ae1196.png"
                  alt="Traditional Sweets"
                  className="w-full h-48 object-cover"
                  data-testid="story-image-1"
                />
              </div>
              <div className="image-hover-scale rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.pexels.com/photos/36236282/pexels-photo-36236282.jpeg"
                  alt="Colorful Sweets"
                  className="w-full h-48 object-cover"
                  data-testid="story-image-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F5EFE6]" data-testid="features-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 fade-up">
            <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold mb-6" data-testid="features-title">
              What Makes Us Special
            </h2>
            <p className="text-lg text-[#5C4A42] max-w-2xl mx-auto" data-testid="features-description">
              Our commitment to quality and tradition sets us apart
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="fade-up bg-white rounded-2xl lg:rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                  data-testid={`feature-card-${index}`}
                >
                  <div className="w-16 h-16 bg-[#C89B3C]/10 rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-[#C89B3C]" data-testid={`feature-icon-${index}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3" data-testid={`feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-[#5C4A42]" data-testid={`feature-description-${index}`}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Promise */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24" data-testid="quality-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-up image-hover-scale rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://static.prod-images.emergentagent.com/jobs/5c0df1ec-2082-4c18-a992-fbbee428baf0/images/f9b208839a57b78efcb459f8c402aaa135319bd3ce0dadfe2b8fa4bd4107edc6.png"
                alt="Premium Quality Sweets"
                className="w-full h-[500px] object-cover"
                data-testid="quality-image"
              />
            </div>
            
            <div className="fade-up space-y-6">
              <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold" data-testid="quality-title">
                Our Quality Promise
              </h2>
              <p className="text-lg text-[#5C4A42] leading-relaxed" data-testid="quality-description">
                At Shakti Sweets, quality is not just a promise - it's our tradition. We believe that great sweets come from great ingredients and even greater care.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4" data-testid="quality-point-1">
                  <div className="w-8 h-8 bg-[#C89B3C] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Pure Ingredients</h4>
                    <p className="text-[#5C4A42]">We use only pure ghee, fresh milk, and premium quality nuts and ingredients.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4" data-testid="quality-point-2">
                  <div className="w-8 h-8 bg-[#C89B3C] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Traditional Methods</h4>
                    <p className="text-[#5C4A42]">Our master halwais use time-tested techniques passed down through generations.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4" data-testid="quality-point-3">
                  <div className="w-8 h-8 bg-[#C89B3C] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Fresh Daily</h4>
                    <p className="text-[#5C4A42]">All our sweets are prepared fresh every day to ensure maximum taste and quality.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4" data-testid="quality-point-4">
                  <div className="w-8 h-8 bg-[#C89B3C] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Hygiene Standards</h4>
                    <p className="text-[#5C4A42]">We maintain the highest standards of cleanliness and food safety.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#6A040F] text-white" data-testid="about-cta-section">
        <div className="max-w-4xl mx-auto text-center fade-up">
          <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold mb-6" data-testid="about-cta-title">
            Experience the Tradition
          </h2>
          <p className="text-xl text-white/80 mb-8 leading-relaxed" data-testid="about-cta-description">
            Visit us today and discover why Shakti Sweets has been Shamli's favorite for over 20 years.
          </p>
          <a
            href="https://maps.google.com/?q=Shamli,Uttar+Pradesh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] shadow-lg"
            data-testid="about-cta-btn"
          >
            Get Directions to Our Shop
          </a>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
};

export default AboutUs;