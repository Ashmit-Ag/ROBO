import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { uiProjects } from '../data/mock';
import { Palette, Monitor, Smartphone } from 'lucide-react';

const UIPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 pt-20">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-400/5 rounded-full blur-2xl animate-pulse delay-500" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-4 rounded-full shadow-[0_0_30px_rgba(147,51,234,0.5)]">
              <Palette className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-purple-300 to-purple-500 bg-clip-text text-transparent mb-6">
            UI Design
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Crafting immersive and intuitive user interfaces for Roblox games. From fantasy RPG systems to futuristic HUDs, 
            I create designs that enhance player experience and bring worlds to life.
          </p>

          {/* Stats Cards */}
          <div className="flex justify-center gap-8 mt-12">
            <div className="bg-purple-900/30 rounded-lg p-6 border border-purple-500/20 backdrop-blur-sm">
              <Monitor className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">15+</div>
              <div className="text-sm text-purple-300">UI Systems</div>
            </div>
            <div className="bg-purple-900/30 rounded-lg p-6 border border-purple-500/20 backdrop-blur-sm">
              <Smartphone className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">Mobile</div>
              <div className="text-sm text-purple-300">Responsive</div>
            </div>
            <div className="bg-purple-900/30 rounded-lg p-6 border border-purple-500/20 backdrop-blur-sm">
              <Palette className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">Custom</div>
              <div className="text-sm text-purple-300">Themes</div>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {uiProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Skills Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Technical Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              'Roblox Studio GUI',
              'Adobe XD',
              'Figma',
              'Photoshop',
              'Mobile Optimization',
              'Animation',
              'Color Theory',
              'UX Research'
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-800/30 to-purple-900/20 rounded-lg p-4 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105"
              >
                <span className="text-purple-200 font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UIPage;