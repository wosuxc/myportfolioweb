
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ZoomIn } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectModal from './ProjectModal';
import { PROJECTS } from '../data';
import { Project } from '../types';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="精选作品" 
          subtitle="以下是我在实习和个人探索过程中沉淀的部分项目，涵盖了不同的技术栈和应用场景。点击卡片查看更深度的技术细节。"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              layoutId={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleOpenModal(project)}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-50 cursor-pointer flex flex-col"
            >
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-coral/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center text-white p-6 text-center">
                  <ZoomIn size={48} className="mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300" />
                  <p className="font-bold text-lg">查看项目详情与技术挑战</p>
                </div>
                
                {/* Always visible floating link tags */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <div className="bg-white/90 backdrop-blur-md p-2 rounded-xl text-gray-700 shadow-sm">
                    <ExternalLink size={18} />
                  </div>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-cream text-coral text-xs font-bold rounded-lg border border-coral/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-coral transition-colors">{project.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-1 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <button 
                    className="inline-flex items-center gap-2 text-coral font-bold group/btn"
                  >
                    查看详情 
                    <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                      <ExternalLink size={16} />
                    </motion.span>
                  </button>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-gray-400 font-bold tracking-tighter uppercase">Read more</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#"
            className="px-10 py-4 bg-white border-2 border-coral text-coral font-bold rounded-2xl inline-block hover:bg-coral hover:text-white transition-all shadow-lg"
          >
            在 GitHub 探索更多项目
          </motion.a>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={handleCloseModal} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
