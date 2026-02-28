# Storyteller: Choose Your Own Adventure

## Overview

Storyteller is a system for generating and reading interactive "choose your own adventure" stories. It combines AI-powered story generation with a React-based reader app.

## Story Generation

Story generation is triggered by natural language prompts. When a user asks to generate a story (e.g., "generate a horror story for young adults about a haunted lighthouse"), load the orchestrator agent profile and follow its pipeline.

### Agent Profiles

All story generation agents live in `.claude/agents/`:

| Agent | File | Role |
|-------|------|------|
| Shared Conventions | `_conventions.md` | Rules all agents follow |
| Orchestrator | `orchestrator.md` | Coordinates the full pipeline |
| Taste Expert | `taste-expert.md` | Establishes flavor profile |
| Story Architect | `story-architect.md` | World building and structure |
| Storyline Architect | `storyline-architect.md` | Per-branch management |
| Chapter Writer | `chapter-writer.md` | Prose generation |
| Chapter Editor | `chapter-editor.md` | Quality review |
| Image Generator | `image-generator.md` | Illustration prompts and images |

### Generation Pipeline

1. **Intake** → Parse user request, clarify if needed
2. **Taste Profile** → Establish story flavor with taste-expert
3. **World Building** → Create `story.json` and `world-bible.json` with story-architect
4. **Story Structure** → Design full branching tree outline
5. **Storyline Assignment** → Spawn storyline-architects per major branch
6. **Chapter Generation** → Write and edit each chapter (parallelizable across branches)
7. **Image Generation** → Create illustrations (parallelizable across chapters)
8. **Consistency Review** → Cross-branch coherence check
9. **Manifest Build** → Run `npm run build-manifest -- stories/{slug}`

## Story File Structure

```
stories/{slug}/
├── story.json              # Story metadata
├── world-bible.json        # Characters, locations, rules
├── manifest.json           # Generated reader manifest
├── chapter.md              # Root chapter (YAML frontmatter + markdown)
├── images/                 # Chapter illustrations
│   ├── 001-description.png
│   └── 001-description.prompt.md
├── a-choice-slug/          # First choice branch
│   ├── chapter.md
│   ├── images/
│   └── a-deeper-choice/    # Nested choices
└── b-choice-slug/          # Second choice branch
    └── ...
```

### Naming Conventions

- **Choice folders**: `{letter}-{slug}` (e.g., `a-knock-on-door/`)
- **Images**: `{NNN}-{description}.{ext}` with `.prompt.md` sidecar
- **Display text**: Comes from child chapter's `choice_text` frontmatter, not folder name

### Chapter Frontmatter

```yaml
---
title: "Chapter Title"
choice_text: "Text shown as the choice leading here"
summary: "One-sentence summary"
characters: ["character-key"]
location: "location-key"
is_terminal: false
ending_type: null  # "good" | "bad" | "neutral" when terminal
chapter_number: "1.a.b"
---
```

## Reader App

The React + Vite reader app serves stories from `stories/` directory.

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Common Workflows

### Generate a Story
Open Claude Code in this directory and prompt naturally:
> "Generate a sci-fi story for teens about a space station mystery"

The orchestrator agent handles the rest.

### Build a Manifest
```bash
npm run build-manifest -- stories/{slug}
```

### Add a Branch to an Existing Story
Provide the story path and describe the new branch. The storyline-architect will handle integration with existing content.

### Regenerate Images
Re-run the image-generator agent on specific chapters. The `.prompt.md` sidecar files contain all the context needed.

## Development

```bash
npm install         # Install dependencies
npm run dev         # Start dev server (http://localhost:5173)
npm run build       # Build for production
npm run lint        # Run ESLint
```
