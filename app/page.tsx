"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { use, useRef } from "react";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const features = [
    {
      title: "Premium Devices",
      description: "Professional cosmetology devices for home use. Salon-level technologies at your home.",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=600&fit=crop&q=80",
      delay: 0.1
    },
    {
      title: "Premium Cosmetics",
      description: "High-quality skincare products with proven effectiveness and natural ingredients.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop&q=80",
      delay: 0.2
    },
    {
      title: "Professional Results",
      description: "Salon-quality treatments and visible results from the comfort of your home.",
      image: "https://images.unsplash.com/photo-1620428268482-cf1851a36764?w=800&h=600&fit=crop&q=80",
      delay: 0.3
    }
  ];

  const services = [
    {
      title: "Cosmetology Devices",
      description: "RF-lifting, microcurrent therapy, LED masks and other professional devices",
      gradient: "linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(25, 61, 19, 0.05) 100%)"
    },
    {
      title: "Premium Cosmetics",
      description: "Professional skincare products with proven effectiveness",
      gradient: "linear-gradient(135deg, rgba(25, 61, 19, 0.05) 0%, rgba(212, 175, 55, 0.1) 100%)"
    },
    {
      title: "Expert Consultation",
      description: "Professional advice and personalized recommendations for your skin type",
      gradient: "linear-gradient(135deg, rgba(212, 175, 55, 0.08) 0%, rgba(25, 61, 19, 0.08) 100%)"
    },
    {
      title: "Customer Support",
      description: "Our support team will help with any questions and product selection",
      gradient: "linear-gradient(135deg, rgba(25, 61, 19, 0.08) 0%, rgba(212, 175, 55, 0.05) 100%)"
    }
  ];

  return (
    <div className="min-h-screen" style={{ background: '#ffffff' }}>
      {/* Hero Section with Parallax */}
      <section
        ref={heroRef}
        className="relative overflow-hidden min-h-screen flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, rgba(25, 61, 19, 0.03) 0%, rgba(212, 175, 55, 0.08) 50%, rgba(25, 61, 19, 0.03) 100%)'
        }}
      >
        {/* Animated Background Shapes */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 left-20 w-80 h-80 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #193D13 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />

        <motion.div
          style={{ opacity, scale, y }}
          className="max-w-7xl mx-auto px-6 text-center relative z-10"
        >
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-bold mb-8"
            style={{
              color: '#D4AF37',
              fontFamily: 'var(--font-playfair)',
              letterSpacing: '3px',
              textShadow: '0 4px 20px rgba(212, 175, 55, 0.3)'
            }}
          >
            L&apos;Empire de la Beauté
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative inline-block mb-10"
          >
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 20px rgba(212, 175, 55, 0.3)',
                  '0 0 40px rgba(212, 175, 55, 0.5)',
                  '0 0 20px rgba(212, 175, 55, 0.3)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(25, 61, 19, 0.1) 100%)',
                filter: 'blur(20px)'
              }}
            />
            <p
              className="text-xl md:text-3xl max-w-4xl mx-auto relative z-10 px-8 py-6"
              style={{ color: '#333', lineHeight: '1.8', fontWeight: '500' }}
            >
              Premium cosmetology company combining cutting-edge beauty technologies,
              professional products and expert consultation
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link href="/products">
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: '0 20px 40px rgba(212, 175, 55, 0.4)'
                }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 rounded-2xl text-white font-bold text-lg relative overflow-hidden group"
                style={{
                  background: 'linear-gradient(135deg, #193D13 0%, #2a5a20 100%)',
                  border: '2px solid #D4AF37',
                  boxShadow: '0 10px 30px rgba(25, 61, 19, 0.3)'
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent)'
                  }}
                />
                <span className="relative z-10">Our Products</span>
              </motion.button>
            </Link>
            <Link href="/help">
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: '0 20px 40px rgba(212, 175, 55, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 rounded-2xl font-bold text-lg relative overflow-hidden group"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  border: '2px solid #D4AF37',
                  color: '#193D13',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 10px 30px rgba(212, 175, 55, 0.2)'
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(25, 61, 19, 0.1) 100%)',
                  }}
                />
                <span className="relative z-10">Contact Us</span>
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 rounded-full flex justify-center"
            style={{ borderColor: '#D4AF37' }}
          >
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full mt-2"
              style={{ background: '#D4AF37' }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section with Cards */}
      <section className="py-32 relative" style={{ background: '#ffffff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2
              className="text-5xl md:text-6xl font-bold mb-6"
              style={{
                color: '#193D13',
                fontFamily: 'var(--font-playfair)',
              }}
            >
              About Us
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100px' }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 mx-auto mb-8"
              style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
            />
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#666', lineHeight: '1.8' }}>
              L&apos;Empire de la Beauté is a modern approach to beauty and skin health.
              We offer professional cosmetology devices, premium skincare products
              and expert consultation for personalized recommendations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: feature.delay, duration: 0.6 }}
                whileHover={{ y: -15, rotateY: 5 }}
                className="group relative overflow-hidden rounded-3xl"
                style={{
                  background: '#ffffff',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                }}
              >
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(25, 61, 19, 0.8) 100%)'
                    }}
                  />
                </div>
                <div className="p-8">
                  <h3
                    className="text-2xl font-bold mb-4 transition-colors duration-300"
                    style={{
                      color: '#D4AF37',
                      fontFamily: 'var(--font-playfair)'
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p style={{ color: '#666', lineHeight: '1.8' }}>
                    {feature.description}
                  </p>
                </div>
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-20"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{
                    background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
                    filter: 'blur(20px)',
                    transform: 'translate(50%, -50%)'
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-32 relative overflow-hidden" style={{
        background: 'linear-gradient(180deg, #ffffff 0%, rgba(25, 61, 19, 0.02) 50%, #ffffff 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2
              className="text-5xl md:text-6xl font-bold mb-6"
              style={{
                color: '#193D13',
                fontFamily: 'var(--font-playfair)',
              }}
            >
              What We Offer
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 20px 60px rgba(212, 175, 55, 0.2)'
                }}
                className="p-10 rounded-3xl relative overflow-hidden group cursor-pointer"
                style={{
                  background: service.gradient,
                  border: '2px solid rgba(212, 175, 55, 0.2)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)'
                }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.5 }}
                  style={{
                    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, rgba(25, 61, 19, 0.05) 100%)'
                  }}
                />
                <h3
                  className="text-2xl font-bold mb-4 relative z-10"
                  style={{ color: '#193D13' }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-lg relative z-10"
                  style={{ color: '#666', lineHeight: '1.8' }}
                >
                  {service.description}
                </p>
                <motion.div
                  className="absolute bottom-0 right-0 w-40 h-40 rounded-full"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.2, 0.1]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  style={{
                    background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
                    filter: 'blur(30px)',
                    transform: 'translate(50%, 50%)'
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-20 p-12 rounded-3xl relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(25, 61, 19, 0.05) 0%, rgba(212, 175, 55, 0.15) 100%)',
              border: '3px solid rgba(212, 175, 55, 0.3)',
            }}
          >
            <h3
              className="text-4xl font-bold mb-8 text-center"
              style={{
                color: '#D4AF37',
                fontFamily: 'var(--font-playfair)'
              }}
            >
              Our Mission
            </h3>
            <p className="text-xl mb-6 text-center max-w-4xl mx-auto" style={{ color: '#333', lineHeight: '2' }}>
              Making professional skincare accessible to everyone.
              We believe that beauty starts with skin health, and we provide
              all the necessary tools to achieve perfect results.
            </p>
            <p className="text-xl text-center max-w-4xl mx-auto" style={{ color: '#555', lineHeight: '2' }}>
              Combining cutting-edge technologies, quality cosmetics and expert knowledge,
              we have created an ecosystem for comprehensive skincare.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section - Our Work */}
      <section className="py-20" style={{ background: '#ffffff' }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2
              className="text-5xl md:text-6xl font-bold mb-6"
              style={{
                color: '#193D13',
                fontFamily: 'var(--font-playfair)',
              }}
            >
              Our Work Gallery
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100px' }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 mx-auto mb-8"
              style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
            />
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#666', lineHeight: '1.8' }}>
              Real transformations and results from our clients using professional devices and products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=600&fit=crop&q=80",
                title: "LED Therapy Results",
                description: "4 weeks of treatment"
              },
              {
                image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&h=600&fit=crop&q=80",
                title: "RF-Lifting Treatment",
                description: "Before & After"
              },
              {
                image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=600&fit=crop&q=80",
                title: "Microcurrent Therapy",
                description: "6 sessions result"
              },
              {
                image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=600&fit=crop&q=80",
                title: "Facial Sculpting",
                description: "2 months program"
              },
              {
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop&q=80",
                title: "Anti-Aging Protocol",
                description: "12 weeks transformation"
              },
              {
                image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=600&h=600&fit=crop&q=80",
                title: "Skin Rejuvenation",
                description: "Professional care"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
              >
                <div className="aspect-square overflow-hidden">
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>

                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex flex-col justify-end p-6"
                  style={{
                    background: 'linear-gradient(to top, rgba(25, 61, 19, 0.95) 0%, rgba(25, 61, 19, 0.7) 50%, transparent 100%)'
                  }}
                >
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{
                      color: '#D4AF37',
                      fontFamily: 'var(--font-playfair)'
                    }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-white text-sm opacity-90">
                    {item.description}
                  </p>
                </motion.div>

                {/* Corner decoration */}
                <div
                  className="absolute top-4 right-4 w-12 h-12 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'rgba(212, 175, 55, 0.2)',
                    border: '2px solid #D4AF37'
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            {/* <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(212, 175, 55, 0.3)'
              }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 rounded-xl font-bold text-lg"
              style={{
                background: 'linear-gradient(135deg, #D4AF37 0%, #c9a536 100%)',
                color: '#ffffff',
                border: '2px solid #D4AF37',
                boxShadow: '0 10px 30px rgba(212, 175, 55, 0.2)'
              }}
            >
              View Full Gallery
            </motion.button> */}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, rgba(25, 61, 19, 0.05) 0%, rgba(212, 175, 55, 0.1) 50%, rgba(25, 61, 19, 0.05) 100%)'
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto px-6 text-center relative z-10"
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-8"
            style={{
              color: '#193D13',
              fontFamily: 'var(--font-playfair)',
            }}
          >
            Start Your Journey to Perfection
          </motion.h2>
          <motion.p
            className="text-2xl mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ color: '#666', lineHeight: '1.8' }}
          >
            Join thousands of satisfied customers who already trust L&apos;Empire de la Beauté
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <Link href="/products">
              <motion.button
                whileHover={{
                  scale: 1.1,
                  boxShadow: '0 25px 50px rgba(212, 175, 55, 0.4)'
                }}
                whileTap={{ scale: 0.95 }}
                className="px-14 py-6 rounded-2xl text-white font-bold text-xl"
                style={{
                  background: 'linear-gradient(135deg, #193D13 0%, #2a5a20 100%)',
                  border: '3px solid #D4AF37',
                  boxShadow: '0 15px 40px rgba(25, 61, 19, 0.3)'
                }}
              >
                View Catalog
              </motion.button>
            </Link>
            <Link href="/help">
              <motion.button
                whileHover={{
                  scale: 1.1,
                  boxShadow: '0 25px 50px rgba(212, 175, 55, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
                className="px-14 py-6 rounded-2xl font-bold text-xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  border: '3px solid #D4AF37',
                  color: '#193D13',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 15px 40px rgba(212, 175, 55, 0.2)'
                }}
              >
                Contact Us
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Decorative animated elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute bottom-20 left-10 w-80 h-80 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #193D13 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
      </section>
    </div>
  );
}
function Ref(arg0: null) {
  throw new Error("Function not implemented.");
}

