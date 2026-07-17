import React, { useRef } from 'react';
import './contact.css';
import { FiMail, FiArrowUpRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const MY_EMAIL = 'vishalpratap906@gmail.com';

const OPTIONS = [
  {
    icon: <FiMail />,
    label: 'Email',
    value: MY_EMAIL,
    action: `https://mail.google.com/mail/?view=cm&fs=1&to=${MY_EMAIL}`,
    cta: 'Email Me',
  },
  {
    icon: <FaWhatsapp />,
    label: 'WhatsApp',
    value: '+91 79835 66675',
    action: 'https://api.whatsapp.com/send?phone=917983566675',
    cta: 'Send a Message',
  },
];

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    const name = form.current.name.value;
    const senderEmail = form.current.email.value;
    const message = form.current.message.value;
    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${MY_EMAIL}&su=${subject}&body=${body}`,
      '_blank'
    );
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__eyebrow">Get in touch</span>
          <h2 className="section__title">Let's <span className="gradient-text">Work Together</span></h2>
          <p className="section__lead">
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__options reveal">
            {OPTIONS.map((o) => (
              <a
                key={o.label}
                href={o.action}
                target="_blank"
                rel="noreferrer"
                className="contact__option glass"
              >
                <span className="contact__option-icon">{o.icon}</span>
                <div className="contact__option-info">
                  <h4>{o.label}</h4>
                  <span>{o.value}</span>
                </div>
                <span className="contact__option-cta">{o.cta} <FiArrowUpRight /></span>
              </a>
            ))}
          </div>

          <form ref={form} onSubmit={sendEmail} className="contact__form glass reveal" style={{ '--reveal-delay': '0.1s' }}>
            <div className="contact__field">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" name="name" placeholder="Your full name" required />
            </div>
            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" name="email" placeholder="you@example.com" required />
            </div>
            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell me about your project…" required />
            </div>
            <button type="submit" className="btn btn--primary contact__submit">
              Send Message <FiArrowUpRight />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
