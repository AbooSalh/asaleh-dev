# `.agents/` — Universal Repo-Local Skills & Agents

This folder is the **single canonical location** for AI-agent skills and reviewer agents in `asaleh-dev`, shared across Claude Code, Codex, Antigravity, Orca, and other agents that read `.agents/`.

```text
.agents/
├── agents/
│   └── design-reviewer.md       # Read-only rendered design review
└── skills/
    ├── asaleh-dev-delivery/     # Issue-first PR, SDD, metrics, diagrams, personal-os sync
    ├── humanizer/               # Prose humanization (MIT)
    ├── review-round/            # Tiered rendered review orchestration
    └── visual-design-system/    # Warm Paper web UI, diagrams, graphics, verification
```

## Discovery

- **Universal agents (Codex, Antigravity, Orca, etc.):** read `.agents/skills/<skill>/SKILL.md` and `.agents/agents/<agent>.md`.
- **Claude Code:** reads the same files through relative compatibility symlinks:
  - `.claude/skills/<skill>` → `../../.agents/skills/<skill>`
  - `.claude/agents/design-reviewer.md` → `../../.agents/agents/design-reviewer.md`

## Editing rules

- Edit files under `.agents/` only. Do not replace the `.claude/` symlinks with copies or edit through them.
- Keep `AGENTS.md` as the single source of truth for tokens, typography, diagram rules, metrics, Git workflow, and verification. Skills add workflow detail; they never contradict `AGENTS.md`.
- Every skill/agent frontmatter must parse as valid YAML, and every relative `references/` path must resolve.
- Follow `CONTRIBUTING.md`: issue-first branch `<type>/<issue-id>-<short-slug>`, Conventional Commits, PR with `Closes #<issue>`, and green `Hygiene & Secret Scan`.
