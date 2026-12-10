import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Phone,
  MessageSquare,
  User,
  MapPin,
  Clock
} from 'lucide-react';
import image2Img from '../../image2.png';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Full-Stack Project',
    description: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const topics = [
    'Full-Stack Project',
    'DevOps / Infrastructure',
    'Mobile App (Flutter)',
    'Client Engagement',
    'General Inquiry'
  ];

  const emails = [
    {
      label: 'Personal & Business',
      address: 'ashshandilya4@gmail.com',
      href: 'mailto:ashshandilya4@gmail.com'
    },
    {
      label: 'IIT Guwahati Academic',
      address: 'ayush.r@iitg.ac.in',
      href: 'mailto:ayush.r@iitg.ac.in'
    }
  ];

  const linkedinUrl = "https://www.linkedin.com/in/ayush-ranjan-9928192a9/";
  const githubUrl = "https://github.com/Ash469";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.topic} from ${formData.name}`);
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nTopic: ${formData.topic}\n\nMessage:\n${formData.description}`
    );

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.location.href = `mailto:ashshandilya4@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    }, 600);
  };

  return (
    <div className="pt-[72px] min-h-screen bg-[#0A0D14] text-text-primary relative overflow-x-clip">
      {/* Subtle Top Orbital Curve */}
      <svg
        className="hidden md:block absolute right-0 top-12 w-[360px] h-[220px] pointer-events-none opacity-25"
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
      >
        <path d="M40 0 C140 90, 240 40, 360 150" stroke="#F97316" strokeWidth="1" />
      </svg>

      {/* ── Header ── */}
      <section className="border-b border-white/[0.07] py-14 sm:py-16 bg-gradient-to-b from-[#0E121D] to-[#0A0D14] relative z-10">
        <div className="container-site">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            {/* Header Text */}
            <div className="max-w-xl">
              <span className="section-eyebrow">Let&apos;s Build Together</span>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.025em] leading-[1.03] text-white mb-4">
                Let&apos;s start a conversation{' '}

              </h1>
              <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed">
                Have a project in mind, need infrastructure expertise, or want to collaborate? Send me a message below or reach out directly.
              </p>
            </div>

            {/* Profile Card Beside Header */}
            <div className="bg-[#131722] border border-white/[0.08] rounded-2xl p-5 sm:p-6 relative overflow-hidden max-w-lg shrink-0 w-full lg:w-auto">
              <div className="flex items-center gap-5 mb-5">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-orange-500/50 shrink-0">
                  <img
                    src={image2Img}
                    alt="Ayush Ranjan"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-1">
                    Ayush Ranjan
                  </h3>
                  <p className="font-heading text-sm font-medium text-orange-400 mb-2">
                    Software &amp; Systems Engineer
                  </p>
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-success">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    Available for projects
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-white/[0.07] text-sm text-text-secondary">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>IIT Guwahati, Assam, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>Response time: Usually within 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Contact Content ── */}
      <section className="py-14 sm:py-16 bg-[#0D111A] relative z-10">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            {/* Left Column: Direct Links (5 cols) */}
            <div className="lg:col-span-5 space-y-6">

              {/* Direct Emails */}
              <div className="bg-[#131722] border border-white/[0.08] rounded-2xl p-6 sm:p-7">
                <h4 className="font-heading text-base font-bold text-white mb-5 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-orange-400" /> Direct Emails
                </h4>
                <div className="space-y-3.5">
                  {emails.map((item, idx) => (
                    <a
                      key={idx}
                      href={item.href}
                      className="block p-4 bg-[#0A0D14]/80 border border-white/[0.08] rounded-xl hover:border-orange-500/50 hover:translate-x-1 transition-all duration-200"
                    >
                      <div className="font-mono text-[11px] text-text-muted uppercase tracking-wider mb-1">
                        {item.label}
                      </div>
                      <div className="font-body text-sm sm:text-base font-semibold text-orange-400 break-all">
                        {item.address}
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Professional Networks */}
              <div className="bg-[#131722] border border-white/[0.08] rounded-2xl p-6 sm:p-7">
                <h4 className="font-heading text-base font-bold text-white mb-5">
                  Professional Networks
                </h4>
                <div className="grid grid-cols-2 gap-3.5">
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 p-3.5 bg-[#0A66C2]/10 border border-[#0A66C2]/30 rounded-xl text-[#60A5FA] font-heading text-sm font-semibold hover:-translate-y-0.5 transition-transform"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 p-3.5 bg-white/[0.04] border border-white/10 hover:border-orange-500/40 rounded-xl text-white font-heading text-sm font-semibold hover:-translate-y-0.5 transition-transform"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Contact Form (7 cols) */}
            <div className="lg:col-span-7 bg-[#131722] border border-white/[0.08] rounded-2xl p-7 sm:p-9">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-white mb-3">
                    Message Prepared &amp; Sent!
                  </h3>
                  <p className="font-body text-base text-text-secondary max-w-md mx-auto mb-8 leading-relaxed">
                    Thank you, <strong className="text-white">{formData.name}</strong>. Your email draft has been generated. I will review your message regarding <em className="text-orange-400">&quot;{formData.topic}&quot;</em> promptly.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', topic: 'Full-Stack Project', description: '' }); }}
                    className="px-6 py-3 rounded-lg bg-white/[0.05] border border-white/15 text-white font-mono text-xs font-semibold hover:border-orange-500/50 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-1.5">
                      Send Me a Message
                    </h3>
                    <p className="font-body text-sm text-text-secondary">
                      Fill in your details below and it will draft and send an email directly to me.
                    </p>
                  </div>

                  {/* Name & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] text-text-muted uppercase tracking-widest mb-2">
                        Your Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full py-3 pl-11 pr-4 bg-[#0A0D14]/80 border border-white/10 rounded-lg text-white font-body text-sm focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] text-text-muted uppercase tracking-widest mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full py-3 pl-11 pr-4 bg-[#0A0D14]/80 border border-white/10 rounded-lg text-white font-body text-sm focus:border-orange-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-mono text-[11px] text-text-muted uppercase tracking-widest mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full py-3 pl-11 pr-4 bg-[#0A0D14]/80 border border-white/10 rounded-lg text-white font-body text-sm focus:border-orange-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block font-mono text-[11px] text-text-muted uppercase tracking-widest mb-2">
                      Project Details / Description *
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 absolute left-4 top-3.5 text-text-muted" />
                      <textarea
                        name="description"
                        required
                        rows={5}
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Tell me about your project, scope, timelines, or questions..."
                        className="w-full py-3 pl-11 pr-4 bg-[#0A0D14]/80 border border-white/10 rounded-lg text-white font-body text-sm focus:border-orange-500 focus:outline-none transition-colors resize-y"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 text-[#0A0D14] rounded-lg font-heading text-sm font-bold tracking-wide flex items-center justify-center gap-2.5 shadow-[0_8px_24px_rgba(249,115,22,0.28)] hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {loading ? 'Preparing Email...' : (
                      <>
                        Send Message <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
