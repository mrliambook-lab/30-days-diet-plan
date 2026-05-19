import React, { useState, useRef, useCallback, useMemo } from 'react';
import { 
  User, Settings, Ruler, Scale, Target, ChevronRight, Award, 
  Camera, Globe, Sun, Trash2, LogOut,
  ChevronLeft, Check, AlertCircle, Info, X, Edit2, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Cropper from 'react-easy-crop';
import { cn } from '../lib/utils';
import { useHealthData } from '../hooks/useHealthData';
import { Language, languageNames } from '../constants/translations';

type ViewState = 'main' | 'edit-profile' | 'settings' | 'achievements' | 'goals' | 'bmi';

export function Profile() {
  const { data, updateProfile, updateSettings, updateGoals, resetData } = useHealthData();
  const [view, setView] = useState<ViewState>('main');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cropImage, setCropImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const containerVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCropImage(reader.result as string);
        setIsMenuOpen(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCropComplete = (croppedImage: string) => {
    updateProfile({ photoUrl: croppedImage });
    setCropImage(null);
  };

  return (
    <div className="pb-32 min-h-full bg-slate-50">
      <AnimatePresence mode="wait">
        {view === 'main' && (
          <motion.div key="main" variants={containerVariants} initial="initial" animate="animate" exit="exit">
            <MainProfileView setView={setView} onMenuOpen={() => setIsMenuOpen(true)} />
          </motion.div>
        )}
        {view === 'edit-profile' && (
          <motion.div key="edit-profile" variants={containerVariants} initial="initial" animate="animate" exit="exit">
            <EditProfileView onBack={() => setView('main')} />
          </motion.div>
        )}
        {view === 'settings' && (
          <motion.div key="settings" variants={containerVariants} initial="initial" animate="animate" exit="exit">
            <SettingsView onBack={() => setView('main')} />
          </motion.div>
        )}
        {view === 'achievements' && (
          <motion.div key="achievements" variants={containerVariants} initial="initial" animate="animate" exit="exit">
            <AchievementsView onBack={() => setView('main')} />
          </motion.div>
        )}
        {view === 'goals' && (
          <motion.div key="goals" variants={containerVariants} initial="initial" animate="animate" exit="exit">
            <GoalsView onBack={() => setView('main')} />
          </motion.div>
        )}
        {view === 'bmi' && (
          <motion.div key="bmi" variants={containerVariants} initial="initial" animate="animate" exit="exit">
            <BMIView onBack={() => setView('main')} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Action Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] p-8 z-[110] shadow-2xl space-y-4"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto" />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <Camera size={20} />
                </div>
                <span className="font-bold text-slate-700">Upload from Gallery</span>
              </button>
              <button 
                onClick={() => { updateProfile({ photoUrl: undefined }); setIsMenuOpen(false); }}
                className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-rose-50 transition-colors text-rose-500"
              >
                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center">
                  <Trash2 size={20} />
                </div>
                <span className="font-bold">Remove Photo</span>
              </button>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-4 text-slate-400 font-bold"
              >
                Cancel
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />

      {cropImage && (
        <ImageCropper 
          image={cropImage} 
          onCancel={() => setCropImage(null)} 
          onComplete={handleCropComplete} 
        />
      )}
    </div>
  );
}

// --- SUB-VIEWS ---

function MainProfileView({ setView, onMenuOpen }: { setView: (v: ViewState) => void, onMenuOpen: () => void }) {
  const { data, t } = useHealthData();
  const longPressTimer = useRef<any>(null);

  const startLongPress = () => {
    longPressTimer.current = setTimeout(() => {
      onMenuOpen();
    }, 600);
  };

  const endLongPress = () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
  };

  return (
    <>
      <div className="bg-primary-600 p-8 pt-12 rounded-b-[3.5rem] text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseDown={startLongPress}
              onMouseUp={endLongPress}
              onTouchStart={startLongPress}
              onTouchEnd={endLongPress}
              onMouseLeave={endLongPress}
              className="w-28 h-28 rounded-[2.5rem] bg-white/20 backdrop-blur-md border-4 border-white/30 flex items-center justify-center mb-4 shadow-2xl text-4xl font-bold overflow-hidden cursor-pointer"
            >
              {data.profile.photoUrl ? (
                <img src={data.profile.photoUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                data.profile.name?.charAt(0) || <User size={40} />
              )}
            </motion.div>
            <button 
              onClick={onMenuOpen}
              className="absolute bottom-4 right-0 w-8 h-8 rounded-xl bg-white text-primary-600 flex items-center justify-center shadow-lg border-2 border-primary-600"
            >
              <Edit2 size={14} />
            </button>
          </div>
          <h2 className="text-2xl font-display font-bold">{data.profile.name || 'User'}</h2>
          <p className="text-primary-100 text-sm opacity-80">@{data.profile.username || 'username'}</p>
          <div className="mt-4 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest">
            Vital30 Pro Member
          </div>
        </div>
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-primary-400/20 rounded-full blur-3xl" />
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
      </div>

      <div className="p-6 space-y-6 -mt-10 relative z-20">
        <div className="grid grid-cols-3 gap-3">
          <StatCard 
            icon={<Scale size={16} />} 
            label={t('weight') || 'Weight'} 
            value={(data.stats.weight || data.profile.weight).toString()} 
            unit="kg" 
            color="text-blue-500"
            bgColor="bg-blue-50"
          />
          <StatCard 
            icon={<Ruler size={16} />} 
            label={t('height') || 'Height'} 
            value={data.profile.height.toString()} 
            unit="cm" 
            color="text-emerald-500"
            bgColor="bg-emerald-50"
          />
          <StatCard 
            icon={<Target size={16} />} 
            label={t('target') || 'Goal'} 
            value={data.profile.goalWeight.toString()} 
            unit="kg" 
            color="text-rose-500"
            bgColor="bg-rose-50"
          />
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => setView('bmi')}
            className="w-full glass-card p-5 flex items-center justify-between group active:scale-[0.98] transition-all border-none"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Info size={24} />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">BMI Status</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold">
                    {(data.stats.weight / (Math.pow(data.profile.height / 100, 2))).toFixed(1)}
                  </span>
                  <span className="text-xs font-medium text-emerald-500">Healthy Range</span>
                </div>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-primary-600 group-hover:bg-primary-50 transition-all">
              <ChevronRight size={20} />
            </div>
          </button>

          <div className="glass-card divide-y divide-slate-100 overflow-hidden">
            <ProfileMenuItem 
              icon={<Award size={18} className="text-amber-500" />} 
              label={t('achievements')} 
              badge={data.achievements.length.toString()} 
              onClick={() => setView('achievements')}
            />
            <ProfileMenuItem 
              icon={<Target size={18} className="text-primary-500" />} 
              label={t('edit_diet_goals')} 
              onClick={() => setView('goals')}
            />
            <ProfileMenuItem 
              icon={<User size={18} className="text-indigo-500" />} 
              label={t('edit_profile')} 
              onClick={() => setView('edit-profile')}
            />
            <ProfileMenuItem 
              icon={<Settings size={18} className="text-slate-500" />} 
              label={t('settings')} 
              onClick={() => setView('settings')}
            />
          </div>

          <button 
            onClick={() => setView('settings')}
            className="w-full py-4 flex items-center justify-center gap-2 text-slate-400 text-sm font-bold hover:text-rose-500 transition-colors"
          >
            <LogOut size={16} />
            {t('logout')}
          </button>
        </div>
      </div>
    </>
  );
}

function EditProfileView({ onBack }: { onBack: () => void }) {
  const { data, updateProfile, t } = useHealthData();
  const [form, setForm] = useState(data.profile);

  const handleSave = () => {
    updateProfile(form);
    onBack();
  };

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-lg font-bold">{t('edit_profile')}</h2>
        <button 
          onClick={handleSave}
          className="px-6 py-2.5 bg-primary-600 text-white rounded-full text-sm font-bold shadow-lg shadow-primary-600/20 active:scale-95 transition-all"
        >
          {t('save')}
        </button>
      </header>

      <div className="space-y-6">
        <div className="glass-card p-6 space-y-6 border-none">
          <InputGroup 
            label={t('full_name')} 
            value={form.name} 
            onChange={(v) => setForm(p => ({ ...p, name: v }))} 
            icon={<User size={16} />}
          />
          <InputGroup 
            label={t('username')} 
            value={form.username} 
            onChange={(v) => setForm(p => ({ ...p, username: v }))} 
            icon={<Globe size={16} />}
          />
        </div>

        <div className="glass-card p-6 space-y-6 border-none">
          <div className="grid grid-cols-2 gap-4">
            <InputGroup 
              label={t('age')} 
              type="number"
              value={form.age.toString()} 
              onChange={(v) => setForm(p => ({ ...p, age: parseInt(v) || 0 }))} 
              unit="yrs"
            />
            <InputGroup 
              label={t('weight')} 
              type="number"
              value={form.weight.toString()} 
              onChange={(v) => setForm(p => ({ ...p, weight: parseInt(v) || 0 }))} 
              unit="kg"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <InputGroup 
              label={t('height')} 
              type="number"
              value={form.height.toString()} 
              onChange={(v) => setForm(p => ({ ...p, height: parseInt(v) || 0 }))} 
              unit="cm"
            />
            <InputGroup 
              label={t('goal_weight')} 
              type="number"
              value={form.goalWeight.toString()} 
              onChange={(v) => setForm(p => ({ ...p, goalWeight: parseInt(v) || 0 }))} 
              unit="kg"
            />
          </div>
        </div>

        <InputGroup 
          label={t('bio')} 
          value={form.bio} 
          onChange={(v) => setForm(p => ({ ...p, bio: v }))} 
          placeholder="..."
          multiline
        />

        <div className="space-y-3">
          <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{t('gender')}</label>
          <div className="flex gap-2">
            {['male', 'female', 'other'].map((g) => (
              <button
                key={g}
                onClick={() => setForm(p => ({ ...p, gender: g as any }))}
                className={cn(
                  "flex-1 py-3 rounded-2xl text-xs font-bold capitalize transition-all",
                  form.gender === g ? "bg-primary-600 text-white shadow-lg" : "bg-white text-slate-500 border border-slate-100"
                )}
              >
                {t(`gender_${g}`)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{t('fitness_goal')}</label>
          <div className="grid grid-cols-2 gap-2">
            {['weight-loss', 'muscle-gain', 'fitness', 'health-control'].map((goal) => (
              <button
                key={goal}
                onClick={() => setForm(p => ({ ...p, fitnessGoal: goal as any }))}
                className={cn(
                  "px-3 py-3 rounded-xl text-[10px] font-bold uppercase transition-all border",
                  form.fitnessGoal === goal 
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-lg" 
                    : "bg-white border-slate-100 text-slate-400"
                )}
              >
                {t(`goal_${goal.replace('-', '_')}`)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- IMAGE HELPERS ---

function ImageCropper({ image, onCancel, onComplete }: { image: string, onCancel: () => void, onComplete: (img: string) => void }) {
  const { t } = useHealthData();
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const onCropComplete = useCallback((_croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.addEventListener('load', () => resolve(image));
      image.addEventListener('error', (error) => reject(error));
      image.setAttribute('crossOrigin', 'anonymous');
      image.src = url;
    });

  const getCroppedImg = async (imageSrc: string, pixelCrop: any): Promise<string> => {
    const image = await createImage(imageSrc);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    canvas.width = pixelCrop.width;
    canvas.height = pixelCrop.height;

    ctx.drawImage(
      image,
      pixelCrop.x,
      pixelCrop.y,
      pixelCrop.width,
      pixelCrop.height,
      0,
      0,
      pixelCrop.width,
      pixelCrop.height
    );

    return canvas.toDataURL('image/jpeg');
  };

  const handleSave = async () => {
    try {
      const croppedImage = await getCroppedImg(image, croppedAreaPixels);
      onComplete(croppedImage);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-900 flex flex-col">
      <div className="flex items-center justify-between p-6 text-white pt-10">
        <button onClick={onCancel} className="p-2"><X /></button>
        <h3 className="font-bold">{t('crop_photo')}</h3>
        <button onClick={handleSave} className="px-4 py-2 bg-primary-600 rounded-full font-bold text-sm">{t('done')}</button>
      </div>
      <div className="flex-1 relative bg-black">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={1}
          onCropChange={setCrop}
          onCropComplete={onCropComplete}
          onZoomChange={setZoom}
        />
      </div>
      <div className="p-8 bg-white rounded-t-[2.5rem]">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-4">{t('zoom_to_fit')}</p>
        <input
          type="range"
          value={zoom}
          min={1}
          max={3}
          step={0.1}
          aria-labelledby="Zoom"
          onChange={(e) => setZoom(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary-600 mb-8"
        />
      </div>
    </div>
  );
}

function SettingsView({ onBack }: { onBack: () => void }) {
  const { data, updateSettings, t } = useHealthData();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleNotification = (key: keyof typeof data.settings.notifications) => {
    updateSettings({
      notifications: {
        ...data.settings.notifications,
        [key]: !data.settings.notifications[key]
      }
    });
  };

  const handleLanguageSelect = (lang: string) => {
    updateSettings({ language: lang });
    setIsLangOpen(false);
    setSearchQuery('');
  };

  const filteredLanguages = useMemo(() => {
    const langs = Object.keys(languageNames) as Language[];
    if (!searchQuery) return langs;
    return langs.filter(lang => 
      lang.toLowerCase().includes(searchQuery.toLowerCase()) || 
      languageNames[lang].toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="space-y-8 p-6">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold">{t('settings')}</h2>
      </header>

      <div className="space-y-6">
        <section className="space-y-4">
          <h3 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest pl-2">{t('appearance')}</h3>
          <div className="glass-card divide-y divide-slate-100 overflow-hidden">
            <button 
              onClick={() => setIsLangOpen(true)}
              className="w-full text-left"
            >
              <SettingsToggle 
                icon={<Globe className="text-indigo-500" size={18} />} 
                label={t('language')} 
                value={languageNames[data.settings.language as Language] || data.settings.language} 
              />
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest pl-2">{t('notifications')}</h3>
          <div className="glass-card divide-y divide-slate-100 overflow-hidden">
            <SettingsSwitch 
              label={t('water_reminders')} 
              checked={data.settings.notifications.water} 
              onToggle={() => toggleNotification('water')} 
            />
            <SettingsSwitch 
              label={t('meal_reminders')} 
              checked={data.settings.notifications.meals} 
              onToggle={() => toggleNotification('meals')} 
            />
            {data.settings.notifications.meals && (
              <div className="pl-8 bg-slate-50/50 space-y-1">
                <SettingsSwitch 
                  label={t('breakfast_reminder')} 
                  checked={data.settings.notifications.breakfast}
                  onToggle={() => toggleNotification('breakfast')} 
                />
                <SettingsSwitch 
                  label={t('lunch_reminder')} 
                  checked={data.settings.notifications.lunch}
                  onToggle={() => toggleNotification('lunch')} 
                />
                <SettingsSwitch 
                  label={t('dinner_reminder')} 
                  checked={data.settings.notifications.dinner}
                  onToggle={() => toggleNotification('dinner')} 
                />
              </div>
            )}
          </div>
        </section>
      </div>

      <AnimatePresence>
        {isLangOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsLangOpen(false); setSearchQuery(''); }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] flex flex-col z-[110] shadow-2xl max-h-[85vh]"
            >
              <div className="p-8 space-y-4 flex-1 flex flex-col overflow-hidden">
                <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto" />
                <h3 className="text-center font-bold text-lg">{t('select_language')}</h3>
                
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text"
                    placeholder={t('search_placeholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>

                <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                  {filteredLanguages.map((lang) => (
                    <button 
                      key={lang}
                      onClick={() => handleLanguageSelect(lang)}
                      className={cn(
                        "w-full flex items-center justify-between p-5 rounded-2xl transition-all",
                        data.settings.language === lang ? "bg-primary-50 border-2 border-primary-500" : "bg-slate-50 border-2 border-transparent"
                      )}
                    >
                      <div className="flex flex-col items-start">
                        <span className="font-bold">{languageNames[lang]}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{lang}</span>
                      </div>
                      {data.settings.language === lang && <Check size={20} className="text-primary-500" />}
                    </button>
                  ))}
                  {filteredLanguages.length === 0 && (
                    <div className="py-12 text-center space-y-2">
                       <Search size={40} className="mx-auto text-slate-200" />
                       <p className="text-slate-400 font-medium">No languages found</p>
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => { setIsLangOpen(false); setSearchQuery(''); }}
                  className="w-full py-4 text-slate-400 font-bold"
                >
                  {t('close')}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function AchievementsView({ onBack }: { onBack: () => void }) {
  const { data, t } = useHealthData();
  
  const allAchievements = [
    { id: 'onboarding', title: 'Fresh Start', desc: 'Completed setup', icon: '🌱', color: 'bg-emerald-100 text-emerald-600' },
    { id: 'daily-water', title: 'Hydration Hero', desc: 'Met water goal', icon: '💧', color: 'bg-blue-100 text-blue-600' },
    { id: 'daily-steps', title: 'Peak Walker', desc: '10,000 steps in a day', icon: '👟', color: 'bg-orange-100 text-orange-600' },
    { id: 'streak-7', title: 'Consistent', desc: '7 days streak', icon: '🔥', color: 'bg-rose-100 text-rose-600' },
    { id: 'weight-goal', title: 'Target Hit', desc: 'Reached 50% of weight goal', icon: '🎯', color: 'bg-purple-100 text-purple-600' },
    { id: 'meal-logger', title: 'Chef Mode', desc: 'Logged 20+ meals', icon: '👨‍🍳', color: 'bg-amber-100 text-amber-600' },
  ];

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold">{t('achievements')}</h2>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {allAchievements.map((item) => {
          const unlocked = data.achievements.includes(item.id) || item.id === 'onboarding';
          return (
            <motion.div 
              key={item.id}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "p-5 rounded-[2rem] flex flex-col items-center text-center gap-3 transition-all border-2",
                unlocked 
                  ? "bg-white border-slate-50 shadow-xl" 
                  : "bg-slate-100/50 border-transparent grayscale opacity-50"
              )}
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner", item.color)}>
                {item.icon}
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold">{item.title}</h4>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{item.desc}</p>
              </div>
              {unlocked && (
                <div className="bg-emerald-500 text-white rounded-full p-1 border-2 border-white -mt-8 ml-8">
                  <Check size={10} strokeWidth={4} />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function GoalsView({ onBack }: { onBack: () => void }) {
  const { data, updateGoals, t } = useHealthData();
  const [form, setForm] = useState(data.goals);

  const handleSave = () => {
    updateGoals(form);
    onBack();
  };

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-lg font-bold">{t('daily_targets')}</h2>
        <button onClick={handleSave} className="px-4 py-2 bg-primary-600 text-white rounded-full text-xs font-bold">
          {t('update')}
        </button>
      </header>

      <div className="space-y-8">
        <GoalSlider 
          label="Calories Consumed" 
          unit="kcal" 
          value={form.calories} 
          min={1200} 
          max={4000} 
          step={50}
          onChange={(v) => setForm(p => ({ ...p, calories: v }))} 
          color="bg-orange-500"
        />
        <GoalSlider 
          label="Water Intake" 
          unit="ml" 
          value={form.water} 
          min={1000} 
          max={5000} 
          step={100}
          onChange={(v) => setForm(p => ({ ...p, water: v }))} 
          color="bg-blue-500"
        />
        <GoalSlider 
          label="Daily Steps" 
          unit="steps" 
          value={form.steps} 
          min={3000} 
          max={20000} 
          step={500}
          onChange={(v) => setForm(p => ({ ...p, steps: v }))} 
          color="bg-emerald-500"
        />

        <div className="glass-card p-6 space-y-4">
          <h3 className="text-sm font-bold flex items-center gap-2">
            <Info size={16} className="text-primary-500" />
            Macro Targets (Daily)
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <InputGroup 
              label="Protein" 
              value={form.protein.toString()} 
              unit="g"
              onChange={(v) => setForm(p => ({ ...p, protein: parseInt(v) || 0 }))} 
              compact
            />
            <InputGroup 
              label="Carbs" 
              value={form.carbs.toString()} 
              unit="g"
              onChange={(v) => setForm(p => ({ ...p, carbs: parseInt(v) || 0 }))} 
              compact
            />
            <InputGroup 
              label="Fat" 
              value={form.fat.toString()} 
              unit="g"
              onChange={(v) => setForm(p => ({ ...p, fat: parseInt(v) || 0 }))} 
              compact
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function BMIView({ onBack }: { onBack: () => void }) {
  const { data, t } = useHealthData();
  const weight = data.stats.weight || data.profile.weight;
  const height = data.profile.height;
  const bmi = parseFloat((weight / Math.pow(height / 100, 2)).toFixed(1));

  const getBMICategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'bg-blue-500', note: 'Consider a diet with balanced calories to reach a healthier weight.', icon: <AlertCircle className="text-blue-500" /> };
    if (val < 25) return { label: 'Healthy', color: 'bg-emerald-500', note: 'Great job! Keep maintaining your current activity and balanced nutrition.', icon: <Check className="text-emerald-500" /> };
    if (val < 30) return { label: 'Overweight', color: 'bg-orange-500', note: 'Modest weight loss and regular cardio are recommended for your health.', icon: <AlertCircle className="text-orange-500" /> };
    return { label: 'Obese', color: 'bg-rose-500', note: 'Focus on high-fiber foods and structured workout routines to manage weight.', icon: <AlertCircle className="text-rose-500" /> };
  };

  const cat = getBMICategory(bmi);
  const idealWeightMin = Math.round(18.5 * Math.pow(height/100, 2));
  const idealWeightMax = Math.round(24.9 * Math.pow(height/100, 2));

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold">{t('bmi_analysis')}</h2>
      </header>

      <div className="glass-card p-8 flex flex-col items-center gap-6 border-none shadow-2xl">
        <div className="relative w-40 h-40">
           <svg className="w-full h-full transform -rotate-180">
             <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" strokeDasharray="220" strokeLinecap="round" />
             <motion.circle 
                cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
                className={cn(cat.color.replace('bg-', 'text-'))}
                strokeDasharray="220" 
                strokeLinecap="round"
                initial={{ strokeDashoffset: 220 }}
                animate={{ strokeDashoffset: 220 - (Math.min(bmi, 40) / 40) * 220 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
             />
           </svg>
           <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
             <span className="text-4xl font-bold">{bmi}</span>
             <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">BMI Score</span>
           </div>
        </div>

        <div className={cn("px-4 py-1.5 rounded-full text-white text-[10px] font-bold uppercase tracking-widest", cat.color)}>
          {t(cat.label.toLowerCase().replace(' ', '_')) || cat.label}
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-[2rem] p-6 space-y-3 shadow-sm border border-slate-50">
           <div className="flex items-center gap-2 mb-2">
             {cat.icon}
             <h3 className="font-bold text-sm">{t('health_recommendation')}</h3>
           </div>
           <p className="text-xs text-slate-500 leading-relaxed">
             {cat.note}
           </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-indigo-50 rounded-[2rem] p-5">
             <p className="text-[10px] font-bold uppercase text-indigo-400 mb-1">{t('ideal_range')}</p>
             <p className="text-lg font-bold text-indigo-600">{idealWeightMin}-{idealWeightMax} kg</p>
          </div>
          <div className="bg-emerald-50 rounded-[2rem] p-5">
             <p className="text-[10px] font-bold uppercase text-emerald-400 mb-1">{t('variation')}</p>
             <p className="text-lg font-bold text-emerald-600">
               {weight > idealWeightMax ? `-${weight - idealWeightMax}` : weight < idealWeightMin ? `+${idealWeightMin - weight}` : t('healthy_range')} kg
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function StatCard({ icon, label, value, unit, color, bgColor }: any) {
  return (
    <div className={cn("rounded-3xl p-4 flex flex-col items-center shadow-sm transition-all", bgColor)}>
      <div className={cn("mb-2 p-2 rounded-xl bg-white/50", color)}>{icon}</div>
      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">{label}</p>
      <p className="font-bold text-slate-900 leading-none mt-1">
        {value}<span className="text-[10px] opacity-50 ml-0.5">{unit}</span>
      </p>
    </div>
  );
}

function ProfileMenuItem({ icon, label, badge, onClick, className }: { icon: React.ReactNode, label: string, badge?: string, onClick?: () => void, className?: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn("w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors", className)}
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
          {icon}
        </div>
        <span className="text-sm font-semibold text-slate-700">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        {badge && (
          <span className="bg-primary-100 text-primary-600 text-xs font-bold px-3 py-1 rounded-full">{badge}</span>
        )}
        <ChevronRight size={18} className="text-slate-300" />
      </div>
    </button>
  );
}

function InputGroup({ label, value, onChange, placeholder, type = 'text', icon, multiline, unit, compact }: any) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider pl-2">{label}</label>
      <div className="relative">
        {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
        {multiline ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={3}
            className="w-full bg-white border-none rounded-2xl px-4 py-3.5 text-sm font-medium focus:ring-2 focus:ring-primary-500 shadow-sm"
          />
        ) : (
          <div className="relative">
             <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className={cn(
                  "w-full bg-white border-none rounded-2xl py-3.5 text-sm font-medium focus:ring-2 focus:ring-primary-500 shadow-sm",
                  icon ? "pl-10 pr-4" : "px-4",
                  unit ? "pr-12" : "pr-4",
                  compact && "py-2.5 px-3"
                )}
             />
             {unit && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">{unit}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

function GoalSlider({ label, value, min, max, step, onChange, unit, color }: any) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{label}</p>
          <p className="text-2xl font-bold">{value.toLocaleString()}<span className="text-xs text-slate-400 font-medium ml-1">{unit}</span></p>
        </div>
        <div className={cn("px-3 py-1 rounded-lg text-[10px] font-bold text-white", color)}>
          {Math.round((value / max) * 100)}%
        </div>
      </div>
      <input 
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className={cn("w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-200 accent-primary-600")}
      />
    </div>
  );
}

function SettingsSwitch({ label, checked, onToggle }: { label: string, checked: boolean, onToggle: () => void }) {
  return (
    <div className="p-4 flex items-center justify-between">
      <span className="text-sm font-medium">{label}</span>
      <button 
        onClick={onToggle}
        className={cn(
          "w-11 h-6 rounded-full p-1 transition-colors relative",
          checked ? "bg-primary-600" : "bg-slate-200"
        )}
      >
        <motion.div 
          animate={{ x: checked ? 20 : 0 }}
          className="w-4 h-4 bg-white rounded-full shadow-sm"
        />
      </button>
    </div>
  );
}

function SettingsToggle({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 font-bold">{value}</span>
        <ChevronRight size={14} className="text-slate-300" />
      </div>
    </div>
  );
}
