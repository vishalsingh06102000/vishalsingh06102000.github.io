import React, { useState, useRef } from 'react';
import './portfolio.css';
import { projects_list, categories } from './projects';
import FeaturedWork from './FeaturedWork';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

/* Subtle 3D tilt following the cursor */
const TiltCard = ({ children }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg) translateY(-6px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <article ref={ref} className="portfolio__card glass" onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </article>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const visible =
    filter === 'All' ? projects_list : projects_list.filter((p) => p.category === filter);

  return (
    <section id="portfolio">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">Flagship work</span>
          <h2 className="section__title">Production <span className="gradient-text">Platforms</span></h2>
          <p className="section__lead">
            Full-stack products I've handled completely — architecture, code, infrastructure, and deployment.
          </p>
        </div>

        <FeaturedWork />

        <div className="section__head reveal portfolio__grid-head">
          <span className="section__eyebrow">More of my work</span>
          <h2 className="section__title">All <span className="gradient-text">Projects</span></h2>
        </div>

        <div className="portfolio__filters reveal" role="tablist">
          {categories.map((c) => (
            <button
              key={c}
              className={`portfolio__filter ${filter === c ? 'is-active' : ''}`}
              onClick={() => setFilter(c)}
              role="tab"
              aria-selected={filter === c}
            >
              {c}
              <span className="portfolio__filter-count">
                {c === 'All' ? projects_list.length : projects_list.filter((p) => p.category === c).length}
              </span>
            </button>
          ))}
        </div>

        <div className="portfolio__grid">
          {visible.map((p, i) => (
            <div
              className="portfolio__cell"
              key={`${filter}-${p.id}`}
              style={{ animationDelay: `${Math.min(i * 0.06, 0.5)}s` }}
            >
              <TiltCard>
                <div className="portfolio__media">
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <span className="portfolio__tag">{p.category}</span>
                  <div className="portfolio__overlay">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} source`}>
                        <FiGithub />
                      </a>
                    )}
                    <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`}>
                      <FiExternalLink />
                    </a>
                  </div>
                </div>
                <div className="portfolio__body">
                  <h3>{p.title}</h3>
                  <div className="portfolio__stack">
                    {p.techstack.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="portfolio__links">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
                        <FiGithub /> Code
                      </a>
                    )}
                    <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn--primary">
                      Live Site <FiExternalLink />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
