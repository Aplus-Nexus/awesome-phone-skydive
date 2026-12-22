import fs from 'node:fs';
const previous = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const current = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const before = previous.repos ?? {};
const after = current.repos ?? {};
const changed = Object.keys(after).filter((name) => before[name] && after[name] && before[name] !== after[name]);
const output = process.env.GITHUB_OUTPUT;
if (output) fs.appendFileSync(output, 'changed=' + String(changed.length > 0) + '\nrepos=' + changed.join(', ') + '\n');
console.log(changed.length ? 'README changes: ' + changed.join(', ') : 'No upstream README changes detected.');
