import React, { useMemo, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Circle,
  BookOpen,
  ArrowRight,
  Award,
  RotateCcw,
} from 'lucide-react';
import type { ReadingPlan, ReadingPlanProgress, UiLanguage } from '../../../shared/types';
import { READING_PLANS } from '../../data/readingPlans';

export interface ReadingPlansPanelProps {
  lang: UiLanguage;
  progressList: ReadingPlanProgress[];
  onSaveProgress: (progress: ReadingPlanProgress) => void;
  onDeleteProgress?: (planId: string) => void;
  onNavigateToPassage: (bookId: number, chapter: number) => void;
}

export const ReadingPlansPanel: React.FC<ReadingPlansPanelProps> = ({
  lang,
  progressList,
  onSaveProgress,
  onDeleteProgress,
  onNavigateToPassage,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(READING_PLANS[0].id);

  const progressByPlanId = useMemo(() => {
    const map = new Map<string, ReadingPlanProgress>();
    for (const p of progressList) map.set(p.planId, p);
    return map;
  }, [progressList]);

  const activePlan: ReadingPlan = useMemo(
    () => READING_PLANS.find((p) => p.id === selectedPlanId) ?? READING_PLANS[0],
    [selectedPlanId]
  );

  const activeProgress = progressByPlanId.get(activePlan.id);

  const toggleDayComplete = (plan: ReadingPlan, dayNum: number) => {
    const now = new Date().toISOString();
    const existing = progressByPlanId.get(plan.id);
    const prevDays = existing?.completedDays ?? [];
    const exists = prevDays.includes(dayNum);
    const nextDays = exists
      ? prevDays.filter((d) => d !== dayNum)
      : [...prevDays, dayNum].sort((a, b) => a - b);

    const nextCurrent =
      plan.days.find((d) => !nextDays.includes(d.day))?.day ?? plan.durationDays;

    onSaveProgress({
      planId: plan.id,
      startedAt: existing?.startedAt ?? now,
      completedDays: nextDays,
      currentDay: nextCurrent,
      updatedAt: now,
    });
  };

  const completedCount = activeProgress?.completedDays.length ?? 0;
  const pct = Math.round((completedCount / activePlan.days.length) * 100);
  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - pct / 100);

  return (
    <div className="h-full flex flex-col bg-canvas overflow-hidden">
      {/* Header */}
      <div className="px-5 sm:px-8 py-5 border-b border-border bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold flex items-center gap-1.5">
            <CalendarCheck size={13} />
            {lang === 'ko' ? '체계적인 말씀 통독 여정' : 'Structured Scripture Reading Plans'}
          </div>
          <h1 className="text-2xl font-semibold text-ink scripture-text mt-0.5">
            {lang === 'ko' ? '성경 통독표' : 'Bible Reading Plans'}
          </h1>
          <p className="text-xs text-ink-secondary mt-1">
            {lang === 'ko'
              ? '매일의 읽기 분량을 클릭하면 성경 본문으로 바로 이동하며 완료 기록이 안전하게 저장됩니다.'
              : 'Click any daily reading to open directly in the Bible Reader and track your progress day by day.'}
          </p>
        </div>
      </div>

      {/* Main Layout: Plan Cards Left, Daily Checklist Right */}
      <div className="flex-1 min-h-0 max-w-6xl w-full mx-auto flex flex-col lg:grid lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        {/* Left: 5 Curated Plans */}
        <div className="lg:col-span-5 lg:min-h-0 lg:overflow-y-auto p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-border space-y-3">
          {READING_PLANS.map((plan) => {
            const prog = progressByPlanId.get(plan.id);
            const done = prog?.completedDays.length ?? 0;
            const planPct = Math.round((done / plan.days.length) * 100);
            const isSelected = plan.id === activePlan.id;

            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all space-y-2.5 ${
                  isSelected
                    ? 'bg-surface border-burgundy shadow-sm ring-1 ring-burgundy/25'
                    : 'bg-surface/65 border-border hover:bg-surface hover:border-border-strong'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-gold">
                      {lang === 'ko' ? plan.categoryKo : plan.category}
                    </span>
                    <h2 className="text-base font-semibold text-ink scripture-text mt-0.5">
                      {lang === 'ko' ? plan.nameKo : plan.name}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-elevated text-burgundy shrink-0">
                    {plan.durationDays} {lang === 'ko' ? '일' : 'days'}
                  </span>
                </div>

                <p className="text-xs text-ink-secondary leading-relaxed">
                  {lang === 'ko' ? plan.descriptionKo : plan.description}
                </p>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-ink-muted">
                    <span>
                      {done} / {plan.days.length} {lang === 'ko' ? '완료' : 'completed'}
                    </span>
                    <span className="font-semibold text-burgundy">{planPct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
                    <div
                      className="h-full rounded-full bg-burgundy transition-all"
                      style={{ width: `${planPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Plan Checklist */}
        <div className="lg:col-span-7 lg:min-h-0 lg:overflow-y-auto p-5 sm:p-7 pb-12 space-y-5">
          {/* Active Plan Summary Header with Progress Ring */}
          <div className="p-5 rounded-2xl bg-surface border border-border shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 flex-1 min-w-[200px]">
              <div className="text-[11px] uppercase tracking-widest text-gold font-semibold">
                {lang === 'ko' ? activePlan.categoryKo : activePlan.category}
              </div>
              <h2 className="text-xl font-semibold text-ink scripture-text">
                {lang === 'ko' ? activePlan.nameKo : activePlan.name}
              </h2>
              <p className="text-xs text-ink-secondary leading-relaxed">
                {lang === 'ko' ? activePlan.descriptionKo : activePlan.description}
              </p>
              {activeProgress && onDeleteProgress && completedCount > 0 && (
                <button
                  type="button"
                  onClick={() => onDeleteProgress(activePlan.id)}
                  className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-burgundy pt-1"
                >
                  <RotateCcw size={11} />
                  {lang === 'ko' ? '진행 기록 초기화' : 'Reset progress'}
                </button>
              )}
            </div>

            {/* SVG Progress Ring */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="var(--border-color)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="var(--accent-burgundy)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <span className="absolute text-xs font-bold text-ink">{pct}%</span>
              </div>
              {pct === 100 && <Award size={24} className="text-gold" />}
            </div>
          </div>

          {/* Day-by-Day Reading Checklist */}
          <div className="space-y-2">
            {activePlan.days.map((dayItem) => {
              const isDone = activeProgress?.completedDays.includes(dayItem.day) ?? false;
              const isNext = (activeProgress?.currentDay ?? 1) === dayItem.day && !isDone;

              return (
                <div
                  key={dayItem.day}
                  className={`p-3.5 rounded-xl border transition-all flex flex-wrap items-center justify-between gap-3 ${
                    isDone
                      ? 'bg-elevated/60 border-border opacity-85'
                      : isNext
                      ? 'bg-surface border-gold shadow-sm'
                      : 'bg-surface border-border hover:border-border-strong'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => toggleDayComplete(activePlan, dayItem.day)}
                      className="mt-0.5 shrink-0 text-burgundy hover:scale-105 transition-transform"
                      aria-label={isDone ? 'Mark incomplete' : 'Mark complete'}
                    >
                      {isDone ? (
                        <CheckCircle2 size={20} className="text-emerald-600" />
                      ) : (
                        <Circle size={20} className="text-ink-muted" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase text-gold">
                          {lang === 'ko' ? `${dayItem.day}일차` : `Day ${dayItem.day}`}
                        </span>
                        {isNext && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-gold-soft text-gold font-semibold">
                            {lang === 'ko' ? '오늘의 읽기' : 'Up Next'}
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-sm font-medium mt-0.5 ${
                          isDone ? 'line-through text-ink-muted' : 'text-ink'
                        }`}
                      >
                        {lang === 'ko' ? dayItem.titleKo : dayItem.title}
                      </div>
                    </div>
                  </div>

                  {/* Clickable Passage Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {dayItem.readings.map((r, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => onNavigateToPassage(r.bookId, r.startChapter)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-burgundy-soft text-burgundy hover:bg-burgundy hover:text-white text-xs font-medium transition-colors"
                      >
                        <BookOpen size={12} />
                        <span>{lang === 'ko' ? r.labelKo : r.label}</span>
                        <ArrowRight size={11} />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
