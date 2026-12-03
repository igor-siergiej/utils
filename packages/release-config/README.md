# @imapps/release-config

Shared [semantic-release](https://semantic-release.gitbook.io/) config for IM Apps repos.

```bash
bun add -d semantic-release @imapps/release-config
```

`release.config.mjs`:

```js
import { createReleaseConfig } from '@imapps/release-config';

export default createReleaseConfig({
    assets: ['packages/*/package.json', 'bun.lock'],
    prepareCmd: 'bun scripts/update-versions.js ${nextRelease.version}',
});
```

| Option          | Default | Effect                                                                 |
| --------------- | ------- | ---------------------------------------------------------------------- |
| `assets`        | `[]`    | Extra files committed with the release (package.json + CHANGELOG.md always are) |
| `prepareCmd`    | —       | Run via `@semantic-release/exec` before the changelog is written       |
| `npm`           | `true`  | Bump the root package.json version (`npmPublish: false`)               |
| `github`        | `false` | Create a GitHub release                                                |
| `repositoryUrl` | —       | Override the git remote                                                |

A `release:` commit type cuts a major release; otherwise the angular preset applies. Every plugin resolves from this package's own dependencies, so consumers don't install `@semantic-release/*` themselves.
