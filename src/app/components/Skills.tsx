import React from 'react';
import { motion } from 'motion/react';

const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "Python", "C++", "JavaScript", "TypeScript", "SQL"]
  },
  {
    title: "Frontend",
    skills: ["React", "HTML5", "CSS3", "Tailwind CSS", "Next.js"]
  },
  {
    title: "Backend & Database",
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "MySQL"]
  },
  {
    title: "Tools & Others",
    skills: ["Git", "GitHub", "Docker", "Linux", "VS Code", "Figma"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Technical Skills</h2>
          <div className="w-16 h-1 bg-indigo-600 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Technologies and tools I've worked with during my coursework and personal projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-50 rounded-2xl p-8 border border-slate-100"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-4 py-2 bg-white text-slate-700 font-medium rounded-lg shadow-sm border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
