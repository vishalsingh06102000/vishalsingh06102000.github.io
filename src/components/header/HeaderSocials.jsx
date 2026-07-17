import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const SOCIALS = [
  { icon: <FiGithub />, url: 'https://github.com/Vishalsingh061', label: 'GitHub' },
  { icon: <FiLinkedin />, url: 'https://www.linkedin.com/in/vishal-singh-3a7399221/', label: 'LinkedIn' },
  { icon: <FiTwitter />, url: 'https://twitter.com/vishalsing65271', label: 'Twitter' },
];

const HeaderSocials = () => (
  <div className="header__socials">
    <span className="header__socials-line" aria-hidden="true" />
    {SOCIALS.map((s) => (
      <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
        {s.icon}
      </a>
    ))}
  </div>
);

export default HeaderSocials;
