'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Cloud, Cpu, Sparkles, CheckCircle, Code, Users } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return Layout;
      case 'Server': return Server;
      case 'Cloud': return Cloud;
      case 'Cpu': return Cpu;
      case 'Code': return Code;
      case 'Users': return Users;
      default: return Layout;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-sky-400"
          >
            Technical Expertise
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Skills & <span className="text-gradient-cyan">Technology Stack</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            A breakdown of my technical toolkit, languages, frameworks, and infrastructure proficiency.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {SKILL_CATEGORIES.map((category, idx) => {
            const IconComp = getCategoryIcon(category.iconName);
            const isActive = activeCategory === idx;
            return (
              <button
                key={category.title}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25 border border-sky-400/40'
                    : 'glass-card text-slate-400 hover:text-white border border-white/10 hover:border-sky-500/30'
                }`}
              >
                <IconComp className={`w-4 h-4 ${isActive ? 'text-white' : 'text-sky-400'}`} />
                <span>{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {SKILL_CATEGORIES[activeCategory].skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="glass-card p-5 rounded-2xl border border-white/10 relative group hover:border-sky-500/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-sky-400" />
                  <span className="font-semibold text-white text-base">{skill.name}</span>
                </div>
                {skill.badge && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 font-medium border border-sky-500/20">
                    {skill.badge}
                  </span>
                )}
              </div>

              {/* Progress Bar Container */}
              <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: 0.1 + idx * 0.05, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 rounded-full"
                />
              </div>
              <div className="flex justify-between items-center text-xs text-slate-400 mt-2 font-mono">
                <span>Proficiency</span>
                <span>{skill.level}%</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
