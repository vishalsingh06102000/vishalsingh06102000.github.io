import React from 'react';
import './experience.css';
import {
  frontend_skills,
  backend_skills,
  database_skills,
  cloud_skills,
  ai_skills,
  growth_skills,
} from './skills';
import { FiMonitor, FiServer, FiDatabase, FiCloud, FiCpu, FiTrendingUp } from 'react-icons/fi';

const LEVEL_PCT = { Experienced: 92, Intermediate: 70, Beginner: 45 };

const GROUPS = [
  { title: 'Frontend', icon: <FiMonitor />, skills: frontend_skills },
  { title: 'Backend', icon: <FiServer />, skills: backend_skills },
  { title: 'Databases & ORM', icon: <FiDatabase />, skills: database_skills },
  { title: 'Cloud & DevOps', icon: <FiCloud />, skills: cloud_skills },
  { title: 'AI Engineering', icon: <FiCpu />, skills: ai_skills },
  { title: 'CMS, SEO & Growth', icon: <FiTrendingUp />, skills: growth_skills },
];

const SkillGroup = ({ title, icon, skills, delay }) => (
  <article className="skills__card glass reveal" style={{ '--reveal-delay': delay }}>
    <header className="skills__card-head">
      <span className="skills__icon">{icon}</span>
      <h3>{title}</h3>
    </header>
    <ul className="skills__list">
      {skills.map((s) => (
        <li key={s.id} className="skills__item">
          <div className="skills__item-top">
            <span className="skills__name">{s.skillName}</span>
            <span className="skills__level">{s.level}</span>
          </div>
          <div className="skills__bar">
            <span style={{ width: `${LEVEL_PCT[s.level] || 60}%` }} />
          </div>
        </li>
      ))}
    </ul>
  </article>
);

const Experience = () => {
  return (
    <section id="skills">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">What I work with</span>
          <h2 className="section__title">Full Stack <span className="gradient-text">Arsenal</span></h2>
          <p className="section__lead">
            Frontend to infrastructure — frameworks, databases, cloud, and AI tooling I ship production systems with.
          </p>
        </div>

        <div className="skills__grid">
          {GROUPS.map((g, i) => (
            <SkillGroup key={g.title} {...g} delay={`${(i % 3) * 0.08}s`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
