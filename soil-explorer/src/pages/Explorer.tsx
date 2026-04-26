import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Database, ImageIcon, Info, Search } from 'lucide-react';
import metadata from '../../../dataset_metadata.json';

const Explorer = () => {
  const [activeTab, setActiveTab] = useState<'original' | 'cyaug'>('original');
  const [selectedSoil, setSelectedSoil] = useState<string>(Object.keys(metadata.original)[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const activeMetadata = metadata[activeTab];
  const soilTypes = Object.keys(activeMetadata);
  const currentSoilData = activeMetadata[selectedSoil as keyof typeof activeMetadata];

  const filteredSoils = soilTypes.filter(s => 
    s.toLowerCase().replace('_', ' ').includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <header className="page-header flex justify-between items-end">
        <div>
          <h1 className="page-title">Soil <span className="gradient-text">Explorer</span></h1>
          <p className="page-subtitle">Interactive dataset indexing and visual search.</p>
        </div>
        
        <div className="tabs-container">
          <button 
            className={`tab-btn ${activeTab === 'original' ? 'active' : ''}`}
            onClick={() => setActiveTab('original')}
          >
            Original Samples
          </button>
          <button 
            className={`tab-btn ${activeTab === 'cyaug' ? 'active' : ''}`}
            onClick={() => setActiveTab('cyaug')}
          >
           Augmented CyAUG
          </button>
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Catalog Sidebar */}
        <div className="col-4">
          <div className="glass-card flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
              <input 
                type="text" 
                placeholder="Search soil types..." 
                className="w-full bg-white/5 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-primary outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="space-y-2 mt-4 overflow-y-auto max-h-[500px] pr-2">
              {filteredSoils.map(soil => (
                <button
                  key={soil}
                  onClick={() => setSelectedSoil(soil)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                    selectedSoil === soil 
                      ? 'bg-primary/10 border-primary text-white' 
                      : 'bg-transparent border-white/5 text-white/40 hover:bg-white/5'
                  }`}
                >
                  <span className="font-semibold text-sm capitalize">{soil.replace('_', ' ')}</span>
                  <div className="flex items-center gap-2">
                     <span className="text-[10px] opacity-60 font-mono">{activeMetadata[soil as keyof typeof activeMetadata].count}</span>
                     <ChevronRight size={14} />
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 p-6 bg-accent/5 rounded-2xl border border-accent/10">
               <div className="flex items-center gap-2 text-accent mb-2">
                  <Info size={14} />
                  <span className="font-bold text-[10px] uppercase tracking-wider">Classification Note</span>
               </div>
               <p className="text-[11px] text-white/40 leading-relaxed">
                  Classification is performed using an ensemble of CNN and ViT-Large architectures, 
                  achieving state-of-the-art results on this specific catalog.
               </p>
            </div>
          </div>
        </div>

        {/* Gallery Area */}
        <div className="col-8">
           <motion.div 
             key={`${activeTab}-${selectedSoil}`}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="glass-card"
           >
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <ImageIcon size={20} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold capitalize m-0">{selectedSoil.replace('_', ' ')} Set</h2>
                    <p className="text-[10px] text-white/30 uppercase tracking-widest mt-1">
                      {activeTab === 'original' ? 'Field Documentation' : 'GAN Generative Output'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold font-mono">{currentSoilData.count}</div>
                  <div className="text-[9px] text-white/20 uppercase tracking-tighter">Images indexed</div>
                </div>
              </div>

              <div className="explorer-gallery">
                {currentSoilData.samples.map((img, idx) => {
                   const sectionPath = activeTab === 'original' ? 'Original-Dataset' : 'CyAUG-Dataset';
                   const imgPath = `/${sectionPath}/${selectedSoil}/${img}`;
                   return (
                    <motion.div 
                      key={img}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.04 }}
                      className="explorer-image group"
                    >
                      <img 
                        src={imgPath} 
                        alt="Soil sample" 
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300?text=Soil+Sample';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                        <span className="text-[10px] text-white/60 font-mono truncate">{img}</span>
                        <div className="text-[9px] text-primary font-bold uppercase mt-1">View Details</div>
                      </div>
                    </motion.div>
                   )
                })}
              </div>

              <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <Database size={16} className="text-white/20" />
                    <div>
                      <h4 className="text-sm font-bold text-white m-0">Metadata Integration</h4>
                      <p className="text-[10px] text-white/30 m-0">Access complete metadata for model training.</p>
                    </div>
                 </div>
                 <button className="bg-white/5 hover:bg-white/10 text-white text-[11px] font-bold px-6 py-2.5 rounded-xl border border-white/5 transition-all">
                    Export Class Mapping
                 </button>
              </div>
           </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Explorer;
