import { useState, useCallback } from "react";
import { StorySelector } from "./components/StorySelector";
import { ChapterView } from "./components/ChapterView";
import { ChoicePanel } from "./components/ChoicePanel";
import { StoryMap } from "./components/StoryMap";
import { ProgressBar } from "./components/ProgressBar";
import { useStory } from "./hooks/useStory";

export default function App() {
  const [selectedStory, setSelectedStory] = useState<string | null>(null);
  const {
    manifest,
    currentChapter,
    currentChapterKey,
    chapterContent,
    loading,
    error,
    progress,
    navigateTo,
    resetProgress,
  } = useStory(selectedStory);

  const handleBack = useCallback(() => {
    setSelectedStory(null);
  }, []);

  if (!selectedStory) {
    return <StorySelector onSelect={setSelectedStory} />;
  }

  if (loading && !manifest) {
    return (
      <div className="reader-layout">
        <p className="loading">Loading story...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="reader-layout">
        <p className="error">Error: {error}</p>
        <button className="back-button" onClick={handleBack}>
          Back to stories
        </button>
      </div>
    );
  }

  if (!manifest || !currentChapter) return null;

  return (
    <div className="reader-layout">
      <header className="reader-header">
        <button className="back-button" onClick={handleBack}>
          &larr; Stories
        </button>
        <h1 className="story-title">{manifest.story.title}</h1>
        <div className="header-actions">
          <button className="reset-button" onClick={resetProgress}>
            Restart
          </button>
        </div>
      </header>

      <ProgressBar
        manifest={manifest}
        visitedChapters={progress.visitedChapters}
      />

      <main className="reader-main">
        <ChapterView
          chapter={currentChapter}
          content={chapterContent}
          chapterKey={currentChapterKey}
        />

        {!currentChapter.is_terminal && currentChapter.choices.length > 0 && (
          <ChoicePanel
            choices={currentChapter.choices}
            visitedChapters={progress.visitedChapters}
            onChoose={navigateTo}
          />
        )}

        {currentChapter.is_terminal && (
          <div className="terminal-actions">
            <button
              className="choice-button"
              onClick={() => navigateTo("root")}
            >
              Start over from the beginning
            </button>
          </div>
        )}
      </main>

      <aside className="reader-sidebar">
        <StoryMap
          manifest={manifest}
          currentChapterKey={currentChapterKey}
          visitedChapters={progress.visitedChapters}
          onNavigate={navigateTo}
        />
      </aside>
    </div>
  );
}
