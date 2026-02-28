import Markdown from "react-markdown";
import type { ChapterEntry } from "../types";

interface Props {
  chapter: ChapterEntry;
  content: string;
  chapterKey: string;
}

export function ChapterView({ chapter, content, chapterKey }: Props) {
  const isRoot = chapterKey === "root";

  return (
    <article className="chapter-view">
      <header className="chapter-header">
        {!isRoot && (
          <div className="chapter-number">
            Chapter {chapterKey.split("/").length}
          </div>
        )}
        <h2 className="chapter-title">{chapter.title}</h2>
      </header>
      <div className="chapter-content">
        <Markdown
          components={{
            img: ({ src, alt }) => (
              <figure className="chapter-image">
                <img src={src} alt={alt ?? ""} loading="lazy" />
                {alt && <figcaption>{alt}</figcaption>}
              </figure>
            ),
          }}
        >
          {content}
        </Markdown>
      </div>
      {chapter.is_terminal && (
        <div className={`ending-badge ending-${chapter.ending_type ?? "neutral"}`}>
          {chapter.ending_type === "good" && "A Bright Ending"}
          {chapter.ending_type === "bad" && "A Dark Ending"}
          {(!chapter.ending_type || chapter.ending_type === "neutral") &&
            "The End"}
        </div>
      )}
    </article>
  );
}
