import {
  FaArrowsSpin, FaChartPie, FaClipboardCheck, FaCode, FaDatabase, FaGaugeHigh, FaHandPointer,
  FaMasksTheater, FaPlug, FaRobot, FaScrewdriverWrench, FaUniversalAccess,
} from 'react-icons/fa6';
import {
  SiCplusplus, SiGit, SiGithub, SiGithubactions, SiGooglechrome, SiJavascript, SiJira, SiK6, SiMysql,
  SiPostgresql, SiPostman, SiSwagger, SiWebdriverio,
} from 'react-icons/si';
import { skills } from '@/lib/profile.js';

// One icon for each group. A new group without one still works.
const GROUP_ICONS = {
  'Test automation': FaRobot,
  'Manual testing': FaHandPointer,
  'Test design': FaClipboardCheck,
  'API testing': FaPlug,
  'Database testing': FaDatabase,
  'Performance and security': FaGaugeHigh,
  Tools: FaScrewdriverWrench,
  Programming: FaCode,
  Methodologies: FaArrowsSpin,
};

// An icon for each tool, found by how the skill's name starts. "GitHub Actions" and "GitHub" come before "Git".
const TOOL_ICONS = [
  ['Playwright', FaMasksTheater], ['WebdriverIO', SiWebdriverio], ['axe-core', FaUniversalAccess],
  ['Postman', SiPostman], ['Swagger', SiSwagger], ['PostgreSQL', SiPostgresql], ['MySQL', SiMysql], ['k6', SiK6],
  ['Jira', SiJira], ['GitHub Actions', SiGithubactions], ['GitHub', SiGithub], ['Git', SiGit],
  ['Chrome DevTools', SiGooglechrome], ['Allure', FaChartPie], ['JavaScript', SiJavascript], ['C++', SiCplusplus],
];

export default function Skills() {
  return (
    // The 1px gaps show the background, which draws the lines between the cells
    <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {skills.map(([name, items]) => {
        const GroupIcon = GROUP_ICONS[name];
        return (
          <div key={name} className="group bg-sheet p-6 sm:last:odd:col-span-2 lg:last:odd:col-span-1">
            <dt className="h3 flex items-center gap-3">
              {GroupIcon && (
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-paper transition-colors group-hover:bg-ink group-hover:text-paper">
                  <GroupIcon aria-hidden="true" className="size-[18px]" />
                </span>
              )}
              {name}
            </dt>
            <dd className="mt-5">
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => {
                  const ToolIcon = TOOL_ICONS.find(([start]) => item.startsWith(start))?.[1];
                  return (
                    <li key={item} className="inline-flex items-center gap-2 rounded-md border border-line px-2.5 py-1 text-[15px] leading-[1.4]">
                      {ToolIcon && <ToolIcon aria-hidden="true" className="size-4 shrink-0" />}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
