'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2, GitCommit, ShieldCheck, Zap, Code, Cpu, Flame, GraduationCap, Briefcase, Target, Layers, BookOpen, Award } from 'lucide-react';
import { PERSONAL_INFO, STATS_DATA } from '../data/portfolioData';

const HIGHLIGHT_CARDS = [
  {
    icon: Award,
    title: "Certifications",
    description: "Completed a 120-hour Web Development Internship Certification organized by OTP Technologies Pvt Ltd in collaboration with APSCHE.",
    color: "from-amber-500/20 to-orange-500/20",
    borderColor: "border-amber-500/30",
    iconColor: "text-amber-400"
  },
  {
    icon: Layers,
    title: "Tech Stack",
    description: "Strong foundation in C and Java, along with modern full-stack web development using HTML, CSS, JavaScript, React, and MongoDB.",
    color: "from-sky-500/20 to-blue-500/20",
    borderColor: "border-sky-500/30",
    iconColor: "text-sky-400"
  },
  {
    icon: BookOpen,
    title: "Course Work",
    description: "Currently pursuing B.Tech in Computer Science & Engineering, building a robust understanding of core software engineering and programming principles.",
    color: "from-purple-500/20 to-indigo-500/20",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-400"
  },
  {
    icon: Target,
    title: "Career Objective",
    description: "A highly motivated student eager to apply problem-solving abilities and technical skills to real-world software projects and innovative solutions.",
    color: "from-rose-500/20 to-pink-500/20",
    borderColor: "border-rose-500/30",
    iconColor: "text-rose-400"
  }
];

export default function About() {
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return Clock;
      case 'CheckCircle2': return CheckCircle2;
      case 'GitCommit': return GitCommit;
      case 'ShieldCheck': return ShieldCheck;
      case 'GraduationCap': return GraduationCap;
      case 'Briefcase': return Briefcase;
      case 'Code': return Code;
      default: return CheckCircle2;
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dots-pattern">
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
            About Me
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Engineering <span className="text-gradient-cyan">Exceptional Digital Experiences</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg leading-relaxed"
          >
            {PERSONAL_INFO.bio}
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {STATS_DATA.map((stat, idx) => {
            const IconComp = getIconComponent(stat.iconName);
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/10 transition-colors" />
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      {stat.value}
                    </div>
                  </div>
                </div>
                <div className="text-sm font-semibold text-slate-200">{stat.label}</div>
                <div className="text-xs text-slate-400 mt-1">{stat.subtext}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering Philosophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHT_CARDS.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-card glass-card-hover p-6 rounded-2xl border ${card.borderColor} relative group overflow-hidden`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 border border-white/10`}>
                  <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{card.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
