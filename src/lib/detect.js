import { checkFile } from './github';

export async function detectRepoType(owner, repo, sha) {
  const [hasIndex, hasPkg, hasVite, hasNext] =
    await Promise.all([
      checkFile(owner, repo, sha, 'index.html'),
      checkFile(owner, repo, sha, 'package.json'),
      checkFile(owner, repo, sha, 'vite.config.js')
        .then(r => r || checkFile(owner, repo, sha,
                                  'vite.config.ts')),
      checkFile(owner, repo, sha, 'next.config.js')
        .then(r => r || checkFile(owner, repo, sha,
                                  'next.config.mjs')),
    ]);

  if (hasNext)               return 'nextjs';
  if (hasVite && !hasIndex)  return 'vite';
  if (hasPkg  && !hasIndex)  return 'framework';
  if (hasIndex)              return 'static';
  return 'unknown';
}

export function getRepoTypeMessage(type) {
  const messages = {
    nextjs: {
      title: 'Next.js repository',
      body:  'This repo uses Next.js and needs a build step. ' +
             'GitReplay shows you the commit story instead — ' +
             'what changed, what files were touched, and a ' +
             'plain English summary of each commit.',
    },
    vite: {
      title: 'Vite/React repository',
      body:  'This repo uses Vite and needs a build step. ' +
             'GitReplay shows you the commit story instead.',
    },
    framework: {
      title: 'Framework repository',
      body:  'This repo uses a JavaScript framework and needs ' +
             'a build step. GitReplay shows you the commit ' +
             'story instead.',
    },
    unknown: {
      title: 'No HTML files found',
      body:  'This repository does not contain an index.html ' +
             'file. GitReplay previews static HTML/CSS/JS repos.',
    },
  };
  return messages[type] ?? messages.unknown;
}