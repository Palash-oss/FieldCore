import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Search, ExternalLink, Calendar, Cloud, Users, FileText, Image as ImageIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import { PROJECTS } from '../constants';

const ReportHistory = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(sessionStorage.getItem('reports') || '[]');
      setReports(stored);
    } catch (e) {
      setReports([]);
    }
  }, []);

  const getProjectName = (id) => {
    const p = PROJECTS.find(p => p.id === parseInt(id));
    return p ? p.name : 'Unknown Project';
  };

  const filteredReports = reports.filter(r => {
    const projectMatch = getProjectName(r.projectId).toLowerCase().includes(searchQuery.toLowerCase());
    const dateMatch = r.date.includes(searchQuery);
    return projectMatch || dateMatch;
  });

  return (
    <PageWrapper className="pt-[80px] md:pt-[100px] flex flex-col items-center">
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col min-h-[70vh]">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 pb-6 border-b border-border">
          <div>
            <h1 className="text-[32px] md:text-[40px] font-display italic text-text-primary leading-tight">
              Report Archive
            </h1>
            <p className="font-data text-[11px] md:text-[12px] text-text-secondary mt-2 tracking-widest uppercase">
              Field submission history
            </p>
          </div>
          <div className="relative w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <input 
              type="text" 
              placeholder="Search project or date..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-[260px] h-[40px] bg-bg-secondary border border-border rounded-lg pl-10 pr-4 text-[13px] font-body text-text-primary placeholder:text-text-muted focus:border-accent outline-none transition-colors"
            />
          </div>
        </div>

        {/* List content */}
        {reports.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-border flex items-center justify-center mb-4 border border-border">
              <Clock className="text-text-muted" size={24} />
            </div>
            <h3 className="text-[18px] font-bold text-text-primary mb-2">No Reports Found</h3>
            <p className="text-text-muted text-[14px]">You haven't submitted any field reports in this session.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredReports.map((report, idx) => (
                <motion.div 
                  key={report.id}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-bg-secondary border border-border rounded-xl p-5 hover:border-text-muted transition-colors cursor-pointer group relative overflow-hidden"
                  onClick={() => setSelectedReport(report)}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-[100px] pointer-events-none transition-transform group-hover:scale-110" />
                  
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div>
                      <span className="font-data text-[10px] uppercase text-text-muted tracking-widest">
                        {new Date(report.timestamp).toLocaleDateString()}
                      </span>
                      <h3 className="font-bold text-[18px] text-text-primary mt-1 leading-tight">
                        {getProjectName(report.projectId)}
                      </h3>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-bg-primary flex items-center justify-center border border-border group-hover:bg-accent group-hover:border-accent transition-colors">
                      <ExternalLink size={14} className="text-text-muted group-hover:text-white transition-colors" />
                    </div>
                  </div>

                  <div className="space-y-2 relative z-10 font-data text-[12px] text-text-secondary uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                       <Cloud size={14} /> {report.weather || 'Unspecified'}
                    </div>
                    <div className="flex items-center gap-2">
                       <Users size={14} /> {report.workerCount} Workers
                    </div>
                    <div className="flex items-center gap-2">
                       <ImageIcon size={14} /> {report.photos?.length || 0} Photos Attached
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedReport && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReport(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl bg-bg-primary border border-border rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 md:p-8 flex items-center justify-between border-b border-border bg-bg-secondary/50">
                <div>
                  <h2 className="text-[24px] font-bold text-text-primary leading-tight">
                    {getProjectName(selectedReport.projectId)}
                  </h2>
                  <div className="flex items-center gap-2 mt-2 font-data text-[10px] text-text-muted uppercase tracking-widest">
                    <span>{new Date(selectedReport.timestamp).toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedReport(null)}
                  className="w-10 h-10 rounded-full bg-bg-secondary border border-border flex items-center justify-center hover:bg-border transition-colors text-text-muted hover:text-text-primary"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div data-lenis-prevent="true" className="p-6 md:p-8 overflow-y-auto flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-6">
                    <div>
                      <div className="font-data text-[10px] text-text-muted uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Calendar size={14} /> Submitted For Date
                      </div>
                      <div className="text-[16px] text-text-primary font-medium border border-border rounded-lg px-4 py-3 bg-bg-secondary/30">
                        {new Date(selectedReport.date).toLocaleDateString('en-GB')}
                      </div>
                    </div>
                    <div>
                      <div className="font-data text-[10px] text-text-muted uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Cloud size={14} /> Weather conditions
                      </div>
                      <div className="text-[16px] text-text-primary font-medium border border-border rounded-lg px-4 py-3 bg-bg-secondary/30">
                        {selectedReport.weather}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="font-data text-[10px] text-text-muted uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Users size={14} /> Workforce present
                    </div>
                    <div className="text-[16px] text-text-primary font-medium border border-border rounded-lg px-4 py-3 bg-bg-secondary/30 flex items-center justify-between">
                      <span>Total Headcount</span>
                      <span className="font-bold">{selectedReport.workerCount}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="font-data text-[10px] text-text-muted uppercase tracking-widest mb-2 flex items-center gap-2">
                    <FileText size={14} /> Work Description / Notes
                  </div>
                  <div className="text-[15px] text-text-primary leading-relaxed border border-border rounded-lg p-5 bg-bg-secondary/30 min-h-[120px]">
                    {selectedReport.workDescription || 'No description provided.'}
                  </div>
                </div>

                {selectedReport.photos && selectedReport.photos.length > 0 && (
                  <div>
                    <div className="font-data text-[10px] text-text-muted uppercase tracking-widest mb-4 flex items-center gap-2">
                      <ImageIcon size={14} /> Attached Media ({selectedReport.photos.length})
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {selectedReport.photos.map((photoUrl, idx) => (
                        <div key={idx} className="aspect-square bg-border rounded-xl overflow-hidden border border-border/50 group">
                          <img 
                            src={photoUrl} 
                            alt={`Attachment ${idx + 1}`} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            onError={(e) => { e.target.src = 'https://placehold.co/400x400/222/555?text=Image+Lost'; }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

export default ReportHistory;
