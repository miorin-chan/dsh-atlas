# Agent Guidelines

Bundle-specific rules for `@miorin/dsh-atlas`, supplementing the enclosing workspace `AGENTS.md`,
`AGENTS.local.md`, `plugins/AGENTS.md`, and `.agents/skills/`.

## Scope

- This bundle only mounts `@miorin/dsh-atlas-universe` and `@miorin/dsh-atlas-profile`.
  Keep it free of pages, settings, and runtime code; fix member behavior in the member's own repository.
- Read [DESIGN.md](DESIGN.md) before changing the member list.
  Adding or removing a member needs user approval.

## Members and versions

- Each row in `cordis.patch.yml` keeps the id and module name the member declares in its own patch.
- `engines.dsh` equals the strictest member requirement and stays uncapped.
- Follow [the release steps](docs/README.md#跟随子插件发版) whenever a member releases.

## Documentation and locales

- Keep `README.md` (English) and `README.zh.md` (Chinese) for users.
  Write the design and the documents under `docs/` in Chinese.
- Maintain all eight locales (`en`, `zh`, `ja`, `de`, `es`, `fr`, `pt`, `ru`) together across `locale/*.json`.
  Navigation paths in the descriptions must match the labels the members show.
- Record what was actually tested in [docs/VERIFICATION.md](docs/VERIFICATION.md).

## Check and format

- Run `pnpm install --frozen-lockfile`, then `pnpm test` and `pnpm pack --dry-run --json` to verify.
