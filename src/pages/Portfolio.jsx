/**
 * Copyright (c) 2026 SekjuRiczard.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Folder,
  FolderOpen,
  Eye,
  FolderGit,
  FileText,
} from 'lucide-react';
import { mainProjects } from '../data/projects.js';

export default function Portfolio() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-5xl mx-auto grid gap-10">
        <header className="grid gap-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              My Projects
            </span>
          </h1>
          <p className="text-gray-800 text-base sm:text-lg">
            Explore my projects in an interactive directory tree format.
          </p>
          <p className="text-gray-600 text-base sm:text-lg">
            Click and expand a folder to see project details, tech stack, and
            links to live demos and repositories.
          </p>
        </header>

        <FileTree projects={mainProjects} />
      </div>
    </section>
  );
}

function FileTree({ projects }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 sm:p-6 lg:p-8 shadow-xl overflow-hidden">
      <div className="flex items-center gap-2 mb-6 text-gray-600">
        <FolderOpen className="w-5 h-5 text-blue-600" />
        <span className="font-mono text-sm">~/projects</span>
      </div>

      <div className="grid gap-2">
        {projects.map((project) => (
          <FolderItem key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

function FolderItem({ project, depth = 0 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = project.children?.length > 0;

  return (
    <div className="relative">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left group"
      >
        <div
          className="grid grid-cols-[auto_auto_1fr] items-start gap-3 p-3 sm:p-4 rounded-lg border border-transparent hover:border-blue-200 hover:bg-blue-50/50 transition"
          style={{ paddingLeft: `${depth * 1.25}rem` }}
        >
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
            className="mt-1"
          >
            <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-blue-600" />
          </motion.div>

          <div className="mt-0.5">
            {isExpanded ? (
              <FolderOpen className="w-5 h-5 text-blue-600" />
            ) : (
              <Folder className="w-5 h-5 text-gray-500 group-hover:text-blue-600" />
            )}
          </div>

          <div className="min-w-0">
            <h3 className="font-mono text-sm sm:text-base text-gray-900 truncate group-hover:text-blue-700">
              {project.name}
            </h3>

            {depth === 0 && (
              <div className="mt-1 grid gap-2">
                <p className="text-sm text-gray-600 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs rounded border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            {hasChildren ? (
              <div className="grid gap-2 mt-2">
                {project.children.map((child) => (
                  <FolderItem
                    key={child.id}
                    project={child}
                    depth={depth + 1}
                  />
                ))}
              </div>
            ) : (
              <div
                className="mt-3 grid gap-2"
                style={{ paddingLeft: `${(depth + 1) * 1.25}rem` }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {project.preview && (
                    <ActionButton
                      to={project.preview}
                      icon={Eye}
                      label="Preview"
                      gradient="from-blue-600 to-blue-800"
                    />
                  )}
                  {project.repo && (
                    <ActionButton
                      href={project.repo}
                      icon={FolderGit}
                      label="Repo"
                      gradient="from-purple-600 to-purple-800"
                    />
                  )}
                  {project.readme && (
                    <ActionButton
                      href={project.readme}
                      icon={FileText}
                      label="README"
                      gradient="from-gray-600 to-gray-800"
                    />
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ActionButton({ to, href, icon: Icon, label, gradient }) {
  const className =
    'relative overflow-hidden rounded-lg p-3 flex items-center gap-2 border border-gray-200 hover:border-blue-300 transition shadow-sm hover:shadow-md';

  const content = (
    <>
      <div
        className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 hover:opacity-10 transition`}
      />
      <Icon className="w-4 h-4 text-gray-600 relative z-10" />
      <span className="text-sm font-medium text-gray-700 relative z-10 truncate">
        {label}
      </span>
    </>
  );

  return to ? (
    <Link to={to} className={className}>
      {content}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  );
}
