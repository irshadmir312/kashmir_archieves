'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/hero2.jpg')" }}>
        <h1>Contact Us</h1>
      </div>

      <div className="contact-page">
        <div className="contact-info">
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--ink)', marginBottom: '12px' }}>
              Get in Touch
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--ink-muted)' }}>
              Whether you have a question, a submission, or feedback — we&apos;d love to hear from
              you. Use the form to send us a message, or reach out through any of the channels
              below.
            </p>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">✉️</div>
            <div>
              <div className="contact-info-label">Email</div>
              <div className="contact-info-value">contact@kashmirarchive.com</div>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">📮</div>
            <div>
              <div className="contact-info-label">Submissions</div>
              <div className="contact-info-value">submit@kashmirarchive.com</div>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">📍</div>
            <div>
              <div className="contact-info-label">Location</div>
              <div className="contact-info-value">
                Hosted outside Indian jurisdiction for preservation independence.
              </div>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">⏱️</div>
            <div>
              <div className="contact-info-label">Response Time</div>
              <div className="contact-info-value">
                We typically respond within 48–72 hours.
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form">
          {submitted ? (
            <div className="contact-success">
              <div className="contact-success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>
                Thank you for reaching out. We&apos;ve received your message and will get back to
                you soon.
              </p>
              <button
                className="form-submit"
                style={{ marginTop: 24 }}
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', email: '', subject: '', message: '' });
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3>Send a Message</h3>
              <div className="form-group">
                <label className="form-label" htmlFor="name">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  className="form-input"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  className="form-input"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  className="form-input"
                  type="text"
                  placeholder="What is this about?"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Write your message here…"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="form-submit">
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
