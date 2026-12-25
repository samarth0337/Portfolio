import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { HeroVisual } from './HeroVisual';
import { Magnet } from './Magnet';

interface HeroSectionProps {
  onContactClick: () => void;
}

export function HeroSection({ onContactClick }: HeroSectionProps) {
  return (
    <section
      className="relative h-screen w-full flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top area: Navbar + Massive Heading */}
      <div className="relative z-20 flex flex-col">
        <FadeIn delay={0} y={-20} as="nav" className="w-full px-6 md:px-10 pt-6 md:pt-8">
          <ul className="flex items-center justify-between w-full list-none gap-2">
            <li>
              <a
                href="#about"
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#expertise"
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className="hidden sm:inline text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                Resume
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onContactClick}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70 bg-transparent border-none cursor-pointer"
              >
                Contact
              </button>
            </li>
          </ul>
        </FadeIn>

        <div className="overflow-hidden w-full px-2 sm:px-4">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[10.8vw] sm:text-[11.6vw] md:text-[12.2vw] lg:text-[12.8vw] mt-6 sm:mt-4 md:-mt-3 select-none">
              Hi, i&apos;m samarth
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic 3D Neural Core Visual */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-2 md:bottom-4 pointer-events-none">
        <FadeIn delay={0.6} y={30} className="w-full">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            wrapperClassName="w-full pointer-events-auto"
          >
            <HeroVisual />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[260px] md:max-w-[340px]"
            style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1.35rem)' }}
          >
            AI/ML &amp; full-stack engineer building intelligent, scalable systems
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
}
