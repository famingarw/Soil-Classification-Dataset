import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Database, ImageIcon, Info, Search, Layers, Box, Download, Settings2 } from 'lucide-react';
import metadata from '../../../dataset_metadata.json';

const Explorer = () => {
  const [activeTab, setActiveTab] = useState<'original' | 'cyaug'>('original');
  const [selectedSoil, setSelectedSoil] = useState<string>(Object.keys(metadata.original)[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const activeMetadata = metadata[activeTab];
  const soilTypes = Object.keys(activeMetadata);
  const currentSoilData = activeMetadata[selectedSoil as keyof typeof activeMetadata];

  // Reset index when changing soil or tab
  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedSoil, activeTab]);

  const nextImage = () => {
    setCurrentIndex(prev => (prev + 1) % currentSoilData.samples.length);
  };

  const prevImage = () => {
    setCurrentIndex(prev => (prev - 1 + currentSoilData.samples.length) % currentSoilData.samples.length);
  };

  const currentImg = currentSoilData.samples[currentIndex];
  const sectionPath = activeTab === 'original' ? 'Original-Dataset' : 'CyAUG-Dataset';
  const imgPath = `/${sectionPath}/${selectedSoil}/${currentImg}`;

  return (
    <div className="animate-fade-in">
      <header className="page-header flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div>
          <h1 className="page-title leading-none">Soil <span className="gradient-text">Explorer</span></h1>
          <p className="page-subtitle mt-4">Deep image verification hub for ensembled CNN-ViT weights.</p>
        </div>
        
        <div className="tabs-container p-1.5 bg-white/5 rounded-2xl border border-white/5 shadow-2xl flex">
          {['original', 'cyaug'].map((tab) => (
            <button 
              key={tab}
              className={`px-8 py-3 rounded-xl transition-all font-black text-xs uppercase tracking-widest ${activeTab === tab ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-white/20 hover:text-white/40'}`}
              onClick={() => setActiveTab(tab as any)}
            >
              {tab === 'original' ? 'Source Alpha' : 'Synth Beta'}
            </button>
          ))}
        </div>
      </header>

      <div className="dashboard-grid items-start mt-10">
        {/* Catalog Sidebar */}
        <div className="col-4 sticky top-10">
          <div className="glass-card flex flex-col gap-8 bg-black/40">
            <div className="flex items-center gap-3 text-white/30 text-[11px] font-black uppercase tracking-[4px]">
              <Layers size={16} className="text-primary" /> Dataset Index
            </div>

            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/10" size={18} />
              <input 
                type="text" 
                placeholder="Find category..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm focus:border-primary/50 outline-none transition-all placeholder:text-white/5"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap gap-2 max-h-[40vh] overflow-y-auto custom-scrollbar pr-2">
              {soilTypes.filter(s => s.toLowerCase().includes(searchTerm.toLowerCase())).map(soil => (
                <button
                  key={soil}
                  onClick={() => setSelectedSoil(soil)}
                  className={`px-4 py-2.5 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                    selectedSoil === soil 
                      ? 'bg-primary/20 border-primary text-white' 
                      : 'bg-white/5 border-white/5 text-white/20 hover:bg-white/10'
                  }`}
                >
                  {soil.replace('_', ' ')}
                </button>
              ))}
            </div>

            <div className="p-8 bg-white/3 rounded-[32px] border border-white/5 relative overflow-hidden">
               <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-center gap-3 text-primary">
                    <Settings2 size={16} />
                    <span className="font-black text-[10px] uppercase tracking-widest">Metadata Sync</span>
                  </div>
                  <p className="text-[11px] text-white/20 leading-relaxed font-medium m-0">
                    Showing {currentIndex + 1} of {currentSoilData.count} samples for neural verification.
                  </p>
               </div>
            </div>
          </div>
        </div>

        {/* Visual Slider Area */}
        <div className="col-8">
           <div className="glass-card p-12 bg-black/60 border-white/10 rounded-[48px] overflow-hidden min-h-[700px] flex flex-col">
              <div className="flex justify-between items-start mb-12">
                 <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/20">
                       <ImageIcon size={28} />
                    </div>
                    <div>
                       <div className="text-[10px] font-black text-white/20 uppercase tracking-[4px] mb-1">Catalog V1.4.2</div>
                       <h2 className="text-4xl font-black text-white uppercase tracking-tighter m-0">{selectedSoil.replace('_', ' ')} <span className="text-white/20">Set</span></h2>
                    </div>
                 </div>
                 <div className="text-right">
                    <div className="text-4xl font-black text-white leading-none font-mono">{currentIndex + 1}<span className="text-white/10">/{currentSoilData.count}</span></div>
                    <div className="text-[10px] text-white/20 font-black uppercase tracking-widest mt-2">Active Buffer</div>
                 </div>
              </div>

              {/* THE SLIDER */}
              <div className="relative flex-1 group bg-black/40 rounded-[40px] border border-white/5 overflow-hidden flex items-center justify-center">
                 <AnimatePresence mode="wait">
                    <motion.div
                       key={currentImg}
                       initial={{ opacity: 0, x: 20, scale: 0.95 }}
                       animate={{ opacity: 1, x: 0, scale: 1 }}
                       exit={{ opacity: 0, x: -20, scale: 0.95 }}
                       transition={{ duration: 0.3 }}
                       className="absolute inset-0 p-8"
                    >
                       <img 
                          src={imgPath} 
                          alt="Soil Sample"
                          className="w-full h-full object-contain rounded-3xl shadow-2xl"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x800/151515/d2691e?text=Image+Not+Found';
                          }}
                       />
                       <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                          <div className="bg-black/60 backdrop-blur-xl p-4 rounded-xl border border-white/10">
                             <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Pixel Registry</div>
                             <div className="text-xs font-mono text-primary font-bold">{currentImg}</div>
                          </div>
                          <button className="p-4 bg-primary/20 text-primary hover:bg-primary hover:text-white rounded-xl transition-all shadow-xl">
                             <Download size={20} />
                          </button>
                       </div>
                    </motion.div>
                 </AnimatePresence>

                 {/* SLIDER NAVIGATION */}
                 <button 
                  onClick={prevImage}
                  className="absolute left-8 w-16 h-16 bg-white/5 hover:bg-primary text-white rounded-full flex items-center justify-center border border-white/10 hover:border-none transition-all shadow-2xl opacity-0 group-hover:opacity-100 -translate-x-10 group-hover:translate-x-0 outline-none"
                 >
                    <ChevronLeft size={32} />
                 </button>
                 <button 
                  onClick={nextImage}
                  className="absolute right-8 w-16 h-16 bg-white/5 hover:bg-primary text-white rounded-full flex items-center justify-center border border-white/10 hover:border-none transition-all shadow-2xl opacity-0 group-hover:opacity-100 translate-x-10 group-hover:translate-x-0 outline-none"
                 >
                    <ChevronRight size={32} />
                 </button>
              </div>

              <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-10 pt-10 border-t border-white/5">
                 <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/20">
                       <Database size={24} />
                    </div>
                    <div className="max-w-md">
                       <h4 className="text-sm font-extrabold text-white uppercase tracking-widest mb-1">Metadata Extraction</h4>
                       <p className="text-[11px] text-white/20 m-0 leading-relaxed font-medium">Verify texture feature density for ensembled ViT-L/16 training datasets.</p>
                    </div>
                 </div>
                 <button className="px-10 py-5 bg-white hover:bg-primary text-black hover:text-white rounded-2xl text-[12px] font-black uppercase tracking-[3px] transition-all shadow-2xl shadow-white/5">
                    Batch Export JSON
                 </button>
              </div>
           </div>
        </div>
      </div>
      
      <div className="section-spacer"></div>
    </div>
  );
};

export default Explorer;
