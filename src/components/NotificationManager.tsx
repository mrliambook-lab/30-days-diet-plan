import React, { useEffect, useRef } from 'react';
import { useHealthData } from '../hooks/useHealthData';

export function NotificationManager({ children }: { children: React.ReactNode }) {
  const { data, t } = useHealthData();
  const lastWaterCheck = useRef<string | null>(null);
  const lastMealCheck = useRef<number | null>(null);

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const currentTime = `${now.getHours()}:${now.getMinutes()}`;
      const dayStr = now.toDateString();

      // Water Reminders
      if (data.settings.notifications.water) {
        const waterTimes = ['10:0', '14:0', '18:0']; // 10 AM, 2 PM, 6 PM
        
        if (waterTimes.includes(currentTime) && lastWaterCheck.current !== `${dayStr}-${currentTime}`) {
          const tips = [t('water_reminder_1'), t('water_reminder_2'), t('water_reminder_3')];
          const tip = tips[Math.floor(now.getHours() / 8) % tips.length];
          
          sendNotification('Water Reminder', { body: tip, icon: '/water-drop.png' });
          lastWaterCheck.current = `${dayStr}-${currentTime}`;
        }
      }

      // Meal Reminders
      if (data.settings.notifications.meals) {
        const mealConfigs: { time: string; key: keyof typeof data.settings.notifications; label: string }[] = [
          { time: '8:0', key: 'breakfast', label: t('breakfast') },
          { time: '13:0', key: 'lunch', label: t('lunch') },
          { time: '20:0', key: 'dinner', label: t('dinner') }
        ];

        mealConfigs.forEach(m => {
          const mKey = String(m.key);
          if (currentTime === m.time && data.settings.notifications[m.key] && lastWaterCheck.current !== `meal-${mKey}-${dayStr}-${currentTime}`) {
            sendNotification(t('meal_reminder_title'), { body: `${m.label}: ${t('meal_reminder_body')}` });
            lastWaterCheck.current = `meal-${mKey}-${dayStr}-${currentTime}`;
          }
        });

        // If lastTimerStart is null but we have completed the current day, it means next day is unlocked
        // The useHealthData hook handles the state update. We just need to notify when it happens.
        // Or we can check if currentDay changed.
        if (lastMealCheck.current !== null && data.progress.currentDay > lastMealCheck.current) {
          sendNotification(t('meal_reminder_title'), { 
            body: t('day_unlocked', { day: data.progress.currentDay }),
            icon: '/meal-icon.png'
          });
        }
        lastMealCheck.current = data.progress.currentDay;
      }
    };

    const interval = setInterval(checkReminders, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, [data.settings.notifications, data.progress.currentDay]);

  const sendNotification = (title: string, options: NotificationOptions) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, options);
    } else {
      console.log('Notification simulated:', title, options.body);
    }
  };

  return <>{children}</>;
}
