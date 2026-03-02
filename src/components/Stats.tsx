import { DailyStats } from '../hooks/useStats';

interface StatsProps {
  todayCount: number;
  last7Days: DailyStats[];
}

const getWeekday = (dateStr: string) => {
  const date = new Date(dateStr);
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  return '周' + weekdays[date.getDay()];
};

export const Stats = ({ todayCount, last7Days }: StatsProps) => {
  const maxCount = Math.max(...last7Days.map((d) => d.count), 1);

  return (
    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          数据统计
        </h3>
        <div className="text-2xl font-bold text-blue-500">
          {todayCount}
          <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-1">
            个/今日
          </span>
        </div>
      </div>

      {/* 简单的柱状图 */}
      <div className="flex items-end justify-between gap-2 h-24">
        {last7Days.map((day) => (
          <div key={day.date} className="flex flex-col items-center flex-1">
            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-t-sm relative" style={{ height: '80px' }}>
              <div
                className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all duration-500"
                style={{ height: `${(day.count / maxCount) * 100}%` }}
              />
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {getWeekday(day.date)}
            </span>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
              {day.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
