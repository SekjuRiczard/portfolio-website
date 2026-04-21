/**
 * Copyright (c) 2026 SekjuRiczard.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { motion } from 'framer-motion';
import { Mail, BriefcaseBusiness, Phone, FolderGit } from 'lucide-react';

export default function Contact() {
  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: 'your.email@example.com',
      href: 'mailto:your.email@example.com',
      gradient: 'from-blue-600 to-blue-800',
    },
    {
      icon: FolderGit,
      label: 'GitHub',
      value: 'github.com/SekjuRiczard',
      href: 'https://github.com/SekjuRiczard',
      gradient: 'from-purple-600 to-purple-800',
    },
    {
      icon: BriefcaseBusiness,
      label: 'LinkedIn',
      value: 'linkedin.com/in/yourprofile',
      href: 'https://linkedin.com/in/yourprofile',
      gradient: 'from-blue-500 to-blue-700',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+48 XXX XXX XXX',
      href: 'tel:+48XXXXXXXXX',
      gradient: 'from-orange-600 to-orange-800',
    },
  ];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto grid gap-12">
        <motion.div
          initial={{ opacity: 0, y: '1.25rem' }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center grid gap-4"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Looking for a Frontend Developer? I'm open to new collaboration
            opportunities. Contact me through any of the channels below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {contacts.map((contact, index) => (
            <ContactCard key={contact.label} contact={contact} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: '1.25rem' }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative group"
        >
          <div className="absolute -inset-[0.0625rem] bg-gradient-to-r from-blue-300 to-purple-300 rounded-xl opacity-0 group-hover:opacity-60 transition-opacity blur-sm" />

          <div className="relative bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 sm:p-8 text-center shadow-xl">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              Ready to Collaborate
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              I have commercial experience in web application development. I
              specialize in React, TypeScript, Tailwind CSS, and modern frontend
              tools. I typically respond within 24 hours.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCard({ contact, index }) {
  const Icon = contact.icon;

  const content = (
    <>
      <div
        className={`absolute inset-0 bg-gradient-to-r ${contact.gradient} opacity-0 group-hover:opacity-5 transition-opacity rounded-xl`}
      />

      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-lg bg-gradient-to-br ${contact.gradient} flex items-center justify-center border border-gray-200 group-hover:scale-110 transition-transform shadow-md`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        <div className="min-w-0">
          <h3 className="text-sm text-gray-500 mb-1">{contact.label}</h3>
          <p className="text-gray-900 font-medium break-all">{contact.value}</p>
        </div>
      </div>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: '1.25rem' }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="relative group"
    >
      <div className="absolute -inset-[0.0625rem] bg-gradient-to-r from-blue-300 to-purple-300 rounded-xl opacity-0 group-hover:opacity-40 transition-opacity blur-sm" />

      {contact.href ? (
        <a
          href={contact.href}
          target={contact.href.startsWith('http') ? '_blank' : undefined}
          rel={
            contact.href.startsWith('http') ? 'noopener noreferrer' : undefined
          }
          className="relative block bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 sm:p-6 hover:border-blue-300 transition-colors shadow-lg"
        >
          {content}
        </a>
      ) : (
        <div className="relative bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 sm:p-6 shadow-lg">
          {content}
        </div>
      )}
    </motion.div>
  );
}
