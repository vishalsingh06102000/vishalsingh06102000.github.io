import React from 'react';
import './marquee.css';

const TECHS = [
  'Next.js', 'React.js', 'SvelteKit', 'TypeScript', 'Node.js', 'Fastify',
  'Express.js', 'PostgreSQL', 'Prisma ORM', 'MongoDB', 'Redis', 'Supabase',
  'AWS', 'Cloudflare', 'Storyblok', 'Tailwind CSS', 'Agentic AI', 'GenAI',
  'SEO', 'AEO', 'GEO', 'Nginx', 'BullMQ', 'CI/CD',
];

const Row = () => (
  <ul className="marquee__row" aria-hidden="true">
    {TECHS.map((t) => (
      <li key={t}>
        <span className="marquee__dot" />
        {t}
      </li>
    ))}
  </ul>
);

/* Infinite tech ticker — pure CSS animation, pauses on hover */
const TechMarquee = () => (
  <div className="marquee" role="marquee" aria-label={`Technologies: ${TECHS.join(', ')}`}>
    <div className="marquee__track">
      <Row />
      <Row />
    </div>
  </div>
);

export default TechMarquee;
