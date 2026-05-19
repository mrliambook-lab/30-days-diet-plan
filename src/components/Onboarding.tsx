import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Ruler, Scale, Target, Activity, Heart, Utensils, ChevronRight } from 'lucide-react';
import { UserHealthData } from '../types';
import { cn } from '../lib/utils';
import { useHealthData } from '../hooks/useHealthData';

export function Onboarding() {
  const { data, completeOnboarding, t } = useHealthData();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserHealthData['profile']>({
    name: '',
    username: '',
    email: '',
    phone: '',
    bio: '',
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    goalWeight: 65,
    activityLevel: 'moderate',
    fitnessGoal: 'weight-loss',
    medicalConditions: [],
    foodPreference: 'non-vegetarian'
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      setStep(1);
      return;
    }
    completeOnboarding(formData);
  };

  const updateField = (field: keyof UserHealthData['profile'], value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 z-[200] bg-white flex flex-col pt-12">
      <div className="px-6 flex items-center justify-between mb-8">
        <div className="flex gap-1">
          {[1, 2, 3, 4].map(i => (
            <div 
              key={i} 
              className={cn(
                "h-1 rounded-full transition-all duration-500",
                step >= i ? "w-8 bg-primary-600" : "w-4 bg-slate-100"
              )} 
            />
          ))}
        </div>
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('step_of', { step })}</span>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h1 className="text-3xl font-display font-bold text-slate-900">{t('welcome_question')}</h1>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-400">{t('your_name')}</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder={t('enter_your_name')}
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-600"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-400">{t('gender')}</label>
                <div className="grid grid-cols-3 gap-3">
                  {([['male', 'gender_male'], ['female', 'gender_female'], ['other', 'gender_other']] as const).map(([g, k]) => (
                    <button
                      key={g}
                      onClick={() => updateField('gender', g)}
                      className={cn(
                        "py-3 rounded-xl border text-sm font-bold transition-all",
                        formData.gender === g ? "bg-primary-50 border-primary-600 text-primary-600" : "bg-white border-slate-100 text-slate-400"
                      )}
                    >
                      {t(k)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h1 className="text-3xl font-display font-bold text-slate-900">{t('body_question')}</h1>
            <div className="space-y-4">
               <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400">{t('age')}</label>
                  <div className="relative">
                    <Heart className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="number" value={formData.age} onChange={(e) => updateField('age', parseInt(e.target.value))} className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400">{t('height')} (cm)</label>
                  <div className="relative">
                    <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="number" value={formData.height} onChange={(e) => updateField('height', parseInt(e.target.value))} className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400">{t('weight')} (kg)</label>
                  <div className="relative">
                    <Scale className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="number" value={formData.weight} onChange={(e) => updateField('weight', parseFloat(e.target.value))} className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400">{t('goal_weight')} (kg)</label>
                  <div className="relative">
                    <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="number" value={formData.goalWeight} onChange={(e) => updateField('goalWeight', parseFloat(e.target.value))} className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h1 className="text-3xl font-display font-bold text-slate-900">{t('lifestyle_question')}</h1>
            <div className="space-y-4">
              <div className="space-y-4">
                <label className="text-[10px] uppercase font-bold text-slate-400">{t('activity_level')}</label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { id: 'sedentary', label: t('sedentary'), desc: t('sedentary_desc') },
                    { id: 'light', label: t('light'), desc: t('light_desc') },
                    { id: 'moderate', label: t('moderate'), desc: t('moderate_desc') },
                    { id: 'active', label: t('active_level'), desc: t('active_desc') }
                  ].map(lvl => (
                    <button
                      key={lvl.id}
                      onClick={() => updateField('activityLevel', lvl.id)}
                      className={cn(
                        "p-4 rounded-2xl border text-left flex items-start gap-4 transition-all",
                        formData.activityLevel === lvl.id ? "bg-primary-50 border-primary-600" : "bg-white border-slate-100"
                      )}
                    >
                      <Activity className={cn("mt-1", formData.activityLevel === lvl.id ? "text-primary-600" : "text-slate-400")} size={20} />
                      <div>
                        <p className={cn("font-bold text-sm", formData.activityLevel === lvl.id ? "text-primary-600" : "text-slate-900")}>{lvl.label}</p>
                        <p className="text-[10px] text-slate-400">{lvl.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <label className="text-[10px] uppercase font-bold text-slate-400">{t('fitness_goal')}</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'weight-loss', label: t('goal_weight_loss') },
                    { id: 'muscle-gain', label: t('goal_muscle_gain') },
                    { id: 'fitness', label: t('keep_fit') },
                    { id: 'health-control', label: t('goal_health_control') }
                  ].map(goal => (
                    <button
                      key={goal.id}
                      onClick={() => updateField('fitnessGoal', goal.id)}
                      className={cn(
                        "p-4 rounded-2xl border text-center transition-all",
                        formData.fitnessGoal === goal.id ? "bg-primary-600 border-primary-600 text-white" : "bg-white border-slate-100 text-slate-400"
                      )}
                    >
                      <p className="font-bold text-sm">{goal.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h1 className="text-3xl font-display font-bold text-slate-900">{t('final_touches')}</h1>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-400">{t('food_preference')}</label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { id: 'non-vegetarian', label: t('non_vegetarian'), icon: '🍗' },
                    { id: 'vegetarian', label: t('vegetarian'), icon: '🥕' },
                    { id: 'vegan', label: t('vegan'), icon: '🥬' }
                  ].map(pref => (
                    <button
                      key={pref.id}
                      onClick={() => updateField('foodPreference', pref.id)}
                      className={cn(
                        "p-4 rounded-2xl border text-left flex items-center gap-4 transition-all",
                        formData.foodPreference === pref.id ? "bg-primary-50 border-primary-600" : "bg-white border-slate-100"
                      )}
                    >
                      <span className="text-2xl">{pref.icon}</span>
                      <p className={cn("font-bold text-sm", formData.foodPreference === pref.id ? "text-primary-600" : "text-slate-900")}>{pref.label}</p>
                    </button>
                  ))}
                </div>
              </div>

               <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-400">{t('medical_question')}</label>
                <textarea 
                  placeholder={t('medical_placeholder')}
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary-600"
                  onChange={(e) => updateField('medicalConditions', e.target.value.split(',').map(s => s.trim()))}
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-100 flex gap-4">
        {step > 1 && (
          <button 
            onClick={prevStep}
            className="flex-1 py-4 font-bold text-slate-400 bg-slate-50 rounded-2xl active:scale-95 transition-all"
          >
            {t('back')}
          </button>
        )}
        <button 
          onClick={step === 4 ? handleSubmit : nextStep}
          className="flex-[2] py-4 font-bold text-white bg-primary-600 rounded-2xl shadow-lg shadow-primary-600/20 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {step === 4 ? t('complete_setup') : t('continue')}
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
