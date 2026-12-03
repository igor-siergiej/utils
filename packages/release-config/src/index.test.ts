import { existsSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { createReleaseConfig, type PluginEntry } from './index';

const pluginPaths = (plugins: PluginEntry[]) => plugins.map((entry) => (Array.isArray(entry) ? entry[0] : entry));

const optionsFor = (plugins: PluginEntry[], name: string) => {
    const entry = plugins.find((p) => (Array.isArray(p) ? p[0] : p).includes(`@semantic-release/${name}/`));

    return Array.isArray(entry) ? entry[1] : undefined;
};

describe('createReleaseConfig', () => {
    it('releases from main with the default plugin chain', () => {
        const config = createReleaseConfig();
        const names = pluginPaths(config.plugins).map((p) => p.match(/@semantic-release\/([^/]+)\//)?.[1]);

        expect(config.branches).toEqual(['main']);
        expect(names).toEqual(['commit-analyzer', 'release-notes-generator', 'npm', 'changelog', 'git']);
    });

    it('resolves every plugin to a file that exists, so consumers need not install them', () => {
        for (const path of pluginPaths(createReleaseConfig({ prepareCmd: 'true', github: true }).plugins)) {
            expect(existsSync(path)).toBe(true);
        }
    });

    it('treats a release commit type as a major release', () => {
        const analyzer = optionsFor(createReleaseConfig().plugins, 'commit-analyzer');

        expect(analyzer).toEqual({ preset: 'angular', releaseRules: [{ type: 'release', release: 'major' }] });
    });

    it('never publishes to npm, only bumps the manifest version', () => {
        expect(optionsFor(createReleaseConfig().plugins, 'npm')).toEqual({ npmPublish: false });
    });

    it('commits package.json and CHANGELOG.md plus any extra assets', () => {
        const git = optionsFor(createReleaseConfig({ assets: ['bun.lock'] }).plugins, 'git');

        expect(git?.assets).toEqual(['package.json', 'CHANGELOG.md', 'bun.lock']);
        expect(git?.message).toBe('chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}');
    });

    it('runs prepareCmd through exec before the changelog is written', () => {
        const config = createReleaseConfig({ prepareCmd: 'bun scripts/stamp.js ${nextRelease.version}' });
        const names = pluginPaths(config.plugins).map((p) => p.match(/@semantic-release\/([^/]+)\//)?.[1]);

        expect(names.indexOf('exec')).toBeLessThan(names.indexOf('changelog'));
        expect(optionsFor(config.plugins, 'exec')).toEqual({
            prepareCmd: 'bun scripts/stamp.js ${nextRelease.version}',
        });
    });

    it('drops the npm plugin when npm is false and appends github when asked', () => {
        const config = createReleaseConfig({ npm: false, github: true, repositoryUrl: 'https://example.test/x.git' });
        const names = pluginPaths(config.plugins).map((p) => p.match(/@semantic-release\/([^/]+)\//)?.[1]);

        expect(names).not.toContain('npm');
        expect(names.at(-1)).toBe('github');
        expect(config.repositoryUrl).toBe('https://example.test/x.git');
    });
});
