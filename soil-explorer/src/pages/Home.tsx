import { motion } from 'framer-motion';
import { ChevronRight, Database, ShieldCheck, Zap, FlaskConical, Cpu, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="animate-fade-in">
      <header className="page-header py-12">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-bold tracking-[4px] uppercase text-xs mb-6 block">Precision Agriculture Framework</span>
          <h1 className="page-title">
            Next-Generation <br />
            <span className="gradient-text">Soil Classification</span>
          </h1>
          <p className="page-subtitle">
            Exploring the intersection of Deep Learning and geological science. Visualize over 8,400+ images curated using original field data and CycleGAN synthetic augmentation.
          </p>
          
          <div className="flex flex-wrap gap-6 mt-12">
            <Link to="/lab" className="btn-primary-lab">
              Enter AI Laboratory <ArrowRight size={18} />
            </Link>
            <Link to="/explorer" className="btn-secondary-lab">
              Launch Explorer <ChevronRight size={18} />
            </Link>
          </div>
        </motion.div>
      </header>

      {/* Feature Cards Section */}
      <section className="dashboard-grid">
        <div className="col-4">
          <motion.div 
            whileHover={{ y: -8 }}
            className="glass-card h-full flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 shadow-inner">
                <Database size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Curated Dataset</h3>
              <p className="text-sm text-white/40 leading-relaxed">
                7 distinct soil categories including Alluvial, Black, Laterite, and Desert samples meticulously labeled for research.
              </p>
            </div>
            <Link to="/explorer" className="mt-10 bg-white/5 hover:bg-white/10 text-primary text-xs font-bold px-6 py-3 rounded-xl border border-white/5 transition-all text-center uppercase tracking-widest">
              Explore Data
            </Link>
          </motion.div>
        </div>
        
        <div className="col-4">
          <motion.div 
            whileHover={{ y: -8 }}
            className="glass-card h-full flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8 shadow-inner">
                <Cpu size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Model Studio</h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Configure CNN (EfficientNet v2) and Vision Transformer (ViT) ensemble models specialized for soil texture extraction.
              </p>
            </div>
            <Link to="/studio" className="mt-10 bg-white/5 hover:bg-white/10 text-accent text-xs font-bold px-6 py-3 rounded-xl border border-white/5 transition-all text-center uppercase tracking-widest">
              Open Studio
            </Link>
          </motion.div>
        </div>

        <div className="col-4">
          <motion.div 
            whileHover={{ y: -8 }}
            className="glass-card h-full flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-8 shadow-inner">
                <FlaskConical size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">AI Laboratory</h3>
              <p className="text-sm text-white/40 leading-relaxed">
                 Integrated image classification and high-fidelity fuzzy logic-based crop recommendation engine for smart farming.
              </p>
            </div>
            <Link to="/lab" className="mt-10 bg-white/5 hover:bg-white/10 text-blue-400 text-xs font-bold px-6 py-3 rounded-xl border border-white/5 transition-all text-center uppercase tracking-widest">
              Start Analyzing
            </Link>
          </motion.div>
        </div>
      </section>

      {/* MASSIVE SPACE BETWEEN SECTIONS */}
      <div className="section-spacer"></div>

      {/* Integrated Framework Section */}
      <section className="glass-card bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20 overflow-hidden relative p-12 lg:p-20">
        <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-16">
          <div className="max-w-2xl">
             <h2 className="text-5xl font-extrabold mb-6 tracking-tight">Integrated AI Framework</h2>
             <p className="text-lg text-white/50 mb-10 leading-relaxed">
                Combining ensembled Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs) for precise classification and adaptive fuzzy logic-based crop recommendations. Our framework ensures sustainable agricultural practices.
             </p>
             <div className="flex flex-wrap gap-16">
               <div>
                 <div className="text-primary font-extrabold text-5xl">100%</div>
                 <div className="text-[11px] uppercase text-white/20 tracking-[3px] mt-2 font-bold">Ensemble Accuracy</div>
               </div>
               <div>
                 <div className="text-primary font-extrabold text-5xl">8.4K</div>
                 <div className="text-[11px] uppercase text-white/20 tracking-[3px] mt-2 font-bold">Total Augmented Images</div>
               </div>
             </div>
             
             <div className="mt-12 pt-12 border-t border-white/10">
                <div className="text-xs font-bold text-white/30 uppercase tracking-[2px] mb-4">Core Publication</div>
                <h4 className="text-2xl font-bold text-white mb-4">Engineering Applications of AI</h4>
                <p className="text-sm text-white/40 leading-relaxed italic mb-8">
                  "An advanced artificial intelligence framework integrating ensembled CNNs and Vision Transformers for precise soil classification..."
                </p>
                <Link to="/research" className="inline-flex items-center gap-3 text-sm font-bold bg-white/5 hover:bg-white/10 px-8 py-4 rounded-2xl border border-white/5 transition-all group">
                  Full Research Documentation <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
             </div>
          </div>
          
          <div className="lg:w-1/3 flex flex-col gap-6">
             <div className="p-8 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-xl">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary mb-6">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="text-xl font-bold mb-2">Validated Science</h4>
                <p className="text-xs text-white/30 leading-relaxed">
                  Every recommendation is weight-calibrated based on the the 2025 AI study results.
                </p>
             </div>
             <div className="p-8 bg-accent/5 rounded-3xl border border-accent/10 backdrop-blur-xl">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-accent mb-6">
                  <Zap size={24} />
                </div>
                <h4 className="text-xl font-bold mb-2">Sustainable Impact</h4>
                <p className="text-xs text-white/30 leading-relaxed">
                  Optimized for resources like water and fertilizers via the Fuzzy Engine.
                </p>
             </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -z-1" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] -z-1" />
      </section>

      <div className="section-spacer"></div>
    </div>
  );
};

export default Home;
