/**
 * @typedef {Object} SkillGroup
 * @property {string} category
 * @property {string[]} items
 */

/** @type {SkillGroup[]} */
export const skills = [
  { category: 'Languages', items: ['Python', 'SQL', 'R', 'Java', 'C/C++', 'JavaScript', 'TypeScript'] },
  { category: 'Frameworks & Libraries', items: ['Spring Boot', 'FastAPI', 'Flask', 'React', 'Node.js', 'Electron.js', 'Playwright'] },
  { category: 'Databases & Cloud', items: ['PostgreSQL', 'Oracle SQL', 'MongoDB', 'AWS', 'Docker', 'Snowflake', 'OpenShift'] },
  { category: 'Data & Tooling', items: ['Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Jupyter', 'Tesseract OCR', 'Excel'] },
];
