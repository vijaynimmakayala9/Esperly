import React, { useState, useEffect, useRef } from 'react';
import { 
  FaGraduationCap, 
  FaBars, 
  FaTimes,
  FaBook,
  FaTrophy,
  FaQuestionCircle,
  FaPhoneAlt,
  FaChevronDown,
  FaCalculator,
  FaFlask,
  FaLanguage,
  FaMicroscope,
  FaHistory,
  FaUserGraduate,
  FaArrowRight,
  FaSearch,
  FaStar,
  FaChartLine,
  FaMedal
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState(null);
  const navbarRef = useRef(null);
  const megaMenuRef = useRef(null);
  const menuTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Close mega menu on scroll
    const handleScrollCloseMenu = () => {
      setHoveredMenu(null);
    };
    window.addEventListener('scroll', handleScrollCloseMenu);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleScrollCloseMenu);
    };
  }, []);

  // Close mega menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        if (!navbarRef.current?.contains(event.target)) {
          setHoveredMenu(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const subjectsData = {
    categories: [
      {
        title: "Science Stream",
        icon: <FaFlask />,
        color: "from-blue-500 to-cyan-500",
        subjects: [
          { name: "Physics", grades: "11-12", icon: "⚛️" },
          { name: "Chemistry", grades: "11-12", icon: "🧪" },
          { name: "Biology", grades: "11-12", icon: "🧬" },
          { name: "Mathematics", grades: "9-12", icon: "📐" },
        ]
      },
      {
        title: "Commerce Stream",
        icon: <FaChartLine />,
        color: "from-green-500 to-emerald-500",
        subjects: [
          { name: "Accountancy", grades: "11-12", icon: "💰" },
          { name: "Economics", grades: "11-12", icon: "📈" },
          { name: "Business Studies", grades: "11-12", icon: "🏢" },
          { name: "Mathematics", grades: "11-12", icon: "📊" },
        ]
      },
      {
        title: "Arts & Humanities",
        icon: <FaBook />,
        color: "from-purple-500 to-pink-500",
        subjects: [
          { name: "History", grades: "6-12", icon: "🏛️" },
          { name: "Geography", grades: "6-12", icon: "🌍" },
          { name: "Political Science", grades: "11-12", icon: "⚖️" },
          { name: "Psychology", grades: "11-12", icon: "🧠" },
        ]
      },
      {
        title: "Languages",
        icon: <FaLanguage />,
        color: "from-orange-500 to-red-500",
        subjects: [
          { name: "English", grades: "All", icon: "🇬🇧" },
          { name: "Hindi", grades: "All", icon: "🇮🇳" },
          { name: "Sanskrit", grades: "6-12", icon: "📜" },
          { name: "French", grades: "8-12", icon: "🇫🇷" },
        ]
      },
      {
        title: "Competitive Exams",
        icon: <FaTrophy />,
        color: "from-yellow-500 to-orange-500",
        subjects: [
          { name: "IIT-JEE", level: "Advanced", icon: "🎯" },
          { name: "NEET", level: "Medical", icon: "⚕️" },
          { name: "Foundation", level: "6-10", icon: "📚" },
          { name: "Olympiads", level: "All", icon: "🥇" },
        ]
      },
      {
        title: "Computer Science",
        icon: <FaUserGraduate />,
        color: "from-indigo-500 to-purple-500",
        subjects: [
          { name: "Programming", grades: "9-12", icon: "💻" },
          { name: "Web Development", grades: "9-12", icon: "🌐" },
          { name: "Data Science", grades: "11-12", icon: "📊" },
          { name: "AI Basics", grades: "10-12", icon: "🤖" },
        ]
      }
    ]
  };

  const achievementsData = {
    categories: [
      {
        title: "Academic Excellence",
        icon: <FaMedal />,
        color: "from-blue-500 to-purple-500",
        achievements: [
          { title: "98.5% Success Rate", year: "2024" },
          { title: "250+ Rankers", year: "JEE/NEET" },
          { title: "95% Score Improvement", year: "Average" },
          { title: "50+ State Toppers", year: "2023-24" },
        ]
      },
      {
        title: "Student Growth",
        icon: <FaUserGraduate />,
        color: "from-green-500 to-teal-500",
        achievements: [
          { title: "5,000+ Students", year: "Enrolled" },
          { title: "50+ Cities", year: "Across India" },
          { title: "100% Satisfaction", year: "Feedback" },
          { title: "24/7 Support", year: "Always Available" },
        ]
      },
      {
        title: "Awards & Recognition",
        icon: <FaStar />,
        color: "from-yellow-500 to-orange-500",
        achievements: [
          { title: "Best Tuition Center", year: "2024" },
          { title: "Innovative Teaching", year: "Award 2023" },
          { title: "Top Results", year: "District Level" },
          { title: "Parent's Choice", year: "2023-24" },
        ]
      },
      {
        title: "Infrastructure",
        icon: <FaFlask />,
        color: "from-red-500 to-pink-500",
        achievements: [
          { title: "Smart Classrooms", year: "Digital" },
          { title: "Study Material", year: "Comprehensive" },
          { title: "Library Access", year: "10,000+ Books" },
          { title: "Labs & Equipment", year: "Modern" },
        ]
      }
    ]
  };

  const navLinks = [
    { name: 'Home', href: '#', icon: null, hasMegaMenu: false },
    { 
      name: 'Subjects', 
      href: '#subjects', 
      icon: <FaChevronDown className="ml-2 text-xs" />,
      hasMegaMenu: true,
      data: subjectsData
    },
    { 
      name: 'Achievements', 
      href: '#achievements', 
      icon: <FaChevronDown className="ml-2 text-xs" />,
      hasMegaMenu: true,
      data: achievementsData
    },
    { name: 'FAQs', href: '#faqs', icon: <FaQuestionCircle className="ml-2" />, hasMegaMenu: false },
    { name: 'Reach Us', href: '#contact', icon: <FaPhoneAlt className="ml-2" />, hasMegaMenu: false },
  ];

  const handleMouseEnter = (menu, data) => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
    }
    setHoveredMenu(menu);
  };

  const handleMouseLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setHoveredMenu(null);
    }, 200);
  };

  const MegaMenuContent = () => {
    if (!hoveredMenu) return null;

    const data = hoveredMenu === 'subjects' ? subjectsData : achievementsData;
    const isSubjects = hoveredMenu === 'subjects';

    return (
      <div className="p-4 md:p-6 max-h-[70vh] overflow-y-auto">
        <div className="mb-6 text-center">
          <h3 className="text-2xl font-bold text-gray-900">
            {isSubjects ? 'Browse All Subjects' : 'Our Achievements'}
          </h3>
          <p className="text-gray-600 mt-1">
            {isSubjects ? 'Choose from our comprehensive curriculum' : 'Celebrating excellence in education'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.categories.map((category, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-all duration-300 hover:border-blue-200"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                  {category.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900">{category.title}</h4>
              </div>
              
              <div className="space-y-2">
                {(isSubjects ? category.subjects : category.achievements).map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      {isSubjects && (
                        <span className="text-xl">{item.icon}</span>
                      )}
                      <div>
                        <div className="font-medium text-gray-900">
                          {isSubjects ? item.name : item.title}
                        </div>
                        <div className="text-sm text-gray-500">
                          {isSubjects ? `Grades: ${item.grades}` : item.year}
                        </div>
                      </div>
                    </div>
                    <FaArrowRight className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300">
            {isSubjects ? 'View All Subjects →' : 'View All Achievements →'}
          </button>
        </div>
      </div>
    );
  };

  // Calculate mega menu position
  const getMegaMenuStyle = () => {
    if (!navbarRef.current) return {};
    
    const navbarRect = navbarRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    
    // Calculate center position
    const megaMenuWidth = Math.min(viewportWidth - 40, 1200); // Max width with padding
    const leftPosition = Math.max(20, (viewportWidth - megaMenuWidth) / 2);
    
    return {
      left: `${leftPosition}px`,
      width: `${megaMenuWidth}px`,
    };
  };

  return (
    <>
      <nav
        ref={navbarRef}
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-xl py-3'
            : 'bg-white py-5 border-b border-gray-100'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <FaGraduationCap className="text-3xl sm:text-4xl text-blue-600" />
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                <span className="text-blue-600">Esperly</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2 relative">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.hasMegaMenu && handleMouseEnter(link.name.toLowerCase())}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={link.href}
                    className={`flex items-center px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                      hoveredMenu === link.name.toLowerCase()
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50/50'
                    }`}
                  >
                    {link.name}
                    {link.icon}
                  </a>
                </div>
              ))}
              <button className="ml-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-lg">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-2xl text-gray-800 hover:text-blue-600 transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mega Menu - Desktop */}
        <AnimatePresence>
          {hoveredMenu && (
            <motion.div
              ref={megaMenuRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="hidden lg:block absolute top-full mt-1 z-50"
              style={getMegaMenuStyle()}
              onMouseEnter={() => handleMouseEnter(hoveredMenu)}
              onMouseLeave={handleMouseLeave}
            >
              {/* Arrow indicator */}
              <div className="flex justify-center mb-[-1px]">
                <div className="w-4 h-4 bg-white rotate-45 border-t border-l border-gray-200"></div>
              </div>
              
              <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
                <MegaMenuContent />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white shadow-2xl rounded-b-2xl overflow-hidden max-h-[100vh] overflow-y-auto"
            >
              <div className="px-4 py-6">
                <div className="space-y-2">
                  {navLinks.map((link) => (
                    <div key={link.name} className="border-b border-gray-100 last:border-b-0">
                      <a
                        href={link.href}
                        className="flex items-center justify-between p-4 text-lg font-medium text-gray-800 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
                        onClick={() => {
                          if (!link.hasMegaMenu) setIsMenuOpen(false);
                        }}
                      >
                        <div className="flex items-center">
                          {link.icon && <span className="mr-3">{link.icon}</span>}
                          {link.name}
                        </div>
                        {link.hasMegaMenu && (
                          <FaChevronDown className="text-gray-400" />
                        )}
                      </a>
                      
                      {/* Mobile Mega Menu Items */}
                      {link.hasMegaMenu && (
                        <div className="pl-4 pr-2 pb-4">
                          <div className="bg-gray-50 rounded-xl p-4">
                            <div className="mb-3">
                              <h4 className="font-semibold text-gray-900 text-lg mb-2">
                                {link.name === 'Subjects' ? 'Popular Subjects' : 'Key Achievements'}
                              </h4>
                              <div className="grid grid-cols-2 gap-3">
                                {(link.name === 'Subjects' ? subjectsData.categories.slice(0, 2) : achievementsData.categories.slice(0, 2)).map((category, idx) => (
                                  <div key={idx} className="bg-white rounded-lg p-3">
                                    <div className="flex items-center space-x-2 mb-2">
                                      <div className={`p-1.5 rounded-md bg-gradient-to-r ${category.color} text-white text-sm`}>
                                        {category.icon}
                                      </div>
                                      <div className="text-sm font-medium text-gray-900">{category.title}</div>
                                    </div>
                                    <div className="space-y-1.5">
                                      {(link.name === 'Subjects' ? category.subjects.slice(0, 2) : category.achievements.slice(0, 2)).map((item, itemIdx) => (
                                        <div key={itemIdx} className="text-sm text-gray-700">
                                          • {link.name === 'Subjects' ? item.name : item.title}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-medium text-sm">
                              View All {link.name}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <button 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 mb-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started Now
                  </button>
                  <div className="text-center">
                    <a href="tel:+911234567890" className="inline-flex items-center space-x-2 text-blue-600 font-semibold text-sm">
                      <FaPhoneAlt />
                      <span>+91 12345 67890</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Click-outside handler for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden bg-black/20 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-20 lg:h-24"></div>
    </>
  );
};

export default Navbar;