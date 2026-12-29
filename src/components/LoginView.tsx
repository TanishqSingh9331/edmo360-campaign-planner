'use client';

import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  GraduationCap,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { User } from '@/types/domain';
import { ThemeToggle } from './ThemeToggle';

interface LoginViewProps {
  demoUsers: User[];
  onLogin: (userId: string) => Promise<void>;
}

const PARTICLES = [
  { left: '12%', bottom: '8%', size: 6, delay: '0s', duration: '4.2s', color: 'bg-cyan-300' },
  { left: '28%', bottom: '4%', size: 5, delay: '1.1s', duration: '5.1s', color: 'bg-indigo-300' },
  { left: '46%', bottom: '12%', size: 7, delay: '0.5s', duration: '4.8s', color: 'bg-fuchsia-300' },
  { left: '66%', bottom: '6%', size: 4, delay: '2.0s', duration: '4.4s', color: 'bg-emerald-300' },
  { left: '82%', bottom: '10%', size: 6, delay: '0.8s', duration: '5.5s', color: 'bg-cyan-200' },
  { left: '91%', bottom: '18%', size: 5, delay: '1.7s', duration: '4.0s', color: 'bg-violet-300' },
];

export function LoginView({ demoUsers, onLogin }: LoginViewProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [spotlight, setSpotlight] = useState<{ id: string; x: number; y: number } | null>(null);

  async function handleSelect(userId: string) {
    setError(null);
    setLoadingId(userId);
    try {
      await onLogin(userId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoadingId(null);
    }
  }

  function handleMouseMove(id: string, e: React.MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({ id, x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f4f6fc] dark:bg-[#050811] transition-colors duration-500">
      {/* Left Luminous Animated Aurora Panel */}
      <div className="lg:w-[48%] relative overflow-hidden bg-[#070b18] text-white p-8 lg:p-14 flex flex-col justify-between min-h-[420px]">
        {/* Moving Cyber-Grid */}
        <div className="absolute inset-0 cyber-grid opacity-45 pointer-events-none" />

        {/* Bright Morphing Aurora Orbs */}
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/55 blur-[95px] animate-aurora-one pointer-events-none" />
        <div className="absolute right-[-70px] top-1/3 h-80 w-80 rounded-full bg-cyan-400/50 blur-[90px] animate-aurora-two pointer-events-none" />
        <div className="absolute left-1/4 -bottom-24 h-80 w-80 rounded-full bg-fuchsia-500/45 blur-[95px] animate-aurora-three pointer-events-none" />

        {/* Rising Sparkle Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className={`absolute rounded-full ${p.color} shadow-[0_0_12px_currentColor] animate-particle-rise`}
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>

        {/* Top Brand + Floating Live Pill */}
        <div className="relative z-10 flex items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-indigo-500 via-cyan-400 to-emerald-400 p-[1.5px] shadow-[0_0_24px_rgba(34,211,238,0.55)] animate-bob">
              <div className="h-full w-full rounded-[14px] bg-slate-950/90 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-cyan-300" />
              </div>
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight leading-none text-white">EDMO 360</p>
              <p className="text-xs text-cyan-200/80 mt-0.5">Connected University</p>
            </div>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300" />
            </span>
            API Live
          </div>
        </div>

        {/* Hero Copy with Flowing Gradient Text */}
        <div className="relative z-10 my-10 lg:my-0 max-w-lg animate-fade-in-up delay-100">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-100 backdrop-blur-md shadow-[0_0_24px_-6px_rgba(34,211,238,0.6)] mb-6 sheen-overlay">
            <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            Agentic Admissions Marketing
          </div>

          <h1 className="text-3xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
            Campaign Planner with{' '}
            <span className="text-gradient-animated">Human-in-the-Loop</span>{' '}
            Governance
          </h1>

          <p className="mt-5 text-sm lg:text-base text-slate-200/90 leading-relaxed">
            Turn event briefs into multi-channel plans, compliant ad copy, landing pages,
            and registration forms—while people approve every claim and launch.
          </p>

          <div className="mt-8 space-y-3">
            {[
              {
                text: 'Server-enforced compliance checks (Google 30/90 limits, promise blockers, email consent)',
                glow: 'text-emerald-300',
              },
              {
                text: 'Role-based access control separating Marketing from Admissions Advisors (403)',
                glow: 'text-cyan-300',
              },
              {
                text: 'Immutable audit trail of every approval, edit, regeneration, and launch',
                glow: 'text-fuchsia-300',
              },
            ].map((item, idx) => (
              <div
                key={item.text}
                style={{ animationDelay: `${220 + idx * 100}ms` }}
                className="flex items-start gap-3 text-sm text-slate-100/90 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-cyan-300/35 hover:translate-x-1 animate-fade-in-up"
              >
                <ShieldCheck className={`h-4 w-4 ${item.glow} mt-0.5 shrink-0`} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Floating Status Chips */}
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-mono text-indigo-200 backdrop-blur animate-bob">
              <Activity className="h-3 w-3 text-cyan-300" />
              18/18 tests passing
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-fuchsia-400/30 bg-fuchsia-500/15 px-2.5 py-1 text-[11px] font-mono text-fuchsia-200 backdrop-blur">
              offline + LLM ready
            </span>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400">
          Fictional institution demo · <span className="font-mono text-cyan-300/80">connected.example.edu</span>
        </div>
      </div>

      {/* Right Sign-In Panel (adapts seamlessly to Dark & Bright!) */}
      <div className="flex-1 flex flex-col justify-between p-6 lg:p-14 relative overflow-hidden">
        {/* Subtle ambient corner glow */}
        <div className="hidden dark:block absolute right-[-120px] top-[-120px] h-96 w-96 rounded-full bg-indigo-600/20 blur-[110px] pointer-events-none animate-aurora-two" />
        <div className="hidden dark:block absolute left-[-80px] bottom-[-100px] h-80 w-80 rounded-full bg-cyan-500/15 blur-[100px] pointer-events-none animate-aurora-one" />

        {/* Top Bar with Theme Toggle */}
        <div className="relative z-10 flex justify-end">
          <ThemeToggle />
        </div>

        <div className="relative z-10 flex-1 flex items-center justify-center">
          <div className="w-full max-w-md animate-fade-in-up delay-150">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
                Demo SSO Portal
              </p>
              <h2 className="mt-2 text-2xl lg:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Choose a Connected University Role
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Sign in with a fictional{' '}
                <code className="text-xs bg-indigo-50 text-indigo-700 dark:bg-white/10 dark:text-cyan-300 px-1.5 py-0.5 rounded font-mono">
                  @connected.example.edu
                </code>{' '}
                account to test both full Marketing access and Admissions Advisor RBAC enforcement.
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/15 px-4 py-3 text-sm text-rose-700 dark:text-rose-200 animate-shake">
                {error}
              </div>
            )}

            <div className="space-y-4">
              {demoUsers.map((user, idx) => {
                const isMarketing = user.role === 'MARKETING';
                const isLoading = loadingId === user.id;
                const spot = spotlight?.id === user.id ? spotlight : null;

                return (
                  <div
                    key={user.id}
                    style={{ animationDelay: `${200 + idx * 100}ms` }}
                    className={`relative rounded-2xl p-[1.5px] animate-fade-in-up transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.015] ${
                      isMarketing
                        ? 'bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 shadow-[0_0_24px_-8px_rgba(34,211,238,0.55)] hover:shadow-[0_0_38px_-6px_rgba(34,211,238,0.8)]'
                        : 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 shadow-[0_0_24px_-8px_rgba(251,146,60,0.45)] hover:shadow-[0_0_36px_-6px_rgba(251,146,60,0.75)]'
                    }`}
                  >
                    <button
                      type="button"
                      disabled={loadingId !== null}
                      onClick={() => handleSelect(user.id)}
                      onMouseMove={(e) => handleMouseMove(user.id, e)}
                      onMouseLeave={() => setSpotlight(null)}
                      className="relative w-full text-left rounded-[14.5px] bg-white dark:bg-[#0b1020] p-5 overflow-hidden group transition-colors duration-300 disabled:opacity-60 sheen-overlay"
                    >
                      {/* Mouse-tracking spotlight glow */}
                      {spot && (
                        <div
                          className="pointer-events-none absolute -inset-px transition-opacity duration-200"
                          style={{
                            background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, ${
                              isMarketing ? 'rgba(34,211,238,0.22)' : 'rgba(251,146,60,0.22)'
                            }, transparent 70%)`,
                          }}
                        />
                      )}

                      <div className="relative z-10 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                              isMarketing
                                ? 'bg-indigo-50 text-indigo-600 dark:bg-cyan-400/15 dark:text-cyan-300 dark:shadow-[0_0_16px_rgba(34,211,238,0.3)]'
                                : 'bg-amber-50 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300 dark:shadow-[0_0_16px_rgba(251,191,36,0.3)]'
                            }`}
                          >
                            {isMarketing ? (
                              <UserCheck className="h-5 w-5" />
                            ) : (
                              <Lock className="h-5 w-5" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-base font-bold text-slate-900 dark:text-white">
                                {user.name}
                              </span>
                              <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  isMarketing
                                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-400/40'
                                    : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/20 dark:text-amber-300 dark:ring-amber-400/40'
                                }`}
                              >
                                {isMarketing ? 'Full Access' : 'Restricted (403)'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                              {user.title}
                            </p>
                            <p className="text-xs font-mono text-slate-400 dark:text-slate-400 mt-1">
                              {user.email}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className={`h-5 w-5 mt-1 shrink-0 transition-all duration-300 group-hover:translate-x-1.5 ${
                            isMarketing
                              ? 'text-indigo-400 dark:text-cyan-300'
                              : 'text-amber-400 dark:text-amber-300'
                          } ${isLoading ? 'animate-ping' : ''}`}
                        />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="mt-7 text-xs text-slate-500 dark:text-slate-400 text-center">
              Sessions are stored in an HTTP-only HMAC-signed cookie verified on every API call.
            </p>
          </div>
        </div>

        <div className="h-4" />
      </div>
    </div>
  );
}
