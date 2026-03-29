import { useState, useEffect } from 'react';
import { ProgressState } from '../types';

const STORAGE_KEY = 'guitarPathProgress_v2';

const DEFAULT_STATE: ProgressState = {
  completedLessons: [],
  completedModules: [],
  currentModuleId: null,
  currentLessonId: null,
  lastVisited: Date.now(),
};

export const useProgress = () => {
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_STATE);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProgressState;
        setProgress({
          ...DEFAULT_STATE,
          ...parsed,
        });
      }
    } catch {
      // corrupted data, start fresh
    }
  }, []);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const markComplete = (lessonId: string) => {
    setProgress(prev => ({
      ...prev,
      completedLessons: [...new Set([...prev.completedLessons, lessonId])],
      lastVisited: Date.now(),
    }));
  };

  const isComplete = (lessonId: string): boolean => {
    return progress.completedLessons.includes(lessonId);
  };

  const setCurrentModule = (moduleId: string) => {
    setProgress(prev => ({ ...prev, currentModuleId: moduleId, lastVisited: Date.now() }));
  };

  const resetProgress = () => {
    setProgress(DEFAULT_STATE);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    completedLessons: progress.completedLessons,
    completedModules: progress.completedModules,
    currentModuleId: progress.currentModuleId,
    markComplete,
    isComplete,
    setCurrentModule,
    resetProgress,
  };
};
