import { useState, useEffect, useCallback } from 'react';

export interface DailyStats {
  date: string; // YYYY-MM-DD
  count: number;
}

const STORAGE_KEY = 'pomodoro_stats';

const getTodayString = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

export const useStats = () => {
  const [stats, setStats] = useState<DailyStats[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  }, [stats]);

  const addPomodoro = useCallback(() => {
    const today = getTodayString();
    setStats((prev) => {
      const existing = prev.find((s) => s.date === today);
      if (existing) {
        return prev.map((s) =>
          s.date === today ? { ...s, count: s.count + 1 } : s
        );
      }
      return [...prev, { date: today, count: 1 }];
    });
  }, []);

  const getTodayCount = useCallback(() => {
    const today = getTodayString();
    const todayStats = stats.find((s) => s.date === today);
    return todayStats?.count || 0;
  }, [stats]);

  // 获取最近7天的数据
  const getLast7Days = useCallback(() => {
    const result: DailyStats[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayStats = stats.find((s) => s.date === dateStr);
      result.push({ date: dateStr, count: dayStats?.count || 0 });
    }
    return result;
  }, [stats]);

  return {
    stats,
    addPomodoro,
    getTodayCount,
    getLast7Days,
  };
};
