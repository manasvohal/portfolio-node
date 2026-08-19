// Rutgers University color scheme
export const COLORS = {
  primary: '#CC0033', // Rutgers Red
  secondary: '#5F6A72', // Rutgers Gray
  black: '#000000',
  white: '#FFFFFF',
  lightGray: '#F3F3F3',
  darkGray: '#333333',
};

// Resume information
export const RESUME_DATA = {
  name: 'Manas Vohal',
  title: 'Computer Science & Data Science Student',
  email: 'manasvohal130@gmail.com',
  phone: '484-054-7753',
  linkedin: 'linkedin.com/in/manas-vohal',
  github: 'github.com/manasvohal',
  education: {
    university: 'Rutgers University - Honors College',
    degree: 'Bachelor of Science in Computer Science, Data Science',
    location: 'New Brunswick, NJ',
    graduationDate: 'May 2027'
  },
  experiences: [
    {
      title: 'Managment Information Systems Intern',
      company: 'Penske Truck Leasing',
      location: 'Reading, PA',
      date: 'May 2025 – Aug. 2025',
      description: 'Selected for a MIS internship program focused on full-stack development within enterprise logistics systems',
      bullets: [
        'Will collaborate with software engineering teams to design and enhance internal tools using Java and Angular'
      ]
    },
    {
      title: 'Consumer Insights Data Analytics Externship',
      company: 'Done by Dre/Extern',
      location: 'Remote',
      date: 'Sep. 2024 – Oct. 2024',
      bullets: [
        'Performed sentiment analysis on 1,000+ consumer reviews using Python, identifying key areas for product improvement',
        'Conducted exploratory data analysis (EDA) on large datasets, uncovering trends that informed strategic decisions and improving consumer sentiment by 10 percent',
        'Applied regression data analysis (FDA) techniques to uncover underlying patterns and trends in large datasets',
        'Analyzed datasets with over 1 million rows, identifying 5+ key trends that directly influenced business strategy',
        'Developed data visualizations that enhanced strategic brand decisions by reducing reporting time by 40%'
      ]
    },
    {
      title: 'Web3 Security Data Analytics Externship',
      company: 'Violet/Extern',
      location: 'Remote',
      date: 'Aug. 2024 – Sep. 2024',
      bullets: [
        'Analyzed more than ten intelligent contracts in Ethereum, Arbitrum, Optimism, and Polygon for vulnerabilities related to over 30+ identified risks, including honeypots, reentrancy, and centralization, compiling over 50 sources in thorough documentation',
        'Conducted peer validation, ensuring data set accuracy with a 99% validation success rate',
        'Performed frequency and correlation analysis on 500+ risk tags to identify the most prevalent vulnerabilities and their associations, gaining proficiency in data manipulation and statistical tools',
        'Demonstrated proficiency in Excel and Tableau, performing complex data analysis and creating 20+ detailed visualizations to uncover insights into smart contract vulnerabilities and risk profiles'
      ]
    }
  ],
  projects: [
    {
      title: 'RUNS iOS App',
      technologies: 'Swift, Firebase, UIKit, MapKit',
      date: 'July 2024',
      bullets: [
        'Designed and developed "Runs," an iOS application using Swift, enabling users to post and join group activities at 100+ gyms or parks',
        'Integrated location-based services, allowing users to find and join 20+ activities daily, fostering community engagement',
        'Utilized Swift, UIKit, and MapKit to design a responsive and intuitive user interface, improving user satisfaction by 25%'
      ]
    },
    {
      title: 'Snake Extreme',
      technologies: 'Python, PyGame, Git',
      date: 'Oct. 2023',
      bullets: [
        'Created a Python-based game, Extreme Snake, utilizing Pygame, achieving 30% more challenging gameplay compared to the classic Snake game by incorporating advanced difficulty levels',
        'Implemented custom collision detection, dynamic speed scaling, and randomized obstacle generation to enhance gameplay complexity and user engagement'
      ]
    }
  ],
  skills: {
    languages: ['Java', 'Python', 'C/C++', 'SQL', 'JavaScript', 'HTML/CSS', 'R', 'Angular'],
    frameworks: ['React', 'Node.js', 'Flask', 'JUnit', 'WordPress', 'Material-UI', 'FastAPI'],
    developerTools: ['Git', 'Google Cloud Platform', 'VS Code', 'Visual Studio', 'PyCharm', 'IntelliJ', 'Eclipse'],
    libraries: ['pandas', 'NumPy', 'Matplotlib']
  }
};
