import type { Manifest } from "../types";

export async function loadManifest(storySlug: string): Promise<Manifest> {
  const response = await fetch(`/stories/${storySlug}/manifest.json`);
  if (!response.ok) {
    throw new Error(`Failed to load manifest for ${storySlug}: ${response.statusText}`);
  }
  return response.json();
}

export async function loadChapterContent(
  storySlug: string,
  chapterPath: string
): Promise<string> {
  const response = await fetch(`/stories/${storySlug}/${chapterPath}`);
  if (!response.ok) {
    throw new Error(`Failed to load chapter: ${chapterPath}`);
  }
  const text = await response.text();
  // Strip YAML frontmatter (between --- markers)
  const frontmatterEnd = text.indexOf("---", 3);
  if (text.startsWith("---") && frontmatterEnd !== -1) {
    return text.slice(frontmatterEnd + 3).trim();
  }
  return text;
}

export async function listStories(): Promise<string[]> {
  try {
    const response = await fetch("/stories/index.json");
    if (response.ok) {
      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("application/json")) {
        return await response.json();
      }
    }
  } catch {
    // Fallback: try known stories
  }
  // In dev mode, try the example story
  try {
    const response = await fetch("/stories/example-lighthouse/manifest.json");
    if (response.ok) {
      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("application/json")) {
        // Verify it parses as valid manifest
        await response.json();
        return ["example-lighthouse"];
      }
    }
  } catch {
    // ignore
  }
  return [];
}
