import { FadeIn } from './FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

const EXPERTISE: ServiceItem[] = [
  {
    number: '01',
    name: 'AI & Deep Learning',
    description:
      'Architecting and training neural networks in TensorFlow, PyTorch, and Keras -- spanning convolutional models, NLP systems, and hybrid LLM evaluation pipelines.',
  },
  {
    number: '02',
    name: 'Computer Vision & Data',
    description:
      'Engineering end-to-end preprocessing, augmentation, and analysis workflows with OpenCV, NumPy, Pandas, Scikit-learn, NLTK, Seaborn, and Matplotlib.',
  },
  {
    number: '03',
    name: 'Full-Stack SaaS',
    description:
      'Building multi-tenant web platforms and admin dashboards using Next.js App Router, Node.js, MongoDB/Mongoose, Scalekit SSO/OAuth, and Framer Motion.',
  },
  {
    number: '04',
    name: 'Backend & Microservices',
    description:
      'Developing scalable Python architectures, RESTful APIs, Spring Boot services, Dockerized workflows, and secure networking protocols with CI/CD pipelines.',
  },
  {
    number: '05',
    name: 'Testing & Automation',
    description:
      'Designing robust test frameworks, LLM reliability harnesses, automated web scrapers, and persistent CRUD console applications using clean engineering principles.',
  },
];

const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    items: ['Python', 'C++', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Deep Learning Frameworks',
    items: ['TensorFlow', 'PyTorch', 'Keras'],
  },
  {
    title: 'Libraries & Tools',
    items: ['NumPy', 'Pandas', 'Scikit-learn', 'Seaborn', 'Matplotlib', 'OpenCV', 'NLTK', 'Git'],
  },
];

export function ServicesSection() {
  return (
    <section
      id="expertise"
      className="relative w-full bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-32 md:pb-44"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Expertise
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto w-full">
        {EXPERTISE.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.08} y={30}>
            <div
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 border-b"
              style={{ borderColor: 'rgba(12, 12, 12, 0.15)' }}
            >
              <span
                className="font-black leading-none text-[#0C0C0C] shrink-0 sm:min-w-[140px] md:min-w-[200px]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight tracking-wide"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light text-[#0C0C0C] leading-relaxed max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.65,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}

        {/* Technical Skills Breakdown from Resume */}
        <FadeIn delay={0.15} y={24}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 sm:pt-16">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0C0C0C]/55">
                  {group.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#0C0C0C]/20 px-4 py-1.5 text-sm font-medium text-[#0C0C0C]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
