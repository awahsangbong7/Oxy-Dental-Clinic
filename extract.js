import * as fs from 'fs';
const html = fs.readFileSync('arena.html', 'utf8');

// remove scripts and styles
let clean = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
clean = clean.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '');
clean = clean.replace(/<[^>]+>/g, ' ');
clean = clean.replace(/\s+/g, ' ');
console.log(clean.trim());
