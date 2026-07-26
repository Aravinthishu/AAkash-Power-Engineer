'use client';

import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';

const inquiryTypes = [
  'Turnkey Solar Project (DCR/Non-DCR)',
  'Hybrid BESS & Solar Inverters',
  'O&M Services',
  'Active Power Filter (APF) / ASVG',
  'HT VCB / HT RMU / Switchgear (ACB, MCCB)',
  'Hermetically Shielded / Isolation Transformers',
  'Power Quality & Energy Audit',
];

interface FormState {
  fullName: string;
  phone: string;
  company: string;
  email: string;
  inquiryType: string;
  message: string;
}

const initialForm: FormState = {
  fullName: '',
  phone: '',
  company: '',
  email: '',
  inquiryType: '',
  message: '',
};

const fieldVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

// 🔑 Get this from https://web3forms.com — free, no signup wall, just enter your email
const WEB3FORMS_ACCESS_KEY = 'f9de1a6c-1614-4ecf-ab75-e34887497b8a';

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Engineering Inquiry — ${form.inquiryType || 'General'}`,
          from_name: form.fullName,
          full_name: form.fullName,
          phone: form.phone,
          company: form.company,
          email: form.email,
          inquiry_type: form.inquiryType,
          message: form.message,
        }),
      });

      const result = await res.json();

      if (result.success) {
        setSubmitted(true);
      } else {
        setError('Something went wrong. Please try again or contact us directly.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-12 text-center space-y-6 flex flex-col items-center justify-center min-h-[400px]"
        style={{ background: '#FFFFFF', border: '1px solid #E5E0D6' }}
      >
        <div
          className="w-14 h-14 flex items-center justify-center mx-auto"
          style={{ background: 'rgba(22,163,74,0.1)', border: '1px solid rgba(22,163,74,0.2)' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-black text-foreground tracking-tight mb-2" style={{ letterSpacing: '-0.03em' }}>Request Submitted!</h3>
          <p className="text-[#7A7368] text-sm leading-relaxed max-w-sm mx-auto">
            Thank you for contacting Aakash Power Engineering. Our engineering team will review your inquiry and respond within 24 hours on business days.
          </p>
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm(initialForm);
          }}
          className="btn-outline"
          style={{ padding: '10px 24px', fontSize: '11px' }}
        >
          Submit Another Inquiry
        </button>
      </motion.div>
    );
  }

  const inputClass =
    'w-full bg-[#FAFAF8] border border-[#E5E0D6] text-foreground text-sm placeholder-[#9A9184] focus:outline-none focus:border-[#E8720A] transition-colors duration-200 px-4 py-3 font-medium disabled:opacity-60';

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid #E5E0D6' }} className="p-8 lg:p-10 relative">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, #E8720A, transparent)' }} />

      <div className="mb-8">
        <p className="label-mono text-[#E8720A] mb-2" style={{ fontSize: '9px' }}>Engineering Inquiry Form</p>
        <h2 className="text-2xl font-black text-foreground tracking-tight" style={{ letterSpacing: '-0.03em' }}>Submit Your Request</h2>
        <p className="text-[#7A7368] text-sm mt-1">All fields marked are required. We respond within 24 hours.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Row 1: Name + Phone */}
        <div className="grid sm:grid-cols-2 gap-4">
          <motion.div custom={0} variants={fieldVariants} initial="hidden" animate="visible">
            <label className="label-mono text-[#7A7368] block mb-2" style={{ fontSize: '8px' }}>Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Rajesh Kumar"
              required
              disabled={submitting}
              className={inputClass}
            />
          </motion.div>
          <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="visible">
            <label className="label-mono text-[#7A7368] block mb-2" style={{ fontSize: '8px' }}>Phone / WhatsApp *</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              required
              disabled={submitting}
              className={inputClass}
            />
          </motion.div>
        </div>

        {/* Row 2: Company + Email */}
        <div className="grid sm:grid-cols-2 gap-4">
          <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="visible">
            <label className="label-mono text-[#7A7368] block mb-2" style={{ fontSize: '8px' }}>Company / Organization *</label>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Industrial Pvt. Ltd."
              required
              disabled={submitting}
              className={inputClass}
            />
          </motion.div>
          <motion.div custom={3} variants={fieldVariants} initial="hidden" animate="visible">
            <label className="label-mono text-[#7A7368] block mb-2" style={{ fontSize: '8px' }}>Email Address *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="engineer@company.com"
              required
              disabled={submitting}
              className={inputClass}
            />
          </motion.div>
        </div>

        {/* Inquiry Type */}
        <motion.div custom={4} variants={fieldVariants} initial="hidden" animate="visible">
          <label className="label-mono text-[#7A7368] block mb-2" style={{ fontSize: '8px' }}>Inquiry Type *</label>
          <select
            name="inquiryType"
            value={form.inquiryType}
            onChange={handleChange}
            required
            disabled={submitting}
            className={inputClass}
            style={{ appearance: 'none' }}
          >
            <option value="" disabled>Select inquiry type...</option>
            {inquiryTypes.map((t) => (
              <option key={t} value={t} style={{ background: '#FFFFFF', color: '#1A1A1A' }}>{t}</option>
            ))}
          </select>
        </motion.div>

        {/* Message */}
        <motion.div custom={5} variants={fieldVariants} initial="hidden" animate="visible">
          <label className="label-mono text-[#7A7368] block mb-2" style={{ fontSize: '8px' }}>Site / Project Details or Message *</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Describe your site requirements, load details, project scope, or any specific technical questions..."
            required
            rows={5}
            disabled={submitting}
            className={inputClass}
            style={{ resize: 'vertical' }}
          />
        </motion.div>

        {/* Error message */}
        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-center"
            style={{ color: '#DC2626' }}
          >
            {error}
          </motion.p>
        )}

        {/* Submit */}
        <motion.div custom={6} variants={fieldVariants} initial="hidden" animate="visible">
          <button
            type="submit"
            disabled={submitting}
            className="btn-secondary w-full justify-center disabled:opacity-70"
            style={{ fontSize: '12px', padding: '15px 32px' }}
          >
            {submitting ? 'Submitting...' : 'Submit Engineering Request →'}
          </button>
          <p className="label-mono text-[#9A9184] text-center mt-3" style={{ fontSize: '8px' }}>
            Mon–Sat 9:00 AM – 6:30 PM IST · Cert No: INQ/AN-18854/125905/0225
          </p>
        </motion.div>
      </form>
    </div>
  );
}