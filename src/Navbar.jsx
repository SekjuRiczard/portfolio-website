/**
 * Copyright (c) 2026 SekjuRiczard.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Link, Outlet, useLocation } from 'react-router';
import { motion } from 'framer-motion';
import { Home, Mail, FolderGit } from 'lucide-react';
import { path } from 'framer-motion/client';

export default function Navbar() {
  const location = useLocation();
  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/portfolio', label: 'Portfolio', icon: FolderGit },
    { to: '/contact', label: 'Contact', icon: Mail },
  ];
  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="bg-white text-gray-900">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-0 -left-1/4 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-0 -right-1/4 w-96 h-96 bg-gradient-to-br from-pink-200 to-orange-200 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-200 to-blue-200 rounded-full blur-3xl"
        />
      </div>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a
              href="https://github.com/SekjuRiczard"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 group"
            >
              <motion.div
                className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center border border-gray-300 group-hover:border-gray-400 transition-colors shadow-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FolderGit className="w-5 h-5 text-white" />
              </motion.div>
              <div className="hidden sm:block">
                <div className="text-sm text-gray-500">GitHub</div>
                <div className="text-base font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                  SekjuRiczard
                </div>
              </div>
            </a>
            <div className="flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.to);

                return (
                  <Link key={link.to} to={link.to}>
                    <motion.div
                      className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors relative ${
                        active
                          ? 'text-gray-900'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden sm:inline text-sm font-medium">
                        {link.label}
                      </span>
                      {active && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg border border-gray-200 shadow-sm"
                          style={{ zIndex: -1 }}
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}
