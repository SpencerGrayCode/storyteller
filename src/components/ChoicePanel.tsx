import type { ChapterChoice } from "../types";

interface Props {
  choices: ChapterChoice[];
  visitedChapters: string[];
  onChoose: (path: string) => void;
}

export function ChoicePanel({ choices, visitedChapters, onChoose }: Props) {
  if (choices.length === 0) return null;

  return (
    <div className="choice-panel">
      <h3 className="choice-prompt">What do you do?</h3>
      <div className="choice-list">
        {choices.map((choice) => {
          const visited = visitedChapters.includes(choice.path);
          return (
            <button
              key={choice.path}
              className={`choice-button ${visited ? "visited" : ""}`}
              onClick={() => onChoose(choice.path)}
            >
              <span className="choice-text">{choice.text}</span>
              {visited && <span className="visited-indicator">visited</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
