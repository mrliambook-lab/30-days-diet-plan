/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Calendar, 
  Activity as ActivityIcon, 
  Utensils, 
  User, 
  Plus, 
  Flame, 
  Droplets, 
  Quote,
  Loader2,
  Scale,
  Camera,
  ChevronLeft
} from 'lucide-react';
import { AppTab, UserProgress } from './types';
import { cn } from './lib/utils';
import { DietPlan } from './components/DietPlan';
import { Activity } from './components/Activity';
import { Profile } from './components/Profile';
import { Recipes } from './components/Recipes';
import { useHealthData } from './hooks/useHealthData';

// Subcomponents
import { Onboarding } from './components/Onboarding';
import { HEALTH_TIPS, MOTIVATIONAL_QUOTES } from './constants/tips';

import { NotificationManager } from './components/NotificationManager';

const HomeScreen = () => {
  const { data, t } = useHealthData();
  const progress = data.progress || { completedDays: [], currentDay: 1, lastTimerStart: null };

  const dailyQuote = React.useMemo(() => {
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    const index = dayOfYear % MOTIVATIONAL_QUOTES.length;
    return MOTIVATIONAL_QUOTES[index];
  }, []);

  const dailyTip = React.useMemo(() => {
    try {
      const seenRaw = localStorage.getItem('seen_health_tips');
      let seenIndices: number[] = seenRaw ? JSON.parse(seenRaw) : [];
      
      const availableIndices = HEALTH_TIPS.map((_, i) => i)
        .filter(i => !seenIndices.includes(i));
      
      let targetIndex: number;
      if (availableIndices.length === 0) {
        targetIndex = Math.floor(Math.random() * HEALTH_TIPS.length);
        localStorage.setItem('seen_health_tips', JSON.stringify([targetIndex]));
      } else {
        targetIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
        localStorage.setItem('seen_health_tips', JSON.stringify([...seenIndices, targetIndex]));
      }
      return HEALTH_TIPS[targetIndex];
    } catch (e) {
      return HEALTH_TIPS[Math.floor(Math.random() * HEALTH_TIPS.length)];
    }
  }, []);

  const completedCount = progress.completedDays?.length || 0;
  const minScore = 85;

  return (
    <div className="p-6 pb-24 space-y-6">
      <header className="flex justify-between items-center">
        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          <h2 className="text-slate-500 font-sans text-sm">{t('welcome_back')}</h2>
          <h1 className="text-2xl font-display font-bold text-slate-900">{data.profile.name || 'User'}</h1>
        </motion.div>
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }}
          className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600 font-bold overflow-hidden"
        >
          {data.profile.photoUrl ? (
            <img src={data.profile.photoUrl} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            data.profile.name?.charAt(0) || <User size={20} />
          )}
        </motion.div>
      </header>

      {/* Progress Card */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }}
        className="bg-primary-600 rounded-[2.5rem] p-8 text-white premium-shadow relative overflow-hidden"
      >
        <div className="relative z-10">
          <h3 className="text-primary-100 text-[10px] font-bold uppercase tracking-widest mb-1 opacity-80">{t('current_progress')}</h3>
          <div className="flex items-end gap-2 mb-6">
            <span className="text-5xl font-display font-bold">{progress.currentDay}</span>
            <span className="text-primary-200 text-sm font-medium pb-1.5 opacity-60">{t('days_30')}</span>
          </div>
          
          <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden mb-8">
            <motion.div 
              key={completedCount}
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / 30) * 100}%` }}
              transition={{ delay: 0.5, duration: 1 }}
              className="bg-white h-full shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <p className="text-primary-100 text-[10px] font-bold uppercase mb-1 opacity-70">{t('diet_completion')}</p>
              <p className="font-bold text-xl">{Math.round((completedCount / 30) * 100)}%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <p className="text-primary-100 text-[10px] font-bold uppercase mb-1 opacity-70">{t('health_score')}</p>
              <p className="font-bold text-xl">{Math.min(minScore + completedCount, 100)}</p>
            </div>
          </div>
        </div>
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/5 rounded-full blur-3xl opacity-50" />
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        <MetricCard 
          icon={<Flame size={18} />} 
          label={t('calories_burned')} 
          value={data.stats.caloriesBurned.toLocaleString()} 
          goal={data.goals.calories.toLocaleString()} 
          progress={(data.stats.caloriesBurned / data.goals.calories) * 100}
          color="bg-orange-500"
          bgColor="bg-orange-100"
          textColor="text-orange-600"
          delay={0.1}
          t={t}
        />
        <MetricCard 
          icon={<Droplets size={18} />} 
          label={t('water_intake')} 
          value={`${(data.stats.waterIntake / 1000).toFixed(1)}L`} 
          goal={`${(data.goals.water / 1000).toFixed(1)}L`} 
          progress={(data.stats.waterIntake / data.goals.water) * 100}
          color="bg-blue-500"
          bgColor="bg-blue-100"
          textColor="text-blue-600"
          delay={0.2}
          t={t}
        />
      </div>

      {/* Motivation Quote */}
      <motion.div 
        key={dailyQuote}
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col gap-4 premium-shadow"
      >
        <div className="flex items-center justify-between">
          <div className="text-primary-400">
            <Quote size={28} />
          </div>
        </div>
        <div className="flex-1">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            className="text-base italic font-medium leading-relaxed"
          >
            "{dailyQuote}"
          </motion.p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-6 font-bold">
            {t('personal_insight')}
          </p>
        </div>
      </motion.div>

      {/* Tips section (mini) */}
      <div className="space-y-4 text-left">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-bold text-slate-800">{t('daily_guidance')}</h3>
        </div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-3xl p-5 flex items-center gap-5 border border-slate-100 shadow-sm"
        >
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 flex-shrink-0">
            <Droplets size={28} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">{t('active_tip')}</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{dailyTip}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

function MetricCard({ icon, label, value, goal, progress, color, bgColor, textColor, delay, t }: any) {
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay }}
      className="bg-white rounded-[2rem] p-6 space-y-4 shadow-sm border border-slate-100"
    >
      <div className="flex items-center justify-between">
        <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center shadow-inner", bgColor, textColor)}>
          {icon}
        </div>
        <div className="h-6 w-1 rounded-full bg-slate-100" />
      </div>
      <div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        <div className="flex items-baseline gap-1 mt-1">
          <p className="text-2xl font-display font-bold">{value}</p>
          <p className="text-[10px] text-slate-500 font-medium opacity-60">{t('target')}</p>
        </div>
      </div>
      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ duration: 1, delay: delay + 0.3 }}
          className={cn("h-full shadow-[0_0_10px_rgba(0,0,0,0.1)]", color)}
        />
      </div>
    </motion.div>
  );
}

const QuickActions = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { addMetric, addWater, t } = useHealthData();
  const [value, setValue] = useState('');
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const actions = [
    { id: 'water', label: t('add_water'), icon: <Droplets size={24} />, color: 'bg-blue-500', unit: 'ml' },
    { id: 'weight', label: t('add_weight'), icon: <Scale size={24} />, color: 'bg-indigo-500', unit: 'kg' },
    { id: 'food', label: t('add_meal'), icon: <Utensils size={24} />, color: 'bg-orange-500', unit: 'kcal' },
    { id: 'workout', label: t('add_workout'), icon: <ActivityIcon size={24} />, color: 'bg-rose-500', unit: 'mins' },
    { id: 'steps', label: t('add_steps'), icon: <Home size={24} />, color: 'bg-emerald-500', unit: 'steps' },
    { id: 'scan', label: t('scan_food'), icon: <Camera size={24} />, color: 'bg-amber-500', unit: 'AI' }
  ];

  const handleSave = () => {
    const num = parseFloat(value);
    if (!num && activeAction !== 'scan') return;

    if (activeAction === 'weight') addMetric({ weight: num });
    else if (activeAction === 'water') addWater(num);
    else if (activeAction === 'food') addMetric({ caloriesConsumed: num });
    else if (activeAction === 'steps') addMetric({ steps: num });
    
    setValue('');
    setActiveAction(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setActiveAction(null); onClose(); }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-white rounded-t-[3rem] p-8 shadow-2xl flex flex-col gap-6"
          >
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto" />
            
            {!activeAction ? (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-center">{t('quick_log')}</h2>
                <div className="grid grid-cols-3 gap-4">
                  {actions.map((act) => (
                    <motion.button
                      key={act.id}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setActiveAction(act.id)}
                      className="flex flex-col items-center gap-2 group"
                    >
                      <div className={cn(
                        "w-16 h-16 rounded-[2rem] flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-105",
                        act.color
                      )}>
                        {act.icon}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        {act.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <button onClick={() => setActiveAction(null)} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                    <ChevronLeft size={16} />
                  </button>
                  <h2 className="text-xl font-bold">
                    {actions.find(a => a.id === activeAction)?.label}
                  </h2>
                </div>

                <div className="relative">
                  <input 
                    autoFocus
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder={t('enter_amount')}
                    className="w-full bg-slate-50 border-none rounded-3xl p-6 text-2xl font-bold focus:ring-2 focus:ring-primary-500 text-center"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-slate-400">
                    {actions.find(a => a.id === activeAction)?.unit}
                  </span>
                </div>

                <button 
                  onClick={handleSave}
                  className="w-full bg-primary-600 text-white rounded-2xl py-5 text-sm font-bold shadow-xl active:scale-[0.98] transition-all"
                >
                  {t('confirm_entry')}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const { data, t } = useHealthData();

  if (!data.onboarded) {
    return <Onboarding />;
  }

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return <HomeScreen />;
      case 'diet': return <DietPlan />;
      case 'activity': return <Activity />;
      case 'profile': return <Profile />;
      case 'recipes': return <Recipes />;
      default: return <HomeScreen />;
    }
  };

  return (
    <NotificationManager>
      <div className="min-h-screen bg-slate-900 md:flex md:items-center md:justify-center p-0 md:p-4 overflow-x-hidden overflow-y-hidden md:overflow-y-auto">
        <div className="bg-slate-50 w-full h-[100dvh] md:h-[844px] md:max-w-[390px] md:rounded-[3rem] relative shadow-2xl overflow-hidden flex flex-col md:border-8 md:border-slate-800">
          <main className="flex-1 overflow-y-auto scrollbar-hide overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {activeTab === 'activity' && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsQuickActionsOpen(true)}
              className="absolute bottom-24 right-6 w-14 h-14 bg-primary-600 text-white rounded-2xl flex items-center justify-center shadow-[0_8px_30px_rgb(79,70,229,0.3)] hover:bg-primary-700 transition-all active:scale-90 z-40"
            >
              <Plus size={32} strokeWidth={2.5} />
            </motion.button>
          )}
        </AnimatePresence>

        <QuickActions isOpen={isQuickActionsOpen} onClose={() => setIsQuickActionsOpen(false)} />

          <nav className="bg-white/80 backdrop-blur-2xl border-t border-slate-100 flex justify-around items-center py-4 px-2 z-50">
            <NavButton 
              icon={<Home size={22} />} 
              label={t('home')} 
              active={activeTab === 'home'} 
              onClick={() => setActiveTab('home')} 
            />
            <NavButton 
              icon={<Calendar size={22} />} 
              label={t('diet')} 
              active={activeTab === 'diet'} 
              onClick={() => setActiveTab('diet')} 
            />
            <NavButton 
              icon={<ActivityIcon size={22} />} 
              label={t('activity')} 
              active={activeTab === 'activity'} 
              onClick={() => setActiveTab('activity')} 
            />
            <NavButton 
              icon={<Utensils size={22} />} 
              label={t('recipes')} 
              active={activeTab === 'recipes'} 
              onClick={() => setActiveTab('recipes')} 
            />
            <NavButton 
              icon={<User size={22} />} 
              label={t('profile')} 
              active={activeTab === 'profile'} 
              onClick={() => setActiveTab('profile')} 
            />
          </nav>
        </div>
      </div>
    </NotificationManager>
  );
}

function NavButton({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-all relative px-2 flex-1",
        active ? "text-primary-600" : "text-slate-400"
      )}
    >
      <div className={cn("transition-transform", active && "scale-110 -translate-y-1")}>
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
      {active && (
        <motion.div 
          layoutId="activeTabUnderline"
          className="absolute -bottom-1 w-1 h-1 bg-primary-600 rounded-full"
        />
      )}
    </button>
  );
}
