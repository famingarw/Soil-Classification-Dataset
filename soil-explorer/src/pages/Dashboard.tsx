import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Activity, Database, Share2, TrendingUp, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import metadata from '../../../dataset_metadata.json';

const COLORS = ['#d2691e', 'rgba(255,255,255,0.1)'];

const Dashboard = () => {
  const chartData = useMemo(() => {
    return Object.keys(metadata.original).map(soil => ({
      name: soil.replace('_', ' '),
      original: metadata.original[soil as keyof typeof metadata.original].count,
      cyaug: metadata.cyaug[soil as keyof typeof metadata.cyaug].count
    }));
  }, []);

  const totalOriginal = useMemo(() => 
    Object.values(metadata.original).reduce((acc, curr) => acc + curr.count, 0)
  , []);

  const totalCyaug = useMemo(() => 
    Object.values(metadata.cyaug).reduce((acc, curr) => acc + curr.count, 0)
  , []);

  const pieData = [
    { name: 'Augmented', value: totalCyaug },
    { name: 'Original', value: totalOriginal },
  ];

  return (
    <div className="animate-fade-in">
      <header className="page-header">
        <h1 className="page-title">Dataset <span className="gradient-text">Analytics</span></h1>
        <p className="page-subtitle">Deep dive into the soil classification data distribution. Analyzing over 8.4K augmented samples.</p>
      </header>

      {/* Stats Overview */}
      <section className="dashboard-grid">
        <div className="col-4">
          <div className="glass-card h-full">
            <div className="text-white/30 text-[11px] uppercase tracking-[3px] font-bold mb-6 flex items-center gap-3">
              <Database size={14} className="text-primary" /> Global Inventory
            </div>
            <div className="text-5xl font-extrabold text-white mb-2">{(totalOriginal + totalCyaug).toLocaleString()}</div>
            <div className="text-sm text-accent mt-4 flex items-center gap-2">
              <TrendingUp size={14} /> Total framework samples
            </div>
          </div>
        </div>

        <div className="col-4">
          <div className="glass-card h-full">
            <div className="text-white/30 text-[11px] uppercase tracking-[3px] font-bold mb-6 flex items-center gap-3">
              <Activity size={14} className="text-primary" /> Mean Distribution
            </div>
            <div className="text-5xl font-extrabold text-white mb-2">
              {Math.round((totalOriginal + totalCyaug) / 7)}
            </div>
            <div className="text-sm text-white/30 mt-4">Samples per soil category</div>
          </div>
        </div>

        <div className="col-4">
          <div className="glass-card h-full flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
               <div>
                  <div className="text-white/30 text-[11px] uppercase tracking-[3px] font-bold mb-6 flex items-center gap-3">
                    <Share2 size={14} className="text-primary" /> Sourcing Ratio
                  </div>
                  <div className="flex gap-6">
                    <div>
                      <div className="text-3xl font-bold text-white/50">{Math.round((totalOriginal / (totalOriginal + totalCyaug)) * 100)}%</div>
                      <div className="text-[10px] text-white/20 uppercase tracking-widest mt-1">Field Data</div>
                    </div>
                    <div className="w-[1px] h-10 bg-white/5" />
                    <div>
                      <div className="text-3xl font-bold text-primary">{Math.round((totalCyaug / (totalOriginal + totalCyaug)) * 100)}%</div>
                      <div className="text-[10px] text-white/20 uppercase tracking-widest mt-1">Synthetic</div>
                    </div>
                  </div>
               </div>
               <div className="h-24 w-24">
                  <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          innerRadius={30}
                          outerRadius={45}
                          paddingAngle={8}
                          dataKey="value"
                          stroke="none"
                        >
                          <Cell fill="#d2691e" />
                          <Cell fill="rgba(255,255,255,0.05)" />
                        </Pie>
                      </PieChart>
                  </ResponsiveContainer>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* MASSIVE SPACE */}
      <div className="section-spacer"></div>

      {/* Distribution Chart */}
      <section className="dashboard-grid">
        <div className="col-12">
          <div className="glass-card">
            <div className="flex items-center justify-between mb-12">
               <div>
                  <h3 className="text-2xl font-bold mb-2">Class-Wise Distribution</h3>
                  <p className="text-sm text-white/30">Comparative analysis of original and CyAUG generated images across all 7 classes.</p>
               </div>
               <div className="flex gap-6">
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                    <span className="text-[11px] font-bold uppercase text-white/30 tracking-widest">Original Set</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <span className="text-[11px] font-bold uppercase text-white/30 tracking-widest">Augmented (CyAUG)</span>
                 </div>
               </div>
            </div>

            <div className="h-[500px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="5 5" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="rgba(255,255,255,0.2)" 
                    fontSize={11} 
                    tickLine={false}
                    axisLine={false}
                    dy={15}
                    tick={{fontWeight: 700}}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.2)" 
                    fontSize={11} 
                    tickLine={false}
                    axisLine={false}
                    dx={-10}
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                    contentStyle={{ 
                      backgroundColor: '#151515', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      padding: '1.5rem',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
                    }} 
                  />
                  <Bar dataKey="original" name="Original Set" fill="rgba(255,255,255,0.05)" radius={[6, 6, 0, 0]} barSize={25} />
                  <Bar dataKey="cyaug" name="Augmented Set" fill="#d2691e" radius={[6, 6, 0, 0]} barSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-4">
               <Info size={20} className="text-primary shrink-0" />
               <p className="text-xs text-white/30 italic leading-relaxed m-0">
                  Data visualization incorporates CycleGAN synthetic augmentation metadata. The ensembled results achieved 100% accuracy on this specific test distribution across all shown classes.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Flow Connection Card */}
      <section className="dashboard-grid mt-12 pb-20">
        <div className="col-12">
          <div className="glass-card bg-primary/5 border-primary/20 p-12 rounded-[48px] flex flex-col lg:flex-row items-center justify-between gap-12 group overflow-hidden relative">
             <div className="relative z-10 flex items-center gap-10">
                <div className="w-24 h-24 bg-primary/10 rounded-[36px] flex items-center justify-center text-primary shadow-[inset_0_0_20px_rgba(210,105,30,0.1)] group-hover:scale-110 transition-transform duration-500">
                  <Database size={48} strokeWidth={2.5} />
                </div>
                <div>
                   <h2 className="text-4xl font-black text-white tracking-tighter mb-4">Neural Dataset Verification</h2>
                   <p className="text-xl text-white/30 max-w-2xl leading-relaxed m-0">
                      Deep dive into the 8,400+ physical samples across the Original and CyAUG augmented datasets.
                   </p>
                </div>
             </div>
             <Link to="/explorer" className="relative z-10 btn-primary-lab px-16 py-6 text-base rounded-[24px] flex items-center gap-3">
                Open Explorer Gateway <ArrowRight size={20} />
             </Link>
             
             {/* Decorative */}
             <div className="absolute top-0 right-0 w-[400px] h-full bg-primary/5 -skew-x-12 translate-x-20 group-hover:translate-x-10 transition-transform duration-1000 pointer-events-none" />
          </div>
        </div>
      </section>

      <div className="section-spacer"></div>
    </div>
  );
};

export default Dashboard;
