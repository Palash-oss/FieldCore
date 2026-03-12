import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { ArrowRight, ChevronDown, MessageSquare } from 'lucide-react';
import InteractiveGrid from '../components/InteractiveGrid';

const CountUp = ({ end, duration = 2, decimals = 1 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      // easeOutQuart
      const ease = 1 - Math.pow(1 - progress, 4);
      setCount(ease * end);
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };
    requestAnimationFrame(updateCount);
  }, [end, duration]);

  return <span>{count.toFixed(decimals)}%</span>;
};

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Store original state
    const wasDark = document.documentElement.classList.contains('dark');
    
    // Force light for landing page explicitly
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
    
    // Revert on cleanup layout transition
    return () => {
      if (wasDark) {
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
      }
    };
  }, []);
  
  return (
    <div className="min-h-screen bg-bg-primary font-sans selection:bg-[#E3642E]/20 text-text-primary transition-colors duration-500 overflow-hidden">
      <InteractiveGrid />

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 h-[72px] bg-bg-primary/80 backdrop-blur-md border-b border-border/50 px-6 md:px-12 flex items-center justify-center transition-colors duration-500"
      >
        <div className="max-w-7xl w-full flex justify-between items-center">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="flex items-center justify-center w-7 h-7 border border-[#E3642E]/40 rounded overflow-hidden">
                 <div className="w-full h-full p-0.5 flex flex-wrap gap-[1px]">
                    <div className="w-[45%] h-[45%] bg-[#E3642E] opacity-70 rounded-[1px]"></div>
                    <div className="w-[45%] h-[45%] bg-[#E3642E] rounded-[1px]"></div>
                    <div className="w-[45%] h-[45%] bg-[#E3642E] opacity-90 rounded-[1px]"></div>
                    <div className="w-[45%] h-[45%] bg-[#E3642E] opacity-50 rounded-[1px]"></div>
                 </div>
              </div>
              <span className="font-bold text-[22px] tracking-wide text-text-primary">FieldCore</span>
            </div>

            <div className="hidden lg:flex items-center gap-8">
              {['Products', 'Features', 'Pricing', 'Contact'].map((item) => (
                <div key={item} className="group flex items-center gap-1.5 cursor-pointer text-text-muted hover:text-text-primary transition-colors font-medium text-[14px]">
                  {item}
                  <ChevronDown size={14} className="opacity-50" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate('/login')}
              className="text-text-primary font-semibold text-[14px] hover:opacity-70 transition-opacity"
            >
              Log in
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="bg-[#E3642E] text-white px-6 py-2.5 rounded-lg font-semibold text-[14px] shadow-lg shadow-[#E3642E]/30 hover:shadow-xl hover:translate-y-[-1px] transition-all"
            >
              Get a Workspace
            </button>
          </div>
        </div>
      </motion.nav>

      <main className="relative z-10 pt-[160px] pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center">
          {/* Hero Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="max-w-2xl"
          >
            <motion.h1 
              className="text-[64px] md:text-[88px] font-bold text-text-primary leading-[1.05] tracking-tight mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Precision Field Intelligence.
            </motion.h1>
            <motion.p 
              className="text-text-muted text-[18px] md:text-[20px] leading-relaxed mb-10 max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              AI-driven construction management for the modern era. Stay ahead, every phase.
            </motion.p>

            <motion.button 
              onClick={() => navigate('/login')}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group bg-[#E3642E] text-white px-10 py-5 rounded-full font-bold text-[16px] flex items-center gap-4 shadow-2xl shadow-[#E3642E]/40 transition-all"
            >
              <div className="absolute inset-0 bg-[#E3642E] rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              ACCESS WORKSPACE
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <ArrowRight size={20} />
              </div>
            </motion.button>
          </motion.div>

          {/* Classy Metric Widget */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
            className="relative perspective-[1000px]"
          >
             {/* Glow behind card */}
             <motion.div 
               animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
               transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#E3642E]/10 rounded-full blur-[100px]"
             ></motion.div>
             
             <div className="relative bg-bg-primary rounded-2xl shadow-2xl overflow-hidden p-8 border border-border max-w-[480px] ml-auto transition-colors duration-500">
                 {/* Top row */}
                 <div className="flex justify-between items-center mb-10 border-b border-border/50 pb-6">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded border border-border flex items-center justify-center bg-bg-secondary">
                        <div className="w-2.5 h-2.5 bg-[#E3642E] rounded-full animate-pulse shadow-[0_0_12px_#E3642E]"></div>
                      </div>
                      <div>
                        <div className="text-text-muted text-[10px] uppercase tracking-[0.2em] font-data mb-1">Status</div>
                        <div className="text-text-primary text-[15px] font-bold tracking-wider">Live Telemetry</div>
                      </div>
                   </div>
                   <div className="flex flex-col items-end">
                      <div className="text-[#888580] text-[10px] uppercase tracking-[0.2em] font-data mb-1">Network</div>
                      <div className="text-[#E3642E] font-data text-[12px] uppercase tracking-widest font-bold border border-[#E3642E]/30 px-2 py-1 rounded-sm bg-[#E3642E]/10">SECURE</div>
                   </div>
                 </div>

                 {/* Metrics */}
                 <div className="grid grid-cols-2 gap-4 mb-10">
                   <div className="bg-bg-secondary border border-border rounded-xl p-6 hover:border-text-muted transition-colors relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E3642E]/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                      <div className="text-text-muted text-[10px] uppercase tracking-[0.2em] font-data mb-3">Project Execution</div>
                      <div className="text-[40px] font-display text-text-primary italic leading-none">
                         <CountUp end={84} duration={2} decimals={0} /><span className="text-[18px] text-[#E3642E] not-italic ml-1">%</span>
                      </div>
                   </div>
                   <div className="bg-bg-secondary border border-border rounded-xl p-6 hover:border-text-muted transition-colors relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E3642E]/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                      <div className="text-text-muted text-[10px] uppercase tracking-[0.2em] font-data mb-3">System Efficiency</div>
                      <div className="text-[40px] font-display text-text-primary italic leading-none">
                         <CountUp end={99.8} duration={2} decimals={1} /><span className="text-[18px] text-text-muted not-italic ml-1"></span>
                      </div>
                   </div>
                 </div>

                 {/* Mini Timeline */}
                 <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-data uppercase text-text-muted tracking-[0.2em]">
                       <span>Phase 1</span><span>Phase 2</span><span>Phase 3</span><span>Deployment</span>
                    </div>
                    <div className="h-1.5 bg-[#2C2C2C] rounded-full flex relative overflow-hidden">
                       <motion.div 
                         className="h-full bg-gradient-to-r from-[#E3642E]/50 to-[#E3642E] rounded-full relative shadow-[0_0_15px_#E3642E]" 
                         initial={{ width: 0 }}
                         animate={{ width: '75%' }}
                         transition={{ duration: 1.5, delay: 1.5, ease: "circOut" }}
                       >
                       </motion.div>
                    </div>
                 </div>
              </div>
          </motion.div>
        </div>

        {/* Testimonials/Trusted Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-7xl mx-auto px-6 md:px-12 mt-32"
        >
          <div className="flex flex-col items-center gap-12">
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-border to-transparent flex items-center justify-center relative">
               <span className="bg-bg-primary px-8 text-[14px] font-semibold text-text-muted uppercase tracking-widest absolute transition-colors duration-500">Trusted by Industry Leaders</span>
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 mt-4">
              {[
                { name: 'Sarah Chen', title: 'Lead Architect', img: 'https://i.pravatar.cc/150?u=sarah' },
                { name: 'David Lee', title: 'Project Manager', img: 'https://i.pravatar.cc/150?u=david' },
                { name: 'Maria Rodriguez', title: 'Safety Officer', img: 'https://i.pravatar.cc/150?u=maria' },
                { name: 'John Smith', title: 'Site Director', img: 'https://i.pravatar.cc/150?u=john' }
              ].map((user, i) => (
                <motion.div 
                  key={user.name} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="flex items-center gap-4 p-2 pr-6 rounded-full bg-bg-secondary border border-border shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <img src={user.img} alt={user.name} className="w-12 h-12 rounded-full border-2 border-bg-primary shadow-sm" />
                  <div className="flex flex-col">
                    <span className="text-[15px] font-bold text-text-primary leading-tight">{user.name}</span>
                    <span className="text-[13px] text-text-muted">{user.title}</span>
                  </div>
                </motion.div>
              ))}
              
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                whileHover={{ x: 5 }}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:bg-bg-elevated hover:text-text-primary transition-colors"
              >
                <ArrowRight size={16} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Floating Chat Button */}
      <motion.button 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#4B5563] text-white rounded-full flex items-center justify-center shadow-2xl z-50"
      >
        <MessageSquare size={24} />
      </motion.button>
    </div>
  );
};

export default Landing;