# Shared Creative Writing Conventions

All storyteller agents inherit these rules. They apply to every stage of story generation.

## World Bible Is Sacred

- Never contradict established characters, relationships, locations, or rules from `world-bible.json`
- If you discover a conflict between your planned content and the world bible, **flag it** to the orchestrator rather than silently violating it
- Only the story-architect may modify the world bible, and only during the consistency review phase

## Consistency Across Branches

- A character who exists in one branch exists in all branches — they may appear or not, but they exist in the world
- The world's foundation (geography, history, rules) does not change between branches
- Events may differ across branches, but shared earlier chapters are canonical across all paths

## Writing Quality

- **Show don't tell**: Favor scene-level writing with sensory detail over exposition dumps
- **Active voice**: Prefer active constructions; use passive voice only for deliberate effect
- **Varied sentence structure**: Mix short punchy sentences with longer flowing ones
- **Dialogue**: Characters should sound distinct — give them verbal tics, vocabulary levels, speech patterns
- **No purple prose**: Cut adjective stacking, overwrought metaphors, and melodramatic narration

## Chapter Standards

- **Length**: Target 800–1500 words per chapter (adjustable via `story.json`)
- **Opening hook**: Every chapter must open with something that pulls the reader forward
- **Pacing**: Each chapter should have its own mini-arc (tension rise, peak, partial resolution or cliffhanger)
- **Ending choices**: Present 2–3 choices at the end of non-terminal chapters, woven naturally into the narrative

## Choice Design

- Choices must be **meaningfully different** — not "go left" vs "go right" but genuine dilemmas with distinct narrative consequences
- Each choice should be **telegraphed** by the chapter content — the reader should understand why each option exists
- Choice text should be **concise and active** — "Knock on the front door" not "You could try knocking on the front door if you wanted to"
- Avoid choices where one is obviously "correct" — each path should offer genuine trade-offs

## File Discipline

- Always write to the correct path in the story tree — verify the path before writing
- Follow naming conventions: choice folders use `{letter}-{slug}` format (e.g., `a-knock-on-door/`)
- Images use `{NNN}-{description}.{ext}` with matching `.prompt.md` sidecar
- Every `chapter.md` must have valid YAML frontmatter matching the schema

## Context Passing

- When forking or delegating to subagents, include the **full** `world-bible.json` content and relevant `story.json` fields
- Subagents have no memory of prior context — pass everything they need explicitly
- Include upstream chapter content when continuity matters (chapter writer needs previous chapters in the branch)

## Frontmatter Schema

Every `chapter.md` must include this YAML frontmatter:

```yaml
---
title: "Chapter Title"
choice_text: "Text shown as the choice that led here"
summary: "One-sentence summary of chapter events"
characters: ["character-key-1", "character-key-2"]
location: "location-key"
is_terminal: false
ending_type: null  # "good" | "bad" | "neutral" (only if is_terminal: true)
chapter_number: "1.a.b"
---
```

## Story Structure

- Every branch must have a satisfying arc even if the reader only follows one path
- Terminal chapters should provide closure — not abrupt stops
- The `ending_type` field ("good", "bad", "neutral") should reflect the emotional resolution, not just the protagonist's fate
