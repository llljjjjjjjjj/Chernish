"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  MessageSquare,
  Mail,
  Instagram,
  ChevronDown,
  Send,
  Sparkles,
  Shield,
  Clock,
  Package
} from "lucide-react";
import { COLORS, BRAND } from "../config/constants";
import type { FAQItem } from "../types";

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [bugReport, setBugReport] = useState("");

  const faqItems: FAQItem[] = [
    {
      question: "How do I navigate the app?",
      answer: "The app has 4 main sections: Main Page - Overview and featured content, Devices - Browse premium beauty devices, Products - Explore skincare products, Profile - Manage your account settings",
      icon: <HelpCircle className="w-5 h-5" />
    },
    {
      question: "What devices are available?",
      answer: "We offer a range of premium beauty devices including LED therapy masks, microcurrent facial toning devices, dermaplaning tools, and advanced skincare analyzers. All devices come with detailed usage guides and professional recommendations.",
      icon: <Sparkles className="w-5 h-5" />
    },
    {
      question: "How does the AI assistant work?",
      answer: "Our AI assistant analyzes your skin type, concerns, and goals to provide personalized skincare recommendations. It can suggest products, create routines, and answer questions about ingredients and techniques.",
      icon: <MessageSquare className="w-5 h-5" />
    },
    {
      question: "Can I return a device if I'm not satisfied?",
      answer: "Yes, we offer a 30-day satisfaction guarantee on all devices. If you're not completely satisfied, you can return the device in its original condition for a full refund.",
      icon: <Shield className="w-5 h-5" />
    },
    {
      question: "How do I track my orders?",
      answer: "Once your order is placed, you'll receive a confirmation email with a tracking number. You can also view order status in your Profile section under 'My Orders'.",
      icon: <Package className="w-5 h-5" />
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleSendReport = () => {
    if (bugReport.trim()) {
      alert("Thank you for your report! We'll review it shortly.");
      setBugReport("");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4" style={{ background: COLORS.background.light }}>
      {/* Animated background shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          style={{ background: COLORS.primary.gold }}
          animate={{
            x: [0, 30, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          style={{ background: COLORS.primary.green }}
          animate={{
            x: [0, -40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-6"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center shadow-xl"
              style={{ background: COLORS.primary.gold }}
            >
              <HelpCircle className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          <h1
            className="text-5xl md:text-6xl font-playfair font-bold mb-4"
            style={{ color: COLORS.primary.green }}
          >
            Help Center
          </h1>
          <p className="text-lg italic" style={{ color: COLORS.neutral.gray }}>
            {BRAND.name} - We're here to assist you
          </p>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-playfair font-bold mb-8 flex items-center gap-3"
            style={{ color: COLORS.primary.green }}
          >
            <MessageSquare className="w-8 h-8" style={{ color: COLORS.primary.gold }} />
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index + 0.5 }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                style={{ border: `1px solid ${COLORS.primary.gold}33` }}
              >
                <button
                  className="w-full py-6 px-8 flex justify-between items-center text-left group"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={openIndex === index}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform"
                      style={{ background: COLORS.primary.gold }}
                    >
                      {item.icon}
                    </div>
                    <span
                      className="font-semibold text-lg group-hover:transition-colors"
                      style={{
                        color: COLORS.primary.green,
                      }}
                    >
                      {item.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ color: COLORS.primary.gold }}
                  >
                    <ChevronDown className="w-6 h-6" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-8 pb-6 pl-20 leading-relaxed"
                        style={{ color: COLORS.neutral.gray }}
                      >
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Report a Bug Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-12"
        >
          <h2
            className="text-3xl font-playfair font-bold mb-6 flex items-center gap-3"
            style={{ color: COLORS.primary.green }}
          >
            <MessageSquare className="w-8 h-8" style={{ color: COLORS.primary.gold }} />
            Report a Bug
          </h2>

          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl"
            style={{ border: `1px solid ${COLORS.primary.gold}33` }}
          >
            <textarea
              className="w-full p-6 mb-6 rounded-xl transition-all focus:outline-none bg-white/50 placeholder:text-gray-400"
              style={{
                border: `2px solid ${COLORS.primary.gold}4D`,
                color: COLORS.neutral.darkGray,
              }}
              placeholder="Describe the issue you encountered or suggest an improvement..."
              value={bugReport}
              onChange={(e) => setBugReport(e.target.value)}
              rows={5}
              onFocus={(e) => e.target.style.border = `2px solid ${COLORS.primary.gold}`}
              onBlur={(e) => e.target.style.border = `2px solid ${COLORS.primary.gold}4D`}
            />

            <div className="flex justify-end">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl font-semibold text-white transition-all shadow-lg hover:shadow-2xl flex items-center gap-3"
                style={{ background: COLORS.primary.green }}
                onMouseEnter={(e) => e.currentTarget.style.background = COLORS.primary.gold}
                onMouseLeave={(e) => e.currentTarget.style.background = COLORS.primary.green}
                onClick={handleSendReport}
              >
                <Send className="w-5 h-5" />
                Send Report
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Contact Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <h2
            className="text-3xl font-playfair font-bold mb-6 flex items-center gap-3"
            style={{ color: COLORS.primary.green }}
          >
            <Mail className="w-8 h-8" style={{ color: COLORS.primary.gold }} />
            Contact Us
          </h2>

          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl"
            style={{ border: `1px solid ${COLORS.primary.gold}33` }}
          >
            <div className="space-y-6">
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-4"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
                  style={{ background: COLORS.primary.gold }}
                >
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: COLORS.neutral.gray }}>
                    Email
                  </p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-lg font-semibold transition-colors"
                    style={{ color: COLORS.primary.green }}
                    onMouseEnter={(e) => e.currentTarget.style.color = COLORS.primary.gold}
                    onMouseLeave={(e) => e.currentTarget.style.color = COLORS.primary.green}
                  >
                    {BRAND.email}
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-4"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
                  style={{ background: COLORS.primary.green }}
                >
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: COLORS.neutral.gray }}>
                    Instagram
                  </p>
                  <a
                    href={BRAND.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-semibold transition-colors"
                    style={{ color: COLORS.primary.green }}
                    onMouseEnter={(e) => e.currentTarget.style.color = COLORS.primary.gold}
                    onMouseLeave={(e) => e.currentTarget.style.color = COLORS.primary.green}
                  >
                    {BRAND.instagram.handle}
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-4"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
                  style={{ background: COLORS.primary.gold }}
                >
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: COLORS.neutral.gray }}>
                    Working Hours
                  </p>
                  <p
                    className="text-lg font-semibold"
                    style={{ color: COLORS.primary.green }}
                  >
                    {BRAND.workingHours}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
