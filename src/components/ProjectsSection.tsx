import { useRef } from 'react';
import { motion, type MotionValue, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { ProjectVisual, type ProjectVisualKind } from './ProjectVisual';

interface ProjectMetric {
  value: string;
  label: string;
}

interface ProjectData {
  number: string;
  name: string;
  category: string;
  period: string;
  stack: string[];
  summary: string;
  highlights: string[];
  metrics: [ProjectMetric, ProjectMetric];
  visualKind: ProjectVisualKind;
  href: string;
}

const PROJECTS: ProjectData[] = [
  {
    number: '01',
    name: 'Prompt Master',
    category: 'AI / LLM Evaluation',
    period: 'Jan 2026 – Apr 2026',
    stack: ['Python', 'TensorFlow', 'Scikit-learn'],
    summary: 'Web-based prompt analysis and reliability evaluation platform for LLMs.',
    highlights: [
      'Hybrid scoring combining rule-based checks, ML models, and embedding-based semantic analysis.',
      'Automated LLM testing module measuring response reliability across repeated executions.',
    ],
    metrics: [
      { value: '3-Way', label: 'Hybrid Evaluation' },
      { value: 'LLM', label: 'Reliability Suite' },
    ],
    visualKind: 'prompt-master',
    href: 'https://github.com/samarth0337',
  },
  {
    number: '02',
    name: 'SupportAI',
    category: 'Multi-Tenant SaaS',
    period: 'Apr 2026 – May 2026',
    stack: ['Next.js', 'MongoDB', 'Scalekit', 'Framer Motion', 'Node.js'],
    summary: 'Embeddable AI customer support platform launched as a multi-tenant SaaS.',
    highlights: [
      'One-line <script> embed lets external apps integrate a tailored AI support chatbot.',
      'Secure admin dashboard with Next.js App Router, Scalekit SSO/OAuth, and Mongoose schemas.',
    ],
    metrics: [
      { value: '1-Tag', label: 'Script Embed' },
      { value: 'SSO', label: 'Scalekit OAuth' },
    ],
    visualKind: 'supportai',
    href: 'https://github.com/samarth0337',
  },
  {
    number: '03',
    name: 'Brain Tumor CNN',
    category: 'Deep Learning · Medical AI',
    period: 'TensorFlow / Keras Pipeline',
    stack: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'OpenCV', 'Pandas', 'Matplotlib'],
    summary: '4-block Sequential CNN classifying brain MRI scans across four tumor categories.',
    highlights: [
      'Classifies Glioma, Meningioma, Pituitary, and No Tumor using (150, 150, 3) MRI inputs.',
      'Real-time augmentation (shear, zoom, flip), normalization, and Dropout(0.5) regularization.',
    ],
    metrics: [
      { value: '93.8%', label: 'Test Accuracy' },
      { value: '4-Class', label: 'MRI Detection' },
    ],
    visualKind: 'brain-mri',
    href: 'https://github.com/samarth0337',
  },
];

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
}: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[88vh] flex items-start justify-center sticky top-20 md:top-28">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
          transformOrigin: 'top center',
        }}
        className="relative w-full max-w-6xl mx-auto rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6"
      >
        {/* Top Row */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 px-2 sm:px-4">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8 min-w-0">
            <span
              className="font-black leading-none text-[#D7E2EA] shrink-0"
              style={{ fontSize: 'clamp(2.8rem, 8.5vw, 120px)' }}
            >
              {project.number}
            </span>

            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-[#D7E2EA]/60 font-light uppercase tracking-widest text-[11px] sm:text-xs md:text-sm">
                {project.category} · {project.period}
              </span>
              <h3
                className="text-[#D7E2EA] font-medium uppercase tracking-wide leading-tight truncate"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2.25rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <div className="shrink-0">
            <LiveProjectButton href={project.href} label="View on GitHub" />
          </div>
        </div>

        {/* Bottom Row: 40% Info & Metrics / 60% Bespoke Visual */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-3 sm:gap-4 md:gap-5">
          {/* Left Column (40%): 2 stacked dark glass cards */}
          <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
            <div
              className="w-full rounded-[32px] sm:rounded-[40px] border border-[#D7E2EA]/15 bg-white/[0.04] p-5 sm:p-6 flex flex-col justify-between gap-3"
              style={{ minHeight: 'clamp(130px, 16vw, 210px)' }}
            >
              <div className="grid grid-cols-2 gap-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col gap-1">
                    <span className="hero-heading text-3xl sm:text-4xl font-black leading-none">
                      {metric.value}
                    </span>
                    <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/60">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-[11px] uppercase tracking-wider text-[#D7E2EA]/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="w-full rounded-[32px] sm:rounded-[40px] border border-[#D7E2EA]/15 bg-white/[0.03] p-5 sm:p-6 flex flex-col justify-center gap-3"
              style={{ minHeight: 'clamp(160px, 20vw, 290px)' }}
            >
              <p className="text-sm sm:text-base font-medium text-[#D7E2EA] leading-snug">
                {project.summary}
              </p>
              <ul className="flex flex-col gap-2 list-disc list-inside text-xs sm:text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                {project.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column (60%): Bespoke interactive project visual */}
          <div className="relative overflow-hidden rounded-[36px] sm:rounded-[48px] border border-[#D7E2EA]/15 bg-[#0C0C0C]">
            <ProjectVisual kind={project.visualKind} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32 md:pb-40"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-14 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative w-full">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
