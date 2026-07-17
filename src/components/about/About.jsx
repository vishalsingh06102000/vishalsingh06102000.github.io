import React from 'react';
import './about.css';
import useCountUp from '../../hooks/useCountUp';
import { FiArrowUpRight, FiAward } from 'react-icons/fi';

const TECH = [
  'Next.js', 'React.js', 'SvelteKit', 'TypeScript', 'Node.js', 'Fastify',
  'Express.js', 'PostgreSQL', 'Prisma', 'Redis', 'Supabase', 'MongoDB',
  'AWS', 'Cloudflare', 'Storyblok', 'GenAI', 'SEO / AEO / GEO',
];

const EXPERIENCE = [
  {
    date: 'May 2026 — Present',
    company: 'CometChat',
    role: 'Full Stack Developer',
    note: 'SvelteKit web platform, Agentic AI skills & SEO/AEO/GEO engineering',
    current: true,
  },
  {
    date: 'Jan 2026 — Apr 2026',
    company: 'Sofueled Media Pvt Ltd',
    role: 'Full Stack Developer',
    note: 'Built Startup Goa & RentGoa end-to-end — Next.js, Fastify, PostgreSQL, Redis',
    current: false,
  },
  {
    date: 'Nov 2025 — Jan 2026',
    company: 'Softwiz Infotech Pvt Ltd',
    role: 'React.js Developer',
    note: 'Elev8 Performance coaching platform — handled completely',
    current: false,
  },
  {
    date: 'Apr 2023 — Nov 2025',
    company: 'Techgeering Solutions Pvt Ltd',
    role: 'React.js Developer',
    note: 'React, Redux & MERN product development',
    current: false,
  },
];

const CERTS = [
  'Meta — Introduction to Frontend Development',
  'Meta — Programming with JavaScript',
];

const Stat = ({ target, suffix, label }) => {
  const [ref, value] = useCountUp(target);
  return (
    <div className="about__stat" ref={ref}>
      <strong>{value}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
};

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">Get to know</span>
          <h2 className="section__title">About <span className="gradient-text">Me</span></h2>
        </div>

        <div className="about__grid">
          {/* Bio */}
          <div className="about__bio reveal">
            <p>
              I'm a <strong>Full Stack Developer</strong> with 3+ years of experience
              shipping complete products — from pixel to production. I build frontends
              with <strong>Next.js, React and SvelteKit</strong>, power them with{' '}
              <strong>Node.js, Fastify and Express</strong> APIs over{' '}
              <strong>PostgreSQL, Prisma, Redis and MongoDB</strong>, and run them on{' '}
              <strong>AWS, Cloudflare and self-managed VPS</strong> infrastructure.
            </p>
            <p>
              Lately I work at the edge of <strong>Agentic AI and GenAI</strong> —
              building AI-powered skills and workflows — and engineer for the new
              search era with <strong>SEO, AEO and GEO</strong>. I've handled entire
              platforms solo: architecture, data models, payments, background workers,
              media pipelines, and deployment. <strong>Let's build something amazing.</strong>
            </p>

            <div className="about__tech">
              {TECH.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>

            <div className="about__stats">
              <Stat target={3} suffix="+" label="Years Experience" />
              <Stat target={20} suffix="+" label="Projects Shipped" />
              <Stat target={4} suffix="" label="Companies" />
            </div>

            <a href="#contact" className="btn btn--primary about__cta">
              Let's Talk <FiArrowUpRight />
            </a>
          </div>

          {/* Experience + certs */}
          <div className="about__side">
            <div className="about__panel glass reveal" style={{ '--reveal-delay': '0.1s' }}>
              <h3 className="about__panel-title">Experience</h3>
              <ol className="about__timeline">
                {EXPERIENCE.map((e) => (
                  <li key={e.company} className="about__tl-item">
                    <span className={`about__tl-dot ${e.current ? 'is-current' : ''}`} />
                    <span className="about__tl-date">{e.date}</span>
                    <h4 className="about__tl-company">{e.company}</h4>
                    <span className="about__tl-role">{e.role}</span>
                    <p className="about__tl-note">{e.note}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="about__panel glass reveal" style={{ '--reveal-delay': '0.2s' }}>
              <h3 className="about__panel-title">Certifications</h3>
              <ul className="about__certs">
                {CERTS.map((c) => (
                  <li key={c}><FiAward /> {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
