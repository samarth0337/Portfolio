import { Award, Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

const INTERNSHIP_HIGHLIGHTS = [
  'Completed a project-based software development track focused on building scalable console applications.',
  'Built a console application featuring full CRUD functionality and persistent file I/O data storage.',
  'Developed an interactive web scraper to automatically fetch and format data from target websites.',
  'Programmed a logic-driven, text-based game utilizing conditional statements for game flow management.',
  'Engineered algorithmic utility programs, including a dynamic temperature converter and pattern generators.',
];

const EDUCATION = [
  {
    school: 'Punyashlok Ahilyadevi Holkar University',
    degree: 'B.Tech in Computer Science and Engineering',
    location: 'Solapur',
    period: '2023 – 2027',
  },
  {
    school: 'Sangmeshwar Junior College',
    degree: 'HSC in PCM',
    location: 'Solapur',
    period: '2021 – 2023',
  },
  {
    school: 'KLE English Medium School',
    degree: 'CBSE – 78.80%',
    location: 'Solapur',
    period: '2008 – 2021',
  },
];

const CERTIFICATIONS = [
  {
    title: 'Deep Learning for Developers',
    issuer: 'Infosys Springboard',
    date: 'April 30, 2026',
  },
  {
    title: 'OpenAI Generative Pre-trained Transformer 3 (GPT-3) for developers',
    issuer: 'Infosys Springboard',
    date: 'March 28, 2026',
  },
  {
    title: 'Artificial Intelligence',
    issuer: 'Infosys Springboard',
    date: 'March 25, 2026',
  },
  {
    title: 'Introduction to Natural Language Processing',
    issuer: 'Infosys Springboard',
    date: 'March 25, 2026',
  },
  {
    title: 'Introduction to Data Science',
    issuer: 'Infosys Springboard',
    date: 'March 25, 2026',
  },
];

interface ExperienceSectionProps {
  onContactClick: () => void;
}

export function ExperienceSection({ onContactClick }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative z-20 w-full bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-14"
    >
      <div className="max-w-5xl mx-auto w-full flex flex-col gap-20">
        {/* Experience */}
        <div>
          <FadeIn delay={0} y={30}>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-5 h-5 text-[#0C0C0C]" />
              <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#0C0C0C]/60">
                Experience
              </h2>
            </div>

            <div className="border-t border-b border-[#0C0C0C]/15 py-8 sm:py-10 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <div>
                  <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0C0C0C]">
                    Software Development Intern
                  </h3>
                  <p className="text-base sm:text-lg font-medium text-[#0C0C0C]/70 mt-1">
                    Cognifyz Technologies · Remote
                  </p>
                </div>
                <span className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#0C0C0C]/55 shrink-0">
                  April 2026 – May 2026
                </span>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 list-disc list-inside text-sm sm:text-base font-light text-[#0C0C0C]/75 leading-relaxed">
                {INTERNSHIP_HIGHLIGHTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-16">
          <FadeIn delay={0.05} y={30}>
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-5 h-5 text-[#0C0C0C]" />
              <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#0C0C0C]/60">
                Education
              </h2>
            </div>

            <div className="flex flex-col">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.school}
                  className="py-5 border-t border-[#0C0C0C]/15 flex flex-col gap-1"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base sm:text-lg font-semibold text-[#0C0C0C]">
                      {edu.school}
                    </h3>
                    <span className="text-xs uppercase tracking-wider text-[#0C0C0C]/50 shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm font-light text-[#0C0C0C]/75">
                    {edu.degree} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1} y={30}>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-5 h-5 text-[#0C0C0C]" />
              <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#0C0C0C]/60">
                Certifications
              </h2>
            </div>

            <div className="flex flex-col">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="py-4 border-t border-[#0C0C0C]/15 flex flex-col gap-0.5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-sm sm:text-base font-medium text-[#0C0C0C] leading-snug">
                      {cert.title}
                    </h3>
                    <span className="text-[11px] uppercase tracking-wider text-[#0C0C0C]/50 shrink-0">
                      {cert.date}
                    </span>
                  </div>
                  <p className="text-xs uppercase tracking-widest text-[#0C0C0C]/55">
                    {cert.issuer}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Footer CTA */}
        <FadeIn delay={0.1} y={24}>
          <footer className="border-t border-[#0C0C0C]/15 pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
            <div className="flex flex-col gap-2">
              <p className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-none text-[#0C0C0C]">
                Samarth Dasare
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm uppercase tracking-wider text-[#0C0C0C]/65">
                <a
                  href="mailto:dasaresamarth09@gmail.com"
                  className="hover:text-[#0C0C0C] transition-colors inline-flex items-center gap-1"
                >
                  dasaresamarth09@gmail.com
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/samarth-dasare"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0C0C0C] transition-colors inline-flex items-center gap-1"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/samarth0337"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0C0C0C] transition-colors inline-flex items-center gap-1"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <ContactButton onClick={onContactClick} />
          </footer>
        </FadeIn>
      </div>
    </section>
  );
}
