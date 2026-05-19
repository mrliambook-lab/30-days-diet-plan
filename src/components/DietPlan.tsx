import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronDown, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Lock, 
  Info,
  CalendarDays,
  Target,
  AlertTriangle
} from 'lucide-react';
import { FULL_DIET_PLAN } from '../data/dietData';
import { cn } from '../lib/utils';
import { Recipe, DayPlan, UserProgress } from '../types';
import { useHealthData } from '../hooks/useHealthData';

export function DietPlan() {
  const { data, addMetric, completeDay, t } = useHealthData();
  const progress = data.progress || { completedDays: [], currentDay: 1, lastTimerStart: null };
  const [expandedDay, setExpandedDay] = useState<number | null>(progress.currentDay);
  const [timeLeft, setTimeLeft] = useState<string>('');

  useEffect(() => {
    if (!progress.lastTimerStart) {
      setTimeLeft('');
      return;
    }

    const updateTimer = () => {
      const startTime = new Date(progress.lastTimerStart!).getTime();
      const now = new Date().getTime();
      const sixHours = 6 * 60 * 60 * 1000;
      const diff = Math.max(0, sixHours - (now - startTime));
      
      if (diff === 0) {
        setTimeLeft('');
        return;
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [progress.lastTimerStart]);

  const isDiabetic = data.profile.medicalConditions.some(c => c.toLowerCase().includes('diabet'));
  const isHypertensive = data.profile.medicalConditions.some(c => c.toLowerCase().includes('bp') || c.toLowerCase().includes('hypertens'));

  return (
    <div className="pb-32 min-h-full bg-slate-50">
      <div className="p-6">
        <header className="mb-8">
          <div className="flex items-center gap-2 text-primary-600 mb-1">
            <CalendarDays size={18} />
            <span className="text-[10px] uppercase font-bold tracking-widest">{t('transformation_30day')}</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">{t('daily_meals')}</h1>
          
          <AnimatePresence>
            {timeLeft && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-indigo-600 text-white p-4 rounded-2xl shadow-xl flex items-center justify-between mb-6 border-b-4 border-indigo-800"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <Clock size={20} className="animate-pulse" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-indigo-200">{t('next_day_unlocks')}</p>
                    <p className="font-mono text-xl font-bold tracking-wider">{timeLeft}</p>
                  </div>
                </div>
                <div className="text-right">
                   <p className="text-[10px] uppercase font-bold text-indigo-300">{t('target')}</p>
                   <p className="text-sm font-bold">Day {progress.currentDay + 1}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between bg-white px-4 py-3 rounded-2xl shadow-sm border border-slate-100 mb-4">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">{t('goal_calories')}</p>
              <p className="text-xl font-bold text-slate-900">{data.goals.calories} kcal</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-400 uppercase font-bold">{t('personalized_for')}</p>
              <p className="text-xs font-bold text-primary-600 capitalize">{data.profile.foodPreference}</p>
            </div>
          </div>

          {(isDiabetic || isHypertensive) && (
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex gap-3">
              <AlertTriangle className="text-orange-600 shrink-0" size={18} />
              <div>
                <p className="text-xs font-bold text-orange-800">{t('medical_active')}</p>
                <p className="text-[10px] text-orange-700 font-medium">
                  {isDiabetic ? "Reducing added sugars in snacks. " : ""}
                  {isHypertensive ? "Favoring low-sodium alternatives for dinner." : ""}
                </p>
              </div>
            </div>
          )}
        </header>

        <div className="space-y-5">
          {FULL_DIET_PLAN.map((plan) => (
            <DayCard 
              key={plan.day} 
              plan={plan} 
              isExpanded={expandedDay === plan.day} 
              onToggle={() => setExpandedDay(expandedDay === plan.day ? null : plan.day)}
               isCompleted={progress.completedDays.includes(plan.day)}
              isLocked={plan.day > progress.currentDay}
              onComplete={() => completeDay(plan.day)}
              addMetric={addMetric}
              data={data}
              t={t}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function DayCard({ plan, isExpanded, onToggle, isCompleted, isLocked, onComplete, addMetric, data, t }: any) {
  return (
    <motion.div 
      layout
      className={cn(
        "glass-card transition-all duration-300 relative overflow-hidden",
        isExpanded && "ring-2 ring-primary-600/20 shadow-lg",
        isLocked && "opacity-60 bg-slate-100/50"
      )}
    >
      {isLocked && (
        <div className="absolute top-4 right-4 text-slate-300">
          <Lock size={16} />
        </div>
      )}
      <button 
        disabled={isLocked}
        onClick={onToggle}
        className="w-full p-5 flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-4">
          <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-lg shadow-inner",
            isCompleted ? "bg-green-100 text-green-600" : 
            isLocked ? "bg-slate-100 text-slate-300" : "bg-primary-100 text-primary-600"
          )}>
            {isCompleted ? <CheckCircle2 size={24} /> : plan.day}
          </div>
          <div>
            <h3 className="font-bold text-slate-900">{t('day_plan', { day: plan.day })}</h3>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-slate-500 flex items-center gap-1 uppercase font-bold">
                <Flame size={10} className="text-orange-500" /> {plan.totalCalories} kcal
              </span>
            </div>
          </div>
        </div>
        {!isLocked && (
          isExpanded ? <ChevronDown className="text-slate-400" /> : <ChevronRight className="text-slate-400" />
        )}
      </button>

      <AnimatePresence>
        {isExpanded && !isLocked && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-100 overflow-hidden"
          >
            <div className="p-5 space-y-6 bg-slate-50/50">
              <MealSection type={t('morning_drink')} recipe={plan.morningDrink} emoji="☕" addMetric={addMetric} data={data} t={t} />
              <MealSection type={t('breakfast')} recipe={plan.breakfast} emoji="🍳" addMetric={addMetric} data={data} t={t} />
              <MealSection type={t('morning_snack')} recipe={plan.snack1} emoji="🍎" addMetric={addMetric} data={data} t={t} />
              <MealSection type={t('lunch')} recipe={plan.lunch} emoji="🥗" addMetric={addMetric} data={data} t={t} />
              <MealSection type={t('evening_snack')} recipe={plan.snack2} emoji="🥜" addMetric={addMetric} data={data} t={t} />
              <MealSection type={t('dinner')} recipe={plan.dinner} emoji="🍲" addMetric={addMetric} data={data} t={t} />

              {!isCompleted && (
                <button 
                  onClick={onComplete}
                  className="w-full bg-primary-600 text-white rounded-2xl py-4 font-bold shadow-lg shadow-primary-600/20 active:scale-95 transition-all mt-4 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={20} />
                  {t('finish_day', { day: plan.day })}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function MealSection({ type, recipe, emoji, addMetric, data, t }: { type: string, recipe: Recipe, emoji: string, addMetric: any, data: any, t: any }) {
  const [showDetails, setShowDetails] = useState(false);
  const [eaten, setEaten] = useState(false);

  const handleEaten = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!eaten) {
      const today = new Date().toISOString().split('T')[0];
      const currentCalories = data.history.find((h: any) => h.date === today)?.caloriesConsumed || 0;
      addMetric({ caloriesConsumed: currentCalories + recipe.calories });
    }
    setEaten(!eaten);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={handleEaten}
            className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
              eaten ? "bg-primary-600 text-white" : "bg-white border border-slate-200 text-slate-300"
            )}
          >
            {eaten ? <CheckCircle2 size={20} /> : <span className="text-xl">{emoji}</span>}
          </button>
          <div onClick={() => setShowDetails(!showDetails)} className="cursor-pointer">
            <p className={cn("text-[10px] uppercase font-bold tracking-wider mb-0.5", eaten ? "text-primary-600" : "text-slate-400")}>{type}</p>
            <h4 className={cn("text-sm font-bold", eaten ? "text-slate-400 line-through" : "text-slate-800")}>{recipe.name}</h4>
          </div>
        </div>
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className={cn(
            "p-2 rounded-xl transition-colors",
            showDetails ? "bg-slate-200 text-slate-600" : "bg-white text-slate-400 border border-slate-200"
          )}
        >
          <Info size={16} />
        </button>
      </div>

      <AnimatePresence>
        {showDetails && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-4"
          >
            <div>
              <h5 className="text-[10px] uppercase font-bold text-slate-400 mb-2 flex items-center gap-1">
                <Target size={12} /> {t('ingredients')}
              </h5>
              <ul className="text-[11px] text-slate-600 space-y-1">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-1.5 flex-shrink-0" />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-2 rounded-xl">
                <p className="text-[8px] uppercase font-bold text-slate-400">{t('calories')}</p>
                <p className="text-[10px] text-slate-700 font-bold">{recipe.calories} kcal</p>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl">
                <p className="text-[8px] uppercase font-bold text-slate-400">{t('time')}</p>
                <p className="text-[10px] text-slate-700 font-bold">{recipe.prepTime}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
