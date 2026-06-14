import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 pb-16 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block px-3 py-1 mb-6 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium">
            👋 Welcome to my portfolio
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
            Hi, I'm a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">B.Tech CSE</span> Student.
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
            I'm passionate about software engineering, building scalable applications, and solving complex problems with clean code. Currently exploring full-stack development and AI.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <a href="#projects" className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-colors">
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#" className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-full font-medium hover:bg-slate-50 transition-colors shadow-sm">
              Resume <Download size={18} />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4 text-slate-500">
            <span className="text-sm font-medium">Connect with me:</span>
            <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-indigo-100 hover:text-indigo-600 transition-colors"><Github size={20} /></a>
            <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-indigo-100 hover:text-indigo-600 transition-colors"><Linkedin size={20} /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-[2rem] overflow-hidden relative z-10 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1621361365424-06f0e1eb5c49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGFwdG9wJTIwY29kZXxlbnwxfHx8fDE3ODE0NDQ3NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
              alt="Student coding on laptop" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-indigo-100 to-cyan-50 rounded-full blur-3xl opacity-70"></div>
        </motion.div>
      </div>
    </section>
  );
};
