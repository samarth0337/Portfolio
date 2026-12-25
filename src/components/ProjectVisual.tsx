import { Bot, Brain, CheckCircle2, Code2, ShieldCheck, Sparkles } from 'lucide-react';

export type ProjectVisualKind = 'prompt-master' | 'supportai' | 'brain-mri';

interface ProjectVisualProps {
  kind: ProjectVisualKind;
}

function PromptMasterVisual() {
  const layers = [
    {
      label: 'Rule-Based Evaluation',
      detail: 'Structural & constraint checks',
      color: '#BBCCD7',
      tag: 'Layer 01',
    },
    {
      label: 'Machine Learning Models',
      detail: 'Scikit-learn & TensorFlow scoring',
      color: '#B600A8',
      tag: 'Layer 02',
    },
    {
      label: 'Semantic Embeddings',
      detail: 'Context & intent alignment analysis',
      color: '#BE4C00',
      tag: 'Layer 03',
    },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between gap-4 p-6 sm:p-8 bg-gradient-to-br from-[#19091F] via-[#0F0F14] to-[#1A1008]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-widest text-[#D7E2EA]/80">
          <Sparkles className="w-3.5 h-3.5 text-[#D7E2EA]" />
          Hybrid Evaluation Engine
        </div>
        <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50">
          LLM Testing Suite
        </span>
      </div>

      {/* Simulated prompt box */}
      <div className="rounded-2xl border border-[#D7E2EA]/15 bg-black/45 p-4 flex flex-col gap-2">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#D7E2EA]/45">
          Prompt Analysis Workflow
        </span>
        <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/90 leading-relaxed">
          Analyze, score, and stress-test LLM prompts across repeated executions to measure response reliability.
        </p>
      </div>

      {/* 3-Layer Evaluation architecture */}
      <div className="flex flex-col gap-2.5">
        {layers.map((layer) => (
          <div
            key={layer.label}
            className="rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-3 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: layer.color }}
              />
              <div className="flex flex-col min-w-0">
                <span className="text-xs sm:text-sm font-medium text-[#D7E2EA] truncate">
                  {layer.label}
                </span>
                <span className="text-[11px] font-light text-[#D7E2EA]/60 truncate">
                  {layer.detail}
                </span>
              </div>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/45 shrink-0">
              {layer.tag}
            </span>
          </div>
        ))}
      </div>

      {/* Repeated execution module badge */}
      <div className="rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
            Reliability Testing Module
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#D7E2EA]">
            Repeated Execution Consistency Check
          </span>
        </div>
        <CheckCircle2 className="w-5 h-5 text-[#BBCCD7] shrink-0" />
      </div>
    </div>
  );
}

function SupportAIVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between gap-4 p-6 sm:p-8 bg-gradient-to-br from-[#12061B] via-[#0E0E14] to-[#1D0F06]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-widest text-[#D7E2EA]/80">
          <ShieldCheck className="w-3.5 h-3.5" />
          Scalekit SSO · Multi-Tenant
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
          <Code2 className="w-3.5 h-3.5" />
          1-Line Embed
        </span>
      </div>

      {/* Generic embed snippet */}
      <div className="rounded-2xl border border-[#D7E2EA]/15 bg-black/55 px-4 py-3 font-mono text-[11px] sm:text-xs text-[#BBCCD7] overflow-x-auto whitespace-nowrap">
        {'<script src="/embed.js" data-tenant="your-workspace" />'}
      </div>

      {/* Floating chat preview */}
      <div className="rounded-3xl border border-[#D7E2EA]/20 bg-white/[0.04] backdrop-blur-sm p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2.5 border-b border-white/10 pb-2.5">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
            style={{
              background:
                'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
            }}
          >
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-medium text-[#D7E2EA]">
              SupportAI Assistant
            </span>
            <span className="text-[10px] text-[#D7E2EA]/50">
              Multi-Tenant SaaS Chatbot
            </span>
          </div>
        </div>

        <div className="self-end max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-3.5 py-2 text-xs text-[#D7E2EA]">
          How do tenants manage knowledge bases?
        </div>
        <div
          className="self-start max-w-[88%] rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs text-white leading-relaxed"
          style={{
            background:
              'linear-gradient(135deg, rgba(182, 0, 168, 0.35), rgba(118, 33, 176, 0.3))',
            border: '1px solid rgba(215, 226, 234, 0.18)',
          }}
        >
          Sign in via Scalekit SSO/OAuth on the Next.js App Router dashboard to update settings, edit knowledge logs in MongoDB, and copy your embed script.
        </div>
      </div>

      {/* Tenant stack strip */}
      <div className="grid grid-cols-3 gap-2">
        {['Next.js Router', 'MongoDB Docs', 'Mongoose Logs'].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-[#D7E2EA]/15 bg-white/[0.03] px-3 py-2 text-center text-[10px] sm:text-[11px] uppercase tracking-wider text-[#D7E2EA]/75 truncate"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function BrainMRIVisual() {
  const classes = [
    { code: 'Class 01', name: 'Glioma' },
    { code: 'Class 02', name: 'Meningioma' },
    { code: 'Class 03', name: 'Pituitary' },
    { code: 'Class 04', name: 'No Tumor' },
  ];

  const blocks = ['150×150×3', 'Conv Block 1–2', 'Conv Block 3–4', 'Dropout 0.5'];

  return (
    <div className="w-full h-full flex flex-col justify-between gap-4 p-6 sm:p-8 bg-gradient-to-br from-[#0A111A] via-[#0C0C12] to-[#1A0920]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-widest text-[#D7E2EA]/80">
          <Brain className="w-3.5 h-3.5" />
          4-Block Sequential CNN
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-widest text-[#BBCCD7]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          93.8% Test Acc
        </span>
      </div>

      {/* Pipeline flow */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {blocks.map((block, idx) => (
          <div
            key={block}
            className="rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.04] p-3 flex flex-col gap-1"
          >
            <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/45">
              0{idx + 1}
            </span>
            <span className="text-xs font-medium text-[#D7E2EA] leading-tight">
              {block}
            </span>
          </div>
        ))}
      </div>

      {/* 4 MRI output categories */}
      <div className="rounded-3xl border border-[#D7E2EA]/15 bg-black/45 p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#D7E2EA]/50">
            Target Output Categories
          </span>
          <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
            TensorFlow / Keras
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {classes.map((cls) => (
            <div
              key={cls.name}
              className="rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.04] px-3.5 py-3 flex flex-col gap-0.5"
            >
              <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/45">
                {cls.code}
              </span>
              <span className="text-sm font-medium text-[#D7E2EA]">
                {cls.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Shear', 'Zoom', 'Horizontal Flip', 'Pixel Normalization'].map((aug) => (
          <span
            key={aug}
            className="rounded-full border border-[#D7E2EA]/15 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-wider text-[#D7E2EA]/70"
          >
            {aug}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectVisual({ kind }: ProjectVisualProps) {
  if (kind === 'prompt-master') return <PromptMasterVisual />;
  if (kind === 'supportai') return <SupportAIVisual />;
  return <BrainMRIVisual />;
}
