/**
 * @typedef {Object} EducationInfo
 * @property {string} school
 * @property {string} degree
 * @property {string} meta
 * @property {string} gpa
 * @property {string[]} honors
 * @property {string[]} coursework
 */

/** @type {EducationInfo} */
export const education = {
  school: 'Rutgers University – New Brunswick',
  degree: 'B.S. Computer Science & B.S. Data Science (Double Major)',
  meta: 'New Brunswick, NJ · Expected December 2027',
  gpa: '3.6 / 4.0',
  honors: ['Honors College', "Dean's List", "Dean's Scholarship"],
  coursework: [
    'Data Structures',
    'Intro to Data Science',
    'Design & Analysis of Algorithms',
    'Discrete Mathematics I & II',
    'Computer Architecture',
    'Principles of Info & Data Management',
    'Numerical Analysis & Computing',
    'Machine Learning Principles',
  ],
};
