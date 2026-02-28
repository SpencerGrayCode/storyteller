/**
 * Transform image paths in markdown content to point to the story's directory.
 * Converts relative paths like `images/001-scene.png` to `/stories/{slug}/images/001-scene.png`
 * or for nested chapters: `/stories/{slug}/{chapterDir}/images/001-scene.png`
 */
export function resolveImagePaths(
  content: string,
  storySlug: string,
  chapterPath: string
): string {
  // Get the directory of the chapter file
  const chapterDir = chapterPath.includes("/")
    ? chapterPath.substring(0, chapterPath.lastIndexOf("/"))
    : "";

  const base = chapterDir
    ? `/stories/${storySlug}/${chapterDir}`
    : `/stories/${storySlug}`;

  // Replace markdown image paths: ![alt](images/...) -> ![alt](/stories/slug/.../images/...)
  return content.replace(
    /!\[([^\]]*)\]\((images\/[^)]+)\)/g,
    (_, alt, src) => `![${alt}](${base}/${src})`
  );
}
