import React from 'react';
import ProjectCarousel from './ProjectCarousel';
import VideoPlayer from './VideoPlayer';
import { Calendar, Star, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, showVideos = false }) => {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(147,51,234,0.15)] group overflow-hidden">
      {/* Featured Badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-20 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
          <Star className="w-3 h-3 fill-current" />
          Featured
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Media Section */}
        <div className="mb-6">
          {showVideos && project.videos && project.videos.length > 0 ? (
            <div className="space-y-4">
              {project.videos.map((video, index) => (
                <VideoPlayer
                  key={index}
                  src={video}
                  title={`${project.title} - Demo ${index + 1}`}
                  poster={project.images?.[0]}
                />
              ))}
              {project.images && project.images.length > 0 && (
                <ProjectCarousel images={project.images} title={project.title} />
              )}
            </div>
          ) : (
            <ProjectCarousel images={project.images} title={project.title} />
          )}
        </div>

        {/* Project Info */}
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300 leading-tight">
              {project.title}
            </h3>
            <div className="flex items-center gap-2 text-purple-400 text-sm font-medium bg-purple-500/10 px-3 py-1 rounded-full whitespace-nowrap">
              <Calendar className="w-3 h-3" />
              {project.year}
            </div>
          </div>

          <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="text-xs px-3 py-1 bg-purple-600/20 text-purple-200 rounded-full border border-purple-500/30 hover:bg-purple-600/30 transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors duration-300 group/btn">
              <span>View Details</span>
              <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;