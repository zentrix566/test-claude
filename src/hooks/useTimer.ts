import { useState, useEffect, useRef, useCallback } from 'react';

export const useTimer = (initialMinutes: number = 25, onFinish?: () => void) => {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const initialSecondsRef = useRef(initialMinutes * 60);
  const intervalRef = useRef<number | null>(null);
  const hasCalledFinishRef = useRef(false);

  const start = useCallback(() => {
    setIsRunning(true);
    setIsFinished(false);
    hasCalledFinishRef.current = false;
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsFinished(false);
    hasCalledFinishRef.current = false;
    setTimeLeft(initialSecondsRef.current);
  }, []);

  const setTime = useCallback((minutes: number) => {
    const seconds = minutes * 60;
    initialSecondsRef.current = seconds;
    setTimeLeft(seconds);
    setIsRunning(false);
    setIsFinished(false);
    hasCalledFinishRef.current = false;
  }, []);

  // 监听完成状态调用回调
  useEffect(() => {
    if (isFinished && onFinish && !hasCalledFinishRef.current) {
      hasCalledFinishRef.current = true;
      onFinish();
    }
  }, [isFinished, onFinish]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((initialSecondsRef.current - timeLeft) / initialSecondsRef.current) * 100;

  return {
    minutes,
    seconds,
    timeLeft,
    isRunning,
    isFinished,
    progress,
    start,
    pause,
    reset,
    setTime,
  };
};
