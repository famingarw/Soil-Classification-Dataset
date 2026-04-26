import { motion } from 'framer-motion';
import { ChevronRight, Database, ShieldCheck, Zap } from 'lucide-react';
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
          <span className="text-primary font-bold tracking-[4px] uppercase text-xs mb-4 block">Precision Agriculture</span>
          <h1 className="text-7xl font-extrabold mb-6 tracking-tighter">
            Next-Gen <br />
            <span className="gradient-text">Soil Classification</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl leading-relaxed">
            Exploring the intersection of Deep Learning and geological science. 
            Visualize over 6,000+ images curated using original field data and CycleGAN synthetic augmentation.
          </p>
          
          <div className="flex gap-4 mt-10">
            <Link to="/explorer" className="bg-primary hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
              Launch Explorer <ChevronRight size={20} />
            </Link>
            <Link to="/dashboard" className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-bold transition-all border border-white/5">
              View Analytics
            </Link>
          </div>
        </motion.div>
      </header>

      <section className="dashboard-grid mt-12">
        <div className="col-4">
          <div className="glass-card h-full">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
              <Database size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Curated Dataset</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              7 distinct soil categories including Alluvial, Black, Laterite, and Desert samples.
            </p>
          </div>
        </div>
        
        <div className="col-4">
          <div className="glass-card h-full">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">GAN Augmented</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Leveraging CycleGAN architectures to enhance model robustness and dataset diversity.
            </p>
          </div>
        </div>

        <div className="col-4">
          <div className="glass-card h-full">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 mb-6">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Research Proven</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Based on the paper published in Engineering Applications of Artificial Intelligence.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-20 glass-card bg-gradient-to-br from-primary/5 to-transparent border-primary/10 overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-4">Integrated AI Framework</h2>
          <p className="text-white/50 max-w-xl mb-8">
            Combining ensembled Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs) for precise classification and adaptive fuzzy logic-based crop recommendations.
          </p>
          <div className="flex gap-12">
            <div>
              <div className="text-primary font-bold text-3xl">100%</div>
              <div className="text-[10px] uppercase text-white/20 tracking-widest mt-1">Ensemble Accuracy</div>
            </div>
            <div>
              <div className="text-primary font-bold text-3xl">8.4K</div>
              <div className="text-[10px] uppercase text-white/20 tracking-widest mt-1">Total Augmented Images</div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
      </section>
    </div>
  );
};

export default Home;
