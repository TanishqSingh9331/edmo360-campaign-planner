'use client';

import { useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { User } from '@/types/domain';

interface LoginViewProps {
  demoUsers: User[];
  onLogin: (userId: string) => Promise<void>;
}

export function LoginView({ demoUsers, onLogin }: LoginViewProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f6f7fb]">
      {/* Left Brand Panel */}
      <div className="lg:w-[46%] bg-animated-hero text-white p-8 lg:p-14 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-400/25 blur-3xl pointer-events-none animate-float" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl pointer-events-none animate-float-delayed" />

        <div className="relative z-10 flex items-center gap-3 animate-fade-in">
          <div className="h-10 w-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center backdrop-blur animate-bob">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight leading-none">EDMO 360</p>
            <p className="text-xs text-indigo-200 mt-0.5">Connected University</p>
          </div>
        </div>

        <div className="relative z-10 my-12 lg:my-0 max-w-md animate-fade-in-up delay-100">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium text-indigo-100 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            Agentic Admissions Marketing
          </div>
          <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight leading-tight">
            Campaign Planner with Human-in-the-Loop Governance
          </h1>
          <p className="mt-4 text-sm lg:text-base text-indigo-100/90 leading-relaxed">
            Turn event briefs into multi-channel plans, compliant ad copy, landing pages,
            and registration forms—while keeping people in control of every approval and launch.
          </p>

          <div className="mt-8 space-y-3">
            {[
              'Server-enforced compliance checks (Google 30/90 limits, promise blockers, email consent)',
              'Role-based access control separating Marketing from Admissions Advisors',
              'Immutable audit trail of every approval, edit, regeneration, and launch',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-indigo-100/90">
                <ShieldCheck className="h-4 w-4 text-emerald-300 mt-0.5 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-indigo-200/80">
          Fictional institution demo · <span className="font-mono">connected.example.edu</span>
        </div>
      </div>

      {/* Right Sign-In Panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-14">
        <div className="w-full max-w-md animate-fade-in-up delay-150">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              Demo SSO Portal
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
              Choose a Connected University Role
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Sign in with a fictional <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">@connected.example.edu</code>{' '}
              account to test both full Marketing access and Admissions Advisor RBAC enforcement.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 animate-shake">
              {error}
            </div>
          )}

          <div className="space-y-3">
            {demoUsers.map((user, idx) => {
              const isMarketing = user.role === 'MARKETING';
              return (
                <button
                  key={user.id}
                  type="button"
                  disabled={loadingId !== null}
                  onClick={() => handleSelect(user.id)}
                  style={{ animationDelay: `${200 + idx * 80}ms` }}
                  className={`w-full text-left card-interactive p-5 group animate-fade-in-up ${
                    isMarketing
                      ? 'hover:border-brand-400'
                      : 'hover:border-amber-400'
                  } disabled:opacity-60`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isMarketing
                            ? 'bg-brand-50 text-brand-600'
                            : 'bg-amber-50 text-amber-600'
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
                          <span className="text-sm font-semibold text-slate-900">
                            {user.name}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                              isMarketing
                                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                                : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
                            }`}
                          >
                            {isMarketing ? 'Full Access' : 'Restricted (403)'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{user.title}</p>
                        <p className="text-xs font-mono text-slate-400 mt-1">{user.email}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-slate-700 group-hover:translate-x-0.5 transition mt-1 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-slate-500 text-center">
            Sessions are stored in an HTTP-only HMAC-signed cookie verified on every API call.
          </p>
        </div>
      </div>
    </div>
  );
}
