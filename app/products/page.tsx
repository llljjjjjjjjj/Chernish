'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, X, Plus, Minus, Trash2, Filter } from 'lucide-react';
import productsData from '../data/products.json';
import { COLORS } from '../config/constants';
import type { Product, CartItem } from '../types';

interface FilterSidebarProps {
  isMobile?: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  categories: string[];
  maxPrice: number;
  filteredProductsLength: number;
  setIsMobileFilterOpen?: (open: boolean) => void;
}

const FilterSidebar = ({
  isMobile = false,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  categories,
  maxPrice,
  filteredProductsLength,
  setIsMobileFilterOpen,
}: FilterSidebarProps) => (
  <div className={`${isMobile ? 'p-6' : 'sticky top-24'}`}>
    <div
      className="bg-white rounded-2xl p-6 shadow-xl overflow-y-auto"
      style={{
        border: `2px solid ${COLORS.primary.gold}33`,
        maxHeight: isMobile ? 'none' : 'calc(100vh - 120px)'
      }}
    >
      <h2
        className="text-2xl font-bold mb-6 flex items-center gap-2"
        style={{ color: COLORS.primary.green, fontFamily: 'var(--font-playfair)' }}
      >
        <Filter size={24} style={{ color: COLORS.primary.gold }} />
        Filters
      </h2>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2" style={{ color: COLORS.primary.green }}>
          Search
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pr-10 rounded-xl"
            style={{
              border: `2px solid ${COLORS.primary.gold}4D`,
              background: COLORS.background.white,
              color: COLORS.neutral.darkGray,
              outline: 'none',
            }}
          />
          <Search
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
            size={20}
            style={{ color: COLORS.primary.gold }}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold mb-3" style={{ color: COLORS.primary.green }}>
          Category
        </label>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                if (isMobile && setIsMobileFilterOpen) setIsMobileFilterOpen(false);
              }}
              className="w-full text-left px-4 py-3 rounded-xl font-medium transition-all hover:translate-x-1 active:scale-[0.98]"
              style={{
                background: selectedCategory === category ? COLORS.primary.gold : `${COLORS.primary.gold}1A`,
                color: selectedCategory === category ? COLORS.background.white : COLORS.primary.green,
                border: `2px solid ${selectedCategory === category ? COLORS.primary.gold : 'transparent'}`,
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-3" style={{ color: COLORS.primary.green }}>
          Price Range
        </label>

        {/* Manual Input Fields */}
        <div className="mb-4 grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs mb-1 block" style={{ color: COLORS.neutral.gray }}>Min ($)</label>
            <input
              type="number"
              min="0"
              max={maxPrice}
              value={priceRange[0]}
              onChange={(e) => {
                const value = Number(e.target.value);
                if (value >= 0 && value <= priceRange[1]) {
                  setPriceRange([value, priceRange[1]]);
                }
              }}
              className="w-full px-3 py-2 rounded-lg text-center font-bold"
              style={{
                border: `2px solid ${COLORS.primary.gold}`,
                color: COLORS.primary.green,
                outline: 'none',
              }}
            />
          </div>
          <div>
            <label className="text-xs mb-1 block" style={{ color: COLORS.neutral.gray }}>Max ($)</label>
            <input
              type="number"
              min="0"
              max={maxPrice}
              value={priceRange[1]}
              onChange={(e) => {
                const value = Number(e.target.value);
                if (value >= priceRange[0] && value <= maxPrice) {
                  setPriceRange([priceRange[0], value]);
                }
              }}
              className="w-full px-3 py-2 rounded-lg text-center font-bold"
              style={{
                border: `2px solid ${COLORS.primary.gold}`,
                color: COLORS.primary.green,
                outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Range Sliders */}
        <div className="space-y-4">
          <div>
            <label className="text-xs mb-1 block" style={{ color: COLORS.neutral.gray }}>Min Price Slider</label>
            <input
              type="range"
              min="0"
              max={maxPrice}
              value={priceRange[0]}
              onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              className="w-full"
              style={{ accentColor: COLORS.primary.gold }}
            />
          </div>
          <div>
            <label className="text-xs mb-1 block" style={{ color: COLORS.neutral.gray }}>Max Price Slider</label>
            <input
              type="range"
              min="0"
              max={maxPrice}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full"
              style={{ accentColor: COLORS.primary.gold }}
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 pt-4 text-center" style={{ borderTop: `1px solid ${COLORS.primary.gold}33` }}>
        <p className="text-sm font-semibold" style={{ color: COLORS.neutral.gray }}>
          Found <span style={{ color: COLORS.primary.gold }}>{filteredProductsLength}</span> product{filteredProductsLength !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  </div>
);

export default function ProductsPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 600]);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const categories = ['All', ...Array.from(new Set(productsData.products.map(p => p.category)))];
  const maxPrice = Math.max(...productsData.products.map(p => p.price));

  const filteredProducts = useMemo(() => {
    return productsData.products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedCategory, priceRange]);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
    setTimeout(() => {
      setOrderComplete(true);
    }, 500);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
    setOrderComplete(false);
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen" style={{ background: COLORS.background.light }}>
      <main className="max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-5xl md:text-7xl font-bold mb-4"
            style={{
              color: COLORS.primary.gold,
              fontFamily: 'var(--font-playfair)',
              letterSpacing: '2px',
            }}
          >
            Our Premium Products
          </h1>
          <p className="text-xl mt-4" style={{ color: COLORS.neutral.gray }}>
            Experience luxury in every detail
          </p>
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="w-full py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform"
            style={{
              background: COLORS.primary.green,
              color: COLORS.background.white,
              border: `2px solid ${COLORS.primary.gold}`,
            }}
          >
            <Filter size={20} />
            Open Filters
          </button>
        </div>

        {/* Main Content with Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <FilterSidebar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              categories={categories}
              maxPrice={maxPrice}
              filteredProductsLength={filteredProducts.length}
            />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden group relative flex flex-col hover:-translate-y-2 transition-transform duration-300"
                  style={{
                    border: `2px solid ${COLORS.primary.gold}4D`,
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  }}
                >
                    {!product.inStock && (
                      <div className="absolute top-4 left-4 z-10 px-4 py-2 rounded-full text-sm font-bold"
                        style={{
                          background: 'rgba(255, 0, 0, 0.8)',
                          color: COLORS.background.white,
                        }}
                      >
                        Out of Stock
                      </div>
                    )}

                    <div className="h-48 relative overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: `linear-gradient(180deg, transparent 0%, ${COLORS.primary.green}B3 100%)`,
                        }}
                      />
                    </div>

                    <div className="p-4 flex flex-col grow">
                      <div className="mb-2">
                        <span
                          className="inline-block px-2 py-1 rounded-full text-xs font-semibold"
                          style={{
                            background: `${COLORS.primary.gold}33`,
                            color: COLORS.primary.gold,
                            border: `1px solid ${COLORS.primary.gold}4D`,
                          }}
                        >
                          {product.category}
                        </span>
                      </div>

                      <h3
                        className="text-lg font-bold mb-1 min-h-10"
                        style={{
                          color: COLORS.primary.green,
                          fontFamily: 'var(--font-playfair)'
                        }}
                      >
                        {product.name}
                      </h3>

                      <p className="mb-3 text-sm leading-relaxed grow" style={{ color: COLORS.neutral.gray }}>
                        {product.description}
                      </p>

                      <div className="mt-auto pt-3 space-y-2" style={{ borderTop: `1px solid ${COLORS.primary.gold}1A` }}>
                        <div className="flex items-baseline justify-between">
                          <div className="text-xs font-semibold" style={{ color: COLORS.neutral.gray }}>
                            Price
                          </div>
                          <div className="text-2xl font-bold" style={{ color: COLORS.primary.gold }}>
                            ${product.price}
                          </div>
                        </div>

                        <button
                          onClick={() => addToCart(product)}
                          disabled={!product.inStock}
                          className="w-full py-2 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                          style={{
                            background: product.inStock ? COLORS.primary.green : 'rgba(150, 150, 150, 0.3)',
                            color: COLORS.background.white,
                            boxShadow: product.inStock ? `0 4px 15px ${COLORS.primary.green}4D` : 'none',
                            cursor: product.inStock ? 'pointer' : 'not-allowed',
                          }}
                        >
                          {product.inStock ? 'Add to Cart' : 'Unavailable'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-2xl" style={{ color: COLORS.neutral.gray }}>
                  No products found matching your criteria
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Cart Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCartOpen(true)}
          className="fixed top-24 right-6 z-40 px-6 py-4 rounded-full font-bold text-white shadow-2xl"
          style={{
            background: COLORS.primary.green,
            border: `3px solid ${COLORS.primary.gold}`,
          }}
        >
          <span className="flex items-center gap-3">
            <ShoppingCart size={24} />
            <span>Cart ({cartItemsCount})</span>
            {cartItemsCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold"
                style={{
                  background: COLORS.primary.gold,
                  color: COLORS.primary.green,
                }}
              >
                {cartItemsCount}
              </motion.span>
            )}
          </span>
        </motion.button>
      </main>

      {/* Mobile Filter Sidebar */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 h-full w-full md:w-[400px] z-50 overflow-y-auto lg:hidden"
              style={{ background: COLORS.background.white }}
            >
              <div className="flex justify-between items-center p-6" style={{ borderBottom: `2px solid ${COLORS.primary.gold}33` }}>
                <h2 className="text-2xl font-bold" style={{ color: COLORS.primary.green }}>Filters</h2>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 rounded-lg"
                  style={{ background: `${COLORS.primary.gold}1A`, color: COLORS.primary.green }}
                >
                  <X size={24} />
                </motion.button>
              </div>
              <FilterSidebar
                isMobile
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                categories={categories}
                maxPrice={maxPrice}
                filteredProductsLength={filteredProducts.length}
                setIsMobileFilterOpen={setIsMobileFilterOpen}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed right-0 top-0 h-full w-full md:w-[500px] z-50 overflow-y-auto"
              style={{
                background: COLORS.background.white,
                boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.2)',
              }}
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2
                    className="text-3xl font-bold"
                    style={{
                      color: COLORS.primary.gold,
                      fontFamily: 'var(--font-playfair)',
                    }}
                  >
                    Shopping Cart
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 rounded-lg transition-colors"
                    style={{
                      color: COLORS.primary.green,
                      background: `${COLORS.primary.gold}1A`
                    }}
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-20">
                    <p className="text-xl" style={{ color: COLORS.neutral.gray }}>
                      Your cart is empty
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-8">
                      {cart.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          className="p-4 rounded-2xl"
                          style={{
                            background: `${COLORS.primary.gold}0D`,
                            border: `2px solid ${COLORS.primary.gold}33`,
                          }}
                        >
                          <div className="flex gap-4">
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={80}
                              height={80}
                              className="rounded-xl object-cover"
                            />
                            <div className="flex-1">
                              <h3 className="font-bold mb-1" style={{ color: COLORS.primary.green }}>
                                {item.name}
                              </h3>
                              <p className="text-sm mb-2" style={{ color: COLORS.neutral.gray }}>
                                ${item.price}
                              </p>
                              <div className="flex items-center gap-3">
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-8 h-8 rounded-lg font-bold flex items-center justify-center"
                                  style={{
                                    background: `${COLORS.primary.gold}33`,
                                    color: COLORS.primary.gold,
                                  }}
                                >
                                  <Minus size={16} />
                                </motion.button>
                                <span className="font-bold min-w-8 text-center" style={{ color: COLORS.primary.green }}>
                                  {item.quantity}
                                </span>
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-8 h-8 rounded-lg font-bold flex items-center justify-center"
                                  style={{
                                    background: `${COLORS.primary.gold}33`,
                                    color: COLORS.primary.gold,
                                  }}
                                >
                                  <Plus size={16} />
                                </motion.button>
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => removeFromCart(item.id)}
                                  className="ml-auto p-2 rounded-lg flex items-center gap-2 transition-colors"
                                  style={{
                                    color: '#ef4444',
                                    background: 'rgba(239, 68, 68, 0.1)'
                                  }}
                                >
                                  <Trash2 size={16} />
                                  <span className="text-sm font-semibold">Remove</span>
                                </motion.button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="border-t pt-6" style={{ borderColor: `${COLORS.primary.gold}33` }}>
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-2xl font-bold" style={{ color: COLORS.primary.green }}>
                          Total:
                        </span>
                        <span
                          className="text-4xl font-bold"
                          style={{
                            color: COLORS.primary.gold,
                            fontFamily: 'var(--font-playfair)',
                          }}
                        >
                          ${cartTotal.toFixed(2)}
                        </span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleCheckout}
                        className="w-full py-4 rounded-xl font-bold text-lg text-white"
                        style={{
                          background: COLORS.primary.green,
                          border: `2px solid ${COLORS.primary.gold}`,
                          boxShadow: `0 10px 30px ${COLORS.primary.green}4D`,
                        }}
                      >
                        Checkout
                      </motion.button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            onClick={handleCloseCheckout}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 md:p-12 max-w-md w-full shadow-2xl relative"
              style={{ border: `3px solid ${COLORS.primary.gold}` }}
            >
              {!orderComplete ? (
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-16 h-16 mx-auto mb-6"
                    style={{
                      border: `4px solid ${COLORS.primary.gold}33`,
                      borderTopColor: COLORS.primary.gold,
                      borderRadius: '50%',
                    }}
                  />
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: COLORS.primary.green, fontFamily: 'var(--font-playfair)' }}
                  >
                    Processing Order...
                  </h3>
                  <p style={{ color: COLORS.neutral.gray }}>
                    Please wait while we confirm your purchase
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
                    style={{ background: COLORS.primary.gold }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      stroke="white"
                      className="w-14 h-14"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl md:text-4xl font-bold mb-4"
                    style={{ color: COLORS.primary.green, fontFamily: 'var(--font-playfair)' }}
                  >
                    Congratulations!
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg mb-2"
                    style={{ color: COLORS.neutral.gray }}
                  >
                    Your order has been successfully placed!
                  </motion.p>


                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCloseCheckout}
                    className="px-8 py-4 rounded-xl font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${COLORS.primary.green} 0%, ${COLORS.primary.gold} 100%)`,
                      boxShadow: `0 10px 30px ${COLORS.primary.gold}4D`,
                    }}
                  >
                    Continue Shopping
                  </motion.button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
