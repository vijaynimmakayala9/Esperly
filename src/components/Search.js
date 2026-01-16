import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaTimes,
  FaBookOpen,
  FaUserGraduate,
} from "react-icons/fa";

const Search = () => {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  // Mock suggestions (can be replaced with API)
  const suggestions = [
    "Physics – Grade 11",
    "Chemistry – NEET",
    "Mathematics – JEE",
    "English Grammar",
    "Biology – Class 12",
    "Foundation Course",
  ].filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Your <span className="text-blue-600">Course</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Search subjects, classes, or competitive exam courses
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div
            className={`flex items-center bg-white rounded-2xl shadow-xl border transition-all duration-300 ${
              focused
                ? "border-blue-500 shadow-blue-200"
                : "border-gray-200"
            }`}
          >
            {/* Icon */}
            <div className="px-5 text-xl text-gray-400">
              <FaSearch />
            </div>

            {/* Input */}
            <input
              type="text"
              placeholder="Search Physics, JEE, NEET, English..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              className="w-full py-5 text-lg outline-none placeholder-gray-400"
            />

            {/* Clear */}
            {query && (
              <button
                onClick={() => setQuery("")}
                className="px-5 text-gray-400 hover:text-gray-600 transition"
              >
                <FaTimes />
              </button>
            )}
          </div>

          {/* Suggestions Dropdown */}
          {focused && query && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute w-full mt-3 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-20"
            >
              {suggestions.length ? (
                suggestions.map((item, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-6 py-4 hover:bg-blue-50 flex items-center gap-4 transition"
                  >
                    <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      {index % 2 === 0 ? (
                        <FaBookOpen />
                      ) : (
                        <FaUserGraduate />
                      )}
                    </div>
                    <span className="font-medium text-gray-800">
                      {item}
                    </span>
                  </button>
                ))
              ) : (
                <div className="px-6 py-6 text-gray-500 text-center">
                  No results found
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Search;
