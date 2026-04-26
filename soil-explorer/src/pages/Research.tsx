import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Copy, ExternalLink, Github, Mail, Quote, User, FileText, Globe, Database } from 'lucide-react';

const Research = () => {
  const [copied, setCopied] = useState(false);

  const bibtex = `@article{SHETH2025111425,
 title = {An advanced artificial intelligence framework integrating ensembled convolutional neural networks and Vision Transformers for precise soil classification with adaptive fuzzy logic-based crop recommendation},
 journal = {Engineering Applications of Artificial Intelligence},
 volume = {158},
 pages = {111425},
 year = {2025},
 doi = {https://doi.org/10.1016/j.engappai.2025.111425},
 author = {Farhan Sheth and Priya Mathur and Amit Kumar Gupta and Sandeep Chaurasia}
}`;

  const copyBibtex = () => {
    navigator.clipboard.writeText(bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-fade-in">
      <header className="page-header py-12">
        <h1 className="page-title">Research & <span className="gradient-text">Publication</span></h1>
        <p className="page-subtitle">Scientific documentation of the ensembled CNN-ViT framework and sustainable agricultural engine.</p>
      </header>

      <div className="dashboard-grid items-start">
        {/* Main Research Content */}
        <div className="col-8">
          <section className="glass-card mb-12">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                 <BookOpen size={24} />
               </div>
               <h2 className="text-3xl font-extrabold m-0 tracking-tight">Abstract</h2>
            </div>
            
            <div className="space-y-8">
              <p className="text-xl text-white/80 leading-relaxed font-medium italic border-l-4 border-primary/40 pl-8 py-2">
                "This study introduces an advanced Artificial Intelligence (AI) framework for soil classification and crop recommendation, combining Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs) in an ensemble approach."
              </p>
              
              <p className="text-lg text-white/40 leading-relaxed">
                Experimental results indicate models achieve classification accuracies of up to 89.32% on the original dataset, improving to 91.01% with augmented data. On the CycleGAN-augmented (CyAUG) dataset, EfficientNet v2 Large and ViT-Large/16 attain accuracies of 99.60% and 99.73%, respectively. Furthermore, an ensemble of these architectures achieves a perfect accuracy of 100%.
              </p>
            </div>
          </section>

          <div className="section-spacer"></div>

          <section className="glass-card">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                  <Quote size={24} />
                </div>
                <h2 className="text-3xl font-extrabold m-0 tracking-tight">Citation</h2>
              </div>
              <button 
                onClick={copyBibtex}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl font-bold transition-all border ${copied ? 'bg-accent/20 border-accent text-accent' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10 hover:text-white'}`}
              >
                {copied ? 'Copied' : 'Copy BibTeX'} <Copy size={16} />
              </button>
            </div>
            
            <div className="relative group">
              <pre className="bg-black/40 p-8 rounded-[32px] border border-white/5 text-[13px] font-mono text-white/60 overflow-x-auto leading-relaxed custom-scrollbar shadow-inner">
                {bibtex}
              </pre>
            </div>
          </section>
        </div>

        {/* Scientific Context Sidebar */}
        <div className="col-4 space-y-10 sticky top-10">
           <div className="glass-card bg-primary/5 border-primary/20">
              <div className="flex items-center gap-3 text-primary mb-8">
                 <FileText size={18} />
                 <span className="text-[11px] font-black uppercase tracking-[3px]">Journal Details</span>
              </div>
              
              <div className="space-y-8">
                 <div className="border-b border-white/5 pb-6">
                    <h4 className="text-sm font-bold text-white mb-2 leading-tight">Engineering Applications of Artificial Intelligence</h4>
                    <span className="text-[10px] text-white/30 uppercase tracking-widest font-black">Volume 158, 2025</span>
                 </div>
                 
                 <div className="space-y-4">
                    <a href="https://doi.org/10.1016/j.engappai.2025.111425" target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-primary hover:text-white transition-all border border-white/5 group">
                       <span className="text-xs font-bold uppercase tracking-widest">Read Full Paper</span>
                       <ExternalLink size={14} className="opacity-40 group-hover:opacity-100" />
                    </a>
                    <a href="https://www.kaggle.com/datasets/farhansheth/soil-classification-dataset-augumented" target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white hover:text-black transition-all border border-white/5 group">
                       <span className="text-xs font-bold uppercase tracking-widest">Kaggle Dataset</span>
                       <Database size={14} className="opacity-40 group-hover:opacity-100" />
                    </a>
                 </div>
              </div>
           </div>

           <div className="glass-card">
              <div className="flex items-center gap-3 text-white/20 mb-8">
                 <User size={18} />
                 <span className="text-[11px] font-black uppercase tracking-[3px]">Lead Authors</span>
              </div>
              
              <div className="space-y-5">
                 {[
                   { name: 'Farhan Sheth', role: 'Principal Investigator' },
                   { name: 'Priya Mathur', role: 'DL Specialist' },
                   { name: 'Amit Kumar Gupta', role: 'Geological Expert' },
                   { name: 'Sandeep Chaurasia', role: 'AI Architect' }
                 ].map((auth, i) => (
                   <div key={i} className="flex items-center gap-4 group">
                      <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/20 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <User size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-white">{auth.name}</div>
                        <div className="text-[9px] text-white/20 uppercase font-black">{auth.role}</div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="glass-card bg-orange-500/5 border-orange-500/20">
              <div className="flex items-center gap-3 text-orange-400 mb-6 font-black uppercase tracking-[2px] text-[10px]">
                 <Globe size={16} /> Contact Support
              </div>
              <p className="text-sm text-white/40 leading-relaxed mb-6">
                For research collaboration or dataset inquiries, reach out to the principal investigators.
              </p>
              <a href="mailto:farhansheth@example.com" className="btn-primary-lab w-full justify-center py-4 rounded-2xl">
                 Official Email <Mail size={16} />
              </a>
           </div>
        </div>
      </div>

      <div className="section-spacer"></div>
    </div>
  );
};

export default Research;
