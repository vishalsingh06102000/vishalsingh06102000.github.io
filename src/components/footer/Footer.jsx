import React from 'react';
import './footer.css';
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiArrowUp } from 'react-icons/fi';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Work' },
  { id: 'contact', label: 'Contact' },
];

const SOCIALS = [
  { icon: <FiGithub />, url: 'https://github.com/Vishalsingh061', label: 'GitHub' },
  { icon: <FiLinkedin />, url: 'https://www.linkedin.com/in/vishal-singh-3a7399221/', label: 'LinkedIn' },
  { icon: <FiTwitter />, url: 'https://twitter.com/vishalsing65271', label: 'Twitter' },
  { icon: <FiInstagram />, url: 'https://www.instagram.com/vishalsingh_0002/', label: 'Instagram' },
];

const Footer = () => {
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo" onClick={(e) => go(e, 'home')}>
            <span className="footer__logo-mark">VS</span> Vishal Singh
          </a>
          <p>Full Stack Developer — building complete products, from pixel to production.</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)}>{l.label}</a>
          ))}
        </nav>

        <div className="footer__socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <small>© {year} Vishal Singh. All rights reserved.</small>
        <button className="footer__top" onClick={(e) => go(e, 'home')} aria-label="Back to top">
          Back to top <FiArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
