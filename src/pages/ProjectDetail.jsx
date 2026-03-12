import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Check, ArrowUpRight, Wrench, AlertTriangle, ThumbsUp, ArrowDown } from 'lucide-react';
import { PROJECTS } from '../constants';
import PageWrapper from '../components/layout/PageWrapper';

const PROJECT_DATA = {
  1: {
    name: 'Harbour Bridge Tower A',
    location: 'Mumbai, MH',
    status: 'Active',
    tasks: [
      { id: 1, name: 'Foundation', color: '#B45309', progress: 100, startMonth: 0, spanMonths: 2.2, icon: 'check' },
      { id: 2, name: 'Structural Framing', color: '#1D4ED8', progress: 65, startMonth: 2.2, spanMonths: 2.2, icon: 'arrow', dependsOn: 1 },
      { id: 3, name: 'Interior Fit-out', color: '#16A34A', progress: 10, startMonth: 4.4, spanMonths: 1.6, icon: 'wrench', dependsOn: 2 },
    ],
    months: ['Jan 2024', 'Feb 2024', 'Mar 2024', 'Apr 2024', 'May 2024', 'Jun 2024'],
    currentDateCol: 4.4,
    personnel: [
      { name: 'John Smith', role: 'Project Manager', img: 'https://i.pravatar.cc/150?u=john' },
      { name: 'Sarah Lee', role: 'Site Superintendent', img: 'https://i.pravatar.cc/150?u=sarah2' },
      { name: 'David Chen', role: 'Lead Architect', img: 'https://i.pravatar.cc/150?u=david2' },
      { name: 'Maria Rodriguez', role: 'Safety Officer', img: 'https://i.pravatar.cc/150?u=maria' },
    ],
    vitals: {
      budget: { spent: '125.4M', total: '130M', pct: 96 },
      safety: 0,
      scheduleVariance: -2,
    }
  },
  2: {
    name: 'Greenfield Residential Phase 2',
    location: 'Pune, MH',
    status: 'On Hold',
    tasks: [
      { id: 1, name: 'Site Preparation', color: '#B45309', progress: 100, startMonth: 0, spanMonths: 2, icon: 'check' },
      { id: 2, name: 'Foundation Work', color: '#1D4ED8', progress: 60, startMonth: 1, spanMonths: 3, icon: 'arrow', dependsOn: 1 },
      { id: 3, name: 'Superstructure', color: '#16A34A', progress: 0, startMonth: 3, spanMonths: 3, icon: 'wrench', dependsOn: 2 },
    ],
    months: ['Nov 2024', 'Dec 2024', 'Jan 2025', 'Feb 2025', 'Mar 2025', 'Apr 2025'],
    currentDateCol: 2.8,
    personnel: [
      { name: 'Raj Mehta', role: 'Project Manager', img: 'https://i.pravatar.cc/150?u=raj' },
      { name: 'Priya Sharma', role: 'Site Superintendent', img: 'https://i.pravatar.cc/150?u=priya' },
      { name: 'Arun Das', role: 'Lead Architect', img: 'https://i.pravatar.cc/150?u=arun' },
      { name: 'Neha Patel', role: 'Safety Officer', img: 'https://i.pravatar.cc/150?u=neha' },
    ],
    vitals: { budget: { spent: '42.1M', total: '85M', pct: 49 }, safety: 1, scheduleVariance: 0 }
  },
  3: {
    name: 'Metro Line 7 – Viaduct Section',
    location: 'Delhi, DL',
    status: 'Active',
    tasks: [
      { id: 1, name: 'Piling Work', color: '#B45309', progress: 100, startMonth: 0, spanMonths: 1.5, icon: 'check' },
      { id: 2, name: 'Pier Construction', color: '#1D4ED8', progress: 85, startMonth: 1.5, spanMonths: 2, icon: 'arrow', dependsOn: 1 },
      { id: 3, name: 'Viaduct Erection', color: '#16A34A', progress: 30, startMonth: 3.5, spanMonths: 2.5, icon: 'wrench', dependsOn: 2 },
    ],
    months: ['Mar 2025', 'Apr 2025', 'May 2025', 'Jun 2025', 'Jul 2025', 'Aug 2025'],
    currentDateCol: 4,
    personnel: [
      { name: 'Amit Kumar', role: 'Project Manager', img: 'https://i.pravatar.cc/150?u=amit' },
      { name: 'Vikram Singh', role: 'Site Engineer', img: 'https://i.pravatar.cc/150?u=vikram' },
    ],
    vitals: { budget: { spent: '85M', total: '150M', pct: 56 }, safety: 0, scheduleVariance: 4 }
  },
  4: {
    name: 'Skyline Commercial Complex',
    location: 'Bengaluru, KA',
    status: 'Completed',
    tasks: [
      { id: 1, name: 'Phase 1', color: '#B45309', progress: 100, startMonth: 0, spanMonths: 1.5, icon: 'check' },
      { id: 2, name: 'Phase 2', color: '#1D4ED8', progress: 100, startMonth: 1.5, spanMonths: 2.5, icon: 'check' },
      { id: 3, name: 'Phase 3', color: '#16A34A', progress: 100, startMonth: 4, spanMonths: 2, icon: 'check' },
    ],
    months: ['Jan 2024', 'Feb 2024', 'Mar 2024', 'Apr 2024', 'May 2024', 'Jun 2024'],
    currentDateCol: 6,
    personnel: [
      { name: 'Site Manager', role: 'Project Manager', img: 'https://i.pravatar.cc/150?u=mgr' },
      { name: 'Site Engineer', role: 'Lead Engineer', img: 'https://i.pravatar.cc/150?u=eng' },
    ],
    vitals: { budget: { spent: '48.5M', total: '50M', pct: 97 }, safety: 0, scheduleVariance: -14 }
  },
  5: {
    name: 'NH-48 Highway Expansion',
    location: 'Ahmedabad, GJ',
    status: 'Active',
    tasks: [
      { id: 1, name: 'Earthwork', color: '#B45309', progress: 100, startMonth: 0, spanMonths: 2, icon: 'check' },
      { id: 2, name: 'Sub-base Laying', color: '#1D4ED8', progress: 70, startMonth: 2, spanMonths: 2, icon: 'arrow', dependsOn: 1 },
      { id: 3, name: 'Asphalting', color: '#16A34A', progress: 10, startMonth: 4, spanMonths: 2, icon: 'wrench', dependsOn: 2 },
    ],
    months: ['Feb 2025', 'Mar 2025', 'Apr 2025', 'May 2025', 'Jun 2025', 'Jul 2025'],
    currentDateCol: 3.5,
    personnel: [
      { name: 'Sanjay Patel', role: 'Project Manager', img: 'https://i.pravatar.cc/150?u=sanjay' },
      { name: 'Rahul Desai', role: 'Safety Officer', img: 'https://i.pravatar.cc/150?u=rahul' },
    ],
    vitals: { budget: { spent: '120M', total: '300M', pct: 40 }, safety: 2, scheduleVariance: -5 }
  }
};

const getDefaultData = (project) => PROJECT_DATA[4];

const TaskIcon = ({ type, isBaseline }) => {
  const innerClass = isBaseline ? "text-text-muted" : "text-text-primary";
  if (type === 'check') return <Check size={12} className={innerClass} />;
  if (type === 'arrow') return <ArrowUpRight size={12} className={innerClass} />;
  if (type === 'wrench') return <Wrench size={10} className={innerClass} />;
  return null;
};

const StatusBadge = ({ status }) => {
  const styles = {
    'Active': 'bg-[#16A34A]/20 text-[#22c55e] border-[#16A34A]/50',
    'On Hold': 'bg-transparent text-gray-300 border-gray-400',
    'Completed': 'bg-[#E3642E]/20 text-[#E3642E] border-[#E3642E]/50',
  };
  return (
    <span className={`px-2 py-0.5 rounded font-mono text-[11px] tracking-wider border font-bold uppercase ${styles[status] || 'border-gray-500 text-gray-400'}`}>
      {status}
    </span>
  );
};

// Dependency lines dynamically
const DependencyLines = ({ tasks, totalCols, activeTab }) => {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" style={{ overflow: 'visible' }}>
      {tasks.map((task, idx) => {
        if (!task.dependsOn) return null;
        
        const prevTaskIdx = tasks.findIndex(t => t.id === task.dependsOn);
        if (prevTaskIdx === -1) return null;
        const prevTask = tasks[prevTaskIdx];

        // y positions: each task is 80px height + 24px space-y (total 104px per row). center is y=40
        const startY = prevTaskIdx * 104 + 40;
        const endY = idx * 104 + 40;

        // x positions: percentage of total width
        // Let's modify dependency coordinates globally based on activeTab?
        const isBaselineLine = activeTab === 'Baseline Schedule';
        
        // Dynamically pseudo-random offsets based on task IDs to work universally across all projects
        const genOffset = (id) => ((id * 37) % 5 - 2) * 0.15;
        const genSpanOffset = (id) => ((id * 43) % 4 - 1) * 0.2;
        
        const prevBaselineStart = Math.max(0, prevTask.startMonth + genOffset(prevTask.id));
        const prevBaselineSpan = Math.max(0.2, prevTask.spanMonths + genSpanOffset(prevTask.id));
        const currBaselineStart = Math.max(0, task.startMonth + genOffset(task.id));
        
        const prevStartToUse = isBaselineLine ? prevBaselineStart : prevTask.startMonth;
        const prevSpanToUse = isBaselineLine ? prevBaselineSpan : prevTask.spanMonths;
        const currStartToUse = isBaselineLine ? currBaselineStart : task.startMonth;

        const startX = `${((prevStartToUse + prevSpanToUse) / totalCols) * 100}%`;
        const endX = `${(currStartToUse / totalCols) * 100}%`;

        return (
          <motion.g key={`dep-${task.id}`}>
             <motion.line 
               x1={startX}
               y1={startY}
               x2={endX}
               y2={endY}
               stroke={task.color}
               strokeWidth="2"
               strokeDasharray="4 4"
               initial={{ pathLength: 0, opacity: 0 }}
               animate={{ pathLength: 1, opacity: 0.6 }}
               transition={{ duration: 1, delay: 1 + idx * 0.2 }}
             />
             <motion.circle 
               cx={startX} 
               cy={startY} 
               r="4" 
               fill="transparent" 
               stroke={task.color}
               strokeWidth="2"
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               transition={{ delay: 1.5 + idx * 0.2 }}
             />
             <motion.circle 
               cx={endX} 
               cy={endY} 
               r="4" 
               fill="transparent" 
               stroke={task.color}
               strokeWidth="2"
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               transition={{ delay: 1.8 + idx * 0.2 }}
             />
          </motion.g>
        );
      })}
    </svg>
  );
};

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Current Date');

  const project = PROJECTS.find(p => p.id === parseInt(id));
  if (!project) {
    navigate('/projects', { replace: true });
    return null;
  }

  const data = PROJECT_DATA[parseInt(id)] || getDefaultData(project);
  const totalCols = data.months.length;

  return (
    <PageWrapper className="pt-[52px] min-h-screen bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
      {/* Breadcrumb */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-6"
      >
        <button onClick={() => navigate('/projects')} className="font-data text-[12px] text-text-muted hover:text-text-primary transition-colors tracking-wider">
          Projects
        </button>
        <ChevronRight size={14} className="text-text-muted" />
        <span className="font-data text-[12px] text-text-muted">{data.name}</span>
        <ChevronRight size={14} className="text-text-muted" />
        <span className="font-data text-[12px] text-text-primary">Project Details</span>
      </motion.div>

      {/* Title + Status */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 max-w-full">
          <h1 className="text-[32px] sm:text-[36px] md:text-[44px] font-bold text-text-primary leading-tight tracking-tight break-words">{data.name}</h1>
          <div className="self-start md:self-center">
            <StatusBadge status={data.status} />
          </div>
        </div>
        <button
          onClick={() => navigate(`/dpr?projectId=${project.id}`)}
          className="bg-[#E3642E] hover:bg-[#F4753F] text-white font-data font-bold tracking-widest text-[11px] px-6 py-3 transition-colors flex items-center gap-2 group shadow-lg"
        >
          <span className="text-lg leading-none mb-0.5 group-hover:scale-110 transition-transform">+</span> CREATE DPR
        </button>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
        {/* LEFT: Gantt Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-bg-secondary rounded-xl border border-border p-6 overflow-hidden shadow-2xl shadow-black/20"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-bold text-text-primary tracking-wide">Interactive Timeline</h2>
            <div className="flex bg-bg-elevated rounded overflow-hidden text-[11px] font-data font-bold">
              {['Current Date', 'Baseline Schedule'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 tracking-wider transition-colors border-l first:border-l-0 border-border/50 ${activeTab === tab ? 'bg-border/30 text-text-primary' : 'text-text-muted hover:text-text-secondary'}`}
                >
                  {tab === 'Current Date' && <span className="inline-block w-1 h-3 bg-red-500 mr-2 align-middle -mt-0.5"></span>}
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline Workspace */}
          <div className="relative overflow-x-auto pb-4">
            <div className="relative flex flex-col" style={{ minWidth: `${totalCols * 130}px` }}>
              
              {/* Month Headers */}
              <div
                className="grid border-b border-border/30 pb-4 mb-4 w-full"
                style={{ gridTemplateColumns: `repeat(${totalCols}, 1fr)` }}
              >
                {data.months.map((month) => (
                  <div key={month} className="px-3 font-data text-[10px] uppercase font-bold text-text-muted tracking-[0.2em] text-center mt-2">
                    {month}
                  </div>
                ))}
              </div>

              {/* Grid + Tasks Canvas */}
              <div className="relative w-full">
              {/* Column grid lines */}
              <div
                className="absolute inset-0 grid pointer-events-none"
                style={{ gridTemplateColumns: `repeat(${totalCols}, 1fr)` }}
              >
                {data.months.map((_, i) => (
                  <div key={i} className="border-r border-border/40 last:border-r-0" />
                ))}
              </div>

              {/* Current date red line */}
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: '100%' }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute top-0 w-[1px] bg-red-500/80 z-0 pointer-events-none"
                style={{ left: `${(data.currentDateCol / totalCols) * 100}%` }}
              >
              </motion.div>

              {/* Task rows */}
              <div className="space-y-6 py-4 relative z-20">
                <DependencyLines tasks={data.tasks} totalCols={totalCols} activeTab={activeTab} />
                
                {data.tasks.map((task, index) => {
                  const isBaseline = activeTab === 'Baseline Schedule';
                  // Pseudo-random dynamic offsets based on task IDs to apply to all projects automatically
                  const genOffset = (id) => ((id * 37) % 5 - 2) * 0.15;
                  const genSpanOffset = (id) => ((id * 43) % 4 - 1) * 0.2;
                  
                  const bOffset = genOffset(task.id);
                  const bSpanOffset = genSpanOffset(task.id);
                  
                  const baselineStart = Math.max(0, task.startMonth + bOffset);
                  const baselineSpan = Math.max(0.2, task.spanMonths + bSpanOffset);
                  
                  const startToUse = isBaseline ? baselineStart : task.startMonth;
                  const spanToUse = isBaseline ? baselineSpan : task.spanMonths;
                  
                  const leftPct = (startToUse / totalCols) * 100;
                  const widthPct = (spanToUse / totalCols) * 100;
                  
                  // Detail Date Generation
                  const getApproxDate = (indexFloat, isEndDate = false) => {
                    let adjustedFloat = indexFloat;
                    // If calculating end date and it lands *exactly* on a boundary, snap it to the 30th of the previous month visually
                    if (isEndDate && Number.isInteger(indexFloat) && indexFloat > 0) {
                      adjustedFloat -= 0.03; 
                    }
                    const idx = Math.floor(adjustedFloat);
                    const fraction = adjustedFloat - idx;
                    const safeIdx = Math.max(0, Math.min(idx, totalCols - 1));
                    
                    const monthYearStr = data.months[safeIdx];
                    const [monthName, yearStr] = monthYearStr.split(' ');
                    const year = parseInt(yearStr, 10) || new Date().getFullYear();
                    
                    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                    const monthIndex = Math.max(0, monthNames.findIndex(m => m.toLowerCase() === monthName.toLowerCase()));
                    
                    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
                    const day = Math.max(1, Math.min(daysInMonth, Math.floor(fraction * daysInMonth) + 1)).toString().padStart(2, '0');
                    
                    return `${day} ${monthName.toUpperCase()} ${year}`;
                  };
                  const dateStr = `${getApproxDate(startToUse)} - ${getApproxDate(startToUse + spanToUse, true)}`;
                  
                  return (
                    <div key={task.id} className="relative h-[80px] flex items-center w-full">
                      {/* Task bar container */}
                      <motion.div
                        className={`absolute rounded-lg border flex flex-col justify-between overflow-hidden shadow-lg transition-colors duration-500`}
                        style={{
                          left: `${leftPct}%`,
                          backgroundColor: isBaseline ? 'transparent' : task.color + '33',  
                          backgroundImage: isBaseline ? `repeating-linear-gradient(45deg, ${task.color}10, ${task.color}10 8px, transparent 8px, transparent 16px)` : 'none',
                          borderColor: isBaseline ? task.color + '50' : task.color + '80',
                          borderStyle: isBaseline ? 'dashed' : 'solid',
                          top: 0,
                          bottom: 0,
                        }}
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: `${widthPct}%`, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "circOut" }}
                      >
                        {!isBaseline && <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/5 dark:to-black/20 pointer-events-none"></div>}
                        
                        <div className="relative h-full flex flex-col justify-between p-2.5 z-10 w-full min-w-0">
                          <div className="flex items-start justify-between gap-1 w-full min-w-0">
                            <div className="flex flex-col min-w-0 overflow-hidden flex-shrink">
                              <span className="font-bold text-[12px] md:text-[13px] text-text-primary tracking-wide truncate">{task.name}</span>
                              <span className={`font-data text-[8px] md:text-[9px] tracking-wide mt-0.5 truncate ${isBaseline ? 'text-text-muted' : 'text-text-secondary'}`}>
                                {dateStr}
                              </span>
                            </div>
                            <motion.div
                              className="w-5 h-5 min-w-[20px] min-h-[20px] rounded flex items-center justify-center flex-shrink-0 shadow-sm ml-1"
                              style={{ 
                                backgroundColor: isBaseline ? 'transparent' : task.color,
                                border: isBaseline ? `1px dashed ${task.color}` : 'none'
                              }}
                            >
                              <TaskIcon type={task.icon} isBaseline={isBaseline} />
                            </motion.div>
                          </div>
                          
                          <div className="flex flex-col gap-1 mt-2">
                            <div className="w-full bg-border/40 rounded-full h-[5px] overflow-hidden flex items-center">
                               {isBaseline ? (
                                  <motion.div
                                    className="h-full rounded-full bg-text-muted/30"
                                    initial={{ width: 0 }}
                                    animate={{ width: '100%' }}
                                    transition={{ duration: 1, delay: 0.3 }}
                                  />
                               ) : (
                                  <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: task.color, boxShadow: `0 0 10px ${task.color}` }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${task.progress}%` }}
                                    transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                                  />
                               )}
                            </div>
                            <div className="text-right font-data text-[8px] md:text-[9px] font-bold text-text-primary tracking-wider opacity-80 uppercase truncate">
                              {isBaseline ? 'SCHEDULED TARGET' : `${task.progress}% COMPLETED`}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* Custom styled scrollbar track indicator */}
              <div className="h-1 bg-border/30 rounded-full mt-4 mx-2">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: '33%' }} 
                  transition={{ delay: 1.5, duration: 1 }}
                  className="h-full bg-text-muted/50 rounded-full" 
                />
              </div>
            </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT PANELS */}
        <div className="flex flex-col gap-6">
          {/* Key Personnel */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-bg-secondary rounded-xl border border-border p-6 shadow-xl"
          >
            <h2 className="text-[16px] font-bold text-text-primary mb-5 tracking-wide">Key Personnel</h2>
            <div className="space-y-5">
              {data.personnel.map((person, idx) => (
                <motion.div 
                  key={person.name} 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="flex items-center gap-3 group cursor-pointer"
                >
                  <div className="relative">
                     <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent/50 to-transparent blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                     <img
                       src={person.img}
                       alt={person.name}
                       className="relative w-11 h-11 rounded-full border border-border flex-shrink-0 object-cover group-hover:border-text-muted transition-colors"
                     />
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-text-primary leading-tight group-hover:text-accent transition-colors">{person.name}</div>
                    <div className="text-[12px] text-text-muted">({person.role})</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Project Vital Signs */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-bg-secondary rounded-xl border border-border p-6 shadow-xl"
          >
            <h2 className="text-[16px] font-bold text-text-primary mb-5 tracking-wide">Project Vital Signs</h2>
            <div className="space-y-6">
              {/* Budget */}
              <div className="flex items-start gap-3 pb-6 border-b border-border/50">
                <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                  <div className="relative w-[18px] h-[18px]">
                     <svg className="absolute inset-0 w-full h-full -rotate-90 text-yellow-500/30" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="12" />
                     </svg>
                     <motion.svg 
                        className="absolute inset-0 w-full h-full -rotate-90 text-yellow-500" 
                        viewBox="0 0 100 100"
                        initial={{ strokeDasharray: "0 276" }}
                        animate={{ strokeDasharray: "265 276" }}
                        transition={{ duration: 1.5, delay: 1 }}
                     >
                        <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
                     </motion.svg>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-[12px] text-text-muted font-bold tracking-wider mb-1">Budget:</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[20px] font-bold text-text-primary">${data.vitals.budget.spent} <span className="text-text-muted text-[16px] font-normal">/ ${data.vitals.budget.total}</span></span>
                    <AlertTriangle size={16} className="text-yellow-500 ml-auto" />
                  </div>
                  <div className="text-[12px] text-text-muted">({data.vitals.budget.pct}% Committed)</div>
                </div>
              </div>

              {/* Safety */}
              <div className="flex items-start gap-3 pb-6 border-b border-border/50">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 1.2 }}
                  className="w-10 h-10 rounded-full bg-[#16A34A]/20 border border-[#16A34A]/30 flex items-center justify-center flex-shrink-0"
                >
                  <ThumbsUp size={18} className="text-[#22c55e]" />
                </motion.div>
                <div>
                  <div className="text-[12px] text-text-muted font-bold tracking-wider mb-1">Safety Incidents:</div>
                  <div className="text-[20px] font-bold text-[#22c55e]">{data.vitals.safety} <span className="text-[14px] text-text-muted font-normal">(YTD)</span></div>
                </div>
              </div>

              {/* Schedule Variance */}
              <div className="flex items-start gap-3">
                <motion.div 
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0"
                >
                  <ArrowDown size={18} className="text-red-500" />
                </motion.div>
                <div>
                  <div className="text-[12px] text-text-muted font-bold tracking-wider mb-1">Schedule Variance:</div>
                  <div className="flex items-center gap-3">
                    <span className="text-[20px] font-bold text-text-primary">
                      {data.vitals.scheduleVariance > 0 ? `+${data.vitals.scheduleVariance}` : data.vitals.scheduleVariance} Days
                    </span>
                    {data.vitals.scheduleVariance < 0 && (
                      <span className="bg-red-500/20 text-red-400 font-data text-[11px] px-2 py-0.5 rounded border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                        Behind Schedule
                      </span>
                    )}
                    {data.vitals.scheduleVariance === 0 && (
                      <span className="bg-green-500/20 text-green-400 font-data text-[11px] px-2 py-0.5 rounded border border-green-500/20">
                        On Schedule
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      </div>
    </PageWrapper>
  );
};

export default ProjectDetail;
