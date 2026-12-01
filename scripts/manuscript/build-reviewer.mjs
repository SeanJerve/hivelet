#!/usr/bin/env node
// The complete reviewer: the team's study guides, the slide script and the demo script as one Word
// file, each part starting on a new page, with page numbers (Sean, 1 December 2026). Word turns it into
// the PDF the team reads and prints:
//
//   node scripts/manuscript/build-reviewer.mjs      writes FINAL/HIVELET COMPLETE REVIEWER.docx
//
// The guides stay the source; edit them and run this again. If a guide and the paper disagree, the
// paper wins.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Document, Packer, Footer, Paragraph, TextRun, PageNumber, AlignmentType } from 'docx';
import { convert, PAGE, FONT, BODY, HEADING_STYLES, CAPTION_STYLES } from './docx-from-markdown.mjs';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const FINAL = path.join(repo, 'FINAL');
const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Manila' });

const PARTS = [
  ['STUDY_GUIDE_TEAM_REVIEWER.md', 'The whole capstone in one sitting: the story, the numbers to know, a tour of every screen, a self-quiz'],
  ['STUDY_GUIDE_DEFENSE_QA.md', 'The panel\'s likely questions, each answered with the section that proves it'],
  ['DEFENSE_PRESENTATION_SCRIPT.md', 'What to say on each slide'],
  ['DEMO_SCRIPT.md', 'How to run the live demonstration, and what to do if it fails'],
  ['STUDY_GUIDE_PAPER_WALKTHROUGH.md', 'Every chapter, section, table, figure and appendix of the paper in plain words'],
  ['STUDY_GUIDE_CODE.md', 'How each feature works end to end: screen, request, code and tables; security; money'],
  ['STUDY_GUIDE_REFERENCES.md', 'Every reference: what it found and where the paper uses it'],
  ['STUDY_GUIDE_GLOSSARY.md', 'Every term, label, code and abbreviation'],
];

// The page each part starts on, read from the PDF of the previous run and passed back in:
//   node scripts/manuscript/build-reviewer.mjs 2 21 ...
const starts = process.argv.slice(2);
const cover = `# Hivelet: Complete Reviewer

Hivelet: A Web-Based Apartment Management System for Fe Galang Da Silva Boarding House. Bicol
University, IT 124 Capstone Project 2. Up to date on ${today}.

Everything the team needs for the final defense, in one file. Read Part 1 first: it is the capstone in
one sitting. Part 2 is the questions the panel is likely to ask. Parts 3 and 4 are for the
presentation and the demonstration. Parts 5 to 8 are for looking things up. **If this reviewer and the
paper ever disagree, the paper wins.**

| Part | What it is | Page |
| :--- | :--- | ---: |
${PARTS.map(([f, what], i) => `| ${i + 1}. ${title(f)} | ${what} | ${starts[i] ?? ''} |`).join('\n')}
`;

function title(f) {
  const h = fs.readFileSync(path.join(FINAL, f), 'utf8').match(/^#\s+(.+)$/m);
  return h ? h[1].replace(/\*\*/g, '').trim() : f;
}

// What the converter does not print well: HTML (the quiz's <details> answers, comments), and links,
// which print as their text.
function clean(md) {
  return md
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g, (_, q, a) => `**${q.trim()}** ${a.trim()}\n`)
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/\[([^\]]+)\]\((?!http)[^)]*\)/g, '$1')
    // a guide named by its file name is named here by its part
    .replace(/`?(?:FINAL\/)?([A-Z0-9_]+\.md)`?/g, (m, f) => {
      const i = PARTS.findIndex(([x]) => x === f);
      return i < 0 ? m : `Part ${i + 1} (${title(f)})`;
    });
}

const page = { page: { size: { width: PAGE.width, height: PAGE.height }, margin: { top: PAGE.top, bottom: PAGE.bottom, left: PAGE.left, right: PAGE.right } } };
const footer = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 20 })] })] });
const sections = [{ text: cover }, ...PARTS.map(([f], i) => ({ text: clean(fs.readFileSync(path.join(FINAL, f), 'utf8')).replace(/^#\s+(.+)$/m, `# Part ${i + 1}. $1`) }))]
  .map(({ text }) => ({ properties: page, footers: { default: footer }, children: convert(text, { baseDir: FINAL, firstHeadingPageBreak: false, keepTablesWhole: false }) }));

const doc = new Document({ styles: { default: { ...HEADING_STYLES, document: { run: { font: FONT, size: BODY } } }, paragraphStyles: CAPTION_STYLES }, sections });
const out = path.join(FINAL, 'HIVELET COMPLETE REVIEWER.docx');
fs.writeFileSync(out, await Packer.toBuffer(doc));
console.log('wrote', path.relative(repo, out));
