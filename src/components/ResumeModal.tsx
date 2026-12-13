import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X, Mail, Phone, Globe } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/resumeData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  // const handlePrint = () => {
  //   window.print();
  // };

  
const handlePrint = () => {
  // Open window immediately from button click
  const printWindow = window.open('', '_blank');

  if (!printWindow) {
    alert('Please allow pop-ups to print your CV.');
    return;
  }

  // Safely format data before inserting into HTML
  const escapeHtml = (value: unknown): string => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return String(value ?? '').replace(
      /[&<>"']/g,
      (char) => entities[char]
    );
  };

  // Generate skills directly from resumeData.ts
  const skillsHTML = SKILL_CATEGORIES.map(
    (category) => `
      <div class="skill-row">
        <strong>${escapeHtml(category.title)}:</strong>
        <span>${category.items.map(escapeHtml).join(', ')}</span>
      </div>
    `
  ).join('');

  // Generate experience directly from resumeData.ts
  const experienceHTML = EXPERIENCES.map(
    (exp) => `
      <article class="entry">
        <div class="entry-heading">
          <div>
            <h3>${escapeHtml(exp.role)}</h3>
            <div class="company">${escapeHtml(exp.company)}</div>
          </div>
          <span class="period">${escapeHtml(exp.period)}</span>
        </div>

        <p class="summary">${escapeHtml(exp.summary)}</p>

        <ul>
          ${exp.highlights.map(
            (item) => `<li>${escapeHtml(item)}</li>`
          ).join('')}
        </ul>

        <div class="stack">
          <strong>Technologies:</strong>
          ${exp.stack.map(escapeHtml).join(' · ')}
        </div>
      </article>
    `
  ).join('');

  // Generate projects directly from resumeData.ts
  const projectsHTML = PROJECTS.map(
    (project) => `
      <article class="entry">
        <div class="entry-heading">
          <div>
            <h3>${escapeHtml(project.title)}</h3>
            <div class="company">${escapeHtml(project.company)}</div>
          </div>
          <span class="period">${escapeHtml(project.period)}</span>
        </div>

        <p class="summary">${escapeHtml(project.tagline)}</p>

        <div class="stack">
          <strong>Tech Stack:</strong>
          ${project.stack.map(escapeHtml).join(' · ')}
        </div>

        <ul>
          ${project.bullets.map(
            (item) => `<li>${escapeHtml(item)}</li>`
          ).join('')}
        </ul>
      </article>
    `
  ).join('');

  // Generate education
  const educationHTML = EDUCATION.map(
    (edu) => `
      <article class="education-entry">
        <div class="entry-heading">
          <div>
            <h3>${escapeHtml(edu.degree)}</h3>
            <div class="company">
              ${escapeHtml(edu.institution)} ·
              ${escapeHtml(edu.location)}
            </div>
          </div>
          <span class="period">${escapeHtml(edu.period)}</span>
        </div>

        <div class="stack">
          ${edu.focus.map(escapeHtml).join(' · ')}
        </div>
      </article>
    `
  ).join('');

  const socialsHTML = PROFILE.socials.map(
    (social) => `
      <a href="${escapeHtml(social.href)}">
        ${escapeHtml(social.label)}
      </a>
    `
  ).join(' · ');

  // Complete standalone CV document
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      <title>${escapeHtml(PROFILE.name)} - Professional CV</title>

      <style>
        @page {
          size: A4;
          margin: 14mm 15mm;
        }

        * {
          box-sizing: border-box;
        }

        html, body {
          margin: 0;
          padding: 0;
          background: #ffffff;
          color: #29221d;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 10pt;
          line-height: 1.5;
        }

        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .cv {
          width: 100%;
          max-width: 180mm;
          margin: 0 auto;
        }

        .header {
          border-bottom: 2px solid #35271e;
          padding-bottom: 15px;
          margin-bottom: 20px;
        }

        h1 {
          font-size: 30pt;
          line-height: 1.1;
          margin: 0 0 5px;
          font-weight: 800;
          letter-spacing: -1px;
          text-transform: uppercase;
        }

        .role {
          color: #99613b;
          font-size: 11pt;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 1.5px;
        }

        .contact {
          display: flex;
          flex-wrap: wrap;
          gap: 5px 16px;
          margin-top: 12px;
          font-size: 9pt;
        }

        .contact a {
          color: #554234;
          text-decoration: none;
        }

        .section {
          margin-top: 19px;
        }

        .section-title {
          font-size: 10pt;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: #99613b;
          border-bottom: 1px solid #dfd1c0;
          padding-bottom: 5px;
          margin: 0 0 10px;
        }

        .objective {
          font-size: 9.5pt;
          line-height: 1.65;
          margin: 0;
        }

        .skill-row {
          margin-bottom: 6px;
          font-size: 9pt;
        }

        .skill-row strong {
          color: #35271e;
        }

        .entry {
          margin-bottom: 15px;
          break-inside: auto;
        }

        .entry-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }

        h3 {
          font-size: 10.5pt;
          margin: 0;
          color: #29221d;
          font-weight: 700;
        }

        .company {
          color: #765b46;
          font-size: 9pt;
          font-weight: 600;
          margin-top: 2px;
        }

        .period {
          color: #806b58;
          font-size: 8.5pt;
          white-space: nowrap;
        }

        .summary {
          font-size: 9pt;
          margin: 6px 0;
          color: #514235;
        }

        ul {
          padding-left: 17px;
          margin: 6px 0;
        }

        li {
          font-size: 9pt;
          line-height: 1.5;
          margin-bottom: 4px;
          break-inside: avoid;
        }

        .stack {
          font-size: 8.5pt;
          color: #785b43;
          margin-top: 6px;
          line-height: 1.6;
        }

        .stack strong {
          color: #35271e;
        }

        .education-entry {
          margin-bottom: 12px;
          break-inside: avoid;
        }

        a {
          overflow-wrap: anywhere;
        }

        @media screen {
          body {
            padding: 25px;
            background: #eee9e2;
          }

          .cv {
            background: white;
            padding: 35px;
            box-shadow: 0 4px 25px rgba(0,0,0,.10);
          }
        }

        @media print {
          body {
            padding: 0;
          }

          .cv {
            max-width: none;
          }

          .section-title,
          .entry-heading {
            break-after: avoid;
            page-break-after: avoid;
          }

          a {
            color: inherit;
          }
        }
      </style>
    </head>

    <body>
      <main class="cv">

        <header class="header">
          <h1>${escapeHtml(PROFILE.name)}</h1>

          <div class="role">
            ${escapeHtml(PROFILE.headlineRole)}
          </div>

          <div class="contact">
            <span>${escapeHtml(PROFILE.phone)}</span>
            <a href="${escapeHtml(PROFILE.emailHref)}">
              ${escapeHtml(PROFILE.email)}
            </a>
            <span>${escapeHtml(PROFILE.location)}</span>
          </div>

          <div class="contact">
            ${socialsHTML}
          </div>
        </header>

        <section class="section">
          <h2 class="section-title">Professional Objective</h2>
          <p class="objective">
            ${escapeHtml(PROFILE.objective)}
          </p>
        </section>

        <section class="section">
          <h2 class="section-title">Technical Skills</h2>
          ${skillsHTML}
        </section>

        <section class="section">
          <h2 class="section-title">Professional Experience</h2>
          ${experienceHTML}
        </section>

        <section class="section">
          <h2 class="section-title">Project Experience</h2>
          ${projectsHTML}
        </section>

        <section class="section">
          <h2 class="section-title">Education</h2>
          ${educationHTML}
        </section>

      </main>
    </body>
    </html>
  `;

  try {
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();

    // Wait for the standalone document to render
    printWindow.onload = () => {
      printWindow.focus();
      setTimeout(() => {
        if (!printWindow.closed) {
          printWindow.print();
        }
      }, 500);
    };

    // Fallback for already-loaded about:blank windows
    setTimeout(() => {
      if (
        !printWindow.closed &&
        printWindow.document.readyState === 'complete'
      ) {
        printWindow.focus();
        printWindow.print();
      }
    }, 1200);

  } catch (error) {
    console.error('CV generation error:', error);

    printWindow.close();

    alert('Unable to generate CV. Please try again.');
  }
};


  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Tushar Full Resume"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1A1410]/75 backdrop-blur-md no-print"
          />

          {/* Modal Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            {/* Toolbar */}
            <div
              className="flex items-center justify-between border-b px-5 py-3.5 sm:px-7 no-print"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em]">
                <span style={{ color: 'var(--accent)' }}>CV</span>
                <span style={{ color: 'var(--border-strong)' }}>/</span>
                <span>Tushar — Curriculum Vitae</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer transition-colors hover:bg-[var(--accent-hover)]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--btn-ink)',
                  }}
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean Printable Warm-Ivory Resume Paper */}
            <div className="overflow-y-auto p-4 sm:p-8 bg-[#2A1F18]">
              <div
                id="printable-resume"
                className="mx-auto max-w-[820px] rounded-xl bg-[#FCF9F4] p-7 text-[#2B1E16] shadow-xl sm:p-11"
              >
                {/* Header */}
                <header className="border-b-2 border-[#2B1E16] pb-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                      <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#2B1E16]">
                        {PROFILE.name}
                      </h1>
                      <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-[#8F5B34]">
                        {PROFILE.headlineRole}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#544032] sm:justify-end">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3 w-3 text-[#8F5B34]" />
                        {PROFILE.phone}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3 w-3 text-[#8F5B34]" />
                        {PROFILE.email}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe className="h-3 w-3 text-[#8F5B34]" />
                        LinkedIn · Portfolio · GitHub
                      </span>
                    </div>
                  </div>
                </header>

                {/* Objective */}
                <section className="mt-5">
                  <h2 className="border-b border-[#E3D8C8] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F5B34]">
                    Objective
                  </h2>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#3E2F24]">
                    {PROFILE.objective}
                  </p>
                </section>

                {/* Education */}
                <section className="mt-5">
                  <h2 className="border-b border-[#E3D8C8] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F5B34]">
                    Education
                  </h2>
                  <div className="mt-2.5 space-y-2">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]"
                      >
                        <div>
                          <span className="font-bold text-[#2B1E16]">{edu.degree}</span>
                          <span className="text-[#5C4738]">
                            {' '}
                            — {edu.institution}, {edu.location.replace(', India', '')}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#6E5847]">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Skills */}
                <section className="mt-5">
                  <h2 className="border-b border-[#E3D8C8] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F5B34]">
                    Skills
                  </h2>
                  <div className="mt-2.5 space-y-1.5 text-[12px] leading-relaxed">
                    {SKILL_CATEGORIES.map((cat) => (
                      <p key={cat.id} className="text-[#3E2F24]">
                        <span className="font-bold text-[#2B1E16]">{cat.title}: </span>
                        {cat.items.join(', ')}
                      </p>
                    ))}
                  </div>
                </section>

                {/* Experience */}
                <section className="mt-5">
                  <h2 className="border-b border-[#E3D8C8] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F5B34]">
                    Experience
                  </h2>
                  <div className="mt-3 space-y-4">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div>
                            <h3 className="text-[13.5px] font-bold text-[#2B1E16]">
                              {exp.role}
                            </h3>
                            <p className="text-[12px] font-medium text-[#6B5443]">
                              {exp.company}
                            </p>
                          </div>
                          <span className="font-mono text-[11px] text-[#6E5847]">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12px] leading-relaxed text-[#3E2F24]">
                          {exp.highlights.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Project Experience */}
                <section className="mt-5">
                  <h2 className="border-b border-[#E3D8C8] pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F5B34]">
                    Project Experience
                  </h2>
                  <div className="mt-3 space-y-4">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[13.5px] font-bold text-[#2B1E16]">
                            {proj.title}
                          </h3>
                          <span className="font-mono text-[11px] text-[#6E5847]">
                            {proj.period}
                          </span>
                        </div>
                        <p className="text-[11.5px] text-[#6B5443]">
                          <span className="font-semibold text-[#2B1E16]">Company:</span>{' '}
                          {proj.company} ·{' '}
                          <span className="font-semibold text-[#2B1E16]">Tech Stack:</span>{' '}
                          {proj.stack.join(', ')}
                        </p>
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12px] leading-relaxed text-[#3E2F24]">
                          {proj.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
