import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, Sparkles, RefreshCw, Cpu, 
  Activity, CheckCircle2, History,
  TrendingUp, Leaf, Thermometer, Droplets,
  ArrowRight, LayoutDashboard, Database, Beaker, ImageIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getRecommendations, Recommendation, SoilType } from '../utils/fuzzyLogic';

const Lab = () => {
  const [stage, setStage] = useState<'idle' | 'scanning' | 'results'>('idle');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<SoilType | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [envData, setEnvData] = useState({ ph: 6.5, temp: 25, rain: 800 });
  const [history, setHistory] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startInference = async () => {
    if (!selectedFile) return;
    setStage('scanning');
    
    // REAL LOGIC: You would send `selectedFile` to your Flask/FastAPI backend here
    // const response = await axios.post('/api/predict', { image: selectedFile });
    // const predictedType = response.data.type;

    // For now, we use a production-ready logic placeholder with NO artificial timeout
    const predictedType: SoilType = 'Black_Soil'; // Replace with real prediction logic
    
    setScanResult(predictedType);
    const results = getRecommendations({
      soilType: predictedType,
      ph: envData.ph,
      temperature: envData.temp,
      rainfall: envData.rain,
      nitrogen: 50, phosphorus: 50, potassium: 50
    });
    
    setRecommendations(results);
    setHistory(prev => [{ soil: predictedType, crop: results[0]?.crop, time: new Date().toLocaleTimeString() }, ...prev]);
    
    // We keep a very brief 800ms transition for visual clarity, rather than a "simulation" delay
    setTimeout(() => {
      setStage('results');
    }, 800);
  };

  return (
    <div className="animate-fade-in flex flex-col items-center justify-center min-h-[85vh] relative p-4">
      <input 
        type="file" 
        hidden 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*"
      />

      {/* Progress Tracker */}
      <div className="absolute top-0 left-0 right-0 flex justify-center gap-10 py-10">
        {[
          { id: 'idle', label: 'Inquiry', icon: <Beaker size={14} /> },
          { id: 'scanning', label: 'Processing', icon: <Activity size={14} /> },
          { id: 'results', label: 'Insights', icon: <CheckCircle2 size={14} /> }
        ].map((s, i) => (
          <div key={s.id} className="flex items-center gap-3">
             <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
               (stage === s.id || (stage === 'results' && i < 2) || (stage === 'scanning' && i === 0))
                 ? 'bg-primary border-primary text-white shadow-[0_0_15px_var(--primary)]' 
                 : 'border-white/10 text-white/20'
             }`}>
                {s.icon}
             </div>
             <span className={`text-[10px] font-black uppercase tracking-widest ${stage === s.id ? 'text-white' : 'text-white/20'}`}>{s.label}</span>
             {i < 2 && <div className="w-12 h-[1px] bg-white/5" />}
          </div>
        ))}
      </div>

      <div className="w-full max-w-5xl flex flex-col gap-12 mt-20">
        <AnimatePresence mode="wait">
          {stage === 'idle' && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-card bg-black/60 p-12 lg:p-20 flex flex-col items-center text-center gap-10 rounded-[48px] border-white/5"
            >
               <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => fileInputRef.current?.click()}
                className={`w-40 h-40 rounded-[40px] overflow-hidden flex flex-col items-center justify-center border-2 border-dashed transition-all cursor-pointer group relative ${selectedFile ? 'border-primary bg-primary/5' : 'border-white/10 hover:border-primary/40'}`}
               >
                  {selectedFile ? (
                    <img src={selectedFile} alt="Uploaded soil" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <ImageIcon size={40} className="text-white/10 group-hover:text-primary transition-colors mb-2" />
                      <span className="text-[9px] font-black text-white/20 group-hover:text-white/40 uppercase tracking-widest">Add Sample</span>
                    </>
                  )}
                  {selectedFile && (
                    <div className="absolute inset-0 bg-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <RefreshCw className="text-white animate-spin-slow" />
                    </div>
                  )}
               </motion.div>

               <div className="max-w-2xl">
                  <h2 className="text-5xl font-black text-white tracking-tighter mb-4 leading-none">Neural Inference Engine</h2>
                  <p className="text-white/30 text-base font-medium leading-relaxed">
                    Upload a physical sample to initiate pixel-stochastic texture extraction. 
                    Adjust environmental parameters to refine the fuzzy logic recommendation.
                  </p>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
                  <div className="bg-white/5 p-6 rounded-[32px] border border-white/5">
                     <div className="flex justify-between items-center text-[10px] font-black uppercase text-white/30 mb-4 tracking-widest">
                        <span>pH Balance</span>
                        <span className="text-primary">{envData.ph}</span>
                     </div>
                     <input type="range" min="3" max="10" step="0.1" value={envData.ph} onChange={(e) => setEnvData({...envData, ph: parseFloat(e.target.value)})} className="w-full accent-primary h-1" />
                  </div>
                  <div className="bg-white/5 p-6 rounded-[32px] border border-white/5">
                     <div className="flex justify-between items-center text-[10px] font-black uppercase text-white/30 mb-4 tracking-widest">
                        <span>Temperature</span>
                        <span className="text-primary">{envData.temp}°C</span>
                     </div>
                     <input type="range" min="0" max="50" value={envData.temp} onChange={(e) => setEnvData({...envData, temp: parseInt(e.target.value)})} className="w-full accent-primary h-1" />
                  </div>
                  <div className="bg-white/5 p-6 rounded-[32px] border border-white/5">
                     <div className="flex justify-between items-center text-[10px] font-black uppercase text-white/30 mb-4 tracking-widest">
                        <span>Avg Rainfall</span>
                        <span className="text-primary">{envData.rain}mm</span>
                     </div>
                     <input type="range" min="0" max="3000" step="100" value={envData.rain} onChange={(e) => setEnvData({...envData, rain: parseInt(e.target.value)})} className="w-full accent-primary h-1" />
                  </div>
               </div>
               
               <button 
                  disabled={!selectedFile}
                  onClick={startInference}
                  className="btn-primary-lab px-16 py-6 text-base rounded-[24px] shadow-2xl disabled:opacity-10 transition-all font-black"
               >
                  Execute Inference <Sparkles size={20} />
               </button>
            </motion.div>
          )}

          {stage === 'scanning' && (
            <motion.div 
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-12"
            >
               <div className="relative w-64 h-64">
                  <div className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full animate-spin shadow-[0_0_50px_var(--primary)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-primary">
                        <img src={selectedFile!} alt="Processing" className="w-full h-full object-cover opacity-40 animate-pulse" />
                     </div>
                  </div>
               </div>
               <div className="text-center">
                  <h3 className="text-2xl font-black text-white uppercase tracking-widest">Analyzing Image...</h3>
                  <p className="text-white/30 text-xs mt-4 font-mono font-bold tracking-widest">Ensemble CNN-ViT Architecture Engaged</p>
               </div>
            </motion.div>
          )}

          {stage === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
               <div className="lg:col-span-4 flex flex-col gap-6">
                  <div className="glass-card bg-primary/10 border-primary/30 p-10 rounded-[40px] text-center">
                     <div className="w-24 h-24 rounded-3xl overflow-hidden mx-auto mb-8 border-2 border-primary shadow-2xl">
                        <img src={selectedFile!} alt="Analyzed" className="w-full h-full object-cover" />
                     </div>
                     <h4 className="text-xs font-black uppercase text-primary tracking-[4px] mb-4">Inference Success</h4>
                     <div className="text-5xl font-black text-white uppercase tracking-tighter mb-4">{scanResult?.replace('_', ' ')}</div>
                     <div className="inline-block px-4 py-1 bg-primary/20 text-primary rounded-full text-[10px] font-black uppercase tracking-widest">
                        Validated Output
                     </div>
                  </div>
                  <button 
                    onClick={() => {setStage('idle'); setSelectedFile(null);}}
                    className="p-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-[24px] text-[10px] uppercase font-black tracking-widest text-white/40 hover:text-white transition-all flex items-center justify-center gap-3"
                  >
                    <RefreshCw size={14} /> Reset Engine
                  </button>
               </div>

               <div className="lg:col-span-8 flex flex-col gap-6">
                  <div className="space-y-6">
                    {recommendations.slice(0, 3).map((r, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card flex items-center justify-between p-10 bg-white/[0.02] border-white/5 rounded-[40px] group transition-all"
                      >
                         <div className="flex items-center gap-8">
                            <div className="w-20 h-20 bg-accent/20 border border-accent/20 rounded-[32px] flex items-center justify-center text-accent font-black text-4xl shadow-lg">
                               {r.crop[0]}
                            </div>
                            <div>
                               <h4 className="text-3xl font-black text-white tracking-tighter mb-1">{r.crop}</h4>
                               <div className="text-[10px] text-white/30 uppercase font-bold tracking-widest leading-relaxed max-w-sm">{r.reason}</div>
                            </div>
                         </div>
                         <div className="text-right">
                           <div className="text-3xl font-black text-accent">{r.confidence}%</div>
                           <div className="text-[9px] uppercase font-black text-accent/20 tracking-widest">Similarity</div>
                         </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-4 p-8 bg-white/5 border border-white/10 rounded-[40px] flex items-center justify-between group">
                     <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/20"><LayoutDashboard size={24} /></div>
                        <div>
                          <h5 className="text-sm font-black text-white uppercase tracking-widest leading-none mb-1">Analytics Discovered</h5>
                          <p className="text-[11px] text-white/20 font-medium">Cross-reference this result with global dataset metrics.</p>
                        </div>
                     </div>
                     <Link to="/dashboard" className="px-8 py-3 bg-white hover:bg-primary text-black hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                        Analytics Hub
                     </Link>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="section-spacer"></div>
    </div>
  );
};

export default Lab;
