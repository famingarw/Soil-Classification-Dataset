import { NavLink, Outlet } from 'react-router-dom';
import { Home, LayoutDashboard, Search, Info, Github, Database, Leaf, Cpu, FlaskConical, ShieldCheck, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
  const navItems = [
    { to: '/', icon: <Home size={20} />, label: 'Home' },
    { to: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/explorer', icon: <Search size={20} />, label: 'Explorer' },
    { to: '/studio', icon: <Cpu size={20} />, label: 'Studio' },
    { to: '/lab', icon: <FlaskConical size={20} />, label: 'Laboratory' },
    { to: '/research', icon: <Info size={20} />, label: 'Research' },
  ];

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="brand-wrapper">
            <motion.div 
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="brand-logo"
            >
              <Leaf size={20} fill="currentColor" />
            </motion.div>
            <div>
              <h2 className="m-0 text-2xl font-black tracking-tighter text-white">SoilEx</h2>
              <div className="flex items-center gap-2">
                <span className="text-[9px] text-primary font-black uppercase tracking-[2px]">V1.4.2 PRO</span>
                <div className="w-1 h-1 rounded-full bg-accent animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <div className="nav-icon-wrapper">{item.icon}</div>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 bg-gradient-to-br from-primary/10 to-transparent border border-white/5 rounded-[24px] relative overflow-hidden group"
          >
             <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-2 text-primary">
                      <ShieldCheck size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Ensemble AI</span>
                   </div>
                   <div className="text-[9px] text-white/20 font-bold bg-white/5 px-2 py-0.5 rounded">STABLE</div>
                </div>
                
                <p className="text-[12px] text-white/60 leading-relaxed font-medium mb-4">
                   Advanced ensembled ViT-CNN framework for precision geology.
                </p>

                <div className="space-y-3">
                   <div>
                      <div className="flex justify-between items-center text-[9px] font-black text-white/20 uppercase mb-1 tracking-widest">
                         <span>Model Sync</span>
                         <span className="text-accent">100%</span>
                      </div>
                      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                         <div className="w-full h-full bg-accent" />
                      </div>
                   </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <a 
                    href="https://github.com/famingarw/Soil-Classification-Dataset" 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white rounded-xl transition-all border border-white/5"
                  >
                    <Github size={16} />
                  </a>
                  <a 
                    href="https://github.com/famingarw/Soil-Classification-Dataset"
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 text-[10px] font-black bg-white/5 hover:bg-white text-white hover:text-black rounded-xl transition-all border border-white/5 uppercase tracking-widest"
                  >
                    Repo <ExternalLink size={12} />
                  </a>
                </div>
             </div>
             
             {/* Subtle decorative glow */}
             <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all" />
          </motion.div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={window.location.pathname}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, cubicBezier: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern Sci-Fi Background elements */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -z-10 pointer-events-none opacity-50" />
      <div className="fixed -bottom-40 -left-20 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10 pointer-events-none opacity-50" />
      
      {/* Subtle Noise Texture */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};

export default Layout;
