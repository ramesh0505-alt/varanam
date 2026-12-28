# Project Audit — Periyar Website Reconstruction (`.team/project.md`)

> Audited by **Scout** (`0cb549b0-15a3-42dc-8099-015a43129948`) on 2026-12-28.

## 1. Repository Summary
- **Workspace**: `c:\Users\ramesh\OneDrive\Desktop\varnam kitchen`
- **Status (`FACT`)**: Greenfield / empty project directory (only `.team/brief.md` exists).
- **Existing Files (`FACT`)**: No `package.json`, `tsconfig.json`, `vite.config.*`, `tailwind.config.*`, `index.html`, `src/`, `public/`, or `.git` repository.
- **UI Asset Collections (`FACT`)**: Neither `ui.zip` nor `MY-UI-ELEMENTS` exists in the workspace or at top-level Desktop (`c:\Users\ramesh\OneDrive\Desktop`).

## 2. Tech Stack & Environment (Verified Windows)
- **Node.js**: `v26.12.1`
- **npm / npx**: `npm.cmd` `11.20.0`, `npx.cmd` `11.20.0` (Note: bare `npm`/`npx` fail under PowerShell `Restricted` execution policy; `.cmd` shims must be used.)
- **Git**: `git version 2.56.1.windows.2`
- **Python**: Unavailable in current shell.
- **PowerShell Execution Policy**: `Restricted`

## 3. Verified Global Skills, Plugins & MCPs
- **`.gemini/config/skills/`**: `replica`, `reverse-engineer-anything`, `motion2code`, `visual-regression`, `karpathy-guidelines`, `ctx-doctor`, `ctx-stats`, `ctx-upgrade`, `design-to-code`, `image-to-code`, `interactive-showcases`, `micro-interactions`, `web-animations`, `reverse-engineer-website`, `ui-review`, `build-design-system`, `component-docs`, `design-system-boss`, `migrate-design-system`, `token-mapping`, `craft-anything`, `find-skills`, `make-font`, `make-logo`, `make-motion`.
- **`.agents/skills/`**: `agent-reach`, `apple-design-skill`, `screenshot-to-code`.
- **`.gemini/config/plugins/`**: `21st`, `chrome-devtools-plugin`, `claude-code-setup`, `egm`, `firebase`, `github`, `logo-design`, `master-engineering`, `obsidian`, `oil-ui`, `ponytail`, `project-preflight`, `ramesh-team`, `spec-kit`, `unslop`.
- **Active MCP Servers**: `21st_21st`, `context-mode`, `craft-anything`, `rea`.

## 4. Technical Constraints & Risks
1. **PowerShell `Restricted` Execution Policy (`High`)**: Always use `npm.cmd` / `npx.cmd` or `node`.
2. **OneDrive Sync & Space in Path (`Medium/High`)**: Quote paths containing `varnam kitchen`; expect potential OneDrive file-locking during `npm.cmd install` unless handled cleanly.
3. **Node `v26.12.1` Compatibility (`Medium`)**: Use up-to-date Vite 6+, Tailwind v4, React 19, and Playwright versions.
4. **Python Unavailable (`Low/Medium`)**: Use Node-based `replica.mjs` and Playwright scripts rather than Python scripts.
5. **No Git Repo Yet (`Medium`)**: Initialize `git init` + `.gitignore` (ignoring `node_modules/`, `dist/`, `.replica/`, `.team/` temp artifacts if desired) when implementation is approved.
