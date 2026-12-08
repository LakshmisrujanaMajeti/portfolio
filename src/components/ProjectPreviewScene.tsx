import {
  Activity,
  Bluetooth,
  CheckCircle2,
  FileText,
  GitBranch,
  GitPullRequest,
  Lock,
  Mic,
  Play,
  Radio,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Tv,
  Wallet,
} from 'lucide-react';

interface ProjectPreviewSceneProps {
  projectId: string;
}

/**
 * Bespoke, animated dark-glass UI schematic scenes for each project card
 * and inspection modal — zero external image dependencies, crisp at any DPI.
 */
export function ProjectPreviewScene({ projectId }: ProjectPreviewSceneProps) {
  return (
    <div className="mini-grid relative h-full w-full overflow-hidden bg-[#070a11] p-4 sm:p-5">
      {/* Subtle dual corner radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full bg-[#5b8cff]/20 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-12 h-36 w-36 rounded-full bg-[#22d3ee]/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative z-10 flex h-full w-full items-center justify-center pt-5">
        {renderScene(projectId)}
      </div>
    </div>
  );
}

function renderScene(id: string) {
  switch (id) {
    case 'docassist':
      return (
        <div className="grid w-full max-w-[360px] grid-cols-[0.88fr_1.12fr] items-center gap-3">
          {/* Source Document Stack */}
          <div className="relative rounded-xl border border-white/10 bg-[#0d1220]/90 p-3 shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-[#5b8cff]" />
              <span className="font-mono text-[9.5px] font-medium text-[#dfe7ff]">
                SOURCE.PDF
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#5b8cff]/45" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/15" />
              <div className="h-1.5 w-11/12 rounded-full bg-white/15" />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2">
              <span className="font-mono text-[8.5px] text-[#6d748a]">
                RAG CHUNKS
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
            </div>
          </div>

          {/* Grounded Answer Card */}
          <div className="rounded-xl border border-[#22d3ee]/30 bg-[#0b101d]/95 p-3 shadow-lg transition-transform duration-300 group-hover:translate-x-0.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[8.5px] font-medium text-[#5ee9b5]">
                <Sparkles className="h-2.5 w-2.5" />
                GROUNDED
              </span>
              <span className="font-mono text-[8.5px] text-[#6d748a]">SQL</span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/30" />
              <div className="h-1.5 w-5/6 rounded-full bg-white/20" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#22d3ee]/45" />
            </div>
            <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[8.5px] text-[#99a1b6]">
              Source-cited answer
            </div>
          </div>
        </div>
      );

    case 'intervai':
      return (
        <div className="w-full max-w-[350px] space-y-2.5">
          {/* Voice Waveform Header */}
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0d1220]/95 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#5b8cff]/20 text-[#22d3ee]">
                <Mic className="h-3.5 w-3.5" />
              </span>
              <span className="font-mono text-[9.5px] text-[#dfe7ff]">
                VOICE NLP
              </span>
            </div>
            <div className="flex h-6 items-end gap-1">
              {[40, 75, 55, 95, 65, 85, 45, 90, 60, 78, 42].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className="w-1 rounded-full bg-gradient-to-t from-[#5b8cff] to-[#22d3ee] transition-all duration-300 group-hover:scale-y-110"
                />
              ))}
            </div>
          </div>

          {/* Clarity / Grammar / Confidence Rubric */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'CLARITY', w: 'w-4/5', color: 'bg-[#5b8cff]' },
              { label: 'GRAMMAR', w: 'w-11/12', color: 'bg-[#8b5cf6]' },
              { label: 'CONFIDENCE', w: 'w-3/4', color: 'bg-[#22d3ee]' },
            ].map((bar) => (
              <div
                key={bar.label}
                className="rounded-xl border border-white/10 bg-[#0b101d]/90 p-2.5"
              >
                <span className="block font-mono text-[8px] tracking-wider text-[#99a1b6]">
                  {bar.label}
                </span>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 group-hover:w-full ${bar.w} ${bar.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'github-zen':
      return (
        <div className="w-full max-w-[355px] rounded-xl border border-white/10 bg-[#0b101d]/95 p-3.5 shadow-lg">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <GitBranch className="h-3.5 w-3.5 text-[#22d3ee]" />
              <span className="font-mono text-[9.5px] text-[#e9edf7]">
                main <span className="text-[#6d748a]">←</span> feat/oauth
              </span>
            </div>
            <span className="rounded-full border border-[#5b8cff]/40 bg-[#5b8cff]/15 px-2 py-0.5 font-mono text-[8.5px] text-[#a5c0ff]">
              GitHub OAuth
            </span>
          </div>

          <div className="mt-2.5 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 transition-colors group-hover:border-[#22d3ee]/35">
              <div className="flex items-center gap-2">
                <GitPullRequest className="h-3.5 w-3.5 text-[#5ee9b5]" />
                <span className="text-[11px] font-medium text-[#e9edf7]">
                  Inspect Pull Request
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#5ee9b5]">PR</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-1.5">
              <span className="font-mono text-[9px] text-[#99a1b6]">
                Inline review comment
              </span>
              <span className="font-mono text-[8.5px] text-[#8b5cf6]">
                TanStack Query
              </span>
            </div>
          </div>
        </div>
      );

    case 'smart-school':
      return (
        <div className="w-full max-w-[355px] space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0d1220]/95 px-3 py-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#5b8cff]" />
              <span className="text-[11px] font-semibold text-[#e9edf7]">
                17 RBAC Roles
              </span>
            </div>
            <div className="flex gap-1">
              {['Admin', 'Faculty', 'Student'].map((r) => (
                <span
                  key={r}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[8px] text-[#99a1b6]"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[1.15fr_0.85fr] gap-2.5">
            <div className="rounded-xl border border-white/10 bg-[#0b101d]/90 p-2.5">
              <span className="font-mono text-[8.5px] text-[#6d748a]">
                K-12 TO HIGHER ED
              </span>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-[#5b8cff]/50" />
                <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
              </div>
            </div>
            <div className="rounded-xl border border-[#22d3ee]/30 bg-gradient-to-br from-[#5b8cff]/15 to-[#22d3ee]/10 p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5">
              <div className="flex items-center gap-1.5">
                <Wallet className="h-3.5 w-3.5 text-[#22d3ee]" />
                <span className="font-mono text-[8.5px] font-semibold text-[#dfe7ff]">
                  ID WALLET
                </span>
              </div>
              <p className="mt-2 font-mono text-[8.5px] text-[#99a1b6]">
                Campus ID Pay
              </p>
            </div>
          </div>
        </div>
      );

    case 'civil-supplies':
      return (
        <div className="grid w-full max-w-[355px] grid-cols-[1.2fr_0.8fr] gap-2.5">
          {/* Live Telemetry Map Node Panel */}
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b101d]/95 p-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] text-[#22d3ee]">
                <Radio className="h-3 w-3" />
                COMMAND GRID
              </span>
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#00d294]" />
            </div>
            <svg viewBox="0 0 180 78" className="mt-2 w-full">
              <path
                d="M16 58 L62 24 L112 46 L162 18"
                stroke="#22d3ee"
                strokeOpacity="0.65"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M24 22 L76 60 L134 26 L164 56"
                stroke="#8b5cf6"
                strokeOpacity="0.5"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                fill="none"
              />
              <circle cx="62" cy="24" r="4.5" fill="#22d3ee" />
              <circle cx="112" cy="46" r="4.5" fill="#5b8cff" />
              <circle cx="162" cy="18" r="4.5" fill="#5ee9b5" />
            </svg>
          </div>

          {/* Right Status Stack */}
          <div className="flex flex-col justify-between gap-2">
            <div className="rounded-xl border border-white/10 bg-[#0d1220]/90 p-2.5">
              <span className="font-mono text-[8px] text-[#6d748a]">STREAM</span>
              <p className="mt-1 text-[10.5px] font-medium text-[#e9edf7]">
                Real-Time
              </p>
            </div>
            <div className="rounded-xl border border-[#5b8cff]/30 bg-[#0d1220]/90 p-2.5">
              <span className="font-mono text-[8px] text-[#5b8cff]">STORE</span>
              <p className="mt-1 text-[10.5px] font-medium text-[#e9edf7]">
                MySQL Sync
              </p>
            </div>
          </div>
        </div>
      );

    case 'zoop-band':
      return (
        <div className="flex w-full max-w-[350px] items-center gap-3.5 rounded-xl border border-white/10 bg-[#0b101d]/95 p-3.5">
          {/* Wearable Dial */}
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-[#22d3ee]/40 bg-[#070a11] shadow-[0_0_24px_rgba(34,211,238,0.2)] transition-transform duration-300 group-hover:scale-105">
            <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full border border-dashed border-[#8b5cf6]/50">
              <Bluetooth className="h-4 w-4 text-[#22d3ee]" />
              <span className="mt-0.5 font-mono text-[7.5px] text-[#5ee9b5]">
                BLE
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-[#22d3ee]">
                WEARABLE SYNC
              </span>
              <Activity className="h-3.5 w-3.5 text-[#8b5cf6]" />
            </div>
            <svg viewBox="0 0 140 28" className="w-full">
              <path
                d="M2 16 L28 16 L38 6 L48 24 L58 10 L68 16 L138 16"
                stroke="#22d3ee"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="font-mono text-[8.5px] text-[#99a1b6]">
              IoT · Node.js · MongoDB
            </p>
          </div>
        </div>
      );

    case 'nexus-play':
      return (
        <div className="w-full max-w-[355px] space-y-2">
          <div className="relative flex h-20 items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-r from-[#11172a] via-[#0c101e] to-[#131126] px-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-2 py-0.5 font-mono text-[8px] font-semibold text-rose-300">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                LIVE NEWS
              </span>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#e9edf7]">
                <Tv className="h-3.5 w-3.5 text-[#5b8cff]" />
                NEXUS Stream
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#22d3ee]/40 bg-[#22d3ee]/15 text-white transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {['Headlines', 'Live TV', 'Channels'].map((ch, idx) => (
              <div
                key={ch}
                className={`rounded-lg border px-2.5 py-2 font-mono text-[8.5px] ${
                  idx === 0
                    ? 'border-[#5b8cff]/45 bg-[#5b8cff]/10 text-[#dfe7ff]'
                    : 'border-white/10 bg-white/[0.03] text-[#99a1b6]'
                }`}
              >
                {ch}
              </div>
            ))}
          </div>
        </div>
      );

    case 'event-mgmt':
      return (
        <div className="w-full max-w-[355px] rounded-xl border border-white/10 bg-[#0b101d]/95 p-3">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#5b8cff]">
              Event Workflow
            </span>
            <span className="font-mono text-[8.5px] text-[#6d748a]">
              END-TO-END
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { col: 'Plan', pill: 'bg-[#5b8cff]/25 text-[#a5c0ff]' },
              { col: 'Schedule', pill: 'bg-[#8b5cf6]/25 text-[#c4b5fd]' },
              { col: 'Execute', pill: 'bg-[#22d3ee]/20 text-[#7ee7f7]' },
            ].map((lane) => (
              <div
                key={lane.col}
                className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2"
              >
                <span
                  className={`inline-block rounded px-1.5 py-0.5 font-mono text-[8px] font-medium ${lane.pill}`}
                >
                  {lane.col}
                </span>
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-white/15" />
                  <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'online-attendance':
      return (
        <div className="flex w-full max-w-[350px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b101d]/95 p-3.5">
          <div>
            <span className="font-mono text-[9px] text-[#22d3ee]">
              ATTENDANCE LOG
            </span>
            <div className="mt-2.5 grid grid-cols-5 gap-1.5">
              {Array.from({ length: 15 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3.5 w-3.5 rounded ${
                    i === 4 || i === 11
                      ? 'bg-[#8b5cf6]/60'
                      : 'bg-[#22d3ee]/45 group-hover:bg-[#5ee9b5]/60'
                  } transition-colors duration-300`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-white/10 bg-[#070a11] px-3.5 py-3">
            <CheckCircle2 className="h-6 w-6 text-[#5ee9b5]" />
            <span className="mt-1.5 font-mono text-[8.5px] text-[#dfe7ff]">
              VERIFIED
            </span>
          </div>
        </div>
      );

    case 'opd-hospital':
      return (
        <div className="w-full max-w-[355px] space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0d1220]/95 px-3 py-2.5">
            <div className="flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-[#22d3ee]" />
              <span className="text-[11px] font-semibold text-[#e9edf7]">
                OPD Triage &amp; Clinical Flow
              </span>
            </div>
            <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[8px] font-medium text-[#5ee9b5]">
              FASTAPI
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Visits & Queue', tag: 'Triage' },
              { label: 'Rx · Lab · Pharm', tag: 'Orders' },
              { label: 'PDF Booklet', tag: 'Billing' },
            ].map((mod, idx) => (
              <div
                key={mod.label}
                className={`rounded-xl border p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                  idx === 0
                    ? 'border-[#5b8cff]/45 bg-[#5b8cff]/10'
                    : 'border-white/10 bg-[#0b101d]/90'
                }`}
              >
                <span className="block font-mono text-[8px] uppercase text-[#22d3ee]">
                  {mod.tag}
                </span>
                <p className="mt-1.5 text-[10px] font-medium text-[#e9edf7]">
                  {mod.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-[8.5px] text-[#99a1b6]">
            <span>Patient Portal · Audit</span>
            <span className="text-[#a5c0ff]">Supabase / PostgreSQL</span>
          </div>
        </div>
      );

    case 'recruitment-exam':
    default:
      return (
        <div className="grid w-full max-w-[355px] grid-cols-[1.2fr_0.8fr] gap-2.5">
          <div className="rounded-xl border border-white/10 bg-[#0b101d]/95 p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8.5px] text-[#5b8cff]">
                ASSESSMENT
              </span>
              <Lock className="h-3 w-3 text-[#6d748a]" />
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="rounded-md border border-[#22d3ee]/40 bg-[#22d3ee]/10 px-2 py-1 font-mono text-[8.5px] text-[#dfe7ff]">
                A · Selected
              </div>
              <div className="rounded-md border border-white/10 bg-white/[0.02] px-2 py-1 font-mono text-[8.5px] text-[#6d748a]">
                B · Option
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0d1220]/95 p-3">
            <span className="font-mono text-[8px] text-[#6d748a]">PALETTE</span>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <span
                  key={n}
                  className={`flex h-5 items-center justify-center rounded font-mono text-[8px] ${
                    n <= 3
                      ? 'bg-[#5b8cff]/35 text-white'
                      : 'bg-white/[0.06] text-[#6d748a]'
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
  }
}
