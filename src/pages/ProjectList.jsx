import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants';
import PageWrapper from '../components/layout/PageWrapper';
import { Search } from 'lucide-react';

const ProjectList = () => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesFilter = filter === 'All' || project.status === filter;
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Active': return 'text-[#E3642E] border-[#E3642E]';
      case 'On Hold': return 'text-gray-300 border-gray-400';
      case 'Completed': return 'text-white bg-[#E3642E] border-[#E3642E]';
      default: return 'text-gray-400 border-gray-600';
    }
  };

  const getCount = (status) => {
    if (status === 'All') return PROJECTS.length;
    return PROJECTS.filter(p => p.status === status).length;
  };

  return (
    <PageWrapper className="pt-[52px] bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-5">
            <h1 className="text-[64px] md:text-[80px] font-display font-normal italic text-text-primary leading-none">
              Projects
            </h1>
            <div className="h-9 px-3 border border-[#E3642E] flex items-center justify-center mt-5 bg-transparent">
              <span className="font-data text-[13px] text-[#E3642E] font-bold">
                {String(PROJECTS.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="w-full md:w-80 relative border border-border flex items-center px-4 py-3 focus-within:border-[#E3642E] transition-colors">
            <Search size={16} className="text-[#E3642E] flex-shrink-0 mr-3" />
            <input
              type="text"
              placeholder="FILTER REPOSITORY..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-text-primary font-data text-[11px] placeholder:text-text-muted tracking-widest outline-none"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-10 mb-0 border-b border-border overflow-x-auto no-scrollbar">
          {['All', 'Active', 'On Hold', 'Completed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`font-data text-[11px] tracking-[0.12em] pb-4 pt-1 transition-all relative whitespace-nowrap uppercase
                ${filter === status ? 'text-text-primary' : 'text-text-muted hover:text-text-secondary'}`}
            >
              <span className="flex items-center gap-1.5">
                {status}
                <span className="opacity-60">({getCount(status)})</span>
              </span>
              {filter === status && (
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#E3642E]"></div>
              )}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto mt-8">
          <div className="min-w-[700px]">
            {/* Table Header */}
            <div className="grid grid-cols-[80px_2fr_1.2fr_1.2fr_180px_120px] py-5 border-b border-border">
              <span className="font-data text-[10px] tracking-[0.2em] uppercase text-text-muted">#</span>
              <span className="font-data text-[10px] tracking-[0.2em] uppercase text-text-muted">Project</span>
              <span className="font-data text-[10px] tracking-[0.2em] uppercase text-text-muted">Location</span>
              <span className="font-data text-[10px] tracking-[0.2em] uppercase text-text-muted">Start Date</span>
              <span className="font-data text-[10px] tracking-[0.2em] uppercase text-text-muted">Status</span>
              <span className="font-data text-[10px] tracking-[0.2em] uppercase text-text-muted text-right pr-4">Action</span>
            </div>

            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  onClick={() => navigate(`/project/${project.id}`)}
                  className="grid grid-cols-[80px_2fr_1.2fr_1.2fr_180px_120px] items-center py-7 border-b border-border/50 cursor-pointer hover:bg-bg-secondary group transition-colors"
                >
                  <span className="font-data text-[15px] text-[#E3642E] font-medium">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="font-display font-semibold text-[22px] text-text-primary group-hover:text-accent transition-colors truncate pr-4">
                    {project.name}
                  </span>

                  <span className="font-data text-[12px] text-text-secondary uppercase tracking-wider">
                    {project.location}
                  </span>

                  <span className="font-data text-[12px] text-text-secondary uppercase tracking-wider">
                    {new Date(project.startDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}
                  </span>

                  <div>
                    <span className={`px-3 py-1.5 font-data text-[10px] tracking-[0.1em] border font-bold whitespace-nowrap ${getStatusStyle(project.status)}`}>
                      {project.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex justify-end pr-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/dpr?projectId=${project.id}`);
                      }}
                      className="bg-bg-primary border border-border group-hover:border-[#E3642E] text-text-muted group-hover:text-[#E3642E] px-3 py-2 font-data text-[10px] tracking-widest uppercase transition-colors"
                    >
                      DPR
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-24 text-center font-data text-[11px] text-text-muted tracking-[0.4em] uppercase">
                No Matching Projects Found
              </div>
            )}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ProjectList;