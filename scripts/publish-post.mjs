// Usage: npm run publish-post                 lists drafts
//        npm run publish-post -- my-post      checks the draft, dates it today and marks it published
import fs from 'node:fs';
import path from 'node:path';

const dir = 'src/content/blog';
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const split = (text) => text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
const isDraft = (text) => /^draft:\s*true\b/m.test(split(text)?.[1] ?? '');

const slug = process.argv[2]?.replace(/^.*\//, '').replace(/\.md$/, '');
if (!slug) {
  const drafts = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && isDraft(read(f)));
  console.log(drafts.length ? `Drafts:\n${drafts.map((f) => `  ${f.slice(0, -3)}`).join('\n')}` : 'No drafts.');
  console.log('\nPublish one with: npm run publish-post -- <name>');
  process.exit(0);
}

const file = `${slug}.md`;
if (!fs.existsSync(path.join(dir, file))) {
  console.error(`No such post: ${path.join(dir, file)}`);
  process.exit(1);
}
const text = read(file);
if (!isDraft(text)) {
  console.error(`${slug} is not a draft, so there is nothing to publish.`);
  process.exit(1);
}

const [, front, body] = split(text);
const problems = [];
text.split('\n').forEach((line, i) => {
  if (/\bTODO\b/.test(line)) problems.push(`line ${i + 1}: unfinished TODO`);
  if (/^\s*<!--/.test(line)) problems.push(`line ${i + 1}: hidden comment (visitors can read it in the page source)`);
});
if (front.includes('One or two sentences. This is the preview text')) problems.push('description: still the placeholder');
if (body.includes('Start writing here. Markdown works')) problems.push('body: still has the starter text');
if (!body.trim()) problems.push('body: empty');
if (problems.length) {
  console.error(`Not published. Fix these in ${path.join(dir, file)} first:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const updated = front.replace(/^draft:\s*true\b/m, 'draft: false').replace(/^pubDate:.*$/m, `pubDate: ${today}`);
fs.writeFileSync(path.join(dir, file), text.replace(front, () => updated));
console.log(`${slug} is marked as published (${today}).
Next:
  1. Commit it and get it onto main. The site updates about a minute later.
  2. Run "npm run dev", open the post, and use the LinkedIn kit at the top to share it.`);
