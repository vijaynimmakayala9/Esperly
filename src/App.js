import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Search from './components/Search';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-blue-50 min-h-screen">
      <Navbar />
      <Hero />
      <ScrollToTop/>
      <Search/>
      <Features />
      {/* <Courses />
      <Tutors />
      <Testimonials />
      <Footer /> */}
    </div>
  );
}

export default App;