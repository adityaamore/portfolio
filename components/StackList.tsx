import {
  siClaude, siCplusplus, siGit, siGithub, siIntellijidea, siJavascript, siLucide, siModelcontextprotocol,
  siNextdotjs, siNodedotjs, siOpenjdk, siOxc, siPostgresql, siReact, siSpringboot, siTailwindcss,
  siTypescript, siVercel, siVite, type SimpleIcon,
} from 'simple-icons';

type Logo = { path: string; color: string };

const brand = (icon: SimpleIcon, color = `#${icon.hex}`): Logo => ({ path: icon.path, color });

// Some brand colors are too pale for the off-white page, so they are deepened here.
const logos: Record<string, Logo> = {
  'Java (Core Java & DSA)': brand(siOpenjdk, '#e76f00'),
  TypeScript: brand(siTypescript),
  JavaScript: brand(siJavascript, '#d4a900'),
  SQL: brand(siPostgresql, '#336791'),
  'C++': brand(siCplusplus),
  React: brand(siReact, '#1f9fc4'),
  'React 19': brand(siReact, '#1f9fc4'),
  Vite: brand(siVite),
  'Tailwind CSS': brand(siTailwindcss),
  'Spring Boot': brand(siSpringboot),
  'Next.js': brand(siNextdotjs),
  'Node.js': brand(siNodedotjs),
  Git: brand(siGit),
  GitHub: brand(siGithub),
  'GitHub CLI': brand(siGithub),
  'IntelliJ IDEA': brand(siIntellijidea),
  'Claude Code': brand(siClaude),
  'MCP servers': brand(siModelcontextprotocol),
  'Lucide React': brand(siLucide),
  oxlint: brand(siOxc, '#0f9d99'),
  Vercel: brand(siVercel),
};

export default function StackList({ items }: { items: readonly string[] }) {
  // Groups with no logos at all, such as areas of interest, read better as a sentence.
  if (!items.some((item) => logos[item])) return <span className="stack-text">{items.join(', ')}</span>;

  return (
    <span className="stack-list">
      {items.map((item) => {
        const logo = logos[item];
        return (
          <span className="stack-item" key={item}>
            {logo ? (
              <svg className="stack-logo" width="18" height="18" viewBox="0 0 24 24" fill={logo.color} aria-hidden="true">
                <path d={logo.path} />
              </svg>
            ) : (
              <span className="stack-logo stack-letter" aria-hidden="true">{item[0]}</span>
            )}
            {item}
          </span>
        );
      })}
    </span>
  );
}
