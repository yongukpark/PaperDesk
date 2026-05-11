# PaperDesk

Local-first workspace for turning AI-generated paper summaries into a browsable research library.

PaperDesk keeps the summarization workflow and the reading UI in one project:

- `CLAUDE.md` routes paper/blog/URL summary requests into the paper summarizer workflow.
- `paper/paper-summarizer/` stores the Claude instructions, capabilities, and output template.
- `paperdesk_app/` renders generated Markdown summaries, tags, figures, and reading views.

The repository does **not** include the private paper output dataset. The screenshots below were captured from a local workspace with real generated summaries.

## Preview

### Paper Library

![PaperDesk paper library](docs/images/paperdesk-library.png)

### Paper Detail

![PaperDesk paper detail](docs/images/paperdesk-detail.png)

## Project Layout

```text
PaperDesk/
├── CLAUDE.md
├── paper/
│   └── paper-summarizer/
│       ├── AGENTS.md
│       ├── SKILL.md
│       └── template.md
├── paperdesk_app/
│   ├── src/
│   ├── package.json
│   └── README.md
└── docs/
    └── images/
```

Generated summaries are written locally to:

```text
paper/output/*.md
```

That directory is intentionally ignored by Git.

## Run The App

```bash
cd paperdesk_app
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Run With Claude Assistant

The assistant endpoint is disabled by default. Enable it only for local development:

```bash
cd paperdesk_app

PAPERDESK_ENABLE_AGENT=true \
PAPERDESK_WORKSPACE_ROOT=/path/to/PaperDesk \
PAPERDESK_AGENT_WORKDIR=/path/to/PaperDesk \
npm run dev
```

When enabled, PaperDesk calls Claude from the workspace root so the root `CLAUDE.md` can route paper-summary requests into `paper/paper-summarizer/`.

## Security Notes

- Do not enable the assistant endpoint on a public deployment.
- Keep `PAPERDESK_ENABLE_AGENT` unset unless you are running the app locally.
- Do not set `PAPERDESK_ALLOW_REMOTE_AGENT=true` on any public or shared server.
- Do not commit `.claude/`, `.env*`, `node_modules/`, `.next/`, or generated paper outputs.
- Do not commit `data/tags.json`, `paper/output/`, or `paper/paper-summarizer/figures/` if they contain a private reading corpus.
- Keep arXiv/source PDFs and copied figures out of the repo unless their licenses explicitly allow redistribution.
- Prefer committing screenshots and small demo summaries over committing a full personal research corpus.
