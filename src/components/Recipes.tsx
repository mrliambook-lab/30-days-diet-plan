import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronRight, Info, Clock, Flame } from 'lucide-react';
import { FULL_DIET_PLAN } from '../data/dietData';
import { Recipe } from '../types';
import { cn } from '../lib/utils';
import { useHealthData } from '../hooks/useHealthData';

export function Recipes() {
  const { t } = useHealthData();
  const [searchTerm, setSearchTerm] = useState('');
  
  const allRecipes = React.useMemo(() => {
    const list: { day: number, type: string, recipe: Recipe }[] = [];
    FULL_DIET_PLAN.forEach(day => {
      list.push({ day: day.day, type: 'morning_drink', recipe: day.morningDrink });
      list.push({ day: day.day, type: 'breakfast', recipe: day.breakfast });
      list.push({ day: day.day, type: 'morning_snack', recipe: day.snack1 });
      list.push({ day: day.day, type: 'lunch', recipe: day.lunch });
      list.push({ day: day.day, type: 'evening_snack', recipe: day.snack2 });
      list.push({ day: day.day, type: 'dinner', recipe: day.dinner });
    });
    return list;
  }, []);

  const filteredRecipes = allRecipes.filter(item => 
    item.recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t(item.type).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pb-32 p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-display font-bold text-slate-900 mb-2">{t('recipe_library')}</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder={t('search_recipes')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-2xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary-600 focus:outline-none shadow-sm"
          />
        </div>
      </header>

      <div className="grid gap-4">
        {filteredRecipes.slice(0, 50).map((item: RecipeItem, idx: number) => (
          <RecipeCard key={`${item.day}-${item.type}-${idx}`} item={item} t={t} />
        ))}
      </div>
    </div>
  );
}

interface RecipeItem {
  day: number;
  type: string;
  recipe: Recipe;
}

const RecipeCard: React.FC<{ item: RecipeItem, t: any }> = ({ item, t }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-card overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl">
             {item.type.includes('drink') ? '☕' : item.type.includes('breakfast') ? '🍳' : item.type.includes('snack') ? '🍎' : item.type.includes('lunch') ? '🥗' : '🍲'}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 leading-tight">{item.recipe.name}</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              {t('day_plan', { day: item.day }).replace(' Plan', '')} • {t(item.type)}
            </p>
          </div>
        </div>
        <ChevronRight className={cn("text-slate-300 transition-transform", isOpen && "rotate-90")} size={20} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-50 bg-slate-50/50 p-4 space-y-4"
          >
             <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-2 rounded-xl border border-slate-100 flex items-center gap-2">
                <Flame size={14} className="text-orange-500" />
                <span className="text-xs font-bold text-slate-700">{item.recipe.calories} kcal</span>
              </div>
              <div className="bg-white p-2 rounded-xl border border-slate-100 flex items-center gap-2">
                <Clock size={14} className="text-blue-500" />
                <span className="text-xs font-bold text-slate-700">{item.recipe.prepTime}</span>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-2">{t('ingredients')}</h4>
              <ul className="text-xs text-slate-600 space-y-1">
                {item.recipe.ingredients.map((ing, i) => (
                  <li key={i}>• {ing}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-2">{t('instructions')}</h4>
              <div className="space-y-2">
                {item.recipe.steps.map((step, i) => (
                  <p key={i} className="text-xs text-slate-600 leading-relaxed font-medium">
                    <span className="text-primary-600 mr-1">{i + 1}.</span> {step}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
