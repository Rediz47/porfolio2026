import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types';

import project1Img from './1project.png';

const projects: Project[] = [
  {
    id: 1,
    title: "3D Car Showcase",
    description: "car color customization, auto-rotation, headlights toggle, and door animations",
    tech: ["React", "Three.js", "TypeScript"],
    image: project1Img,
    link: "https://3d-car-web.netlify.app/"
  },
]
const Projects: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
        <p className="text-zinc-400 max-w-xl mx-auto">
          A collection of my best work, ranging from complex web applications to experimental creative coding.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-3xl overflow-hidden cursor-pointer bg-zinc-900/40 border border-white/5"
            >
            {/* Image */}
            <div className="relative h-48 md:h-80 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Content Below Image */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                <div className="flex gap-2">
                  <a href={project.link} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
                    <Github size={18} />
                  </a>
                  <a href={project.link} className="p-2 bg-primary rounded-full hover:bg-primary/80 transition-colors text-white">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
              
              <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-primary">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            </motion.div>
          </a>
        ))}
      </div>
    </motion.div>
  );
};

export default Projects;
