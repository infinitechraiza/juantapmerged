const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      results.push(file);
    }
  });
  return results;
}

function resolveFile(file) {
  let content = fs.readFileSync(file, 'utf8');
  if (!content.includes('<<<<<<< HEAD')) return false;
  let changed = false;
  while (content.includes('<<<<<<< HEAD')) {
    const start = content.indexOf('<<<<<<< HEAD');
    const eq = content.indexOf('=======', start);
    const end = content.indexOf('>>>>>>>', eq);
    if (start === -1 || eq === -1 || end === -1) break;
    const headStart = start + '<<<<<<< HEAD'.length;
    // Extract HEAD section (between the newline after marker and before =======)
    const headSection = content.slice(headStart, eq).replace(/^\r?\n/, '').replace(/\r?\n$/, '');
    // Replace whole block with headSection
    content = content.slice(0, start) + headSection + content.slice(end + '>>>>>>>'.length);
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
  }
  return changed;
}

const root = path.join(__dirname, '..', 'src');
const files = walk(root).filter(f => f.endsWith('.ts') || f.endsWith('.tsx') || f.endsWith('.js') || f.endsWith('.jsx') || f.endsWith('.json') || f.endsWith('.css') || f.endsWith('.md'));
let total = 0;
files.forEach(f => {
  try {
    const c = resolveFile(f);
    if (c) {
      console.log('Resolved:', f);
      total++;
    }
  } catch (e) {
    console.error('Error processing', f, e.message);
  }
});
console.log('Done. Files changed:', total);
if (total === 0) process.exit(1);
process.exit(0);
