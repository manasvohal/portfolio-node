/**
 * @typedef {Object} ProjectEntry
 * @property {string} title
 * @property {string} meta - Tech stack + date, rendered as a single mono line.
 * @property {string} github
 * @property {string} desc
 * @property {string} impact - One concrete, quantified outcome.
 */

/** @type {ProjectEntry[]} */
export const projects = [
  {
    title: 'Kyron Medical — Insurance Automation Bot',
    meta: 'Python · Playwright · Tesseract OCR · OpenAI API · Feb 2026',
    github: 'https://github.com/manasvohal',
    desc: 'Built a Python and Playwright web automation bot that extracts structured data from dynamic DOM elements and nested iframes across healthcare portals. Integrated an NLP pipeline using Tesseract OCR and OpenAI API with fuzzy matching to verify policy numbers across 200+ insurance cards per run.',
    impact: '8+ hours of daily manual workflow eliminated end-to-end',
  },
  {
    title: 'Snaptern — AI Desktop App & Internship Tracker',
    meta: 'Electron.js · Node.js · Tesseract.js · OpenAI API · Jul 2025',
    github: 'https://github.com/manasvohal',
    desc: 'Developed an Electron.js desktop app with OCR screenshot parsing at 90%+ accuracy across 1,000+ job posting images, full CRUD state management, JSON import/export, and offline fallback. Added a Gmail NLP bot to auto-parse application confirmation emails for 50+ active users.',
    impact: '60% reduction in application tracking overhead · zero downtime',
  },
  {
    title: 'ReachSearch — Faculty Research & Outreach Platform',
    meta: 'Node.js · MongoDB · AWS Elastic Beanstalk · Swift · OpenRouter · Mar 2025',
    github: 'https://github.com/manasvohal',
    desc: 'Built a scalable web scraper (Node.js + Cheerio) extracting 300+ CS faculty profiles from Rutgers and UMD. Designed a MongoDB backend with indexed keyword search at sub-100ms query performance, served via an AWS Elastic Beanstalk REST API. Developed a Swift iOS client using OpenRouter LLM to auto-generate personalized outreach drafts.',
    impact: '250+ student users on the platform',
  },
];
