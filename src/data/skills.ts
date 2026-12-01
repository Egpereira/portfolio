/**
 * Every skill name the master record may use, spelled once. Recruiter tools and
 * the ai-era-job-kit match skills by text, so "React" and "React.js" would count
 * as two weaker skills.
 */
export const skills = [
	"Agile",
	"Angular",
	"Apollo",
	"axe-core",
	"Biome",
	"Bun",
	"Challenge-Based Learning",
	"Contentful",
	"Docker",
	"ESLint",
	"Express",
	"GraphQL",
	"HTML",
	"Husky",
	"iOS",
	"JavaScript",
	"Jest",
	"Next.js",
	"Node.js",
	"Nx",
	"Objective-C",
	"Playwright",
	"Prettier",
	"React",
	"React Aria Components",
	"React Testing Library",
	"Redux",
	"RxJS",
	"SCSS",
	"Server-side rendering",
	"Storybook",
	"Swift",
	"Tailwind CSS",
	"TanStack Form",
	"Turborepo",
	"tvOS",
	"TypeScript",
	"Vitest",
	"watchOS",
	"Zod",
] as const;

export type Skill = (typeof skills)[number];
