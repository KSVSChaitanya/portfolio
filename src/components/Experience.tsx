'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle, ChevronRight } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export default function Experience() {
  const [filter, setFilter] = useState<'All' | 'Work' | 'Education'>('All');

  const filteredExperience = filter === 'All'
    ? EXPERIENCE_DATA
    : EXPERIENCE_DATA.filter(item => item.type === filter);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-grid-pattern">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-sky-400"
          >
            Career Timeline
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Experience & <span className="text-gradient-cyan">Background</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            My professional trajectory, engineering achievements, and educational foundation.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-16">
          {(['All', 'Work', 'Education'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                filter === type
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25 border border-sky-400/40'
                  : 'glass-card text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {type === 'Work' ? 'Work Experience' : type}
            </button>
          ))}
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {filteredExperience.map((item, idx) => {
            const isWork = item.type === 'Work';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Node Circle Marker */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-10 h-10 rounded-full glass-card border border-sky-500/40 flex items-center justify-center bg-slate-950 text-sky-400 group-hover:scale-110 group-hover:border-sky-400 shadow-lg shadow-sky-500/10 transition-all">
                  {isWork ? <Briefcase className="w-4 h-4" /> : <GraduationCap className="w-4 h-4 text-purple-400" />}
                </div>

                {/* Card Box */}
                <div className="glass-card glass-card-hover p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
                  {/* Role & Company Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {item.role}
                      </h4>
                      <p className="text-sky-400 font-semibold text-base flex items-center gap-2 mt-1">
                        <span>{item.company}</span>
                      </p>
                    </div>

                    {/* Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-white/10 text-slate-300 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-sky-400" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-white/10 text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-rose-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>

                  {/* Bullet Highlights */}
                  {item.achievements && item.achievements.length > 0 && (
                    <div className="space-y-2 pt-2">
                      {item.achievements.map((achieve, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <ChevronRight className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{achieve}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-sky-500/10 text-sky-300 text-xs font-mono border border-sky-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
