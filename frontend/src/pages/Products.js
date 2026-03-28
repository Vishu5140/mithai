import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '../components/Navigation';
import WhatsAppButton from '../components/WhatsAppButton';
import Footer from '../components/Footer';
import axios from 'axios';

gsap.registerPlugin(ScrollTrigger);

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Kaju Sweets', 'Bengali Sweets', 'Milk Sweets', 'Fried Sweets', 'Special'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API}/products`);
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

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
  }, [products]);

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center px-6 md:px-12 lg:px-24 pt-32 pb-16 bg-[#F5EFE6]" data-testid="products-hero-section">
        <div className="max-w-7xl mx-auto w-full text-center">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#C89B3C] mb-4 fade-up" data-testid="products-hero-label">
            Our Menu
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-tight font-bold mb-6 fade-up" data-testid="products-hero-title">
            Delicious Sweets
          </h1>
          <p className="text-xl text-[#5C4A42] max-w-3xl mx-auto leading-relaxed fade-up" data-testid="products-hero-description">
            Explore our wide range of traditional Indian sweets, all made fresh daily with premium ingredients.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 px-6 md:px-12 lg:px-24 bg-white sticky top-20 z-40 shadow-sm" data-testid="category-filter-section">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-[#C89B3C] text-white shadow-lg'
                    : 'bg-[#F5EFE6] text-[#2C1A12] hover:bg-[#C89B3C]/10'
                }`}
                data-testid={`category-btn-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 px-6 md:px-12 lg:px-24" data-testid="products-grid-section">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex justify-center items-center py-20" data-testid="loading-spinner">
              <div className="spinner" />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20" data-testid="no-products">
              <p className="text-xl text-[#5C4A42]">No products found in this category.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="fade-up product-card bg-white rounded-2xl lg:rounded-3xl overflow-hidden shadow-lg group"
                  data-testid={`product-card-${index}`}
                >
                  <div className="image-hover-scale relative h-72">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      data-testid={`product-image-${index}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/60 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4">
                      <span className="px-4 py-2 bg-[#C89B3C] text-white text-xs font-bold rounded-full" data-testid={`product-category-badge-${index}`}>
                        {product.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2" data-testid={`product-name-${index}`}>
                      {product.name}
                    </h3>
                    <p className="text-[#5C4A42] mb-4" data-testid={`product-description-${index}`}>
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-[#C89B3C] font-semibold" data-testid={`product-price-${index}`}>
                        {product.price_text}
                      </span>
                      <a
                        href={`https://wa.me/919999999999?text=I%20am%20interested%20in%20${encodeURIComponent(product.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] transition-colors"
                        data-testid={`product-order-btn-${index}`}
                      >
                        Order Now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F5EFE6]" data-testid="products-cta-section">
        <div className="max-w-4xl mx-auto text-center fade-up">
          <h2 className="text-4xl sm:text-5xl tracking-tight leading-tight font-bold mb-6" data-testid="products-cta-title">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-[#5C4A42] mb-8 leading-relaxed" data-testid="products-cta-description">
            We offer custom orders for weddings, festivals, and special occasions. Contact us to discuss your requirements.
          </p>
          <a
            href="https://wa.me/919999999999?text=I%20would%20like%20to%20place%20a%20custom%20order"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C89B3C] text-white rounded-full font-semibold hover:bg-[#B38730] shadow-lg"
            data-testid="products-cta-btn"
          >
            Contact for Custom Orders
          </a>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
};

export default Products;