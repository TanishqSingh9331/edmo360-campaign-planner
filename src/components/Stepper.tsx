'use client';

import {
  CheckCircle2,
  ClipboardList,
  FileText,
  History,
  Rocket,
  Sparkles,
} from 'lucide-react';
import type { Campaign } from '@/types/domain';

export type PlannerTab = 'brief' | 'recommendations' | 'drafts' | 'launch' | 'audit';

interface StepperProps {
  activeTab: PlannerTab;
  onSelect: (tab: PlannerTab) => void;
  campaign: Campaign | null;
}

export function Stepper({ activeTab, onSelect, campaign }: StepperProps) {
  const hasRecs = Boolean(campaign && campaign.recommendations.length > 0);
  const planApproved =
    campaign?.status === 'PLAN_APPROVED' || campaign?.status === 'LAUNCHED';
  const isLaunched = campaign?.status === 'LAUNCHED';
  const approvedAssets = campaign?.assets.filter((a) => a.status === 'APPROVED').length ?? 0;
  const totalAssets = campaign?.assets.length ?? 0;
  const allApproved = totalAssets > 0 && approvedAssets === totalAssets;

  const steps: Array<{
    id: PlannerTab;
    label: string;
    sublabel: string;
    icon: typeof ClipboardList;
    enabled: boolean;
    done: boolean;
  }> = [
    {
      id: 'brief',
      label: '1. Brief',
      sublabel: campaign ? campaign.brief.program : 'New event',
      icon: ClipboardList,
      enabled: true,
      done: Boolean(campaign),
    },
    {
      id: 'recommendations',
      label: '2. Plan',
      sublabel: hasRecs
        ? `${campaign!.recommendations.filter((r) => r.selected).length} selected`
        : '4–6 channels',
      icon: Sparkles,
      enabled: hasRecs,
      done: planApproved,
    },
    {
      id: 'drafts',
      label: '3. Drafts & Checks',
      sublabel: totalAssets > 0 ? `${approvedAssets}/${totalAssets} approved` : 'Copy, LP & form',
      icon: FileText,
      enabled: planApproved && totalAssets > 0,
      done: allApproved,
    },
    {
      id: 'launch',
      label: '4. Launch',
      sublabel: isLaunched ? 'Live' : allApproved ? 'Ready' : 'Locked',
      icon: Rocket,
      enabled: planApproved,
      done: isLaunched,
    },
    {
      id: 'audit',
      label: 'Audit Log',
      sublabel: 'Who, when, what',
      icon: History,
      enabled: true,
      done: false,
    },
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      {steps.map((step) => {
        const Icon = step.icon;
        const isActive = activeTab === step.id;
        return (
          <button
            key={step.id}
            type="button"
            disabled={!step.enabled}
            onClick={() => onSelect(step.id)}
            className={`group flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 shrink-0 ${
              isActive
                ? 'border-brand-500 bg-brand-50/80 text-brand-800 shadow-sm -translate-y-0.5'
                : step.enabled
                ? 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-slate-50 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.97]'
                : 'border-slate-200/60 bg-slate-50 text-slate-400 cursor-not-allowed'
            }`}
          >
            <div
              className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 ${
                step.done
                  ? 'bg-emerald-100 text-emerald-700'
                  : isActive
                  ? 'bg-brand-600 text-white scale-110 shadow-sm'
                  : 'bg-slate-100 text-slate-500 group-hover:scale-105'
              }`}
            >
              {step.done && step.id !== 'audit' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <Icon className="h-4 w-4" />
              )}
            </div>
            <div>
              <div className="text-xs font-semibold leading-tight whitespace-nowrap">
                {step.label}
              </div>
              <div
                className={`text-[11px] leading-tight mt-0.5 whitespace-nowrap ${
                  isActive ? 'text-brand-600' : 'text-slate-500'
                }`}
              >
                {step.sublabel}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
