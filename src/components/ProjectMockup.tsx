import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Radio,
  Flame,
  HeartPulse,
  Lock,
  Hand,
  BookOpen,
  Server,
  Gamepad2,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Activity,
} from 'lucide-react';
import { Project } from '../data/portfolio';

interface ProjectMockupProps {
  artwork: Project['artwork'];
  compact?: boolean;
}

/**
 * Crisp, realistic HTML/CSS product UI mockups replacing cartoon SVGs.
 * Each mockup mirrors the real architecture, metrics, and brand feel
 * of Rohan Timalsina's shipped projects.
 */
export const ProjectMockup: React.FC<ProjectMockupProps> = ({ artwork, compact = false }) => {
  const pad = compact ? 'p-3' : 'p-4 sm:p-5';

  switch (artwork) {
    /* 1. FIREGUARD NEXUS — Live Geospatial Wildfire Command Center */
    case 'fireguard':
      return (
        <div className="relative h-full w-full bg-[#090B12] text-white overflow-hidden select-none flex flex-col">
          {/* App Chrome */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0F121D] px-3.5 py-2">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="ml-2 flex items-center gap-1.5 font-mono text-[10px] font-medium text-white/75">
                <Flame className="h-3 w-3 text-amber-400" />
                fireguard.nexus / command
              </span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[8px] sm:text-[9px] font-semibold text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              WS LIVE
            </span>
          </div>

          {/* Dashboard Body */}
          <div className={`grid flex-1 grid-cols-12 gap-2.5 ${pad}`}>
            {/* Map Panel */}
            <div className="col-span-7 relative rounded-xl border border-white/10 bg-[#0D1322] overflow-hidden p-3 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 60% 52%, rgba(249,115,22,0.55), transparent 34%), radial-gradient(circle at 30% 35%, rgba(45,212,191,0.28), transparent 28%), linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 100% 100%, 24px 24px, 24px 24px',
                }}
              />
              {/* Pulsing Incident Pin */}
              <motion.div
                animate={{ scale: [1, 1.55, 1], opacity: [0.85, 0.25, 0.85] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-[56%] top-[46%] h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-400/70 bg-orange-500/20"
              />
              <div className="absolute left-[56%] top-[46%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_16px_#F59E0B]" />
              <div className="absolute left-[26%] top-[34%] h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_10px_#2DD4BF]" />
              <div className="absolute left-[74%] top-[68%] h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_10px_#2DD4BF]" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-md bg-black/60 backdrop-blur-sm px-2 py-1 font-mono text-[9px] text-white/85 border border-white/10">
                  <MapPin className="h-2.5 w-2.5 text-amber-400" /> Chitwan Sector
                </span>
                <span className="rounded-md bg-orange-500/20 px-2 py-1 font-mono text-[9px] font-semibold text-orange-300 border border-orange-400/30">
                  YOLOv8 94%
                </span>
              </div>

              <div className="relative z-10 flex items-end justify-between gap-2 rounded-lg bg-black/55 backdrop-blur-sm px-2 py-1.5 border border-white/10">
                <div>
                  <div className="font-mono text-[7px] sm:text-[8px] uppercase text-white/50">Active Sites</div>
                  <div className="font-display text-xs sm:text-sm font-bold leading-none mt-0.5 whitespace-nowrap">32 Nepal</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[7px] sm:text-[8px] uppercase text-white/50">Spread</div>
                  <div className="font-mono text-[8px] sm:text-[10px] font-semibold text-teal-300 whitespace-nowrap">48h Sim</div>
                </div>
              </div>
            </div>

            {/* Right Telemetry Column */}
            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="rounded-xl border border-white/10 bg-[#121626] p-2.5">
                <div className="flex items-center justify-between font-mono text-[8px] uppercase text-white/50">
                  <span>Risk Index</span>
                  <span className="text-amber-400 font-semibold">HIGH</span>
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-white leading-none">
                    87
                  </span>
                  <span className="font-mono text-[10px] text-white/40">/100</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                </div>
              </div>

              {/* Mini Forecast Bars */}
              <div className="flex-1 rounded-xl border border-white/10 bg-[#121626] p-2.5 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[8px] uppercase text-white/50">
                  <span>48h Risk</span>
                  <Radio className="h-2.5 w-2.5 text-violet-400" />
                </div>
                <div className="flex items-end gap-1 h-12 mt-1">
                  {[38, 46, 55, 62, 74, 82, 87, 79, 68].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm"
                      style={{
                        height: `${h}%`,
                        background:
                          h > 75
                            ? 'linear-gradient(180deg, #F5B700, #F97316)'
                            : 'linear-gradient(180deg, #8B5CF6, #5B21FF)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    /* 2. NEOPAILA — Editorial Heritage Storytelling Platform */
    case 'neopaila':
      return (
        <div className="relative h-full w-full bg-[#FAF7F2] text-[#1C1612] overflow-hidden select-none flex flex-col">
          {/* Clean Browser Bar */}
          <div className="flex items-center justify-between border-b border-[#1C1612]/10 bg-white px-3.5 py-2">
            <span className="font-serif italic text-sm font-semibold text-[#1C1612]">NeoPaila</span>
            <div className="rounded-full bg-[#F3EFE8] px-3 py-0.5 font-mono text-[9px] text-[#6E6259]">
              neopaila.vercel.app
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5B21FF]" />
          </div>

          {/* Editorial Magazine Preview */}
          <div className={`flex-1 flex flex-col justify-between ${pad}`}>
            <div className="grid grid-cols-12 gap-3 flex-1">
              <div className="col-span-7 flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#2B1424] via-[#4C1D42] to-[#9A3455] p-3.5 text-white relative overflow-hidden">
                <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm px-2.5 py-0.5 font-mono text-[8px] uppercase tracking-wider">
                  Featured Essay
                </div>
                <div className="relative z-10 mt-auto">
                  <div className="font-serif text-xl sm:text-2xl leading-[1.05]">
                    Stories Carved in <span className="italic text-[#FDE68A]">Stone &amp; Memory</span>
                  </div>
                  <div className="mt-1.5 font-sans text-[10px] text-white/80">
                    Preserving Nepal’s rituals, valleys &amp; oral heritage.
                  </div>
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-2">
                {[
                  { title: 'Patan Courtyards', tag: 'Architecture', tint: '#E7E0D4' },
                  { title: 'Indra Jatra', tag: 'Living Ritual', tint: '#EFE2DB' },
                  { title: 'Upper Mustang', tag: 'Sacred Places', tint: '#DCE5E1' },
                ].map((s) => (
                  <div
                    key={s.title}
                    className="flex-1 rounded-lg border border-[#1C1612]/10 p-2 flex flex-col justify-between"
                    style={{ backgroundColor: s.tint }}
                  >
                    <span className="font-mono text-[8px] uppercase tracking-wider text-[#6E6259]">
                      {s.tag}
                    </span>
                    <span className="font-serif text-sm font-medium leading-tight text-[#1C1612]">
                      {s.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    /* 3. SECURE WEB CHAT — Kyber Post-Quantum E2EE Client */
    case 'kyber':
      return (
        <div className="relative h-full w-full bg-[#071117] text-white overflow-hidden select-none flex flex-col">
          <div className="flex items-center justify-between border-b border-teal-400/15 bg-[#0A1820] px-3.5 py-2">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium text-teal-300">
              <Lock className="h-3 w-3" /> Uunchai • Kyber-768 E2EE
            </span>
            <span className="rounded-full bg-teal-400/15 px-2 py-0.5 font-mono text-[8px] font-semibold text-teal-300 border border-teal-400/30">
              ML-KEM ACTIVE
            </span>
          </div>

          <div className={`flex-1 flex flex-col justify-between gap-2 ${pad}`}>
            <div className="rounded-lg border border-teal-400/20 bg-teal-950/40 px-2.5 py-1.5 font-mono text-[9px] text-teal-200/90 flex items-center justify-between">
              <span>handshake: encaps(pk_768) → shared_key</span>
              <ShieldCheck className="h-3 w-3 text-teal-300 shrink-0" />
            </div>

            <div className="space-y-2 flex-1 flex flex-col justify-center">
              <div className="max-w-[78%] rounded-2xl rounded-tl-sm bg-white/8 border border-white/10 px-3 py-1.5">
                <div className="font-mono text-[8px] text-white/40 mb-0.5">US Mentor • verified</div>
                <div className="text-[11px] text-white/90">Lattice test vector passed across all rounds.</div>
              </div>
              <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm bg-[#5B21FF] px-3 py-1.5">
                <div className="font-mono text-[8px] text-white/60 mb-0.5">Rohan • KTM</div>
                <div className="text-[11px] text-white">Pushing the paper draft &amp; benchmark notes now.</div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0D1E28] px-3 py-1.5 font-mono text-[9px] text-white/50">
              <span>AES-256-GCM • cipher 0x9f3c...a81e</span>
              <span className="text-amber-300">Paper Co-Authored</span>
            </div>
          </div>
        </div>
      );

    /* 4. HEALTHGUARD AI — Dual ML Clinical Screening Dashboard */
    case 'healthguard':
      return (
        <div className="relative h-full w-full bg-[#0C0B14] text-white overflow-hidden select-none flex flex-col">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#131120] px-3.5 py-2">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-medium text-white/80">
              <HeartPulse className="h-3 w-3 text-rose-400" /> HealthGuard AI • Diagnostics
            </span>
            <span className="font-mono text-[9px] text-violet-300">KU Codeware</span>
          </div>

          <div className={`grid flex-1 grid-cols-2 gap-2.5 ${pad}`}>
            <div className="rounded-xl border border-white/10 bg-[#151324] p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] uppercase text-white/50">XGBoost Heart</span>
                <Activity className="h-3 w-3 text-amber-400" />
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-amber-300 leading-none">
                  0.87
                </div>
                <div className="font-mono text-[9px] text-white/55 mt-0.5">ROC-AUC • ~84% Acc</div>
              </div>
              <div className="space-y-1.5">
                {[
                  { k: 'BP', w: '72%', c: '#F5B700' },
                  { k: 'Chol', w: '64%', c: '#8B5CF6' },
                  { k: 'Age', w: '51%', c: '#2DD4BF' },
                ].map((f) => (
                  <div key={f.k} className="flex items-center gap-2 font-mono text-[8px]">
                    <span className="w-7 text-white/50">{f.k}</span>
                    <div className="h-1.5 flex-1 rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full"
                        style={{ width: f.w, backgroundColor: f.c }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0E1A22] p-3 flex flex-col justify-between">
              <div className="font-mono text-[8px] uppercase text-white/50">CNN Chest X-Ray</div>
              <div className="my-1.5 flex items-center justify-center rounded-lg border border-teal-400/20 bg-teal-950/35 py-4">
                <div className="flex gap-2 items-center">
                  <div className="h-10 w-6 rounded-full bg-teal-300/20 border border-teal-300/50" />
                  <div className="h-10 w-6 rounded-full bg-rose-400/25 border border-rose-300/60" />
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="text-teal-300 font-semibold">F1 ~0.90</span>
                <span className="text-white/55">~73% Acc</span>
              </div>
            </div>
          </div>
        </div>
      );

    /* 5. ASL BRIDGE — Offline Real-Time Sign Recognition Studio */
    case 'asl':
      return (
        <div className="relative h-full w-full bg-[#090F18] text-white overflow-hidden select-none flex flex-col">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0F1724] px-3.5 py-2">
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-white/80">
              <Hand className="h-3 w-3 text-teal-300" /> ASL Bridge • MediaPipe + ONNX
            </span>
            <span className="rounded-full bg-violet-500/20 px-2 py-0.5 font-mono text-[8px] font-semibold text-violet-300 border border-violet-400/30">
              0% CLOUD
            </span>
          </div>

          <div className={`grid flex-1 grid-cols-12 gap-2.5 ${pad}`}>
            <div className="col-span-6 rounded-xl border border-teal-400/25 bg-[#0D1A28] p-3 flex flex-col justify-between relative overflow-hidden">
              <span className="font-mono text-[8px] text-teal-300">21 Landmarks • CPU</span>
              {/* Minimal wireframe geometric diamond representing normalized hand vector */}
              <div className="mx-auto my-1 h-14 w-14 rounded-2xl border border-dashed border-teal-300/50 flex items-center justify-center bg-teal-400/5">
                <Hand className="h-7 w-7 text-teal-300" />
              </div>
              <div className="rounded-md bg-black/50 px-2 py-1 font-mono text-[9px] text-white/80 text-center">
                Detected: <span className="text-amber-300 font-semibold">HELLO</span>
              </div>
            </div>

            <div className="col-span-6 flex flex-col justify-between gap-2">
              <div className="rounded-xl border border-white/10 bg-[#121C2B] p-2.5 space-y-2">
                {[
                  { label: 'HELLO', pct: 96, c: '#2DD4BF' },
                  { label: 'THANK YOU', pct: 18, c: '#8B5CF6' },
                  { label: 'PLEASE', pct: 9, c: '#64748B' },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="flex justify-between font-mono text-[8px] mb-1">
                      <span className="text-white/80">{r.label}</span>
                      <span className="text-white/55">{r.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${r.pct}%`, backgroundColor: r.c }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-[8px]">
                <div className="rounded-lg bg-white/5 border border-white/10 px-2 py-1.5 text-center">
                  <div className="text-white font-bold text-[11px]">36</div>
                  <div className="text-white/45">Static</div>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 px-2 py-1.5 text-center">
                  <div className="text-white font-bold text-[11px]">25</div>
                  <div className="text-white/45">Dynamic</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    /* 6. STUDYHUB — Cross-Platform SaaS Student Ecosystem */
    case 'studyhub':
      return (
        <div className="relative h-full w-full bg-[#F7F6FC] text-[#141026] overflow-hidden select-none flex flex-col">
          <div className="flex items-center justify-between border-b border-[#141026]/10 bg-white px-3.5 py-2">
            <span className="flex items-center gap-1.5 font-display text-xs font-bold text-[#141026]">
              <BookOpen className="h-3.5 w-3.5 text-[#5B21FF]" /> StudyHub
            </span>
            <span className="rounded-full bg-[#5B21FF]/10 px-2 py-0.5 font-mono text-[8px] font-semibold text-[#5B21FF]">
              React + .NET 8 + Expo
            </span>
          </div>

          <div className={`grid flex-1 grid-cols-12 gap-2.5 ${pad}`}>
            <div className="col-span-8 flex flex-col gap-2">
              <div className="rounded-xl bg-[#5B21FF] p-3 text-white">
                <div className="font-mono text-[8px] uppercase text-white/70">Workspace</div>
                <div className="font-display text-base font-bold mt-0.5">
                  Notes, Papers &amp; Topper Insights
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 flex-1">
                <div className="rounded-xl border border-[#141026]/10 bg-white p-2.5 flex flex-col justify-between">
                  <span className="font-mono text-[8px] text-[#5B21FF] font-semibold">LIBRARY</span>
                  <div>
                    <span className="font-display text-xs font-bold block">Past Papers</span>
                    <span className="font-mono text-[8px] text-[#6E6A7C]">140+ solutions</span>
                  </div>
                </div>
                <div className="rounded-xl border border-[#141026]/10 bg-white p-2.5 flex flex-col justify-between">
                  <span className="font-mono text-[8px] text-emerald-600 font-semibold">AUTH</span>
                  <div>
                    <span className="font-display text-xs font-bold block">JWT + RBAC</span>
                    <span className="font-mono text-[8px] text-[#6E6A7C]">Role-verified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Companion Mobile Frame */}
            <div className="col-span-4 rounded-2xl border-2 border-[#141026] bg-[#141026] p-1.5 flex flex-col">
              <div className="flex-1 rounded-xl bg-white p-2 flex flex-col justify-between">
                <div className="h-1.5 w-8 mx-auto rounded-full bg-[#141026]/15" />
                <div className="space-y-1.5 my-1">
                  <div className="h-6 rounded-md bg-[#5B21FF]/15 border border-[#5B21FF]/25" />
                  <div className="h-4 rounded-md bg-[#F3F2F8]" />
                  <div className="h-4 rounded-md bg-[#F3F2F8] w-3/4" />
                </div>
                <div className="rounded-md bg-[#141026] py-1 text-center font-mono text-[7px] font-semibold text-white">
                  SYNCED
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    /* 7. VISIONIQ BACKEND — Clean TypeScript API Inspector */
    case 'visioniq':
      return (
        <div className="relative h-full w-full bg-[#0A0912] text-white overflow-hidden select-none flex flex-col">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#121020] px-3.5 py-2">
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-violet-300">
              <Server className="h-3 w-3" /> visioniq-backend • Express TS
            </span>
            <span className="font-mono text-[8px] text-emerald-300">Supabase • Postgres</span>
          </div>

          <div className={`flex-1 flex flex-col justify-between gap-2 ${pad} font-mono`}>
            <div className="space-y-1.5">
              {[
                { m: 'POST', path: '/api/v1/auth/session', s: '200 OK', c: '#2DD4BF' },
                { m: 'GET', path: '/api/v1/symptoms/log', s: '200 OK', c: '#8B5CF6' },
                { m: 'GET', path: '/api/v1/family/history', s: '200 OK', c: '#A78BFA' },
                { m: 'POST', path: '/api/v1/appointments', s: '201', c: '#F5B700' },
              ].map((ep) => (
                <div
                  key={ep.path}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-[#141224] px-2.5 py-1.5 text-[9px]"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded px-1.5 py-0.5 text-[8px] font-bold text-[#0A0812]"
                      style={{ backgroundColor: ep.c }}
                    >
                      {ep.m}
                    </span>
                    <span className="text-white/85">{ep.path}</span>
                  </div>
                  <span className="text-emerald-300">{ep.s}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0D0C18] p-2.5 text-[9px] text-white/75 leading-relaxed">
              <div className="text-violet-300">{`{`}</div>
              <div className="pl-3">
                <span className="text-teal-300">&quot;status&quot;</span>: <span className="text-amber-300">&quot;healthy&quot;</span>,
              </div>
              <div className="pl-3">
                <span className="text-teal-300">&quot;db&quot;</span>: <span className="text-amber-300">&quot;postgresql/supabase&quot;</span>
              </div>
              <div className="text-violet-300">{`}`}</div>
            </div>
          </div>
        </div>
      );

    /* 8. ECHO — Modern Godot Indie Game Dev Showcase */
    case 'echo':
      return (
        <div className="relative h-full w-full bg-[#0E1310] text-white overflow-hidden select-none flex flex-col">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141C17] px-3.5 py-2">
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
              <Gamepad2 className="h-3 w-3" /> ECHO • Godot 4 / GDScript
            </span>
            <span className="font-mono text-[8px] text-amber-300">DAY 04 • 60 FPS</span>
          </div>

          <div className={`flex-1 flex flex-col justify-between gap-2.5 ${pad}`}>
            <div className="flex-1 rounded-xl border border-emerald-400/20 bg-gradient-to-br from-[#182834] via-[#261B4A] to-[#4A3222] p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[8px]">
                <span className="rounded-md bg-black/45 px-2 py-0.5 text-emerald-300">
                  ● Ghost Replay Loop
                </span>
                <span className="rounded-md bg-black/45 px-2 py-0.5 text-amber-200">
                  Day/Night Cycle
                </span>
              </div>
              <div className="my-2 flex items-center gap-2 font-mono text-[8px] text-white/60">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#6EE7B7]" />
                <span className="flex-1 border-t border-dashed border-amber-300/60" />
                <span className="h-2.5 w-2.5 rounded-full border border-dashed border-white/80" />
                <span className="text-amber-200">echo_t+2.4s</span>
              </div>
              <div className="font-display text-lg font-bold tracking-tight text-white">
                Record your path. Let your echo finish it.
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#0A0E0C] px-3 py-2 font-mono text-[9px] text-emerald-200/85 flex items-center justify-between">
              <span>func _physics_process(delta): replay_ghost()</span>
              <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" />
            </div>
          </div>
        </div>
      );
  }
};
