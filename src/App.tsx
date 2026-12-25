import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Phone, X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';

const CONTACT_EMAIL = 'dasaresamarth09@gmail.com';
const CONTACT_PHONE = '9822110936';
const LINKEDIN_URL = 'https://www.linkedin.com/in/samarth-dasare';
const GITHUB_URL = 'https://github.com/samarth0337';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA] font-kanit"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onContactClick={() => setContactOpen(true)} />
      <MarqueeSection />
      <AboutSection onContactClick={() => setContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection />
      <ExperienceSection onContactClick={() => setContactOpen(true)} />

      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setContactOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-[36px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-8 sm:p-10 text-[#D7E2EA]"
            >
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label="Close contact dialog"
                className="absolute top-6 right-6 p-2 rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2">
                Samarth Dasare
              </p>
              <h3
                id="contact-dialog-title"
                className="hero-heading text-4xl sm:text-5xl font-black uppercase leading-none mb-4"
              >
                Get in touch
              </h3>
              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed mb-6">
                Open to AI/ML engineering, full-stack development, and software internship opportunities.
              </p>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 mb-3">
                <span className="text-sm sm:text-base font-medium truncate">
                  {CONTACT_EMAIL}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA] hover:opacity-75 transition-opacity shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-6">
                <a
                  href={`tel:+91${CONTACT_PHONE}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D7E2EA]/20 bg-white/5 px-3 py-2.5 text-xs uppercase tracking-wider text-[#D7E2EA] hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D7E2EA]/20 bg-white/5 px-3 py-2.5 text-xs uppercase tracking-wider text-[#D7E2EA] hover:bg-white/10 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D7E2EA]/20 bg-white/5 px-3 py-2.5 text-xs uppercase tracking-wider text-[#D7E2EA] hover:bg-white/10 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
              </div>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3.5 text-sm transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background:
                    'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                  boxShadow:
                    '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                  outline: '2px solid white',
                  outlineOffset: '-3px',
                }}
              >
                Send an Email
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
