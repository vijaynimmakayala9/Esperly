import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { FaPlay, FaChartLine, FaUsers, FaAward, FaArrowRight, FaGraduationCap, FaStar, FaChevronDown } from 'react-icons/fa';
import { IoBook, IoSchool, IoMdSchool } from 'react-icons/io';
import { IoBookOutline, IoSchoolOutline } from 'react-icons/io5';

const Hero = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const words = ['Success', 'Excellence', 'Knowledge', 'Future'];
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  
  // Smooth scroll setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Enhanced transform values for smooth parallax
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(4px)"]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Handle scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsVisible(scrollPosition < 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { icon: <FaChartLine />, value: '98%', label: 'Success Rate', suffix: 'in 2024' },
    { icon: <FaUsers />, value: '5000+', label: 'Happy Students', suffix: 'enrolled' },
    { icon: <FaAward />, value: '50+', label: 'Expert Tutors', suffix: '10+ yrs exp' },
    { icon: <FaStar />, value: '4.9/5', label: 'Rating', suffix: 'on Google' },
  ];

  const features = [
    { icon: <IoBookOutline />, text: 'Personalized Learning Plans' },
    { icon: <FaGraduationCap />, text: 'Live Interactive Classes' },
    { icon: <IoSchoolOutline />, text: 'Comprehensive Study Material' },
  ];

  const handleScrollToContent = () => {
    const nextSection = document.getElementById('features');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen vh-100 flex items-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-purple-50 pt-16 lg:pt-20"
      style={{ willChange: 'transform' }}
    >
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white/80"></div>
      
      {/* Animated gradient mesh */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-300 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-l from-purple-300 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, #3b82f6 1px, transparent 1px),
                              linear-gradient(to bottom, #3b82f6 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Floating particles with smooth movement */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            initial={{ 
              x: Math.random() * 100 + 'vw', 
              y: Math.random() * 100 + 'vh',
              opacity: 0 
            }}
            animate={{ 
              x: [null, `${Math.random() * 50 - 25}px`],
              y: [null, `${Math.random() * 50 - 25}px`],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left Content with smooth scroll effects */}
          <motion.div
            ref={contentRef}
            style={{ y: contentY }}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ 
              duration: 1, 
              ease: [0.22, 1, 0.36, 1] 
            }}
            className="space-y-8 lg:space-y-10 relative"
          >
            {/* Badge with smooth entrance */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: "backOut" }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-100/80 to-purple-100/80 backdrop-blur-sm rounded-full border border-blue-200/50 shadow-lg"
            >
              <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                🏆 India's #1 Tuition Platform
              </span>
              <motion.div 
                className="ml-2 w-2 h-2 bg-green-500 rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            {/* Main Heading with smooth word transition */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight"
              >
                Unlock Your{' '}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentWord}
                    initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                    transition={{ duration: 0.5 }}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_auto] animate-gradient inline-block min-w-[200px]"
                  >
                    {words[currentWord]}
                  </motion.span>
                </AnimatePresence>
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800"
              >
                With Expert Tuitions
              </motion.h2>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl"
            >
              Transform your academic journey with personalized 1-on-1 tutoring, 
              interactive live classes, and AI-powered study materials designed to 
              help you excel in every subject.
            </motion.p>

            {/* Features List with staggered animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="space-y-4"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + (index * 0.1) }}
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 group cursor-pointer"
                >
                  <motion.div 
                    className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300"
                    whileHover={{ rotate: 5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <span className="text-gray-700 font-medium text-lg group-hover:text-blue-600 transition-colors duration-300">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons with enhanced hover effects */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleScrollToContent}
                className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center space-x-3">
                  <span>Start Free Trial</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.span>
                </span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />
                {/* Ripple effect */}
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ scale: 0, opacity: 1 }}
                  whileHover={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center justify-center space-x-4 px-8 py-4 bg-white rounded-xl text-gray-800 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-300"
              >
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FaPlay className="text-blue-600" />
                  </div>
                  <motion.div
                    className="absolute inset-0 border-2 border-blue-300 rounded-xl"
                    initial={{ scale: 1, opacity: 0 }}
                    whileHover={{ scale: 1.2, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-lg">Watch Demo</div>
                  <div className="text-sm text-gray-500">See our platform in action</div>
                </div>
              </motion.button>
            </motion.div>

            {/* Stats with counter animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.2 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1.2 + (index * 0.1) }}
                  whileHover={{ y: -5 }}
                  className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/70 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 font-medium mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-gray-500">
                    {stat.suffix}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Image with smooth parallax */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ 
              duration: 1.2, 
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="relative lg:pt-16"
            style={{ filter: blur }}
          >
            {/* Main Image Container with smooth parallax */}
            <motion.div
              style={{ y, scale }}
              className="relative"
            >
              {/* Floating Elements with smooth movement */}
              <motion.div
                initial={{ y: 0, x: 0, rotate: 0 }}
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute -top-8 -left-8 w-28 h-28 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl backdrop-blur-sm border border-white/30 shadow-2xl"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <IoBookOutline className="text-4xl text-blue-600" />
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 0, x: 0, rotate: 0 }}
                animate={{ 
                  y: [0, 15, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.3 
                }}
                className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl backdrop-blur-sm border border-white/30 shadow-2xl"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <FaGraduationCap className="text-3xl text-purple-600" />
                </div>
              </motion.div>

              {/* Main Image */}
              <div className="relative w-full max-w-2xl mx-auto">
                {/* Image frame with smooth border animation */}
                <motion.div
                  animate={{ 
                    boxShadow: [
                      "0 20px 60px rgba(59, 130, 246, 0.1)",
                      "0 30px 80px rgba(147, 51, 234, 0.2)",
                      "0 20px 60px rgba(59, 130, 246, 0.1)"
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
                />
                  <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 to-purple-100">
                    <img 
                      src='/hero.png' 
                      alt="Students learning interactively" 
                      className="w-full h-full object-cover transform transition-transform duration-1000 hover:scale-105"
                    />
                  </div>
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                

                {/* Animated ring with smooth rotation */}
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute inset-0 border-2 border-dashed border-blue-300/50 rounded-3xl -m-4"
                />
              </div>
            </motion.div>

            {/* Floating Card - Student Testimonial */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.5 }}
              whileHover={{ scale: 1.05 }}
              className="absolute bottom-12 left-0 bg-white rounded-2xl p-5 shadow-2xl border border-gray-100 max-w-xs backdrop-blur-sm"
            >
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  95%
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">Score Improvement</div>
                  <div className="text-sm text-gray-600">Average student growth</div>
                </div>
              </div>
            </motion.div>

            {/* Floating Card - Live Classes */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.7 }}
              whileHover={{ scale: 1.05 }}
              className="absolute top-12 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-5 shadow-2xl max-w-xs backdrop-blur-sm"
            >
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <FaPlay className="text-2xl" />
                </div>
                <div>
                  <div className="font-bold text-lg">Live Classes</div>
                  <div className="text-sm opacity-90">Starting daily at 4 PM</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex">
                  {[...Array(4)].map((_, i) => (
                    <div 
                      key={i}
                      className="w-7 h-7 bg-white rounded-full -ml-2 border-2 border-blue-600 shadow"
                    />
                  ))}
                </div>
                <span className="text-sm">50+ joined</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
          animate={{ y: isVisible ? 0 : 50, opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            onClick={handleScrollToContent}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex flex-col items-center space-y-3 group cursor-pointer"
          >
            <span className="text-sm text-gray-500 font-medium group-hover:text-blue-600 transition-colors duration-300">
              Explore More
            </span>
            <div className="w-8 h-12 border-2 border-gray-300 rounded-full flex justify-center group-hover:border-blue-400 transition-colors duration-300">
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="w-1.5 h-4 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mt-2"
              />
            </div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;