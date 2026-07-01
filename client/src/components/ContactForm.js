import React, { useState } from 'react';
import axios from 'axios';
import './ContactForm.css';

const COUNTRIES = ['United Kingdom','United States','Germany','France','India','Nepal','Australia','Canada','China','Japan','Brazil','South Africa','Other'];

const initialState = { firstName:'', lastName:'', email:'', phone:'', companyName:'', country:'', jobTitle:'', jobDetails:'' };

function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required.';
    if (!form.lastName.trim()) e.lastName = 'Last name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.companyName.trim()) e.companyName = 'Company name is required.';
    if (!form.country) e.country = 'Please select a country.';
    if (!form.jobTitle.trim()) e.jobTitle = 'Job title is required.';
    if (!form.jobDetails.trim()) e.jobDetails = 'Please describe your requirements.';
    return e;
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    setServerError('');
    try {
      await axios.post('/api/inquiries', form);
      setSuccess(true);
      setForm(initialState);
      setTimeout(() => setSuccess(false), 6000);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrap">
        <div className="contact-info">
          <div className="section-label">Get in Touch</div>
          <h2 className="section-title">Tell Us About Your Project</h2>
          <p>No account needed. Fill in the form and one of our team will be in touch within one business day.</p>
          <div className="contact-details">
            <div className="contact-detail"><span>📍</span><span>AI-Solutions HQ, Sunderland, SR1 3SD, United Kingdom</span></div>
            <div className="contact-detail"><span>📧</span><span>hello@ai-solutions.co.uk</span></div>
            <div className="contact-detail"><span>📞</span><span>+44 191 000 0000</span></div>
            <div className="contact-detail"><span>🕒</span><span>Monday – Friday, 9am – 6pm GMT</span></div>
          </div>
        </div>

        <div className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Gaurav" />
              {errors.firstName && <span className="field-error">{errors.firstName}</span>}
            </div>
            <div className="form-group">
              <label>Last Name *</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Sah" />
              {errors.lastName && <span className="field-error">{errors.lastName}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="gaurav@company.com" />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+44 7700 000000" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Company Name *</label>
              <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="Your Company Ltd" />
              {errors.companyName && <span className="field-error">{errors.companyName}</span>}
            </div>
            <div className="form-group">
              <label>Country *</label>
              <select name="country" value={form.country} onChange={handleChange}>
                <option value="">Select country...</option>
                {COUNTRIES.map(c => <option key={c}>{c}</option>)}
              </select>
              {errors.country && <span className="field-error">{errors.country}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Job Title *</label>
            <input name="jobTitle" value={form.jobTitle} onChange={handleChange} placeholder="e.g. Head of Digital" />
            {errors.jobTitle && <span className="field-error">{errors.jobTitle}</span>}
          </div>

          <div className="form-group">
            <label>Job Details / Requirements *</label>
            <textarea name="jobDetails" value={form.jobDetails} onChange={handleChange} placeholder="Describe your project, challenge, or what you'd like to explore with us..." />
            {errors.jobDetails && <span className="field-error">{errors.jobDetails}</span>}
          </div>

          {serverError && <div className="server-error">⚠️ {serverError}</div>}
          {success && <div className="form-success">✅ Thank you! Your enquiry has been submitted. We'll be in touch shortly.</div>}

          <button className="form-submit btn-primary" onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Sending...' : 'Send Enquiry →'}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
