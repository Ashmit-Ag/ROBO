import React from 'react';
import ProjectCarousel from './ProjectCarousel';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/10 rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(147,51,234,0.2)] group">
      {/* Mystical Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        {/* Project Images Carousel */}
        <div className="mb-6">
          <ProjectCarousel images={project.images} title={project.title} />
        </div>

        {/* Project Info */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
              {project.title}
            </h3>
            <span className="text-purple-400 text-sm font-medium bg-purple-500/20 px-3 py-1 rounded-full">
              {project.year}
            </span>
          </div>

          <p className="text-gray-300 leading-relaxed text-sm">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="text-xs px-3 py-1 bg-purple-600/30 text-purple-200 rounded-full border border-purple-500/30 hover:bg-purple-600/40 transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;