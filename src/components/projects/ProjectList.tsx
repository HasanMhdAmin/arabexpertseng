import React, { useState, useMemo } from 'react';
import { Search, Building, Home, Factory, Landmark, MapPin } from 'lucide-react';
import { MAJOR_PROJECTS } from '../../data/projectsData';

type CategoryFilter = 'all' | 'towers' | 'residential' | 'industrial' | 'government';

export const ProjectList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Projects', icon: Building },
    { id: 'towers', label: 'Towers & High-Rise', icon: Building },
    { id: 'residential', label: 'Villas & Communities', icon: Home },
    { id: 'industrial', label: 'Industrial & Logistics', icon: Factory },
    { id: 'government', label: 'Government & Public', icon: Landmark },
  ];

  const filteredProjects = useMemo(() => {
    return MAJOR_PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'all' || project.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        (project.specs && project.specs.toLowerCase().includes(q)) ||
        (project.description && project.description.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-200">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id as CategoryFilter)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-all focus:outline-none focus:ring-2 focus:ring-brand-red ${
                  isSelected
                    ? 'bg-brand-red text-white shadow-sm font-semibold'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[220px] sm:min-w-[260px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by name, location..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-brand-red"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredProjects.map((project, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg border border-gray-200/80 p-5 hover:shadow-md hover:border-brand-red/40 transition-all duration-200 flex flex-col justify-between group"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-serif font-bold text-base text-gray-900 group-hover:text-brand-red transition-colors">
                  {project.title}
                </h4>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-600 flex-shrink-0">
                  {project.category}
                </span>
              </div>

              {project.specs && (
                <div className="inline-block px-2.5 py-1 bg-red-50 text-brand-red font-medium text-xs rounded border border-red-100/80">
                  {project.specs}
                </div>
              )}

              {project.description && (
                <p className="text-xs text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-xs text-gray-500">
              <MapPin className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
              <span className="truncate">{project.location}</span>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
          <p className="text-sm">No projects found matching "{searchQuery}".</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="mt-2 text-xs text-brand-red font-semibold hover:underline"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
