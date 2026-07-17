import React, { useState, useEffect } from 'react';
import './header.css';
import CTA from './CTA';
import HeaderSocials from './HeaderSocials';
import TechMarquee from '../ui/TechMarquee';
import img from '../../assets/Minebg.png';
import { FiArrowDown } from 'react-icons/fi';

const ROLES = [
  'Full Stack Developer',
  'Next.js & React Engineer',
  'SvelteKit Developer',
  'GenAI & Agentic AI Builder',
  'SEO · AEO · GEO Specialist',
];

/* Lightweight typewriter for the role line */
const useTypewriter = (words) => {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return;
    }
    const current = words[i % words.length];
    const speed = deleting ? 40 : 85;
    const timeout = setTimeout(() => {
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1);
      setText(next);
      if (!deleting && next === current) setTimeout(() => setDeleting(true), 1500);
      else if (deleting && next === '') {
        setDeleting(false);
        setI((v) => v + 1);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, i, words]);

  return text;
};

const STATS = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Shipped' },
  { value: '3', label: 'Live Platforms' },
];

const Header = () => {
  const role = useTypewriter(ROLES);

  return (
    <header id="home" className="header">
      <div className="container header__container">
        <div className="header__content">
          <span className="header__badge">
            <span className="header__badge-dot" /> Full Stack Developer @ CometChat
          </span>

          <p className="header__greeting">Hello, I'm</p>
          <h1 className="header__name">
            Vishal <span className="gradient-text">Singh</span>
          </h1>

          <h2 className="header__role">
            <span className="header__role-prefix">&lt;</span>
            {role}
            <span className="header__caret" aria-hidden="true">|</span>
            <span className="header__role-prefix">/&gt;</span>
          </h2>

          <p className="header__tagline">
            I design, build, and ship complete products — Next.js, SvelteKit & React
            frontends, Node/Fastify APIs, PostgreSQL & Redis data layers, deployed on
            AWS and Cloudflare, with GenAI and search (SEO/AEO/GEO) baked in.
          </p>

          <CTA />
          <HeaderSocials />
        </div>

        <div className="header__visual">
          <div className="header__glow" aria-hidden="true" />
          <div className="header__ring" aria-hidden="true" />
          <div className="header__photo">
            <img src={img} alt="Vishal Singh" loading="eager" />
          </div>
          <div className="header__chip header__chip--1">Next.js</div>
          <div className="header__chip header__chip--2">SvelteKit</div>
          <div className="header__chip header__chip--3">AWS</div>
          <div className="header__chip header__chip--4">GenAI</div>

          <div className="header__stats glass">
            {STATS.map((s) => (
              <div key={s.label} className="header__stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#about" className="header__scroll" aria-label="Scroll to about">
        <FiArrowDown />
        <span>Scroll</span>
      </a>

      <div className="header__marquee">
        <TechMarquee />
      </div>
    </header>
  );
};

export default Header;
