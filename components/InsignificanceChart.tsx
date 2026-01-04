import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis } from 'recharts';

interface ComparisonData {
  label: string;
  value: number;
}

interface DataVisualsProps {
  userScore: number;
  comparisonStats: ComparisonData[];
  privilege: number;
}

const DataVisuals: React.FC<DataVisualsProps> = ({ userScore, comparisonStats, privilege }) => {
  // Data for the Pie Chart ("Who Cares")
  const careData = [
    { name: 'People Who Care', value: 0 },
    { name: 'People With Real Problems', value: 100 },
  ];
  
  const PIE_COLORS = ['#DC2626', '#1a1a1a'];

  // Formatting for large numbers in Bar Chart
  const formatNumber = (num: number) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + 'B';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
  };

  return (
    <div className="w-full grid grid-cols-1 gap-6">
      
      {/* Bar Chart: Magnitude Comparison */}
      <div className="bg-void-900/50 rounded-lg border border-void-700 p-4 h-64 flex flex-col">
        <h3 className="text-gray-400 text-xs uppercase tracking-[0.2em] mb-4 text-center">Suffering Magnitude (Log Scale)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={comparisonStats} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis dataKey="label" type="category" width={120} tick={{fontSize: 10, fill: '#9ca3af'}} />
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.05)'}}
              contentStyle={{ backgroundColor: '#000', borderColor: '#DC2626', color: '#fff' }}
              itemStyle={{ color: '#DC2626' }}
            />
            <Bar dataKey="value" fill="#DC2626" radius={[0, 4, 4, 0]}>
              {comparisonStats.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === comparisonStats.length - 1 ? '#4b5563' : '#DC2626'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <p className="text-[10px] text-gray-600 text-center mt-2 italic">* Your problem is highlighted in grey (if visible)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart: Who Cares */}
        <div className="bg-void-900/50 rounded-lg border border-void-700 p-4 h-56 flex flex-col items-center">
          <h3 className="text-gray-400 text-xs uppercase tracking-[0.2em] mb-2">Global Empathy Allocation</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={careData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={60}
                paddingAngle={0}
                dataKey="value"
                stroke="none"
              >
                <Cell fill="#DC2626" /> 
                <Cell fill="#111" />
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333' }} />
              <Legend wrapperStyle={{ fontSize: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Privilege Meter */}
        <div className="bg-void-900/50 rounded-lg border border-void-700 p-4 h-56 flex flex-col items-center justify-center relative overflow-hidden">
          <h3 className="text-gray-400 text-xs uppercase tracking-[0.2em] mb-6 z-10">Privilege Percentile</h3>
          
          <div className="relative w-32 h-32 flex items-center justify-center z-10">
             <svg className="w-full h-full transform -rotate-90">
               <circle cx="64" cy="64" r="56" stroke="#1f2937" strokeWidth="8" fill="none" />
               <circle 
                 cx="64" cy="64" r="56" 
                 stroke="#DC2626" strokeWidth="8" 
                 fill="none" 
                 strokeDasharray="351.86" 
                 strokeDashoffset={351.86 * (1 - privilege / 100)}
                 className="transition-all duration-1000 ease-out"
               />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
               <span className="text-2xl font-bold text-white">{privilege}%</span>
               <span className="text-[10px] text-gray-500 uppercase">Luckier than</span>
             </div>
          </div>
          
          <div className="absolute bottom-2 text-[10px] text-void-accent animate-pulse font-mono z-10">
             YOU ARE THE 1%
          </div>
        </div>
      </div>

    </div>
  );
};

export default DataVisuals;