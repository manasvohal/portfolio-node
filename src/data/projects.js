/**
 * @typedef {Object} ProjectEntry
 * @property {string} title
 * @property {string} year
 * @property {string} desc - One plain sentence: what it does, built with what.
 * @property {string} outcome - One concrete, quantified result.
 * @property {string} meta - Tech stack, rendered as a single muted line.
 * @property {string} github
 */

/** @type {ProjectEntry[]} */
export const projects = [
  {
    title: 'Kyron Medical — Insurance Automation Bot',
    year: '2026',
    desc: 'Web automation bot that extracts and verifies insurance data from healthcare portals using Playwright, OCR, and an LLM-based fuzzy matcher.',
    outcome: '8+ hours of daily manual workflow eliminated end-to-end',
    meta: 'Python · Playwright · Tesseract OCR · OpenAI API',
    github: 'https://github.com/manasvohal',
  },
  {
    title: 'Snaptern — AI Desktop App & Internship Tracker',
    year: '2025',
    desc: 'Electron desktop app that parses job-posting screenshots with OCR and auto-tracks internship applications via a Gmail parsing bot.',
    outcome: '60% reduction in tracking overhead across 50+ active users, zero downtime',
    meta: 'Electron.js · Node.js · Tesseract.js · OpenAI API',
    github: 'https://github.com/manasvohal',
  },
  {
    title: 'ReachSearch — Faculty Research & Outreach Platform',
    year: '2025',
    desc: 'Full-stack platform that scrapes faculty research profiles and generates personalized outreach drafts via an LLM, with a Swift iOS client.',
    outcome: '250+ student users on the platform',
    meta: 'Node.js · MongoDB · AWS Elastic Beanstalk · Swift · OpenRouter',
    github: 'https://github.com/manasvohal',
  },
];
