/**
 * Copyright (c) 2026 SekjuRiczard.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderGit2, Mail, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto grid gap-12">
        {/* HERO */}
        <div className="grid place-items-center min-h-[calc(100vh-4rem)]">
          <div className="w-full text-center grid gap-10">
            {/* BOX */}
            <motion.div
              initial={{ opacity: 0, y: '1.25rem' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              <div className="absolute -inset-[0.0625rem] bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 rounded-2xl opacity-60 group-hover:opacity-80 transition-opacity blur-sm" />

              <div className="relative bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 sm:p-8 lg:p-12 shadow-xl grid gap-6">
                {/* badge */}
                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-200 mx-auto"
                >
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-700 font-medium">
                    For IT Recruiters
                  </span>
                </motion.div>

                {/* heading */}
                <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-600 bg-clip-text text-transparent">
                    Welcome to my
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Portfolio
                  </span>
                </h1>

                {/* description */}
                <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
                  I'm a Frontend Developer specializing in React, TypeScript,
                  and modern web technologies. I've prepared an overview of my
                  best projects for you.
                </p>

                {/* button */}
                <div className="flex justify-center">
                  <Link to="/portfolio">
                    <motion.button
                      className="relative group/btn inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-base sm:text-lg overflow-hidden shadow-lg"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      animate={{
                        boxShadow: [
                          '0 0 1.25rem rgba(99,102,241,0.3)',
                          '0 0 2rem rgba(99,102,241,0.5)',
                          '0 0 1.25rem rgba(99,102,241,0.3)',
                        ],
                      }}
                      transition={{
                        boxShadow: {
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }}
                    >
                      <span>View My Projects</span>
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />

                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover/btn:opacity-100 transition-opacity"
                        style={{ zIndex: -1 }}
                      />
                    </motion.button>
                  </Link>
                </div>

                <p className="text-gray-500 text-sm">
                  💼 Ready for immediate employment • 🚀 Commercial experience
                </p>
              </div>
            </motion.div>

            {/* NAV CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <SiteMapCard
                to="/portfolio"
                icon={FolderGit2}
                title="Portfolio"
                description="Browse my projects in an interactive directory tree format"
                delay={0.2}
              />
              <SiteMapCard
                to="/contact"
                icon={Mail}
                title="Contact"
                description="Get in touch with me - email, LinkedIn, GitHub"
                delay={0.3}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteMapCard({ to, icon: Icon, title, description, delay }) {
  return (
    <Link to={to} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: '1.25rem' }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay }}
        whileHover={{ y: '-0.25rem' }}
        className="relative group h-full"
      >
        <div className="absolute -inset-[0.0625rem] bg-gradient-to-r from-blue-300 to-purple-300 rounded-xl opacity-0 group-hover:opacity-60 transition-opacity blur-sm" />

        <div className="relative bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 sm:p-6 h-full grid gap-3 hover:border-gray-300 transition shadow-lg">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center border border-blue-200 group-hover:scale-110 transition-transform shadow-md">
            <Icon className="w-6 h-6 text-white" />
          </div>

          <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
            {title}
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
      </motion.div>
    </Link>
  );
}
