import { useState } from "react";
import type { Manifest } from "../types";

interface Props {
  manifest: Manifest;
  currentChapterKey: string;
  visitedChapters: string[];
  onNavigate: (key: string) => void;
}

export function StoryMap({
  manifest,
  currentChapterKey,
  visitedChapters,
  onNavigate,
}: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="story-map">
      <button
        className="story-map-toggle"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Hide Map" : "Story Map"}
      </button>
      {expanded && (
        <div className="story-map-tree">
          <TreeNode
            chapterKey="root"
            manifest={manifest}
            currentChapterKey={currentChapterKey}
            visitedChapters={visitedChapters}
            onNavigate={onNavigate}
            depth={0}
          />
        </div>
      )}
    </div>
  );
}

function TreeNode({
  chapterKey,
  manifest,
  currentChapterKey,
  visitedChapters,
  onNavigate,
  depth,
}: {
  chapterKey: string;
  manifest: Manifest;
  currentChapterKey: string;
  visitedChapters: string[];
  onNavigate: (key: string) => void;
  depth: number;
}) {
  const chapter = manifest.chapters[chapterKey];
  if (!chapter) return null;

  const isCurrent = chapterKey === currentChapterKey;
  const isVisited = visitedChapters.includes(chapterKey);

  return (
    <div className="tree-node" style={{ paddingLeft: `${depth * 20}px` }}>
      <button
        className={`tree-node-label ${isCurrent ? "current" : ""} ${isVisited ? "visited" : "unvisited"}`}
        onClick={() => onNavigate(chapterKey)}
        disabled={!isVisited && !isCurrent}
      >
        <span className="tree-node-indicator">
          {isCurrent ? "\u25B6" : isVisited ? "\u25CF" : "\u25CB"}
        </span>
        <span className="tree-node-title">{chapter.title}</span>
        {chapter.is_terminal && (
          <span className={`tree-node-ending ending-${chapter.ending_type ?? "neutral"}`}>
            {chapter.ending_type ?? "end"}
          </span>
        )}
      </button>
      {chapter.choices.map((choice) => (
        <TreeNode
          key={choice.path}
          chapterKey={choice.path}
          manifest={manifest}
          currentChapterKey={currentChapterKey}
          visitedChapters={visitedChapters}
          onNavigate={onNavigate}
          depth={depth + 1}
        />
      ))}
    </div>
  );
}
