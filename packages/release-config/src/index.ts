import { fileURLToPath } from 'node:url';

export interface ReleaseConfigOptions {
    /** Files committed with the release on top of package.json and CHANGELOG.md. */
    assets?: string[];
    /** Shell command run by @semantic-release/exec in the prepare step, before the changelog is written. */
    prepareCmd?: string;
    /** Bump the root package.json version with @semantic-release/npm (never publishes). Default true. */
    npm?: boolean;
    /** Create a GitHub release with @semantic-release/github. Default false. */
    github?: boolean;
    repositoryUrl?: string;
}

interface PluginOptions {
    preset?: string;
    releaseRules?: { type: string; release: string }[];
    npmPublish?: boolean;
    prepareCmd?: string;
    changelogFile?: string;
    assets?: string[];
    message?: string;
}

export type PluginEntry = string | [string, PluginOptions];

export interface ReleaseConfig {
    branches: string[];
    repositoryUrl?: string;
    plugins: PluginEntry[];
}

// semantic-release resolves string plugin names from the consumer's cwd. Absolute paths
// resolved from this package let consumers depend on @imapps/release-config alone.
const plugin = (name: string) => fileURLToPath(import.meta.resolve(`@semantic-release/${name}`));

export const createReleaseConfig = ({
    assets = [],
    prepareCmd,
    npm = true,
    github = false,
    repositoryUrl,
}: ReleaseConfigOptions = {}): ReleaseConfig => {
    const plugins: PluginEntry[] = [
        [plugin('commit-analyzer'), { preset: 'angular', releaseRules: [{ type: 'release', release: 'major' }] }],
        plugin('release-notes-generator'),
    ];

    if (npm) plugins.push([plugin('npm'), { npmPublish: false }]);

    if (prepareCmd) plugins.push([plugin('exec'), { prepareCmd }]);

    plugins.push(
        [plugin('changelog'), { changelogFile: 'CHANGELOG.md' }],
        [
            plugin('git'),
            {
                assets: ['package.json', 'CHANGELOG.md', ...assets],
                message: 'chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}',
            },
        ]
    );

    if (github) plugins.push(plugin('github'));

    return { branches: ['main'], ...(repositoryUrl && { repositoryUrl }), plugins };
};
