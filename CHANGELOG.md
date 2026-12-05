## [9.4.1](https://github.com/igor-siergiej/utils/compare/v9.4.0...v9.4.1) (2026-12-05)


### Bug Fixes

* **deps:** update dependency hono to ^4.13.23 ([#59](https://github.com/igor-siergiej/utils/issues/59)) ([6f1fd96](https://github.com/igor-siergiej/utils/commit/6f1fd960bf8db2b1e3c1aacd7ee0472b9637d10f))
* **deps:** update dependency minio to ^8.0.7 ([#53](https://github.com/igor-siergiej/utils/issues/53)) ([f26a9e5](https://github.com/igor-siergiej/utils/commit/f26a9e54734c4e61f12931d737d0955b035bbc41))

# [9.4.0](https://github.com/igor-siergiej/utils/compare/v9.3.0...v9.4.0) (2026-12-03)


### Features

* add @imapps/release-config and shared Renovate preset, move to Vite+ hooks ([#48](https://github.com/igor-siergiej/utils/issues/48)) ([aad3c30](https://github.com/igor-siergiej/utils/commit/aad3c30a7c1c6b7743c45afd69271ab1eadec1bd))

# [9.3.0](https://github.com/igor-siergiej/utils/compare/v9.2.1...v9.3.0) (2026-12-03)


### Features

* **api-utils:** DependencyContainer.registerFactory for lazy singletons built by a function ([#47](https://github.com/igor-siergiej/utils/issues/47)) ([839c9bc](https://github.com/igor-siergiej/utils/commit/839c9bc04f1056e90f40934bbf053b347d6cb507))

## [9.2.1](https://github.com/igor-siergiej/utils/compare/v9.2.0...v9.2.1) (2026-12-03)


### Bug Fixes

* **api-utils:** log the name, message and stack of Error values ([#46](https://github.com/igor-siergiej/utils/issues/46)) ([1d60f2a](https://github.com/igor-siergiej/utils/commit/1d60f2a718bf58c84bebf1267793917218e9a1ff))

# [9.2.0](https://github.com/igor-siergiej/utils/compare/v9.1.0...v9.2.0) (2026-12-03)


### Features

* **web-utils:** add cn() and align tooling on TS 7, oxlint 1.96 ([#45](https://github.com/igor-siergiej/utils/issues/45)) ([ffb82a3](https://github.com/igor-siergiej/utils/commit/ffb82a3a895b3bd72e108aa441f7792cd7125181))

# [9.1.0](https://github.com/igor-siergiej/utils/compare/v9.0.0...v9.1.0) (2026-12-02)


### Features

* **api-utils:** legacyErrorHandler accepts an app with any Hono env ([#42](https://github.com/igor-siergiej/utils/issues/42)) ([17778d1](https://github.com/igor-siergiej/utils/commit/17778d1b44c8dea366a8e21d6b0c71e66db8dae7))

# [9.0.0](https://github.com/igor-siergiej/utils/compare/v8.0.0...v9.0.0) (2026-11-22)


### Features

* **biome-config:** retire deprecated source workspace ([#41](https://github.com/igor-siergiej/utils/issues/41)) ([9469aa2](https://github.com/igor-siergiej/utils/commit/9469aa2291391aedf674ab52b803d95c00ae9dcc))


### BREAKING CHANGES

* **biome-config:** @imapps/biome-config is no longer released from this repository; existing published versions remain available. Use @imapps/oxc-config for maintained presets.

* fix(oxc-config): allow cold CLI integration startup

# [8.0.0](https://github.com/igor-siergiej/utils/compare/v7.0.1...v8.0.0) (2026-11-21)


### Features

* **biome-config:** retire deprecated source workspace ([#40](https://github.com/igor-siergiej/utils/issues/40)) ([ff02dbb](https://github.com/igor-siergiej/utils/commit/ff02dbbd5765c827009085cb9666183c7935049e))


### BREAKING CHANGES

* **biome-config:** @imapps/biome-config is no longer released from this repository; existing published versions remain available. Use @imapps/oxc-config for maintained presets.

* fix(oxc-config): allow cold CLI integration startup

# Unreleased

### Breaking changes

* Retire `@imapps/kanban-cli`, including its bundled skills and service templates. Task automation now lives in [jott's factory runner](https://git.imapps.uk/igor/jott/src/branch/main/runner).
* Rename the runner's per-repo configuration to `jott-config.json` with no legacy filename fallback, and change this checkout's `repoName` from `kanban-cli` to `utils`. New factory work for this checkout must use project `utils`.
* Remove the retired CLI's build and registry smoke checks; the remaining workspace build, test and public-package release checks stay in place.
* The package owner removed the published `@imapps/kanban-cli` npm package.
* Remove the deprecated `@imapps/biome-config` source workspace from future builds and releases. Use `@imapps/oxc-config` for maintained shared presets. Previously published Biome config versions remain downloadable on npm; none are unpublished or replaced. See the README's scoped consumer recheck, including the unverified shoppingo/tandra references.

### Bug fixes

* Allow 30 seconds for `oxc-config` CLI integration tests so cold nested Turbo startup does not fail the supported-workspace inventory check at Vitest's default 5-second timeout. Inventory and release assertions remain unchanged.

## [7.0.1](https://github.com/igor-siergiej/utils/compare/v7.0.0...v7.0.1) (2026-11-11)


### Bug Fixes

* **oxc-config:** accept newer oxlint and oxfmt as peers ([#39](https://github.com/igor-siergiej/utils/issues/39)) ([62d8be9](https://github.com/igor-siergiej/utils/commit/62d8be9274aa14bea253fcf3e58bd50761d6b96a))

# [7.0.0](https://github.com/igor-siergiej/utils/compare/v6.1.0...v7.0.0) (2026-11-01)


### Features

* **oxc-config:** migrate to oxlint + oxfmt with anti-slop rules ([#38](https://github.com/igor-siergiej/utils/issues/38)) ([de8786b](https://github.com/igor-siergiej/utils/commit/de8786bbe857a2eb9523e9a8068f8192f549c8a0))


### BREAKING CHANGES

* **oxc-config:** api-utils: type BaseConfigShape renamed BaseConfig; DependencyContainer has no default type argument; getEnv<T>(key) and getEnv<T>(key, undefined, fallback) only compile for T extends string. kanban-cli: runGhJson(args, options, schema) requires a zod schema as its third argument; validateRepoConfig and parseFiveHourRateLimit take JsonValue instead of unknown; validateRepoConfig error text is now '<path>': <zod message>; zod is a new runtime dependency.

* chore: remove migration spec and plan

# [6.1.0](https://github.com/igor-siergiej/utils/compare/v6.0.0...v6.1.0) (2026-10-26)


### Features

* **kanban-cli:** run refine passes from the factory dispatcher ([#37](https://github.com/igor-siergiej/utils/issues/37)) ([c8e295e](https://github.com/igor-siergiej/utils/commit/c8e295e09974ec8754672c0a634c7b8de45d0751)), closes [#194](https://github.com/igor-siergiej/utils/issues/194)

# [6.0.0](https://github.com/igor-siergiej/utils/compare/v5.5.1...v6.0.0) (2026-10-25)


* feat(kanban-cli)!: dispatch from the jott server factory API ([#36](https://github.com/igor-siergiej/utils/issues/36)) ([ea8760e](https://github.com/igor-siergiej/utils/commit/ea8760e3e73e61d960701835e3bf20e925d58957)), closes [#N](https://github.com/igor-siergiej/utils/issues/N)


### BREAKING CHANGES

* `factory.defaultAgent` and `factory.defaultModel` are gone
from `.kanban-cli.json` (only `rateLimitFallbackMinutes` remains), and the
dispatcher no longer reads `meta.go`, `meta.agent`, `meta.model`,
`meta.paused_until`, `meta.session_id`, `meta.reply` or the
`factory/settings` / `factory/status` notes. `dispatch` requires
JOTT_URL and JOTT_DISPATCHER_TOKEN and exits 1 without them.

Co-authored-by: igor-siergiej <igor-siergiej@users.noreply.github.com>

## [5.5.1](https://github.com/igor-siergiej/utils/compare/v5.5.0...v5.5.1) (2026-10-24)


### Bug Fixes

* **kanban-cli:** pause the card when the provider is not Claude ([#34](https://github.com/igor-siergiej/utils/issues/34)) ([07e0070](https://github.com/igor-siergiej/utils/commit/07e007064ba02469e7e2ac0a430270fcc4793609))

# [5.5.0](https://github.com/igor-siergiej/utils/compare/v5.4.0...v5.5.0) (2026-10-24)


### Features

* **kanban-cli:** pick the model per card and per repo ([#33](https://github.com/igor-siergiej/utils/issues/33)) ([cdb0efa](https://github.com/igor-siergiej/utils/commit/cdb0efafa6459b45fa6dfbdc7ae05a03987d8bd9))

# [5.4.0](https://github.com/igor-siergiej/utils/compare/v5.3.0...v5.4.0) (2026-10-24)


### Features

* **kanban-cli:** add an omp harness adapter for the factory ([#32](https://github.com/igor-siergiej/utils/issues/32)) ([bf46b2e](https://github.com/igor-siergiej/utils/commit/bf46b2e9c67f7ab7c056eaa847f6c32e58171a11))

# [5.3.0](https://github.com/igor-siergiej/utils/compare/v5.2.0...v5.3.0) (2026-10-24)


### Features

* **kanban-cli:** interactive one-card refine mode ([#30](https://github.com/igor-siergiej/utils/issues/30)) ([d42fa79](https://github.com/igor-siergiej/utils/commit/d42fa79e2a4e6250756a6640e2a2106f7dfee7d7))

# [5.2.0](https://github.com/igor-siergiej/utils/compare/v5.1.0...v5.2.0) (2026-10-24)


### Features

* **kanban-cli:** notify phone on block and done ([#29](https://github.com/igor-siergiej/utils/issues/29)) ([4525ee0](https://github.com/igor-siergiej/utils/commit/4525ee0e12d96589aa8c6676cf4b6eed3d1b23a5))

# [5.1.0](https://github.com/igor-siergiej/utils/compare/v5.0.0...v5.1.0) (2026-10-24)


### Features

* **kanban-cli:** factory dispatcher in per-card worktrees ([#28](https://github.com/igor-siergiej/utils/issues/28)) ([840cb12](https://github.com/igor-siergiej/utils/commit/840cb1226e90d6582a6d8c1957d0363822c9d4b7))

# [5.0.0](https://github.com/igor-siergiej/utils/compare/v4.0.1...v5.0.0) (2026-10-22)


### Features

* **kanban-cli:** kanban-worker works jott's Todo column, not Backlog ([#27](https://github.com/igor-siergiej/utils/issues/27)) ([0984747](https://github.com/igor-siergiej/utils/commit/09847472f650580d7e7ca649c766d2e5c73b6c99)), closes [#160](https://github.com/igor-siergiej/utils/issues/160)


### BREAKING CHANGES

* **kanban-cli:** the worker no longer picks up Backlog cards; move a card to
`todo` to schedule it. Needs a jott build with the `todo` status (schema 4).

## [4.0.1](https://github.com/igor-siergiej/utils/compare/v4.0.0...v4.0.1) (2026-10-18)


### Bug Fixes

* **api-utils:** skip logging successful /api/metrics scrapes ([975c537](https://github.com/igor-siergiej/utils/commit/975c537ecd60eac2f7bf046087581f3cd5227b88))

# [4.0.0](https://github.com/igor-siergiej/utils/compare/v3.0.0...v4.0.0) (2026-10-18)


* feat(api-utils)!: upgrade bundled mongodb driver to v7 and demote to peerDependency ([#24](https://github.com/igor-siergiej/utils/issues/24)) ([1e9ca31](https://github.com/igor-siergiej/utils/commit/1e9ca31bbe035ef56b32e17445cf0126547139d3)), closes [#22](https://github.com/igor-siergiej/utils/issues/22)


### BREAKING CHANGES

* `mongodb` is now a `peerDependency` (`^7.0.0`).
Consumers that don't yet depend on driver 7 must add it themselves:
shoppingo, jewellery-catalogue, kivo.

Tests: 34 pass (was 34 pass on driver 6).

Release-Notes: api-utils now requires mongodb ^7 from its consumers.
Apps still on driver 6 (shoppingo, kivo, jewellery) need a follow-up
migrate PR each; until then they should pin to `^3.0.0` of api-utils.

# [3.0.0](https://github.com/igor-siergiej/utils/compare/v2.6.0...v3.0.0) (2026-10-17)


### Features

* **kanban-cli:** drop the markdown board layer; tasks live in jott ([#23](https://github.com/igor-siergiej/utils/issues/23)) ([366205f](https://github.com/igor-siergiej/utils/commit/366205f3eec7752e642770b06c1a6cd440b5d356))


### BREAKING CHANGES

* **kanban-cli:** next/show/list/prune/move/update/columns/migrate/inbox and --kanban/--all-boards/KANBAN_CLI_BOARD are removed; use jott task … --json. clone now takes <project> --url.

# [2.6.0](https://github.com/igor-siergiej/utils/compare/v2.5.0...v2.6.0) (2026-10-16)


### Features

* **api-utils:** structured request logs, request id, errorHandler logging ([#22](https://github.com/igor-siergiej/utils/issues/22)) ([4e9f936](https://github.com/igor-siergiej/utils/commit/4e9f93626ab614dd04081acdb4a8930cf4fccfe7))

# [2.5.0](https://github.com/igor-siergiej/utils/compare/v2.4.0...v2.5.0) (2026-10-16)


### Features

* **kanban-cli:** cross-board overview filters and prune command ([#21](https://github.com/igor-siergiej/utils/issues/21)) ([cd392cd](https://github.com/igor-siergiej/utils/commit/cd392cda4d3d41376f9b8147f664730de161e4dc))

# [2.4.0](https://github.com/igor-siergiej/utils/compare/v2.3.0...v2.4.0) (2026-10-15)


### Features

* **kanban-cli:** add list and ship commands and the blocked-triage skill ([#20](https://github.com/igor-siergiej/utils/issues/20)) ([6a324de](https://github.com/igor-siergiej/utils/commit/6a324de26fda503a7df8d84120a3eda07649df2a))

# [2.3.0](https://github.com/igor-siergiej/utils/compare/v2.2.0...v2.3.0) (2026-10-14)


### Features

* **kanban-cli:** hint once when usage-check has never seen telemetry ([#18](https://github.com/igor-siergiej/utils/issues/18)) ([a08b2a2](https://github.com/igor-siergiej/utils/commit/a08b2a2286f10f00654b29b64d480d761f620f7d))

# [2.2.0](https://github.com/igor-siergiej/utils/compare/v2.1.0...v2.2.0) (2026-10-14)


### Features

* **kanban-cli:** opt-in clone for boards with a repoUrl ([#17](https://github.com/igor-siergiej/utils/issues/17)) ([8130b16](https://github.com/igor-siergiej/utils/commit/8130b161133657820ff130b3712926e23a7aa41e))

# [2.1.0](https://github.com/igor-siergiej/utils/compare/v2.0.0...v2.1.0) (2026-10-14)


### Features

* **kanban-cli:** add init-config to scaffold .kanban-cli.json ([#16](https://github.com/igor-siergiej/utils/issues/16)) ([61cf46a](https://github.com/igor-siergiej/utils/commit/61cf46a50fa4e66930b14d6526ebe7abcdd05877))

# [2.0.0](https://github.com/igor-siergiej/utils/compare/v1.0.1...v2.0.0) (2026-09-27)


* fix(api-utils)!: remove unsafe authenticate middleware ([5a43547](https://github.com/igor-siergiej/utils/commit/5a435473bcc755ed9f0f13d39d9eb2df87fc8245))


### BREAKING CHANGES

* `authenticate` is no longer exported from
`@imapps/api-utils` or `@imapps/api-utils/hono`.

Co-Authored-By: Paperclip <noreply@paperclip.ing>

## [1.0.1](https://github.com/igor-siergiej/utils/compare/v1.0.0...v1.0.1) (2026-09-23)


### Bug Fixes

* **kanban-cli:** older gh support, CI-free e2e runs, process-tree teardown ([#14](https://github.com/igor-siergiej/utils/issues/14)) ([ab13a42](https://github.com/igor-siergiej/utils/commit/ab13a429797b9e7f75229168a6d0ce5936cfcaab))

# [1.0.0](https://github.com/igor-siergiej/utils/compare/v0.11.0...v1.0.0) (2026-09-20)


* feat(kanban-cli)!: raw captures live in ## Inbox ([8efaec2](https://github.com/igor-siergiej/utils/commit/8efaec251a04e3328b10460380a3a56cde94f806))


### Bug Fixes

* **kanban-cli:** resolve packaged skill path in the CJS bundle ([5dda64f](https://github.com/igor-siergiej/utils/commit/5dda64f4f4b5ac61cc6ef8cc23b4c12491aeb42b))


### Features

* **kanban-cli:** add inbox list, promote and drop commands ([2e87c6d](https://github.com/igor-siergiej/utils/commit/2e87c6dbd3bcc7184c580b74922fa4210b8f67da))
* **kanban-cli:** add list, promote and drop capture mutations ([7eb6acd](https://github.com/igor-siergiej/utils/commit/7eb6acdb6e00aa4ea8291c1762344506b19c865d))
* **kanban-cli:** atomic board writes and optional repo resolution ([888ccd4](https://github.com/igor-siergiej/utils/commit/888ccd4c1b025a06682d4cc01e99607123205c89))
* **kanban-cli:** package the capture-refinement skill alongside the worker ([9a08496](https://github.com/igor-siergiej/utils/commit/9a08496c1d7845925f52a394818e045af059f0d7))
* **kanban-cli:** parse raw captures inside the Inbox column ([bf170d1](https://github.com/igor-siergiej/utils/commit/bf170d1813c52bfd2448c7e694c810eaf1c40666))
* **kanban-cli:** reject raw prose outside the Inbox column ([5d78844](https://github.com/igor-siergiej/utils/commit/5d788442325962bb581efe4b19cf65b934efc8dc))
* **kanban-cli:** serialize inbox captures verbatim ([a7024b4](https://github.com/igor-siergiej/utils/commit/a7024b4bb86eed143502103e0837748716b60390))


### BREAKING CHANGES

* raw prose is now only allowed under a board's ## Inbox column. Prose in any other column previously parsed and was silently discarded on the next write; it now throws a KanbanParseError naming the line, the text and the remedy. Boards with no ## Inbox section keep parsing unchanged.

# [0.11.0](https://github.com/igor-siergiej/utils/compare/v0.10.0...v0.11.0) (2026-09-09)


### Features

* **kanban-cli:** human-editable markdown board format ([#13](https://github.com/igor-siergiej/utils/issues/13)) ([26d6cba](https://github.com/igor-siergiej/utils/commit/26d6cba9c81cc2aae0398d32df17cf645b930cc2))

# [0.10.0](https://github.com/igor-siergiej/utils/compare/v0.9.0...v0.10.0) (2026-07-20)


### Features

* **kanban-cli:** add pure usage-window evaluation logic ([9379612](https://github.com/igor-siergiej/utils/commit/937961262864e772060aa079098bc524024e744b))
* **kanban-cli:** add record-usage command ([0a33897](https://github.com/igor-siergiej/utils/commit/0a33897215fa51185924bd401138175df24f6688))
* **kanban-cli:** add usage-check command ([4de789f](https://github.com/igor-siergiej/utils/commit/4de789faf9bac6b50df84555801641508ed9b751))
* **kanban-cli:** add usage-state file persistence ([d6c6b7f](https://github.com/igor-siergiej/utils/commit/d6c6b7f9d73531450bfe4ee493bc1da51d1a6891))
* **kanban-cli:** parse five-hour rate limit from statusline payload ([aee8cbc](https://github.com/igor-siergiej/utils/commit/aee8cbc6326651e9e1a1da78860d73d0508a14c8))

# [0.9.0](https://github.com/igor-siergiej/utils/compare/v0.8.0...v0.9.0) (2026-07-04)


### Features

* **kanban-cli:** add kanban-worker skill and CLI for autonomous backlog work ([#12](https://github.com/igor-siergiej/utils/issues/12)) ([9159af3](https://github.com/igor-siergiej/utils/commit/9159af34d62a80766094a48e6ab0707b37a33e48))

# [0.8.0](https://github.com/igor-siergiej/utils/compare/v0.7.0...v0.8.0) (2026-06-21)


### Features

* add mixtape image pipeline config ([7054b60](https://github.com/igor-siergiej/utils/commit/7054b60d56a6a275617d33b893ff0b138229c4d7))

# [0.7.0](https://github.com/igor-siergiej/utils/compare/v0.6.0...v0.7.0) (2026-06-20)


### Bug Fixes

* use '*' not 'workspace:*' for biome-config dep ([#9](https://github.com/igor-siergiej/utils/issues/9)) ([5292242](https://github.com/igor-siergiej/utils/commit/529224224bb13a25de3778fe97908aa7caa61d9e))


### Features

* **api-utils:** Hono scaffolding subpath + per-package versioning ([#7](https://github.com/igor-siergiej/utils/issues/7)) ([61252d8](https://github.com/igor-siergiej/utils/commit/61252d845b507a0ab85c22c1840becb06a1d8259))

# [0.6.0](https://github.com/igor-siergiej/utils/compare/v0.5.4...v0.6.0) (2026-06-09)


### Features

* **dev-scripts:** add @imapps/dev-scripts with fallow-audit bin ([#4](https://github.com/igor-siergiej/utils/issues/4)) ([bed8e8a](https://github.com/igor-siergiej/utils/commit/bed8e8ae0991f0774e076d706899f4e43f5817bd))


### Reverts

* restore reusable workflows to package-manager input interface ([#3](https://github.com/igor-siergiej/utils/issues/3)) ([34b382e](https://github.com/igor-siergiej/utils/commit/34b382e7da527fb0373ac0080b08162c2a1083a7)), closes [#2](https://github.com/igor-siergiej/utils/issues/2)

## [0.5.4](https://github.com/igor-siergiej/utils/compare/v0.5.3...v0.5.4) (2026-04-27)


### Bug Fixes

* **docker:** update minio to use standard port and credentials for local dev ([a0b7691](https://github.com/igor-siergiej/utils/commit/a0b7691af378287eb6632e3cdbc263a112261022))

## [0.5.3](https://github.com/igor-siergiej/utils/compare/v0.5.2...v0.5.3) (2026-03-17)


### Bug Fixes

* normalize repository URLs to git+https format for npm ([747a015](https://github.com/igor-siergiej/utils/commit/747a0153d5c34cd1cee69e8ef5907eed2d27c1a2))

## [0.5.2](https://github.com/igor-siergiej/utils/compare/v0.5.1...v0.5.2) (2026-03-17)


### Bug Fixes

* remove semantic-release-yarn plugin incompatible with Bun ([fce9422](https://github.com/igor-siergiej/utils/commit/fce942213c29052cf390a103c43348a8909f273c))
* revert package names to [@imapps](https://github.com/imapps) scope ([794f3d9](https://github.com/igor-siergiej/utils/commit/794f3d9288ca1ab415fe9597401ad4d919e44c2b))

## [0.5.1](https://github.com/igor-siergiej/utils/compare/v0.5.0...v0.5.1) (2026-03-12)


### Bug Fixes

* push Docker images to Docker Hub (igurusama/imapps) instead of GHCR ([1fd0d12](https://github.com/igor-siergiej/utils/commit/1fd0d1241b21f6d563a2ead27f7747af11a93d24))

# [0.5.0](https://github.com/igor-siergiej/utils/compare/v0.4.11...v0.5.0) (2026-03-12)


### Bug Fixes

* use GitHub Container Registry (ghcr.io) instead of Docker Hub ([8bddfb2](https://github.com/igor-siergiej/utils/commit/8bddfb2f66fdc2c7ade7089e0cbd49668fc77d06))


### Features

* **pipelines:** add shared CI/CD scripts and service configs ([ecfe29e](https://github.com/igor-siergiej/utils/commit/ecfe29e5f14c98074edfd1deeae57f19591abde7))

## [0.4.11](https://github.com/igor-siergiej/utils/compare/v0.4.10...v0.4.11) (2026-03-11)


### Bug Fixes

* pull latest code in publish job to get updated versions from release ([868745e](https://github.com/igor-siergiej/utils/commit/868745ea7fd6522484dd9ff10842c1697c44d9c6))

## [0.4.10](https://github.com/igor-siergiej/utils/compare/v0.4.9...v0.4.10) (2026-03-11)


### Bug Fixes

* sync package versions with git tag before publishing ([5961c66](https://github.com/igor-siergiej/utils/commit/5961c66be9b7d82f6535e7f2562a737a42c8668f))

## [0.4.9](https://github.com/igor-siergiej/utils/compare/v0.4.8...v0.4.9) (2026-03-11)


### Bug Fixes

* explicitly pass GitHub Packages registry to npm publish commands ([5bc7635](https://github.com/igor-siergiej/utils/commit/5bc7635171135c6fbaa51bfeda2bd1e1bb229434))

## [0.4.8](https://github.com/igor-siergiej/utils/compare/v0.4.7...v0.4.8) (2026-03-11)


### Bug Fixes

* ensure publish-npm checks out latest commits from release job ([53f4e45](https://github.com/igor-siergiej/utils/commit/53f4e453a5579c095c5b6e391a6a1b37fd81e8a6))

## [0.4.7](https://github.com/igor-siergiej/utils/compare/v0.4.6...v0.4.7) (2026-03-11)


### Bug Fixes

* remove unnecessary auth token env vars from workflow for public npm ([6762c08](https://github.com/igor-siergiej/utils/commit/6762c08d3660b0766ba9211f0ffffda023c208b4))

## [0.4.6](https://github.com/igor-siergiej/utils/compare/v0.4.5...v0.4.6) (2026-03-11)


### Bug Fixes

* add packages:write permission to publish-npm job ([4cd4165](https://github.com/igor-siergiej/utils/commit/4cd4165887a5bdb4391e28ff15af22900d81a77c))

## [0.4.5](https://github.com/igor-siergiej/utils/compare/v0.4.4...v0.4.5) (2026-03-11)


### Bug Fixes

* create .npmrc in repo root instead of home directory ([3ec3fb1](https://github.com/igor-siergiej/utils/commit/3ec3fb10b0bcadda57fbab9be1e3d9fa6ddca7f1))

## [0.4.4](https://github.com/igor-siergiej/utils/compare/v0.4.3...v0.4.4) (2026-03-11)


### Bug Fixes

* remove NPM_TOKEN from .yarnrc.yml, rely on .npmrc for auth ([6fccd03](https://github.com/igor-siergiej/utils/commit/6fccd03dcc0dda4f0bec55870b49420da341ae62))

## [0.4.3](https://github.com/igor-siergiej/utils/compare/v0.4.2...v0.4.3) (2026-03-11)


### Bug Fixes

* explicitly create .npmrc with GitHub Packages registry in publish job ([60eac4b](https://github.com/igor-siergiej/utils/commit/60eac4b997c6f2775d7c533bf36e9b2e00be21f3))
* explicitly pass registry URL to yarn npm publish command ([609475c](https://github.com/igor-siergiej/utils/commit/609475c11950fa940e55725773af5a16d6a53b50))
* make NPM_TOKEN optional in .yarnrc.yml with fallback to empty string ([446e2f7](https://github.com/igor-siergiej/utils/commit/446e2f77d4db5c6c2b2f876a6d0724031dcb9277))
* pass GITHUB_TOKEN to setup-node action for GitHub Packages authentication ([7647966](https://github.com/igor-siergiej/utils/commit/7647966d890b18100318e1c327fe418bae242bbb))
* rely on .yarnrc.yml for GitHub Packages registry config instead of setup-node ([419d599](https://github.com/igor-siergiej/utils/commit/419d599d47936e2141a027e042061da67919d5a8))
* use npm publish instead of yarn npm publish with .npmrc auth ([c88f8e7](https://github.com/igor-siergiej/utils/commit/c88f8e74cc981d6b0e04523f8cd3ae99c51f8c8b))
* use NPM_TOKEN instead of NODE_AUTH_TOKEN for GitHub Packages authentication ([1e65267](https://github.com/igor-siergiej/utils/commit/1e652676b07b2795baa398fb5e3ab1457163ffc7))

## [0.4.2](https://github.com/igor-siergiej/utils/compare/v0.4.1...v0.4.2) (2026-03-11)


### Bug Fixes

* update all [@imapps](https://github.com/imapps) references to [@igor-siergiej](https://github.com/igor-siergiej) in config and workflows ([d6fcf26](https://github.com/igor-siergiej/utils/commit/d6fcf26f24a460101a5ebab86488d1350a935db9))

## [0.4.1](https://github.com/igor-siergiej/utils/compare/v0.4.0...v0.4.1) (2026-03-11)


### Bug Fixes

* add NODE_AUTH_TOKEN to publish-npm yarn install step ([a357b18](https://github.com/igor-siergiej/utils/commit/a357b18f3bf52582e8cdd375a7de005038c233d4))

# [0.4.0](https://github.com/igor-siergiej/utils/compare/v0.3.0...v0.4.0) (2026-03-11)


### Bug Fixes

* adapt to use docker runner ([9ca93cb](https://github.com/igor-siergiej/utils/commit/9ca93cb5c2d38347dbfb884b3d8289d78e63d566))
* add git config rewrite for plain HTTPS gitlab.com URLs ([7d7ea68](https://github.com/igor-siergiej/utils/commit/7d7ea68237be4d03d132b1c9f7db790f8ee6b8c9))
* add missing git SSH-to-HTTPS URL rewrites in monorepo semantic-release template ([bd91b23](https://github.com/igor-siergiej/utils/commit/bd91b23bcd37dbe998465552c640a403586df679))
* add private registry variable to bun pipelines ([ed1fb71](https://github.com/igor-siergiej/utils/commit/ed1fb719d7406ae460408d5063b25e930fd2e290))
* add PRIVATE_REGISTRY to docker dind insecure registries ([1534a3c](https://github.com/igor-siergiej/utils/commit/1534a3ca073a7c411da2b8ce08437b3a1514c517))
* add separate build step to stop bumping version if build fails ([9758b4b](https://github.com/igor-siergiej/utils/commit/9758b4b64ea73981d620c94f58e62eb39bbfb25b))
* **ci/cd:** disable TLS verification for docker:27-dind services ([4afbc19](https://github.com/igor-siergiej/utils/commit/4afbc19e9ff57ef9107e45facf622a6b18649fee))
* **ci:** configure DinD to allow insecure registry for private Docker registry ([1cddb8e](https://github.com/igor-siergiej/utils/commit/1cddb8e26554c7799d41fc2d7fbcd00af905af24))
* **ci:** configure git credentials for semantic-release HTTPS authentication ([00b7936](https://github.com/igor-siergiej/utils/commit/00b7936553d44eb5425713ba8c65e279142384d5))
* **ci:** configure semantic-release to use HTTPS authentication ([281cca0](https://github.com/igor-siergiej/utils/commit/281cca0d946bac2ada11f71f8b1491274aada72f))
* **ci:** remove --force from git fetch tags to avoid conflicts ([e8b8621](https://github.com/igor-siergiej/utils/commit/e8b8621b9825938ee5377cebe65cdfcb736847ca))
* correct git config URL rewriting syntax ([7089383](https://github.com/igor-siergiej/utils/commit/70893836fd0c71293de7bf5bce70ae23226206e2))
* correct semantic-release environment variable name ([8e7280f](https://github.com/igor-siergiej/utils/commit/8e7280f353889524cbe76d80db4adf87ec60a9e8))
* **docker-templates:** use port 2375 and disable TLS like shoppingo ([19fb43e](https://github.com/igor-siergiej/utils/commit/19fb43e65985bcf23f092849562b67f60a6a9395))
* force fetch tags to prevent stale cache issues ([d84f089](https://github.com/igor-siergiej/utils/commit/d84f089dd127d79a7d6e182a6b29cd81736ebfe2))
* force HTTPS for git URLs in semantic-release ([a877b5e](https://github.com/igor-siergiej/utils/commit/a877b5ed1439bfda1d04b605c940b7ec66b1c4ed))
* **pipeline:** correct yq syntax for Helm values updates ([ea7846d](https://github.com/igor-siergiej/utils/commit/ea7846d42e23bce90615b5edf439bcaf564f577f))
* **pipeline:** correctly handle tag-only vs full image updates in yq ([e4b72e6](https://github.com/igor-siergiej/utils/commit/e4b72e61432bd1e424801a52c75eba242dd66b6c))
* rename docker build test steps ([b76002d](https://github.com/igor-siergiej/utils/commit/b76002d1b263bfb8f1239609b231b4d3db298e39))
* rewrite HTTPS gitlab.com URLs to include credentials ([9dc3d08](https://github.com/igor-siergiej/utils/commit/9dc3d081ce57409b916c48df5b2f51b8a8efd5f3))
* set SEMANTIC_RELEASE_GIT_REPOSITORY_URL with credentials ([04765e5](https://github.com/igor-siergiej/utils/commit/04765e5f239197fa7c2f124b51bfdd26e2fe4ccc))
* trying https with private registry ([3d0e7c5](https://github.com/igor-siergiej/utils/commit/3d0e7c51e8bfd5213788514725beb5d352428ace))
* update semantic-release config to use GitHub instead of GitLab ([95b3df5](https://github.com/igor-siergiej/utils/commit/95b3df501b227bf110255ac2eb499711c14dd4ea))
* use bun instead of node for version extraction in Bun template ([1e59a90](https://github.com/igor-siergiej/utils/commit/1e59a90f535b30976c2eba201778c17ad71f3ff4))
* use GITHUB_TOKEN instead of GH_TOKEN ([39fc8e9](https://github.com/igor-siergiej/utils/commit/39fc8e9d9791779d456c1195da300d451fe6e10c))
* use proper GitLab CI variable syntax ([95aa8d9](https://github.com/igor-siergiej/utils/commit/95aa8d97fb76f14991fa2d5eec420763b7172aea))
* use public npm registry by default, GitHub Packages only for [@imapps](https://github.com/imapps) ([84073b0](https://github.com/igor-siergiej/utils/commit/84073b08eecbe5030fee44d419715d93c09d4abf))


### Features

* add bun specific templates ([0cf941c](https://github.com/igor-siergiej/utils/commit/0cf941caa6a5a3094b1e0241a80a55f4b3a49e64))
* add updated pipelines with tags script ([79776d1](https://github.com/igor-siergiej/utils/commit/79776d11f50861c265a1a9a21160cbf608f6f9b2))
* added dev servies compose and update registry for bun imgae ([3874bc1](https://github.com/igor-siergiej/utils/commit/3874bc15b47d6837f4937eb387e82c77d02899b5))
* update private registry url ([ae9cc5b](https://github.com/igor-siergiej/utils/commit/ae9cc5b2f0471af18520e9c84ae2ad340af4f1ec))
* use bun image with git ([a611a42](https://github.com/igor-siergiej/utils/commit/a611a4267e8654bcd9b790fe8326c97428809fce))

# [0.3.0](https://gitlab.com/imapps/utils/compare/v0.2.0...v0.3.0) (2025-10-09)


### Bug Fixes

* add app version to build step ([83b1d15](https://gitlab.com/imapps/utils/commit/83b1d1508c9e2633aba9e706271705de156d7756))
* build from new tag ([4178956](https://gitlab.com/imapps/utils/commit/4178956093f6e54c6b0a29171fc49508e86c5269))
* force fetch tags in version-release to prevent cache issues ([24b475f](https://gitlab.com/imapps/utils/commit/24b475f125ee1670347dcf2bd9b2aec316f238a4))
* use HTTPS with CI_JOB_TOKEN for semantic-release git operations ([853b91a](https://gitlab.com/imapps/utils/commit/853b91a567f2c7ea45a88228adadb01dbe9abc81))


### Features

* replace eslint with biome ([ae9f161](https://gitlab.com/imapps/utils/commit/ae9f161d5414c6c656bc1f64940874a465f79603))

# [0.2.0](https://gitlab.com/imapps/utils/compare/v0.1.3...v0.2.0) (2025-10-03)


### Bug Fixes

* add version-release step ([368bd7e](https://gitlab.com/imapps/utils/commit/368bd7ec21f57c349b556e9127d19cd9a62932d3))
* only update versions ([3ca8403](https://gitlab.com/imapps/utils/commit/3ca84031e2acbebac425bbc9318a7db01f46acc7))
* simplify versions steps ([35d1bd6](https://gitlab.com/imapps/utils/commit/35d1bd62dff7a8df09d9d2ab5f1da962d1490964))
* update staging versions in the right place ([12d1357](https://gitlab.com/imapps/utils/commit/12d13570d99879d031dbbfb6a599211b0c28d90b))
* use hard coded deploy user ([8edca7a](https://gitlab.com/imapps/utils/commit/8edca7a0b4215b29ddbf1f0f663d59d3c1154d2a))


### Features

* add dev-dist to ignore paths ([508284d](https://gitlab.com/imapps/utils/commit/508284da1494410404845514e047e1bf782d54af))
* add version release template ([aa9fc1f](https://gitlab.com/imapps/utils/commit/aa9fc1fd7d02ce0444f74214aaf5c078f750dae4))

## [0.1.3](https://gitlab.com/imapps/utils/compare/v0.1.2...v0.1.3) (2025-09-30)


### Bug Fixes

* publish all packages ([1909baf](https://gitlab.com/imapps/utils/commit/1909baf99bc18d2d830d5b06366f4667d3776518))

## [0.1.2](https://gitlab.com/imapps/utils/compare/v0.1.1...v0.1.2) (2025-09-30)


### Bug Fixes

* manually publish packages ([4b1f628](https://gitlab.com/imapps/utils/commit/4b1f6281aab817a82da7c2eecba88941ff166f6d))

## [0.1.1](https://gitlab.com/imapps/utils/compare/v0.1.0...v0.1.1) (2025-09-30)


### Bug Fixes

* publish each package in monorepo ([e778057](https://gitlab.com/imapps/utils/commit/e778057dc0daba73bc77df4509ace20b753d8af6))

# [0.1.0](https://gitlab.com/imapps/utils/compare/v0.0.12...v0.1.0) (2025-09-30)


### Bug Fixes

* remove gitlab releases ([e9338cb](https://gitlab.com/imapps/utils/commit/e9338cbb29ded98efec56ca880560be896abed3d))
* update package registry ([997ad2d](https://gitlab.com/imapps/utils/commit/997ad2d2c0990fc405df13fd54c2edff58c280ef))


### Features

* migrate to semantic-release for automated versioning ([11941f9](https://gitlab.com/imapps/utils/commit/11941f9a432a72ed784ffb8200de40c487b431e0))
