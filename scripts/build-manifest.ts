import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ChapterFrontmatter {
  title: string;
  choice_text: string;
  summary: string;
  characters: string[];
  location: string;
  is_terminal: boolean;
  ending_type: string | null;
  chapter_number: string;
}

interface ManifestChoice {
  text: string;
  path: string;
}

interface ManifestChapter {
  path: string;
  title: string;
  summary: string;
  is_terminal: boolean;
  choices: ManifestChoice[];
}

interface Manifest {
  story: Record<string, unknown>;
  chapters: Record<string, ManifestChapter>;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function log(msg: string): void {
  process.stderr.write(msg + "\n");
}

/**
 * Recursively find all `chapter.md` files under `dir`.
 */
function findChapterFiles(dir: string): string[] {
  const results: string[] = [];

  function walk(current: string): void {
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && entry.name === "chapter.md") {
        results.push(fullPath);
      }
    }
  }

  walk(dir);
  return results;
}

/**
 * Determine the chapter key from its file path relative to the story root.
 *
 * - The root `chapter.md` (directly inside the story dir) gets the key "root".
 * - All others use their folder path relative to the story root
 *   e.g. "a-knock-on-door" or "a-knock-on-door/b-deeper-choice".
 */
function chapterKey(chapterFilePath: string, storyDir: string): string {
  const rel = path.relative(storyDir, chapterFilePath);
  const dir = path.dirname(rel);
  return dir === "." ? "root" : dir;
}

/**
 * Given a chapter's directory, find immediate child directories that contain a
 * `chapter.md` and return them sorted alphabetically.
 */
function findChildChoices(
  chapterDir: string,
  storyDir: string,
): ManifestChoice[] {
  if (!fs.existsSync(chapterDir)) return [];

  const entries = fs.readdirSync(chapterDir, { withFileTypes: true });
  const choices: ManifestChoice[] = [];

  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isDirectory()) continue;
    const childChapterPath = path.join(chapterDir, entry.name, "chapter.md");
    if (!fs.existsSync(childChapterPath)) continue;

    const childContent = fs.readFileSync(childChapterPath, "utf-8");
    const { data } = matter(childContent);
    const fm = data as Partial<ChapterFrontmatter>;

    const relativePath = path.relative(storyDir, path.join(chapterDir, entry.name));

    choices.push({
      text: fm.choice_text || entry.name,
      path: relativePath,
    });
  }

  return choices;
}

// ---------------------------------------------------------------------------
// Build manifest for a single story directory
// ---------------------------------------------------------------------------

function buildManifest(storyDir: string): void {
  const resolvedDir = path.resolve(storyDir);
  log(`Building manifest for: ${resolvedDir}`);

  // Load story.json
  const storyJsonPath = path.join(resolvedDir, "story.json");
  if (!fs.existsSync(storyJsonPath)) {
    log(`  WARNING: story.json not found at ${storyJsonPath}, skipping.`);
    return;
  }
  const storyMeta = JSON.parse(
    fs.readFileSync(storyJsonPath, "utf-8"),
  ) as Record<string, unknown>;
  log(`  Loaded story.json: "${storyMeta.title}"`);

  // Find all chapter.md files
  const chapterFiles = findChapterFiles(resolvedDir);
  log(`  Found ${chapterFiles.length} chapter(s)`);

  // Build chapters map
  const chapters: Record<string, ManifestChapter> = {};

  for (const chapterFile of chapterFiles) {
    const key = chapterKey(chapterFile, resolvedDir);
    const content = fs.readFileSync(chapterFile, "utf-8");
    const { data } = matter(content);
    const fm = data as Partial<ChapterFrontmatter>;

    const chapterDir = path.dirname(chapterFile);
    const choices = findChildChoices(chapterDir, resolvedDir);

    const relPath = path.relative(resolvedDir, chapterFile);

    chapters[key] = {
      path: relPath,
      title: fm.title || "Untitled",
      summary: fm.summary || "",
      is_terminal: fm.is_terminal ?? false,
      choices,
    };

    log(`  [${key}] "${fm.title}" (${choices.length} choice(s))`);
  }

  // Assemble manifest
  const manifest: Manifest = {
    story: storyMeta,
    chapters,
  };

  // Write manifest.json
  const outputPath = path.join(resolvedDir, "manifest.json");
  fs.writeFileSync(outputPath, JSON.stringify(manifest, null, 2) + "\n", "utf-8");
  log(`  Wrote ${outputPath}`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main(): void {
  const args = process.argv.slice(2);

  if (args.length > 0) {
    // Process the specific story directory provided
    for (const arg of args) {
      buildManifest(arg);
    }
  } else {
    // Walk all stories/*/ directories
    const storiesRoot = path.resolve("stories");
    if (!fs.existsSync(storiesRoot)) {
      log(`No stories/ directory found at ${storiesRoot}`);
      process.exit(1);
    }

    const entries = fs.readdirSync(storiesRoot, { withFileTypes: true });
    const storyDirs = entries
      .filter((e) => e.isDirectory())
      .map((e) => path.join(storiesRoot, e.name))
      .sort();

    if (storyDirs.length === 0) {
      log("No story directories found under stories/");
      process.exit(1);
    }

    log(`Found ${storyDirs.length} story director(ies) under stories/\n`);

    for (const dir of storyDirs) {
      buildManifest(dir);
      log(""); // blank line between stories
    }
  }

  log("Done.");
}

main();
