"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COLORS, MENU_ITEMS, BRAND } from "../config/constants";

const Header = () => {
  const [activeLink, setActiveLink] = useState("about");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setActiveLink(id);
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50"
      style={{
        background: `rgba(25, 61, 19, 0.95)`,
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${COLORS.primary.gold}33`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            onClick={() => handleLinkClick("about")}
            className="flex items-center space-x-2"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold tracking-tight"
              style={{
                color: COLORS.primary.gold,
                fontFamily: 'var(--font-playfair)',
                textShadow: `0 2px 10px ${COLORS.primary.gold}4D`
              }}
            >
              {BRAND.name.split(' ')[0]}
            </motion.div>
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex items-center space-x-1">
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
              >
                <motion.div
                  whileHover={{ y: -2 }}
                  className="relative px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{
                    color: activeLink === item.id ? COLORS.primary.gold : COLORS.neutral.white,
                  }}
                >
                  {activeLink === item.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-lg"
                      style={{
                        background: `${COLORS.primary.gold}26`,
                        border: `1px solid ${COLORS.primary.gold}4D`,
                      }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.div>
              </Link>
            ))}
          </nav>

          {/* Burger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col items-center justify-center w-10 h-10 space-y-1.5"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 block transition-all"
              style={{ background: COLORS.primary.gold }}
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-0.5 block transition-all"
              style={{ background: COLORS.primary.gold }}
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 block transition-all"
              style={{ background: COLORS.primary.gold }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{
              background: 'rgba(25, 61, 19, 0.98)',
              borderTop: `1px solid ${COLORS.primary.gold}33`,
            }}
          >
            <nav className="px-6 py-4 space-y-2">
              {MENU_ITEMS.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    <motion.div
                      whileTap={{ scale: 0.95 }}
                      className="relative px-4 py-3 rounded-lg text-base font-medium transition-all"
                      style={{
                        color: activeLink === item.id ? COLORS.primary.gold : COLORS.neutral.white,
                        background: activeLink === item.id ? `${COLORS.primary.gold}26` : 'transparent',
                        border: activeLink === item.id ? `1px solid ${COLORS.primary.gold}4D` : '1px solid transparent',
                      }}
                    >
                      {item.label}
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
