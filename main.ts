import { writeFileSync, mkdirSync } from 'fs';

// Task 1: The Easiest Bounty in the World
// One word: powerful, beautiful, memorable

mkdirSync('output', { recursive: true });

const word = 'thunderstruck';

writeFileSync('output/entry.txt', word, 'utf8');

console.log(`Entry created: ${word}`);
