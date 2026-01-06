
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle, Lightbulb } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl custom-scrollbar"
        >
          {/* Header */}
          <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md px-8 py-6 flex justify-between items-center border-b border-gray-100">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{project.title}</h2>
              <div className="flex gap-2 mt-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 bg-coral/10 text-coral text-[10px] font-bold uppercase tracking-wider rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-3 bg-gray-100 text-gray-500 rounded-2xl hover:bg-coral hover:text-white transition-all"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Left Side: Media & Features */}
              <div className="lg:col-span-3 space-y-8">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-video bg-gray-100">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                
                {project.screenshots && project.screenshots.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    {project.screenshots.map((src, i) => (
                      <div key={i} className="rounded-2xl overflow-hidden aspect-video shadow-sm border border-gray-100">
                        <img src={src} alt={`${project.title} screenshot ${i}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <CheckCircle className="text-green-500" size={24} /> 核心功能
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {project.features?.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600 bg-cream/50 p-3 rounded-xl border border-coral/5">
                        <span className="w-1.5 h-1.5 bg-coral rounded-full mt-2 shrink-0" />
                        <span className="text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Side: Details & Challenges */}
              <div className="lg:col-span-2 space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-800">项目背景</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.longDescription || project.description}
                  </p>
                </div>

                <div className="p-6 bg-coral/5 rounded-3xl border border-coral/10 space-y-4">
                  <h3 className="text-xl font-bold text-coral flex items-center gap-2">
                    <Lightbulb size={24} /> 挑战与解决
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed italic">
                    {project.challenges}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100 flex flex-wrap gap-4">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] bg-coral text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-coral/20"
                  >
                    访问线上 Demo <ExternalLink size={18} />
                  </a>
                  {project.github && (
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="flex-1 min-w-[140px] bg-white border-2 border-gray-100 text-gray-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:border-coral hover:text-coral transition-all"
                    >
                      GitHub 源码 <Github size={18} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
