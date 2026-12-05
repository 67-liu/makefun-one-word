import { writeFileSync, mkdirSync } from 'fs';

// Task 1: The Easiest Bounty in the World
// One word: powerful, beautiful, memorable
// Optimized after AI review (Claude Opus 5.5 + GPT-6.2-sol)

mkdirSync('output', { recursive: true });

const word = 'gloaming';

writeFileSync('output/entry.txt', word, 'utf8');

console.log(`Entry created: ${word}`);
