import { useTimer } from './hooks/useTimer';
import { useTasks } from './hooks/useTasks';
import { useDarkMode } from './hooks/useDarkMode';
import { useStats } from './hooks/useStats';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { CircularProgress } from './components/CircularProgress';
import { Stats } from './components/Stats';

// 简单的提示音生成
const playAlarm = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.value = 0.3;

    oscillator.start();
    setTimeout(() => oscillator.stop(), 500);
  } catch (e) {
    console.error('无法播放提示音:', e);
  }
};

function App() {
  const { addPomodoro, getTodayCount, getLast7Days } = useStats();

  const handleTimerFinish = () => {
    playAlarm();
    addPomodoro();
  };

  const { minutes, seconds, isRunning, isFinished, progress, start, pause, reset } = useTimer(25, handleTimerFinish);
  const { tasks, selectedTask, selectedTaskId, addTask, deleteTask, selectTask } = useTasks();
  const { isDark, toggle: toggleDarkMode } = useDarkMode();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-md relative">
        {/* 暗黑模式切换按钮 */}
        <button
          onClick={toggleDarkMode}
          className="absolute top-4 right-4 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          aria-label="切换暗黑模式"
        >
          {isDark ? (
            <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>

        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
          番茄钟
        </h1>

        {/* 数据统计 */}
        <div className="mb-6">
          <Stats todayCount={getTodayCount()} last7Days={getLast7Days()} />
        </div>

        {/* 环形进度条 */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <CircularProgress progress={progress} size={180} strokeWidth={10} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {/* 当前任务 */}
              {selectedTask && (
                <div className="text-center mb-2 px-4">
                  <span className="text-xs text-gray-500 dark:text-gray-400 block truncate max-w-[120px]">
                    {selectedTask.title}
                  </span>
                </div>
              )}
              {/* 时间显示 */}
              <div className="text-4xl md:text-5xl font-mono font-bold text-gray-800 dark:text-white">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
              {isFinished && (
                <div className="mt-2 text-green-500 font-medium text-sm">
                  时间到！
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 控制按钮 */}
        <div className="flex gap-3 justify-center mb-6">
          {!isRunning ? (
            <button
              onClick={start}
              className="flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
            >
              开始
            </button>
          ) : (
            <button
              onClick={pause}
              className="flex-1 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg transition-colors"
            >
              暂停
            </button>
          )}
          <button
            onClick={reset}
            className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
          >
            重置
          </button>
        </div>

        {/* 分隔线 */}
        <div className="border-t border-gray-200 dark:border-gray-700 mb-5" />

        {/* 任务清单 */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            任务清单
          </h2>
          <TaskInput onAdd={addTask} />
          <div className="mt-4 max-h-48 overflow-y-auto">
            <TaskList
              tasks={tasks}
              selectedTaskId={selectedTaskId}
              onSelectTask={selectTask}
              onDeleteTask={deleteTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
