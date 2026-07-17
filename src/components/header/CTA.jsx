import React from 'react';
import { FiDownload, FiArrowUpRight } from 'react-icons/fi';
import Magnetic from '../ui/Magnetic';

const CTA = () => (
  <div className="cta">
    <Magnetic>
      <a
        href={`${process.env.PUBLIC_URL}/resume.html`}
        target="_blank"
        rel="noreferrer"
        className="btn"
      >
        <FiDownload /> View Resume
      </a>
    </Magnetic>
    <Magnetic>
      <a href="#portfolio" className="btn btn--primary">
        View My Work <FiArrowUpRight />
      </a>
    </Magnetic>
  </div>
);

export default CTA;
