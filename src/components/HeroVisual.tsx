import { motion } from 'framer-motion';

export function HeroVisual() {
  return (
    <div className="relative w-full aspect-square flex items-center justify-center select-none">
      {/* Ambient multi-stop radial glow */}
      <div
        className="absolute inset-6 rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle at 42% 38%, rgba(182, 0, 168, 0.55) 0%, rgba(118, 33, 176, 0.35) 40%, rgba(190, 76, 0, 0.25) 68%, transparent 80%)',
        }}
      />

      {/* Outer rotating dashed orbit */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="orbitGradOuter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BBCCD7" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#B600A8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#BE4C00" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="200"
          r="176"
          fill="none"
          stroke="url(#orbitGradOuter)"
          strokeWidth="1.2"
          strokeDasharray="6 10"
        />
        <circle cx="200" cy="24" r="5" fill="#BBCCD7" />
        <circle cx="376" cy="200" r="4" fill="#B600A8" />
        <circle cx="88" cy="336" r="4.5" fill="#BE4C00" />
      </motion.svg>

      {/* Tilted inner counter-rotating ring */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)]"
        animate={{ rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <ellipse
          cx="200"
          cy="200"
          rx="168"
          ry="78"
          fill="none"
          stroke="rgba(215, 226, 234, 0.25)"
          strokeWidth="1.2"
          transform="rotate(-24 200 200)"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="168"
          ry="78"
          fill="none"
          stroke="rgba(182, 0, 168, 0.35)"
          strokeWidth="1.2"
          transform="rotate(36 200 200)"
        />
      </motion.svg>

      {/* Core sculpted glass neural sphere */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-[54%] aspect-square rounded-full flex items-center justify-center"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, #D7E2EA 0%, #646973 20%, #241030 48%, #0C0C0C 78%)',
          boxShadow:
            '0 0 70px rgba(182, 0, 168, 0.35), inset -18px -22px 45px rgba(190, 76, 0, 0.35), inset 14px 14px 36px rgba(215, 226, 234, 0.45)',
          border: '1px solid rgba(215, 226, 234, 0.25)',
        }}
      >
        {/* Inner neural lattice lines */}
        <svg
          viewBox="0 0 200 200"
          className="w-[72%] h-[72%] opacity-85"
          aria-hidden="true"
        >
          <g stroke="rgba(215, 226, 234, 0.55)" strokeWidth="1" fill="none">
            <line x1="40" y1="62" x2="100" y2="42" />
            <line x1="40" y1="62" x2="100" y2="100" />
            <line x1="40" y1="138" x2="100" y2="100" />
            <line x1="40" y1="138" x2="100" y2="158" />
            <line x1="100" y1="42" x2="160" y2="74" />
            <line x1="100" y1="100" x2="160" y2="74" />
            <line x1="100" y1="100" x2="160" y2="132" />
            <line x1="100" y1="158" x2="160" y2="132" />
            <line x1="100" y1="42" x2="100" y2="158" strokeDasharray="3 5" />
          </g>
          <g fill="#D7E2EA">
            <circle cx="40" cy="62" r="4.5" />
            <circle cx="40" cy="138" r="4.5" />
            <circle cx="100" cy="42" r="5" />
            <circle cx="100" cy="100" r="8" fill="#FFFFFF" />
            <circle cx="100" cy="158" r="5" />
            <circle cx="160" cy="74" r="4.5" />
            <circle cx="160" cy="132" r="4.5" />
          </g>
          <circle
            cx="100"
            cy="100"
            r="16"
            fill="none"
            stroke="rgba(182, 0, 168, 0.85)"
            strokeWidth="1.5"
          />
        </svg>
      </motion.div>

      {/* Subtle floating glass pills */}
      <div className="absolute top-[16%] left-[4%] sm:left-[2%] rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#D7E2EA]">
        AI / ML
      </div>
      <div className="absolute top-[20%] right-[2%] rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#D7E2EA]">
        Full-Stack
      </div>
      <div className="absolute bottom-[18%] left-[6%] rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#D7E2EA]">
        93.8% CNN
      </div>
      <div className="absolute bottom-[15%] right-[5%] rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#D7E2EA]">
        LLM Eval
      </div>
    </div>
  );
}
