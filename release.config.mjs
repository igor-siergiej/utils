import { createReleaseConfig } from '@imapps/release-config';

export default createReleaseConfig({
    npm: false,
    github: true,
    repositoryUrl: 'https://github.com/igor-siergiej/utils.git',
    prepareCmd: 'node scripts/stamp-versions.mjs ${nextRelease.version} && bun install',
    assets: ['packages/*/package.json', 'bun.lock'],
});
