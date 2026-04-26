import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Activity, Database, Share2, TrendingUp } from 'lucide-react';
import metadata from '../../../dataset_metadata.json';

const COLORS = ['#d2691e', '#a67c52', '#4f7942', '#8b4513', '#c2b280', '#556b2f', '#bc8f8f'];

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
    { name: 'Original', value: totalOriginal },
    { name: 'CyAUG', value: totalCyaug }
  ];

  return (
    <div className="animate-fade-in">
      <header className="page-header">
        <h1 className="page-title">Dataset <span className="gradient-text">Analytics</span></h1>
        <p className="page-subtitle">Deep dive into the soil classification data distribution.</p>
      </header>

      {/* Stats Overview */}
      <section className="dashboard-grid mb-8">
        <div className="col-3 glass-card">
          <div className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
            <Database size={12} /> Total Samples
          </div>
          <div className="text-4xl font-extrabold text-white">{(totalOriginal + totalCyaug).toLocaleString()}</div>
          <div className="text-xs text-accent mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> Combined dataset
          </div>
        </div>
        <div className="col-3 glass-card">
          <div className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
            <Activity size={12} /> Avg. Samples/Type
          </div>
          <div className="text-4xl font-extrabold text-white">
            {Math.round((totalOriginal + totalCyaug) / 7)}
          </div>
          <div className="text-xs text-white/30 mt-2">Balanced distribution</div>
        </div>
        <div className="col-6 glass-card flex items-center justify-between">
          <div>
            <div className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
              <Share2 size={12} /> Sourcing Method
            </div>
            <div className="flex gap-4 items-center">
              <div>
                <div className="text-2xl font-bold text-white">{Math.round((totalOriginal / (totalOriginal + totalCyaug)) * 100)}%</div>
                <div className="text-[10px] text-white/30 uppercase">Field</div>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div>
                <div className="text-2xl font-bold text-primary">{Math.round((totalCyaug / (totalOriginal + totalCyaug)) * 100)}%</div>
                <div className="text-[10px] text-white/30 uppercase">Synthetic</div>
              </div>
            </div>
          </div>
          <div className="h-20 w-20">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={25}
                    outerRadius={40}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    <Cell fill="rgba(255,255,255,0.1)" />
                    <Cell fill="#d2691e" />
                  </Pie>
                </PieChart>
             </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Distribution Chart */}
      <section className="dashboard-grid">
        <div className="col-12 glass-card">
          <h3 className="text-xl font-bold mb-8">Class-Wise Distribution</h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                   dataKey="name" 
                   stroke="rgba(255,255,255,0.3)" 
                   fontSize={11} 
                   tickLine={false}
                   axisLine={false}
                />
                <YAxis 
                   stroke="rgba(255,255,255,0.3)" 
                   fontSize={11} 
                   tickLine={false}
                   axisLine={false}
                />
                <Tooltip 
                   cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                   contentStyle={{ 
                     backgroundColor: '#151515', 
                     border: '1px solid rgba(255,255,255,0.1)',
                     borderRadius: '12px'
                   }} 
                />
                <Bar dataKey="original" name="Original Set" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cyaug" name="Augmented Set" fill="#d2691e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
