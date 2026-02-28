import { useState, useCallback } from "react";
import type { ReadProgress } from "../types";

const STORAGE_KEY = "storyteller-progress";

function loadAllProgress(): Record<string, ReadProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAllProgress(progress: Record<string, ReadProgress>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function useProgress(storySlug: string) {
  const [progress, setProgress] = useState<ReadProgress>(() => {
    const all = loadAllProgress();
    return (
      all[storySlug] ?? {
        storySlug,
        visitedChapters: [],
        currentChapter: "root",
      }
    );
  });

  const visitChapter = useCallback(
    (chapterKey: string) => {
      setProgress((prev) => {
        const updated: ReadProgress = {
          ...prev,
          currentChapter: chapterKey,
          visitedChapters: prev.visitedChapters.includes(chapterKey)
            ? prev.visitedChapters
            : [...prev.visitedChapters, chapterKey],
        };
        const all = loadAllProgress();
        all[storySlug] = updated;
        saveAllProgress(all);
        return updated;
      });
    },
    [storySlug]
  );

  const resetProgress = useCallback(() => {
    const fresh: ReadProgress = {
      storySlug,
      visitedChapters: [],
      currentChapter: "root",
    };
    setProgress(fresh);
    const all = loadAllProgress();
    all[storySlug] = fresh;
    saveAllProgress(all);
  }, [storySlug]);

  return { progress, visitChapter, resetProgress };
}
