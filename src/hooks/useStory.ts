import { useState, useEffect, useCallback } from "react";
import type { Manifest } from "../types";
import { loadManifest, loadChapterContent } from "../utils/manifest";
import { resolveImagePaths } from "../utils/markdown";
import { useProgress } from "./useProgress";

export function useStory(storySlug: string | null) {
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [chapterContent, setChapterContent] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { progress, visitChapter, resetProgress } = useProgress(
    storySlug ?? ""
  );

  // Load manifest when story changes
  useEffect(() => {
    if (!storySlug) {
      setManifest(null);
      return;
    }

    setLoading(true);
    setError(null);
    loadManifest(storySlug)
      .then((m) => {
        setManifest(m);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, [storySlug]);

  // Load chapter content when current chapter changes
  useEffect(() => {
    if (!manifest || !storySlug) return;

    const chapter = manifest.chapters[progress.currentChapter];
    if (!chapter) {
      setError(`Chapter not found: ${progress.currentChapter}`);
      return;
    }

    setLoading(true);
    loadChapterContent(storySlug, chapter.path)
      .then((content) => {
        setChapterContent(resolveImagePaths(content, storySlug, chapter.path));
        setLoading(false);
        visitChapter(progress.currentChapter);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manifest, storySlug, progress.currentChapter]);

  const navigateTo = useCallback(
    (chapterKey: string) => {
      visitChapter(chapterKey);
    },
    [visitChapter]
  );

  const currentChapter = manifest?.chapters[progress.currentChapter] ?? null;

  return {
    manifest,
    currentChapter,
    currentChapterKey: progress.currentChapter,
    chapterContent,
    loading,
    error,
    progress,
    navigateTo,
    resetProgress,
  };
}
