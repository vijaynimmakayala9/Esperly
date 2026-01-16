import React from 'react';
import { motion } from 'framer-motion';
import { FaBookOpen, FaUserGraduate, FaChartBar, FaClock, FaUsers, FaMobileAlt } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaBookOpen />,
      title: 'Personalized Learning',
      description: 'Customized study plans based on your learning style and pace.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <FaUserGraduate />,
      title: 'Expert Tutors',
      description: 'Learn from certified educators with 10+ years of experience.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <FaChartBar />,
      title: 'Progress Tracking',
      description: 'Real-time analytics to monitor your academic growth.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <FaClock />,
      title: 'Flexible Schedule',
      description: 'Learn anytime, anywhere with 24/7 class availability.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <FaUsers />,
      title: 'Interactive Classes',
      description: 'Live sessions with interactive whiteboard and group discussions.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile App',
      description: 'Access lessons and track progress on the go.',
      color: 'from-yellow-500 to-orange-500'
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-blue-600">EduMaster</span>
          </h2>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto">
            We combine innovative teaching methods with cutting-edge technology
            to deliver exceptional learning experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} text-white text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;