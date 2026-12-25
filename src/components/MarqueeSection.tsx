import { useEffect, useRef } from 'react';

interface MarqueeCard {
  label: string;
  meta: string;
  accent?: boolean;
}

const ROW_1_ITEMS: MarqueeCard[] = [
  { label: 'Python', meta: 'Core Language', accent: true },
  { label: 'TensorFlow', meta: 'Deep Learning' },
  { label: 'PyTorch', meta: 'Deep Learning' },
  { label: 'Keras', meta: 'Neural Networks' },
  { label: 'Next.js', meta: 'App Router & SaaS', accent: true },
  { label: 'MongoDB', meta: 'Mongoose Schemas' },
  { label: 'Node.js', meta: 'Backend Runtime' },
  { label: 'Scikit-learn', meta: 'Machine Learning' },
  { label: 'OpenCV', meta: 'Computer Vision' },
  { label: 'C++', meta: 'Systems & DSA' },
  { label: 'SQL', meta: 'Relational Data' },
];

const ROW_2_ITEMS: MarqueeCard[] = [
  { label: '93.8% Acc', meta: 'Brain MRI CNN', accent: true },
  { label: 'NumPy', meta: 'Numerical Computing' },
  { label: 'Pandas', meta: 'Data Engineering' },
  { label: 'NLTK', meta: 'NLP Pipelines' },
  { label: 'Scalekit', meta: 'SSO & OAuth' },
  { label: 'Framer Motion', meta: 'UI Motion' },
  { label: 'Seaborn', meta: 'Visualization' },
  { label: 'Matplotlib', meta: 'Plotting' },
  { label: 'JavaScript', meta: 'HTML / CSS / JS' },
  { label: 'Git', meta: 'Version Control' },
];

const ROW_1_TRIPLED = [...ROW_1_ITEMS, ...ROW_1_ITEMS, ...ROW_1_ITEMS];
const ROW_2_TRIPLED = [...ROW_2_ITEMS, ...ROW_2_ITEMS, ...ROW_2_ITEMS];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateTransforms = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${offset - 200}px, 0, 0)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-(offset - 200)}px, 0, 0)`;
      }
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransforms);
    };

    updateTransforms();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Technical Stack Marquee"
      className="w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3 items-center w-full">
        <div
          ref={row1Ref}
          className="flex gap-3 w-max"
          style={{ willChange: 'transform', transform: 'translate3d(-200px, 0, 0)' }}
        >
          {ROW_1_TRIPLED.map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="w-[300px] sm:w-[360px] h-[150px] sm:h-[180px] shrink-0 rounded-2xl border border-[#D7E2EA]/15 flex flex-col justify-between p-6 select-none"
              style={{
                background: item.accent
                  ? 'linear-gradient(135deg, rgba(182, 0, 168, 0.22) 0%, rgba(118, 33, 176, 0.16) 55%, rgba(190, 76, 0, 0.18) 100%)'
                  : 'linear-gradient(180deg, rgba(215, 226, 234, 0.06) 0%, rgba(215, 226, 234, 0.02) 100%)',
              }}
            >
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#D7E2EA]/60 font-medium">
                {item.meta}
              </span>
              <span className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div
          ref={row2Ref}
          className="flex gap-3 w-max"
          style={{ willChange: 'transform', transform: 'translate3d(200px, 0, 0)' }}
        >
          {ROW_2_TRIPLED.map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="w-[300px] sm:w-[360px] h-[150px] sm:h-[180px] shrink-0 rounded-2xl border border-[#D7E2EA]/15 flex flex-col justify-between p-6 select-none"
              style={{
                background: item.accent
                  ? 'linear-gradient(135deg, rgba(118, 33, 176, 0.25) 0%, rgba(182, 0, 168, 0.18) 55%, rgba(190, 76, 0, 0.18) 100%)'
                  : 'linear-gradient(180deg, rgba(215, 226, 234, 0.05) 0%, rgba(215, 226, 234, 0.015) 100%)',
              }}
            >
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#D7E2EA]/60 font-medium">
                {item.meta}
              </span>
              <span className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
