import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Flame, Target, Clock, Move } from 'lucide-react';
import { cn } from '../lib/utils';
import { useHealthData } from '../hooks/useHealthData';

export function Activity() {
  const { data, t } = useHealthData();
  const [filter, setFilter] = React.useState('this_week');

  const chartData = React.useMemo(() => {
    if (data.history.length === 0) return [];
    return data.history.slice(-7).map(d => ({
      day: new Date(d.date).toLocaleDateString(data.settings.language === 'Urdu' ? 'ur-PK' : 'en-US', { weekday: 'short' }),
      burned: d.caloriesBurned,
      consumed: d.caloriesConsumed,
    }));
  }, [data.history, data.settings.language]);

  const weightChartData = React.useMemo(() => {
    if (data.history.length === 0) return [{ day: 'Start', weight: data.profile.weight }];
    return data.history.slice(-10).map((d, i) => ({
      day: `W${i + 1}`,
      weight: d.weight,
    }));
  }, [data.history, data.profile.weight]);

  const currentWeight = data.stats.weight || data.profile.weight;
  const totalLost = data.history.length > 0 ? (data.history[0].weight - currentWeight).toFixed(1) : "0.0";
  const goalRemain = Math.max(0, currentWeight - data.profile.goalWeight).toFixed(1);

  return (
    <div className="pb-32 p-6 space-y-6 bg-slate-50">
      <h1 className="text-2xl font-display font-bold text-slate-900">{t('health_analytics')}</h1>

      {/* Summary Chips */}
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
        <ActivityChip icon={<Move size={16} />} label={t('step')} value={data.stats.steps > 0 ? data.stats.steps.toLocaleString() : "0"} color="bg-blue-500" />
        <ActivityChip icon={<Flame size={16} />} label={t('burn')} value={`${data.stats.caloriesBurned}kcal`} color="bg-orange-500" />
        <ActivityChip icon={<Clock size={16} />} label={t('active')} value={`${data.stats.activeMinutes}m`} color="bg-green-500" />
      </div>

      {/* Calorie Progress Chart */}
      <div className="glass-card p-4 space-y-4 border-none">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-slate-800">{t('calorie_progress')}</h3>
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="text-xs bg-slate-100 rounded-lg px-2 py-1 border-none focus:ring-0"
          >
            <option value="this_week">{t('this_week')}</option>
            <option value="last_week">{t('last_week')}</option>
          </select>
        </div>
        <div className="h-48 w-full flex items-center justify-center">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }} 
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    backgroundColor: '#fff',
                    color: '#000'
                  }}
                />
                <Bar dataKey="burned" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={12} animationDuration={1000} />
                <Bar dataKey="consumed" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={12} animationDuration={1200} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                <Target size={20} className="text-slate-300" />
              </div>
              <p className="text-xs text-slate-400 font-medium tracking-wide">{t('no_data')}</p>
            </div>
          )}
        </div>
        {chartData.length > 0 && (
           <div className="flex justify-center gap-6 text-[10px] items-center">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-primary-600" />
              <span className="text-slate-500 uppercase tracking-wider font-semibold">{t('burn')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="text-slate-500 uppercase tracking-wider font-semibold">{t('consumed')}</span>
            </div>
          </div>
        )}
      </div>

      {/* Weight Loss Chart */}
      <div className="glass-card p-4 space-y-4 border-none">
        <h3 className="font-semibold text-slate-800">{t('weight_progress')}</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weightChartData}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#94a3b8' }} 
              />
              <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                  backgroundColor: '#fff',
                  color: '#000'
                }}
                formatter={(val) => [`${val}kg`, t('weight')]}
              />
              <Area 
                type="monotone" 
                dataKey="weight" 
                stroke="#8b5cf6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorWeight)" 
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between items-center text-sm">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{t('total_lost')}</p>
            <p className="font-bold text-slate-900">-{totalLost} kg</p>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{t('goal_remain')}</p>
            <p className="font-bold text-slate-900">{goalRemain} kg</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityChip({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <div className="bg-white rounded-3xl p-4 flex items-center gap-4 min-w-[140px] shadow-sm border border-slate-100 transition-colors">
      <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg", color)}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{label}</p>
        <p className="text-sm font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}
