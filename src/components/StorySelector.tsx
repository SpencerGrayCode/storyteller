import { useState, useEffect } from "react";
import { listStories } from "../utils/manifest";
import type { Manifest } from "../types";
import { loadManifest } from "../utils/manifest";

interface Props {
  onSelect: (slug: string) => void;
}

interface StoryInfo {
  slug: string;
  title: string;
  genre: string;
  audience: string;
}

export function StorySelector({ onSelect }: Props) {
  const [stories, setStories] = useState<StoryInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listStories().then(async (slugs) => {
      const infos: StoryInfo[] = [];
      for (const slug of slugs) {
        try {
          const manifest: Manifest = await loadManifest(slug);
          infos.push({
            slug,
            title: manifest.story.title,
            genre: manifest.story.genre,
            audience: manifest.story.audience,
          });
        } catch {
          infos.push({
            slug,
            title: slug,
            genre: "unknown",
            audience: "unknown",
          });
        }
      }
      setStories(infos);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="story-selector">
        <h1>Storyteller</h1>
        <p className="loading">Loading stories...</p>
      </div>
    );
  }

  if (stories.length === 0) {
    return (
      <div className="story-selector">
        <h1>Storyteller</h1>
        <p className="empty">
          No stories found. Generate one using Claude Code!
        </p>
        <code>Generate a horror story for young adults about a haunted lighthouse</code>
      </div>
    );
  }

  return (
    <div className="story-selector">
      <h1>Storyteller</h1>
      <p className="subtitle">Choose your adventure</p>
      <div className="story-list">
        {stories.map((story) => (
          <button
            key={story.slug}
            className="story-card"
            onClick={() => onSelect(story.slug)}
          >
            <h2>{story.title}</h2>
            <div className="story-meta">
              <span className="genre">{story.genre}</span>
              <span className="audience">{story.audience}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
