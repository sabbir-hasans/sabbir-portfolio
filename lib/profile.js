// All the text on the site. Edit it here, no need to touch the pages.
// Certificates are not here: add those from the /admin page.
export const profile = {
  name: 'Md. Sabbir Hasan',
  role: 'Software QA Engineer, manual and automation',
  intro:
    'I test SaaS and e-commerce web applications: Playwright and WebdriverIO for the UI, Postman for APIs, SQL for the data and k6 for load. I currently work remotely on the QA team at Ideeza, an AI platform that turns text into hardware prototypes.',
  email: 'sabbir.cse3@gmail.com',
  github: 'https://github.com/sabbir-hasans',
  linkedin: 'https://www.linkedin.com/in/3sabbir/',
  resumeText: 'My experience, skills, projects and certificates in one PDF.',
  resumeFileName: 'Sabbir-Hasan-QA-Engineer-Resume.pdf', // the name a visitor's download gets
  contact: "Email is the best way to reach me. I'm based in Sirajganj, Bangladesh (UTC+6), and work remotely.",
};

// pattern: lines, spots, plain, band. feature: long, horn, round, jaws.
export const bugs = [
  { name: 'Slow response', how: 'I put the flow under load with k6 and look for the point where responses slow down.', color: '#9fd1e6', width: 25, pattern: 'lines', feature: 'long' },
  { name: 'Wrong payload', how: 'Postman scripts check the body, response code and error handling of each request, not only that it answered.', color: '#eca9ba', width: 22, pattern: 'spots' },
  { name: 'Orphan record', how: 'SQL joins show rows that lost their parent, and data that differs between the UI, the API and the database.', color: '#93cfb4', width: 27, pattern: 'plain', feature: 'horn' },
  { name: 'Regression', how: 'Playwright and WebdriverIO suites repeat the key user flows before each release, so old bugs stay fixed.', color: '#f0a581', width: 28, pattern: 'spots', feature: 'round' },
  { name: 'Browser-only bug', how: 'The same tests run in Chromium, Firefox and WebKit, so a layout that breaks in just one of them shows up.', color: '#b5bbea', width: 23, pattern: 'band', feature: 'long' },
  { name: 'Access barrier', how: 'axe-core scans pages against WCAG rules and flags what blocks keyboard and screen reader users.', color: '#f3d88f', width: 25, pattern: 'lines', feature: 'horn' },
  { name: 'Auth gap', how: 'I try invalid tokens, missing tokens, wrong credentials and bad input to see whether the system refuses them.', color: '#cbdc98', width: 24, pattern: 'band', feature: 'jaws' },
  { name: 'Phone-only bug', how: 'I run functional and UI checks by hand on a real device, where touch and small screens behave differently.', color: '#d6b6e4', width: 21, pattern: 'plain', feature: 'round' },
];

export const mainProject = {
  title: 'Enterprise Playwright framework',
  text: 'A UI and API test framework for two public practice apps: a demo e-commerce store and a hotel booking API. The main purchase test creates a user through the API, logs in, adds two products, pays and saves the downloaded invoice.',
  tools: 'Playwright, JavaScript, GitHub Actions, axe-core, AJV',
  url: 'https://github.com/sabbir-hasans/enterprise-playwright-framework',
  decisions: [
    ['Log in once', 'A setup project creates a fresh account through the API and shares the session. A teardown project deletes it, so no permanent test account is needed.'],
    ['Check the contract, not only the status code', 'API responses are validated against JSON schemas.'],
    ['Fail only on new accessibility problems', 'axe-core compares each page with a recorded baseline, against WCAG 2.1 AA.'],
    ['Never report a false failure', "If the practice site's firewall blocks the CI server, those tests are skipped with the reason stated."],
  ],
  runsText: 'tests, split into 4 parallel shards in GitHub Actions',
  // Name, number of tests, colour. The shapes are in components/Mosaic.jsx, in the same order.
  runs: [
    ['Chromium', 21, '#f3d88f'], ['Firefox', 15, '#f0a581'], ['WebKit', 15, '#9fd1e6'],
    ['API', 15, '#f2b6c5'], ['Mobile', 2, '#ffffff'], ['Setup tasks', 2, '#93cfb4'],
  ],
  note: 'Pull requests run lint and smoke tests. Pushes to main and a nightly schedule run the full regression, merged into one HTML report.',
};

export const projects = [
  {
    title: 'nopCommerce test automation framework',
    text: 'A Playwright framework with 64 test cases, 39 through the browser and 25 over HTTP, for the nopCommerce online store.',
    points: [
      'A guest checks out with the total price verified, and a customer finds the new order in the order history.',
      'API tests check JSON schemas, access control and requests sent without a security token.',
      'An offline mock store lets every pull request run without the public demo, which blocks automated traffic.',
      'GitHub Actions runs the suite in Chromium, Firefox and WebKit, and again inside Docker.',
    ],
    tools: 'Playwright, JavaScript, GitHub Actions, Docker, Allure Report, AJV',
    url: 'https://github.com/sabbir-hasans/nopcommerce-playwright-framework',
  },
  {
    title: 'E-commerce database testing',
    text: 'SQL checks on a small shop database that is seeded with deliberate defects to find.',
    points: [
      'Orders and shipments that point to different customers',
      'Deliveries with no valid order behind them',
      'Customers who have never ordered',
      "Order amounts far from their country's average",
    ],
    tools: 'MySQL, SQL, phpMyAdmin',
    url: 'https://github.com/sabbir-hasans/sql-sqa-ecommerce-testing',
  },
];

export const jobs = [
  {
    when: 'Sep 2025 to present',
    title: 'Software QA Engineer (Manual & Automation)',
    at: 'PCBIX Limited (IDEEZA), remote',
    figures: [
      ['800+', 'defects reported in Jira'],
      ['20+', 'critical issues caught before production'],
      ['50+', 'scenarios automated across 15+ key user flows'],
      ['50+', 'releases tested with product, development and design'],
    ],
    points: [
      'Built the Playwright suite from scratch with the Page Object Model, and extended an existing WebdriverIO suite.',
      'Validated 100+ API requests in Postman and Swagger for authentication, payloads, response codes, error handling and basic security.',
      'Load-tested the login flow with k6 at 1,000 virtual users and found slow responses that were later fixed.',
      'Queried PostgreSQL to confirm that data matched across the UI, APIs and database.',
      'Wrote test plans and test cases from user stories, and ran regression before each release.',
      'Traced failing requests in Chrome DevTools, and tested the mobile app on a real device.',
    ],
  },
  {
    when: 'Dec 2024 to Aug 2025',
    title: 'QA Engineer (Manual Testing)',
    at: 'AsianItinc, Sirajganj, Bangladesh',
    points: [
      'Designed 100+ manual test scenarios for e-commerce and business web applications.',
      'Ran functional, regression, smoke and sanity testing across 20+ releases, contributing to a 25% drop in critical bug reports, as measured by the team manager.',
      'Verified 50+ REST API endpoints in Postman.',
      'Worked with developers to reproduce, investigate and confirm fixes for 80+ defects.',
    ],
  },
  {
    when: 'Aug 2023 to Nov 2024',
    title: 'Lecturer',
    at: 'Jannat Ara Henry Science and Technology College, Sirajganj',
    points: ['Taught programming and web development, and mentored 20+ student projects.', 'Led 10+ workshops on debugging and coding interviews.'],
  },
  {
    when: 'Dec 2021 to May 2023',
    title: 'Instructor',
    at: 'Sirajganj Institute of Textile Engineering and Technology',
    points: ['Led classes and hands-on lab sessions for 100+ students.'],
  },
];

export const skills = [
  ['Test automation', 'Playwright (JavaScript), Page Object Model, fixtures, WebdriverIO, axe-core'],
  ['Manual testing', 'Functional, regression, smoke, sanity, integration, end-to-end, cross-browser, mobile app'],
  ['Test design', 'Test plans, test cases, requirement analysis, bug reporting'],
  ['API testing', 'Postman with JavaScript test scripts, Swagger/OpenAPI, REST APIs'],
  ['Database testing', 'SQL, PostgreSQL, MySQL'],
  ['Performance and security', 'k6 load testing, basic security testing (auth, input validation)'],
  ['Tools', 'Jira, GitHub Actions, Chrome DevTools, Allure Report, Git, GitHub'],
  ['Programming', 'JavaScript, C++'],
  ['Ways of working', 'Agile/Scrum, SDLC, STLC'],
];

export const education = {
  degree: 'B.Sc. in Computer Science and Engineering, 2021',
  school: 'Khwaja Yunus Ali University, Enayetpur, Sirajganj, Bangladesh. CGPA 3.22 out of 4.00.',
};

export const volunteering = {
  title: 'Founded and led Humanity Shines in Bangladesh',
  text: 'A volunteer network of 50+ members behind 100+ blood donations.',
};

export const about = [
  ['Based in', 'Sirajganj, Bangladesh (UTC+6)'],
  ['Now', 'Software QA Engineer at Ideeza, remote'],
  ['Languages', 'Bangla (native), English (working proficiency)'],
];
