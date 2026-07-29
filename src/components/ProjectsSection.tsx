import React, { useState } from 'react';
import { Eye, MapPin, Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import { PROJECTS_LIST } from '../data/companyData';
import { ProjectItem } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenQuoteModal: (projectTitle?: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onOpenQuoteModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Residential', 'Commercial', 'Maintenance', 'Refurbishments'];

  const filteredProjects = PROJECTS_LIST.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="projects" className="py-20 bg-[#F5F7FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 text-[#1E4DB7] font-bold text-xs uppercase tracking-wider">
            <span>Our Recent Work</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
            Featured <span className="text-[#1E4DB7]">Projects Portfolio</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Explore a selection of our residential refurbishments, commercial upgrades, and building maintenance projects across Bradford and West Yorkshire.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#1E4DB7] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Gallery Grid */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image & Zoom Hover Effect */}
                <div className="relative h-60 overflow-hidden bg-slate-100 cursor-pointer" onClick={() => onSelectProject(project)}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white/95 text-slate-900 text-xs font-bold px-4 py-2 rounded-xl shadow-md flex items-center gap-2">
                      <Eye className="w-4 h-4 text-[#1E4DB7]" />
                      <span>View Project Lightbox</span>
                    </span>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-[#1E4DB7] font-extrabold text-[11px] px-3 py-1 rounded-lg shadow-sm">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#E53935]" />
                      {project.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      {project.completionDate}
                    </span>
                  </div>

                  <h3
                    onClick={() => onSelectProject(project)}
                    className="text-lg font-bold text-slate-900 group-hover:text-[#1E4DB7] transition-colors cursor-pointer font-poppins"
                  >
                    {project.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.highlights.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] bg-slate-100 text-slate-700 font-medium px-2.5 py-0.5 rounded-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onOpenQuoteModal(`Similar project to: ${project.title}`)}
                  className="w-full bg-slate-50 hover:bg-[#1E4DB7] hover:text-white text-slate-700 text-xs font-bold py-2.5 rounded-xl border border-slate-200 hover:border-transparent transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Similar Project</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
