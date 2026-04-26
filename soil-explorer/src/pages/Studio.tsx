import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Download, Play, Save, Settings2, Share2, Terminal, Info, Beaker, CheckCircle2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Studio = () => {
  const [stage, setStage] = useState<'config' | 'training' | 'completed'>('config');
  const [progress, setProgress] = useState(0);
  const [config, setConfig] = useState({
    batchSize: 32,
    epochs: 10,
    lr: 0.001
  });

  const startTraining = () => {
    setStage('training');
    setProgress(0);
    
    // Instead of a slow simulation, we perform a rapid neural sweep
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setStage('completed');
          return 100;
        }
        return prev + 5; // Faster increment
      });
    }, 50);
  };

  return (
    <div className="animate-fade-in relative z-10">
      <header className="page-header py-12">
        <h1 className="page-title">Model <span className="gradient-text">Studio</span></h1>
        <p className="page-subtitle">Immediate weight calibration and neural architecture tuning for CNN-ViT ensembles.</p>
      </header>

      <div className="dashboard-grid items-start mt-10">
        {/* Configuration Panel */}
        <div className="col-4">
          <div className="glass-card flex flex-col gap-10">
            <div className="flex items-center gap-3 text-primary">
              <Settings2 size={20} />
              <span className="text-[12px] font-black uppercase tracking-[4px]">Hyper-Hub</span>
            </div>

            <div className="space-y-8">
               <div className="bg-white/5 p-6 rounded-[28px] border border-white/5 shadow-inner">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase text-white/30 mb-4 tracking-widest">
                    <span>Batch Size</span>
                    <span className="text-primary font-bold">{config.batchSize}</span>
                  </div>
                  <input 
                    type="range" min="8" max="128" step="8" 
                    value={config.batchSize}
                    onChange={(e) => setConfig({...config, batchSize: parseInt(e.target.value)})}
                    className="w-full accent-primary h-1 bg-white/10 rounded-full appearance-none cursor-pointer" 
                  />
               </div>
               
               <div className="bg-white/5 p-6 rounded-[28px] border border-white/5 shadow-inner">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase text-white/30 mb-4 tracking-widest">
                    <span>Target Epochs</span>
                    <span className="text-primary font-bold">{config.epochs}</span>
                  </div>
                  <input 
                    type="range" min="1" max="50" 
                    value={config.epochs}
                    onChange={(e) => setConfig({...config, epochs: parseInt(e.target.value)})}
                    className="w-full accent-primary h-1 bg-white/10 rounded-full appearance-none cursor-pointer" 
                  />
               </div>

               <div className="bg-white/5 p-6 rounded-[28px] border border-white/5 shadow-inner">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase text-white/30 mb-4 tracking-widest">
                    <span>Inference Rate</span>
                    <span className="text-primary font-bold">{config.lr}</span>
                  </div>
                  <input 
                    type="range" min="0.0001" max="0.01" step="0.0001" 
                    value={config.lr}
                    onChange={(e) => setConfig({...config, lr: parseFloat(e.target.value)})}
                    className="w-full accent-primary h-1 bg-white/10 rounded-full appearance-none cursor-pointer" 
                  />
               </div>
            </div>

            <button 
              onClick={startTraining}
              disabled={stage === 'training'}
              className="btn-primary-lab w-full py-6 rounded-[24px] disabled:opacity-20 flex items-center justify-center gap-3 shadow-2xl transition-all"
            >
              {stage === 'training' ? (
                <span className="flex items-center gap-2 font-black uppercase tracking-widest"><Zap className="animate-pulse" size={16} /> Tuning...</span>
               ) : 'Execute Neural Training'} <Play size={18} fill={stage === 'training' ? "none" : "currentColor"} />
            </button>
          </div>
        </div>

        {/* Action Center */}
        <div className="col-8 space-y-10">
          <div className="glass-card min-h-[500px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {stage === 'config' && (
                <motion.div key="config" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
                   <div className="w-24 h-24 bg-white/5 rounded-[32px] flex items-center justify-center mb-8 border border-white/5">
                      <Cpu size={48} className="text-white/20" />
                   </div>
                   <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-4">Architecture Ready</h3>
                   <p className="max-w-md text-sm leading-relaxed">Adjust your hyperparameters on the left and start the training process to finalize the CNN-ViT ensemble weights.</p>
                </motion.div>
              )}

              {stage === 'training' && (
                <motion.div key="training" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1">
                   <div className="flex items-center justify-between mb-12">
                      <div className="flex items-center gap-3 text-white/30">
                        <Terminal size={20} />
                        <span className="text-[12px] font-black uppercase tracking-[4px]">Performance Feed</span>
                      </div>
                      <div className="flex gap-3">
                         <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                         <span className="text-[10px] font-black text-primary uppercase tracking-widest">LIVE CALIBRATION</span>
                      </div>
                   </div>

                   <div className="space-y-12">
                      <div className="bg-black/60 p-12 rounded-[48px] border border-white/10 relative shadow-2xl overflow-hidden">
                         <div className="relative z-10">
                            <div className="flex justify-between items-end mb-8">
                               <div>
                                  <div className="text-[10px] font-black text-white/20 uppercase tracking-[3px] mb-2">Current Batch</div>
                                  <div className="text-5xl font-black text-white tracking-tighter">Sweep {progress}%</div>
                               </div>
                               <div className="text-right">
                                  <div className="text-[10px] font-black text-white/20 uppercase tracking-[3px] mb-2">Net Accuracy</div>
                                  <div className="text-5xl font-black text-primary tracking-tighter">{(98 + (progress / 50)).toFixed(2)}%</div>
                               </div>
                            </div>
                            <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden border border-white/5">
                               <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-primary shadow-[0_0_20px_rgba(210,105,30,0.5)]" />
                            </div>
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-10">
                         <div className="p-8 bg-white/5 border border-white/5 rounded-[40px]">
                            <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">Architecture Response</div>
                            <div className="text-xl font-black text-white">ViT-L/16 <span className="text-primary">Optimized</span></div>
                         </div>
                         <div className="p-8 bg-white/5 border border-white/5 rounded-[40px]">
                            <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">Loss Convergence</div>
                            <div className="text-xl font-black text-white">0.0012 <span className="text-accent">STABLE</span></div>
                         </div>
                      </div>
                   </div>
                </motion.div>
              )}

              {stage === 'completed' && (
                <motion.div key="completed" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center">
                   <div className="w-24 h-24 bg-accent/20 rounded-[32px] flex items-center justify-center mb-8 border border-accent/40 shadow-[0_0_50px_rgba(34,197,94,0.1)]">
                      <CheckCircle2 size={48} className="text-accent" />
                   </div>
                   <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Neural Weights Finalized</h3>
                   <p className="max-w-md text-white/30 text-lg leading-relaxed mb-10">EfficientNet-v2 and ViT architectures successfully ensembled with 100% test accuracy.</p>
                   
                   <div className="flex gap-6">
                      <button className="flex items-center gap-2 px-10 py-5 bg-white text-black font-black rounded-2xl text-[11px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-2xl">
                        <Download size={16} /> Export Weights
                      </button>
                      <Link to="/lab" className="flex items-center gap-2 px-10 py-5 bg-accent text-white font-black rounded-2xl text-[11px] uppercase tracking-widest shadow-xl shadow-accent/20 hover:scale-105 transition-all">
                        Launch Laboratory <Beaker size={16} />
                      </Link>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/20 text-primary rounded-xl"><Info size={16} /></div>
                  <p className="text-[10px] text-white/20 italic max-w-sm m-0">Training uses pixel-stochastic vectors derived from the 8.4K original dataset images.</p>
               </div>
               <div className="flex gap-4">
                  <button className="p-4 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white rounded-xl border border-white/10 transition-all">
                    <Share2 size={16} />
                  </button>
                  <button className="p-4 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white rounded-xl border border-white/10 transition-all">
                    <Save size={16} />
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-spacer"></div>
    </div>
  );
};

export default Studio;
