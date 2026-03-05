"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Instagram, Clock, MapPin, Phone, ArrowUp } from 'lucide-react';
import { COLORS, BRAND, MENU_ITEMS } from '../config/constants';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: COLORS.primary.green }}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3
              className="text-3xl font-bold mb-4"
              style={{
                color: COLORS.primary.gold,
                fontFamily: 'var(--font-playfair)'
              }}
            >
              {BRAND.name.split(' ')[0]}
            </h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Premium cosmetology company dedicated to bringing professional beauty treatments to your home.
            </p>
            <div className="flex gap-4">
              <motion.a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: COLORS.primary.gold,
                  color: COLORS.primary.green
                }}
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href={`mailto:${BRAND.email}`}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: COLORS.primary.gold,
                  color: COLORS.primary.green
                }}
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4
              className="text-xl font-bold mb-6"
              style={{
                color: COLORS.primary.gold,
                fontFamily: 'var(--font-playfair)'
              }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {MENU_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link href={item.href}>
                    <motion.span
                      whileHover={{ x: 5 }}
                      className="text-white/80 hover:text-white transition-colors inline-block cursor-pointer"
                    >
                      {item.label}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4
              className="text-xl font-bold mb-6"
              style={{
                color: COLORS.primary.gold,
                fontFamily: 'var(--font-playfair)'
              }}
            >
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/80">
                <Mail size={20} className="mt-1 shrink-0" style={{ color: COLORS.primary.gold }} />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/80">
                <Instagram size={20} className="mt-1 shrink-0" style={{ color: COLORS.primary.gold }} />
                <a
                  href={BRAND.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BRAND.instagram.handle}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/80">
                <Clock size={20} className="mt-1 shrink-0" style={{ color: COLORS.primary.gold }} />
                <span>{BRAND.workingHours}</span>
              </li>
              <li className="flex items-start gap-3 text-white/80">
                <MapPin size={20} className="mt-1 shrink-0" style={{ color: COLORS.primary.gold }} />
                <span>Kazakhstan, Astana</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t py-6"
        style={{ borderColor: `${COLORS.primary.gold}30` }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-white/60 text-sm text-center md:text-left"
            >
              © {currentYear} {BRAND.name}. All rights reserved.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex gap-6 text-sm text-white/60"
            >
              <Link href="/help">
                <span className="hover:text-white transition-colors cursor-pointer">
                  Privacy Policy
                </span>
              </Link>
              <Link href="/help">
                <span className="hover:text-white transition-colors cursor-pointer">
                  Terms of Service
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full flex items-center justify-center z-50 shadow-lg"
        style={{
          background: COLORS.primary.gold,
          color: COLORS.primary.green
        }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </motion.button>
    </footer>
  );
}
