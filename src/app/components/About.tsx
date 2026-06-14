import React from 'react';
import { BookOpen, Code2, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <div className="w-16 h-1 bg-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
          >
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
              <GraduationCap size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Education</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              Currently pursuing my Bachelor of Technology in Computer Science and Engineering. Maintaining a strong academic record while actively participating in tech communities.
            </p>
            <div className="text-sm font-medium text-slate-900 border-t border-slate-100 pt-4">
              Expected Graduation: 2026
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
          >
            <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center mb-6">
              <Code2 size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Development</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              I love turning ideas into reality using code. My focus is on writing clean, efficient, and maintainable code to build robust software systems and web applications.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
          >
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Continuous Learning</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              The tech landscape is always evolving, and so am I. I spend my free time exploring new frameworks, reading tech blogs, and working on side projects to expand my skillset.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
