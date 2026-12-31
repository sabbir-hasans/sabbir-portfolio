// All the text on the site. Edit it here, no need to touch the pages.
// Certificates and the photo are not here: change those on the /admin page.
export const profile = {
  name: 'Md. Sabbir Hasan',
  shortName: 'Sabbir Hasan',
  role: 'Software QA Engineer: Playwright automation, API testing and manual testing',
  // The introduction on the home page, one entry for each paragraph
  about: [
    'I came to testing from the classroom. After nearly three years of teaching programming, I moved into software QA in December 2024, and I have spent the two years since then testing SaaS and e-commerce web applications.',
    'Today I work remotely at IDEEZA, on an AI platform that turns text descriptions into hardware prototypes. I built a Playwright suite there from scratch. I also check the APIs in Postman, compare what the screen shows with what PostgreSQL has stored, and use k6 to see how the login holds up under load. And I still test by hand, including on a real phone.',
  ],
  email: 'sabbir.cse3@gmail.com',
  linkedin: 'https://www.linkedin.com/in/3sabbir/',
  github: 'https://github.com/sabbir-hasans',
  contact: 'Based in Sirajganj, Bangladesh (UTC+6). Open to remote or on-site work.',
  // The download button uses this Google Drive file. Leave it '' to use the resume uploaded on /admin instead.
  resumeUrl: 'https://drive.google.com/uc?export=download&id=1NF9aZtB6NRnCK9Pdy2cEvwU6cR3ljPZy',
  resumeFileName: 'Sabbir-Hasan-QA-Engineer-Resume.pdf', // the name an uploaded resume downloads as (Drive uses its own file name)
};

// Newest first. The home page shows the first one, and the timeline is drawn from start and end.
// Leave out "end" for the current job.
export const jobs = [
  {
    id: 'ideeza',
    title: 'Software QA Engineer (Manual & Automation)',
    label: 'Software QA Engineer, IDEEZA',
    at: 'PCBIX Limited (IDEEZA), remote',
    start: '2025-09',
    about: 'Generative AI platform that turns text descriptions into hardware prototypes (web and mobile apps).',
    figures: [
      ['800+', 'defects reported in Jira'],
      ['50+', 'scenarios automated in Playwright'],
      ['100+', 'API requests validated'],
      ['1,000', 'virtual users in a k6 load test'],
    ],
    points: [
      'Built a Playwright suite from scratch with the Page Object Model, automating 50+ scenarios across 15+ key user flows, and extended an existing WebdriverIO suite when needed.',
      'Created test plans and test cases from user stories and ran regression before each release.',
      'Validated 100+ API requests in Postman and Swagger, covering authentication, payloads, response codes, error handling and basic security, using JavaScript test scripts.',
      'Queried PostgreSQL to verify records and business rules, and to confirm data matched across the UI, APIs and database.',
      'Load-tested the login flow with k6 at 1,000 virtual users, finding slow responses that were later fixed.',
      'Reported 800+ defects in Jira, including 20+ critical issues caught before production, using Chrome DevTools to trace failing requests.',
      'Collaborated with product, development and design teams across 50+ releases to investigate issues and assess release readiness.',
      'Executed manual functional and UI tests on the mobile app using a real device.',
    ],
  },
  {
    id: 'asianitinc',
    title: 'QA Engineer (Manual Testing)',
    label: 'QA Engineer, AsianItinc',
    at: 'AsianItinc, Sirajganj, Bangladesh',
    start: '2024-12',
    end: '2025-08',
    about: 'Web applications, including e-commerce and business software.',
    points: [
      'Designed 100+ manual test scenarios covering functional requirements, business rules and key user journeys.',
      'Conducted functional, regression, smoke and sanity testing across 20+ releases, logging defects in Jira and contributing to a 25% drop in critical bug reports (measured by the team manager).',
      'Verified 50+ REST API endpoints in Postman for payloads, response codes, authentication and errors.',
      'Partnered with developers to reproduce, investigate and confirm fixes for 80+ defects.',
    ],
  },
  {
    id: 'lecturer',
    title: 'Lecturer',
    label: 'Lecturer',
    at: 'Jannat Ara Henry Science and Technology College, Sirajganj, Bangladesh',
    start: '2023-08',
    end: '2024-11',
    points: ['Taught programming and web development, mentored 20+ student projects, and led 10+ workshops on debugging and coding interviews.'],
  },
  {
    id: 'instructor',
    title: 'Instructor',
    label: 'Instructor',
    at: 'Sirajganj Institute of Textile Engineering and Technology, Sirajganj, Bangladesh',
    start: '2021-12',
    end: '2023-05',
    points: ['Led classes and hands-on lab sessions for 100+ students.'],
  },
];

// Newest first. The home page shows the first one.
export const projects = [
  {
    title: 'nopCommerce Test Automation Framework',
    figure: ['64', 'test cases, 39 UI and 25 API'],
    text: 'Playwright framework for the nopCommerce online store, covering login, search, cart, checkout and access control. Includes an offline mock store so tests run on every pull request, with GitHub Actions and Docker workflows across Chromium, Firefox and WebKit.',
    tools: 'Playwright, JavaScript, GitHub Actions, Docker, Allure Report, AJV',
    url: 'https://github.com/sabbir-hasans/nopcommerce-playwright-framework',
  },
  {
    title: 'Playwright Test Automation Framework',
    figure: ['70', 'tests in Chromium, Firefox, WebKit and mobile'],
    text: 'Playwright framework for a demo e-commerce site and booking API, with page objects, fixtures, API-created test data, JSON-schema contract tests, and visual and accessibility checks. Runs in GitHub Actions with 4 parallel shards, merged HTML reports and nightly runs.',
    tools: 'Playwright, JavaScript, GitHub Actions, axe-core, AJV',
    url: 'https://github.com/sabbir-hasans/enterprise-playwright-framework',
  },
  {
    title: 'Database Testing – E-commerce',
    figure: ['20+', 'SQL tests on e-commerce data'],
    text: 'SQL tests checking integrity, relationships and orphan records in e-commerce data.',
    tools: 'MySQL, SQL, phpMyAdmin',
    url: 'https://github.com/sabbir-hasans/sql-sqa-ecommerce-testing',
  },
];

// Icons are set in components/Skills.jsx
export const skills = [
  ['Test automation', ['Playwright (JavaScript)', 'Page Object Model', 'Fixtures', 'WebdriverIO', 'axe-core (accessibility)']],
  ['Manual testing', ['Functional', 'Regression', 'Smoke', 'Sanity', 'Integration', 'E2E', 'Cross-Browser', 'Mobile App Testing']],
  ['Test design', ['Test Plans', 'Test Cases', 'Requirement Analysis', 'Bug Reporting']],
  ['API testing', ['Postman (JavaScript test scripts)', 'Swagger/OpenAPI', 'REST APIs']],
  ['Database testing', ['SQL', 'PostgreSQL', 'MySQL']],
  ['Performance and security', ['k6 (load testing)', 'Basic Security Testing (auth, input validation)']],
  ['Tools', ['Jira', 'GitHub Actions (CI)', 'Chrome DevTools', 'Allure Report', 'Git', 'GitHub']],
  ['Programming', ['JavaScript', 'C++']],
  ['Methodologies', ['Agile/Scrum', 'SDLC', 'STLC']],
];

// Newest first. The home page shows the first one.
export const education = [
  ['B.Sc. in Computer Science and Engineering, 2021', 'Khwaja Yunus Ali University, Enayetpur, Sirajganj, Bangladesh. CGPA 3.22/4.00'],
  ['Higher Secondary Certificate (HSC), Science, 2016', 'Baghopara Shaheed Danesh Uddin School And College, Rajshahi Board. GPA 4.5/5'],
  ['Secondary School Certificate (SSC), Science, 2014', 'Rajapur High School, Rajshahi Board. GPA 4.88/5'],
];

export const additional = [
  ['Languages', 'Bangla (native), English (working proficiency)'],
  ['Volunteering', 'Founded and led Humanity Shines in Bangladesh, a 50+ member volunteer network behind 100+ blood donations.'],
];
