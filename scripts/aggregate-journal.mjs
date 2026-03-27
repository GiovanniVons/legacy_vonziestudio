/**
 * Aggregates individual Remesa journal JSON files into index.json.
 * Run: node scripts/aggregate-journal.mjs
 */
import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const journalDir = join(__dirname, '..', 'src', 'data', 'journal', 'remesa');

const files = readdirSync(journalDir)
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .sort();

const articles = files.map(f => {
    const raw = readFileSync(join(journalDir, f), 'utf-8');
    return JSON.parse(raw);
});

// Sort by date descending (newest first)
articles.sort((a, b) => new Date(b.date) - new Date(a.date));

writeFileSync(
    join(journalDir, 'index.json'),
    JSON.stringify(articles, null, 2) + '\n',
    'utf-8'
);

console.log(`Aggregated ${articles.length} journal articles into index.json`);
