import { motion } from 'framer-motion';
import { BookOpen, Copy, Database, ExternalLink, FileText, Quote } from 'lucide-react';

const Research = () => {
  const bibtex = `@article{SHETH2025111425,
    title = {An advanced artificial intelligence framework integrating ensembled convolutional neural networks and Vision Transformers for precise soil classification with adaptive fuzzy logic-based crop recommendations},
    journal = {Engineering Applications of Artificial Intelligence},
    volume = {158},
    pages = {111425},
    year = {2025},
    doi = {https://doi.org/10.1016/j.engappai.2025.111425},
    author = {Farhan Sheth and Priya Mathur and Amit Kumar Gupta and Sandeep Chaurasia}
}`;

  const copyBibtex = () => {
    navigator.clipboard.writeText(bibtex);
    alert('BibTeX copied to clipboard!');
  };

  return (
    <div className="animate-fade-in">
      <header className="page-header">
        <h1 className="page-title">Research & <span className="gradient-text">Methodology</span></h1>
        <p className="page-subtitle">Scientific foundations and citation documentation.</p>
      </header>

      <div className="dashboard-grid">
        {/* Abstract */}
        <div className="col-8">
          <div className="glass-card mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <FileText size={20} />
              </div>
              <h2 className="text-2xl font-bold m-0">Abstract</h2>
            </div>
            <p className="text-white/60 leading-relaxed italic border-l-2 border-primary/20 pl-6 text-sm">
              "This study introduces an advanced Artificial Intelligence (AI) framework for soil classification and crop recommendation, combining Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs) in an ensemble approach, alongside an adaptive fuzzy logic-based decision system for crop suggestions. While existing research typically addresses soil classification or crop recommendation in isolation, this work integrates cutting-edge deep learning models and fuzzy logic to enhance both tasks."
            </p>
            <p className="text-white/60 leading-relaxed text-sm mt-4">
              Experimental results indicate models achieve classification accuracies of up to 89.32% on the original dataset, improving to 91.01% with augmented data. On the CycleGAN-augmented (CyAUG) dataset, EfficientNet v2 Large and ViT-Large/16 attain accuracies of 99.60% and 99.73%, respectively. Furthermore, an ensemble of these architectures achieves a perfect accuracy of 100%.
            </p>
          </div>

          <div className="glass-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
                 <Quote size={20} />
              </div>
              <h2 className="text-2xl font-bold m-0">Citation</h2>
            </div>
            <p className="text-xs text-white/40 mb-4 font-medium uppercase tracking-widest">BibTeX Format</p>
            <div className="relative group">
              <pre className="bg-black/40 p-6 rounded-2xl border border-white/5 text-[11px] font-mono text-white/70 overflow-x-auto leading-relaxed">
                {bibtex}
              </pre>
              <button 
                onClick={copyBibtex}
                className="absolute top-4 right-4 bg-white/5 hover:bg-white/10 text-white p-2 rounded-lg border border-white/5 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar info */}
        <div className="col-4">
          <div className="glass-card flex flex-col gap-6">
            <div>
              <h4 className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-4">Published In</h4>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="text-sm font-bold text-white mb-1">Engineering Applications of AI</div>
                <div className="text-[10px] text-white/30">Volume 158, 2025</div>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-4">External Links</h4>
              <div className="space-y-2">
                <a href="https://doi.org/10.1016/j.engappai.2025.111425" target="_blank" className="flex items-center justify-between p-4 bg-white/3 hover:bg-white/10 rounded-xl transition-all group">
                  <div className="flex items-center gap-3">
                     <BookOpen size={16} className="text-primary" />
                     <span className="text-sm">Read Full Paper</span>
                  </div>
                  <ExternalLink size={14} className="text-white/20 group-hover:text-white transition-colors" />
                </a>
                <a href="https://www.kaggle.com/datasets/ai4a-lab/comprehensive-soil-classification-datasets" target="_blank" className="flex items-center justify-between p-4 bg-white/3 hover:bg-white/10 rounded-xl transition-all group">
                  <div className="flex items-center gap-3">
                     <Database size={16} className="text-accent" />
                     <span className="text-sm">Kaggle Dataset</span>
                  </div>
                  <ExternalLink size={14} className="text-white/20 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

            <div className="mt-4 pt-6 border-t border-white/5">
              <h4 className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-4">Authors</h4>
              <ul className="text-xs text-white/50 space-y-2 list-none p-0">
                <li className="flex items-center gap-2 italic">Farhan Sheth</li>
                <li className="flex items-center gap-2 italic">Priya Mathur</li>
                <li className="flex items-center gap-2 italic">Amit Kumar Gupta</li>
                <li className="flex items-center gap-2 italic">Sandeep Chaurasia</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Research;
