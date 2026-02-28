export interface StoryMeta {
  title: string;
  genre: string;
  audience: string;
  tone: string;
  themes: string[];
  target_depth: number;
  branching_factor: string;
  art_style: string;
  created: string;
  status: string;
}

export interface ChapterChoice {
  text: string;
  path: string;
}

export interface ChapterEntry {
  path: string;
  title: string;
  summary: string;
  is_terminal: boolean;
  ending_type?: "good" | "bad" | "neutral" | null;
  choices: ChapterChoice[];
}

export interface Manifest {
  story: StoryMeta;
  chapters: Record<string, ChapterEntry>;
}

export interface ChapterFrontmatter {
  title: string;
  choice_text: string;
  summary: string;
  characters: string[];
  location: string;
  is_terminal: boolean;
  ending_type?: "good" | "bad" | "neutral" | null;
  chapter_number: string;
}

export interface ReadProgress {
  storySlug: string;
  visitedChapters: string[];
  currentChapter: string;
}
