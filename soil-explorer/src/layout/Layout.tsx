import { NavLink, Outlet } from 'react-router-dom';
import { Home, LayoutDashboard, Search, Info, Github, Database, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

const Layout = () => {
  const navItems = [
    { to: '/', icon: <Home size={20} />, label: 'Home' },
    { to: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/explorer', icon: <Search size={20} />, label: 'Explorer' },
    { to: '/research', icon: <Info size={20} />, label: 'Research' },
  ];

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="brand-wrapper">
            <div className="brand-logo">
              <Leaf size={20} weight="bold" />
            </div>
            <div>
              <h2 className="m-0 text-xl font-bold tracking-tight">SoilEx</h2>
              <span className="text-[10px] text-white/30 uppercase tracking-[2px]">V1.0.0 PRO</span>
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
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="glass-card p-4 bg-white/5 border-none rounded-xl">
             <div className="flex items-center gap-2 text-white/40 mb-1">
                <Database size={14} />
                <span className="text-[10px] font-bold uppercase">Dataset</span>
             </div>
             <p className="text-[11px] text-white/30 leading-tight">
                An advanced AI framework for soil classification.
             </p>
             <div className="flex gap-3 mt-4">
               <a href="https://github.com/Phantom-fs" className="text-white/20 hover:text-primary transition-colors">
                 <Github size={16} />
               </a>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Decorative BG */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-[280px] w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
    </div>
  );
};

export default Layout;
