import oxfmt from '@imapps/oxc-config/oxfmt';
import oxlint from '@imapps/oxc-config/oxlint';
import { defineConfig } from 'vite-plus';

// Workspace-root Vite+ config: lint (Oxlint), format (Oxfmt) and staged-file checks for every package.
// The presets come from the local @imapps/oxc-config, so `bun run build:config` must run first.
const ignorePatterns = ['**/build/**', '**/coverage/**', '**/.tmp-fixtures/**', 'packages/oxc-config/anti-slop/**'];

export default defineConfig({
    lint: {
        ...oxlint,
        ignorePatterns: [...(oxlint.ignorePatterns ?? []), ...ignorePatterns],
    },
    fmt: {
        ...oxfmt,
        // Code and JSON only: docs, YAML and the generated CHANGELOG.md stay as written.
        ignorePatterns: [
            ...(oxfmt.ignorePatterns ?? []),
            ...ignorePatterns,
            '**/*.md',
            '**/*.{yml,yaml}',
            '.github-migrated',
            'bun.lock',
        ],
    },
    staged: {
        '*.{ts,tsx,mts,cts,js,jsx,mjs,cjs,json}': 'vp check --fix --no-error-on-unmatched-pattern',
    },
});
