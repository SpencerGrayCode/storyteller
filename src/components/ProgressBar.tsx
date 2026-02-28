import type { Manifest } from "../types";

interface Props {
  manifest: Manifest;
  visitedChapters: string[];
}

export function ProgressBar({ manifest, visitedChapters }: Props) {
  const totalChapters = Object.keys(manifest.chapters).length;
  const visitedCount = visitedChapters.length;
  const percentage = totalChapters > 0
    ? Math.round((visitedCount / totalChapters) * 100)
    : 0;

  return (
    <div className="progress-bar">
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="progress-label">
        {visitedCount}/{totalChapters} chapters explored ({percentage}%)
      </span>
    </div>
  );
}
