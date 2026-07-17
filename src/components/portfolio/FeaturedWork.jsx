import React, { useRef } from 'react';
import './featured.css';
import { featured_projects } from './projects';
import { FiExternalLink, FiCheckCircle, FiZap } from 'react-icons/fi';

/* Card with a radial spotlight + gradient border that tracks the cursor */
const SpotlightCard = ({ children, className = '' }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <article ref={ref} className={`featured__card ${className}`} onMouseMove={onMove}>
      {children}
    </article>
  );
};

const FeaturedWork = () => (
  <div className="featured">
    {featured_projects.map((p, i) => (
      <div className="reveal" key={p.id} style={{ '--reveal-delay': '0.05s' }}>
        <SpotlightCard className={i % 2 === 1 ? 'featured__card--flip' : ''}>
          <a
            className="featured__media"
            href={p.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${p.title}`}
          >
            <img src={p.image} alt={`${p.title} — live site`} loading="lazy" />
            <span className="featured__visit">
              Visit live <FiExternalLink />
            </span>
          </a>

          <div className="featured__body">
            <span className="featured__kicker">
              <FiZap /> {p.kicker}
            </span>
            <h3 className="featured__title">{p.title}</h3>
            <span className="featured__role">{p.role}</span>
            <p className="featured__desc">{p.description}</p>

            <ul className="featured__highlights">
              {p.highlights.map((h) => (
                <li key={h}>
                  <FiCheckCircle /> {h}
                </li>
              ))}
            </ul>

            <div className="featured__stack">
              {p.techstack.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>

            <a href={p.url} target="_blank" rel="noreferrer" className="btn btn--primary featured__cta">
              Explore {p.title} <FiExternalLink />
            </a>
          </div>
        </SpotlightCard>
      </div>
    ))}
  </div>
);

export default FeaturedWork;
