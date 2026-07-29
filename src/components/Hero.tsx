'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Terminal, Sparkles, Download, Code2, Layers, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Glow Orbs in Background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Available Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-sky-500/30 text-xs font-medium text-sky-300 shadow-lg shadow-sky-500/10"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for New Projects & Roles</span>
              <Sparkles className="w-3.5 h-3.5 text-sky-400 ml-1" />
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I&apos;m <span className="text-gradient-cyan">{PERSONAL_INFO.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-300 tracking-wide">
                {PERSONAL_INFO.title}
              </p>
            </motion.div>

            {/* Tagline / Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <a
                href="#projects"
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-medium shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2 group"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full glass-card hover:bg-slate-800/80 text-white font-medium border border-white/10 hover:border-sky-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                <span>Contact Me</span>
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                className="p-3.5 rounded-full glass-card hover:bg-slate-800/80 text-slate-300 hover:text-white border border-white/10 hover:border-sky-500/40 transition-all"
                title="Download Resume"
              >
                <Download className="w-5 h-5" />
              </a>
            </motion.div>

            {/* Social Icons Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-4 pt-6 text-slate-400 text-sm"
            >
              <span>Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg glass-card hover:text-sky-400 hover:border-sky-500/40 transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg glass-card hover:text-sky-400 hover:border-sky-500/40 transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Code Visualizer Widget */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Floating Tech Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-6 z-20 glass-card px-4 py-2 rounded-2xl border border-sky-500/30 flex items-center gap-2 shadow-xl shadow-sky-500/10"
              >
                <Code2 className="w-5 h-5 text-sky-400" />
                <span className="text-xs font-semibold text-slate-200">Next.js 15 App Router</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -right-6 z-20 glass-card px-4 py-2 rounded-2xl border border-purple-500/30 flex items-center gap-2 shadow-xl shadow-purple-500/10"
              >
                <Cpu className="w-5 h-5 text-purple-400" />
                <span className="text-xs font-semibold text-slate-200">TypeScript & AI LLMs</span>
              </motion.div>

              {/* Glass Code Editor Box */}
              <div className="glass-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-indigo-950/40">
                {/* Editor Bar */}
                <div className="px-4 py-3 bg-slate-900/90 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-sky-400" />
                    <span>developer.config.ts</span>
                  </div>
                  <div className="w-12" />
                </div>

                {/* Code Snippet Area */}
                <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed text-slate-300 space-y-2 bg-slate-950/80">
                  <p className="text-slate-500">{`// Engineering scalable systems`}</p>
                  <p>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-sky-300">developer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-indigo-400">name</span>: <span className="text-emerald-300">&apos;{PERSONAL_INFO.name}&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-indigo-400">role</span>: <span className="text-emerald-300">&apos;{PERSONAL_INFO.title}&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-indigo-400">coreStack</span>: [
                  </p>
                  <p className="pl-8 text-sky-300">
                    &apos;Next.js 15&apos;, &apos;React 19&apos;, &apos;TypeScript&apos;, &apos;Tailwind&apos;, &apos;Node.js&apos;, &apos;PostgreSQL&apos;
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-indigo-400">passion</span>: <span className="text-emerald-300">&apos;Building high-performance UI &amp; AI systems&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-indigo-400">status</span>: <span className="text-amber-400">&apos;Ready for impact&apos;</span>
                  </p>
                  <p>&#125;;</p>
                  <div className="pt-2 flex items-center gap-2 text-sky-400 font-semibold animate-pulse">
                    <span>&gt;</span>
                    <span>System initialized successfully.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
