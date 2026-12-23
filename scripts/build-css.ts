import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dir, '..');

// Tailwind-compatible JIT CSS generator for offline builds
const COLORS: Record<string, string> = {
  transparent: 'transparent',
  current: 'currentColor',
  white: '#ffffff',
  black: '#000000',
  canvas: 'var(--bg-canvas)',
  surface: 'var(--bg-surface)',
  elevated: 'var(--bg-elevated)',
  subtle: 'var(--bg-subtle)',
  ink: 'var(--text-primary)',
  'ink-secondary': 'var(--text-secondary)',
  'ink-muted': 'var(--text-muted)',
  burgundy: 'var(--accent-burgundy)',
  'burgundy-soft': 'var(--accent-burgundy-soft)',
  'burgundy-hover': 'var(--accent-burgundy-hover)',
  gold: 'var(--accent-gold)',
  'gold-soft': 'var(--accent-gold-soft)',
  border: 'var(--border-color)',
  'border-strong': 'var(--border-strong)',
  redletter: 'var(--red-letter)',
  // Standard palette
  'amber-50': '#fffbeb', 'amber-100': '#fef3c7', 'amber-200': '#fde68a', 'amber-300': '#fcd34d',
  'amber-400': '#fbbf24', 'amber-500': '#f59e0b', 'amber-600': '#d97706', 'amber-700': '#b45309',
  'amber-800': '#92400e', 'amber-900': '#78350f',
  'yellow-100': '#fef9c3', 'yellow-200': '#fef08a', 'yellow-300': '#fde047', 'yellow-400': '#facc15', 'yellow-500': '#eab308', 'yellow-600': '#ca8a04', 'yellow-700': '#a16207',
  'red-50': '#fef2f2', 'red-100': '#fee2e2', 'red-200': '#fecaca', 'red-300': '#fca5a5',
  'red-400': '#f87171', 'red-500': '#ef4444', 'red-600': '#dc2626', 'red-700': '#b91c1c', 'red-800': '#991b1b', 'red-900': '#7f1d1d',
  'rose-50': '#fff1f2', 'rose-100': '#ffe4e6', 'rose-200': '#fecdd3', 'rose-300': '#fda4af',
  'rose-400': '#fb7185', 'rose-500': '#f43f5e', 'rose-600': '#e11d48', 'rose-700': '#be123c', 'rose-800': '#9f1239', 'rose-900': '#881337',
  'emerald-50': '#ecfdf5', 'emerald-100': '#d1fae5', 'emerald-200': '#a7f3d0', 'emerald-300': '#6ee7b7',
  'emerald-400': '#34d399', 'emerald-500': '#10b981', 'emerald-600': '#059669', 'emerald-700': '#047857', 'emerald-800': '#065f46',
  'green-50': '#f0fdf4', 'green-100': '#dcfce7', 'green-200': '#bbf7d0', 'green-300': '#86efac',
  'green-400': '#4ade80', 'green-500': '#22c55e', 'green-600': '#16a34a', 'green-700': '#15803d', 'green-800': '#166534',
  'teal-50': '#f0fdfa', 'teal-100': '#ccfbf1', 'teal-500': '#14b8a6', 'teal-600': '#0d9488', 'teal-700': '#0f766e',
  'sky-50': '#f0f9ff', 'sky-100': '#e0f2fe', 'sky-200': '#bae6fd', 'sky-300': '#7dd3fc',
  'sky-400': '#38bdf8', 'sky-500': '#0ea5e9', 'sky-600': '#0284c7', 'sky-700': '#0369a1', 'sky-800': '#075985', 'sky-900': '#0c4a6e',
  'blue-50': '#eff6ff', 'blue-100': '#dbeafe', 'blue-200': '#bfdbfe', 'blue-300': '#93c5fd',
  'blue-400': '#60a5fa', 'blue-500': '#3b82f6', 'blue-600': '#2563eb', 'blue-700': '#1d4ed8', 'blue-800': '#1e40af', 'blue-900': '#1e3a8a',
  'indigo-50': '#eef2ff', 'indigo-100': '#e0e7ff', 'indigo-200': '#c7d2fe', 'indigo-500': '#6366f1', 'indigo-600': '#4f46e5', 'indigo-700': '#4338ca', 'indigo-800': '#3730a3',
  'purple-50': '#faf5ff', 'purple-100': '#f3e8ff', 'purple-200': '#e9d5ff', 'purple-300': '#d8b4fe',
  'purple-400': '#c084fc', 'purple-500': '#a855f7', 'purple-600': '#9333ea', 'purple-700': '#7e22ce', 'purple-800': '#6b21a8', 'purple-900': '#581c87',
  'violet-50': '#f5f3ff', 'violet-100': '#ede9fe', 'violet-500': '#8b5cf6', 'violet-600': '#7c3aed',
  'orange-50': '#fff7ed', 'orange-100': '#ffedd5', 'orange-200': '#fed7aa', 'orange-400': '#fb923c', 'orange-500': '#f97316', 'orange-600': '#ea580c', 'orange-700': '#c2410c',
  'stone-50': '#fafaf9', 'stone-100': '#f5f5f4', 'stone-200': '#e7e5e4', 'stone-300': '#d6d3d1',
  'stone-400': '#a8a29e', 'stone-500': '#78716c', 'stone-600': '#57534e', 'stone-700': '#44403c', 'stone-800': '#292524', 'stone-900': '#1c1917',
  'slate-50': '#f8fafc', 'slate-100': '#f1f5f9', 'slate-200': '#e2e8f0', 'slate-300': '#cbd5e1',
  'slate-400': '#94a3b8', 'slate-500': '#64748b', 'slate-600': '#475569', 'slate-700': '#334155', 'slate-800': '#1e293b', 'slate-900': '#0f172a',
  'gray-50': '#f9fafb', 'gray-100': '#f3f4f6', 'gray-200': '#e5e7eb', 'gray-300': '#d1d5db',
  'gray-400': '#9ca3af', 'gray-500': '#6b7280', 'gray-600': '#4b5563', 'gray-700': '#374151', 'gray-800': '#1f2937', 'gray-900': '#111827',
};

const SPACING: Record<string, string> = {
  '0': '0px',
  px: '1px',
  '0.5': '0.125rem',
  '1': '0.25rem',
  '1.5': '0.375rem',
  '2': '0.5rem',
  '2.5': '0.625rem',
  '3': '0.75rem',
  '3.5': '0.875rem',
  '4': '1rem',
  '5': '1.25rem',
  '6': '1.5rem',
  '7': '1.75rem',
  '8': '2rem',
  '9': '2.25rem',
  '10': '2.5rem',
  '11': '2.75rem',
  '12': '3rem',
  '14': '3.5rem',
  '16': '4rem',
  '20': '5rem',
  '24': '6rem',
  '28': '7rem',
  '32': '8rem',
  '36': '9rem',
  '40': '10rem',
  '44': '11rem',
  '48': '12rem',
  '52': '13rem',
  '56': '14rem',
  '60': '15rem',
  '64': '16rem',
  '72': '18rem',
  '80': '20rem',
  '96': '24rem',
  auto: 'auto',
  full: '100%',
  screen: '100vw',
  min: 'min-content',
  max: 'max-content',
  fit: 'fit-content',
  '1/2': '50%',
  '1/3': '33.333333%',
  '2/3': '66.666667%',
  '1/4': '25%',
  '3/4': '75%',
  '1/5': '20%',
  '2/5': '40%',
  '3/5': '60%',
  '4/5': '80%',
};

const MAX_W: Record<string, string> = {
  none: 'none',
  xs: '20rem',
  sm: '24rem',
  md: '28rem',
  lg: '32rem',
  xl: '36rem',
  '2xl': '42rem',
  '3xl': '48rem',
  '4xl': '56rem',
  '5xl': '64rem',
  '6xl': '72rem',
  '7xl': '80rem',
  full: '100%',
  prose: '65ch',
  screen: '100vw',
};

const FONT_SIZES: Record<string, [string, string]> = {
  xs: ['0.75rem', '1rem'],
  sm: ['0.875rem', '1.25rem'],
  base: ['1rem', '1.5rem'],
  lg: ['1.125rem', '1.75rem'],
  xl: ['1.25rem', '1.75rem'],
  '2xl': ['1.5rem', '2rem'],
  '3xl': ['1.875rem', '2.25rem'],
  '4xl': ['2.25rem', '2.5rem'],
  '5xl': ['3rem', '1'],
};

const RADII: Record<string, string> = {
  none: '0px',
  sm: '0.125rem',
  DEFAULT: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
};

const BREAKPOINTS: Record<string, string> = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

function escapeClass(cls: string): string {
  return cls.replace(/([^\w-])/g, '\\$1');
}

function resolveColor(token: string): string | null {
  if (!token) return null;
  // Arbitrary color [#abc] or [var(...)]
  if (token.startsWith('[') && token.endsWith(']')) {
    return token.slice(1, -1).replace(/_/g, ' ');
  }
  const slashIdx = token.lastIndexOf('/');
  let base = token;
  let alpha: number | null = null;
  if (slashIdx > 0) {
    base = token.slice(0, slashIdx);
    const alphaRaw = token.slice(slashIdx + 1);
    const parsed = Number(alphaRaw);
    if (!Number.isNaN(parsed)) alpha = parsed / 100;
  }

  const resolved = COLORS[base];
  if (!resolved) return null;
  if (alpha === null) return resolved;

  // Apply alpha cleanly using color-mix for CSS vars or rgba for hex
  if (resolved.startsWith('#') && resolved.length === 7) {
    const r = parseInt(resolved.slice(1, 3), 16);
    const g = parseInt(resolved.slice(3, 5), 16);
    const b = parseInt(resolved.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return `color-mix(in srgb, ${resolved} ${Math.round(alpha * 100)}%, transparent)`;
}

function resolveSpace(token: string, forHeight = false): string | null {
  if (token.startsWith('[') && token.endsWith(']')) {
    return token.slice(1, -1).replace(/_/g, ' ');
  }
  if (token === 'screen' && forHeight) return '100dvh';
  if (token === 'dvh' || token === 'screen-dvh') return '100dvh';
  if (SPACING[token]) return SPACING[token];
  if (/^\d+(\.\d+)?$/.test(token)) {
    return `${Number(token) * 0.25}rem`;
  }
  return null;
}

function compileUtility(rawUtil: string): string | null {
  let neg = false;
  let util = rawUtil;
  if (util.startsWith('-')) {
    neg = true;
    util = util.slice(1);
  }
  const sign = neg ? '-' : '';

  // Static map
  const statics: Record<string, string> = {
    block: 'display: block',
    inline: 'display: inline',
    'inline-block': 'display: inline-block',
    flex: 'display: flex',
    'inline-flex': 'display: inline-flex',
    grid: 'display: grid',
    'inline-grid': 'display: inline-grid',
    hidden: 'display: none',
    contents: 'display: contents',
    table: 'display: table',
    relative: 'position: relative',
    absolute: 'position: absolute',
    fixed: 'position: fixed',
    sticky: 'position: sticky',
    static: 'position: static',
    visible: 'visibility: visible',
    invisible: 'visibility: hidden',
    'flex-row': 'flex-direction: row',
    'flex-row-reverse': 'flex-direction: row-reverse',
    'flex-col': 'flex-direction: column',
    'flex-col-reverse': 'flex-direction: column-reverse',
    'flex-wrap': 'flex-wrap: wrap',
    'flex-nowrap': 'flex-wrap: nowrap',
    'flex-1': 'flex: 1 1 0%',
    'flex-auto': 'flex: 1 1 auto',
    'flex-initial': 'flex: 0 1 auto',
    'flex-none': 'flex: none',
    'flex-grow': 'flex-grow: 1',
    'flex-grow-0': 'flex-grow: 0',
    'flex-shrink': 'flex-shrink: 1',
    'flex-shrink-0': 'flex-shrink: 0',
    grow: 'flex-grow: 1',
    'grow-0': 'flex-grow: 0',
    shrink: 'flex-shrink: 1',
    'shrink-0': 'flex-shrink: 0',
    'min-h-0': 'min-height: 0px',
    'min-w-0': 'min-width: 0px',
    'stroke-1': 'stroke-width: 1',
    'stroke-2': 'stroke-width: 2',
    'drop-shadow': 'filter: drop-shadow(0 1px 2px rgba(0,0,0,0.12))',
    'drop-shadow-sm': 'filter: drop-shadow(0 1px 1px rgba(0,0,0,0.08))',
    'drop-shadow-md': 'filter: drop-shadow(0 4px 3px rgba(0,0,0,0.12))',
    'drop-shadow-lg': 'filter: drop-shadow(0 10px 8px rgba(0,0,0,0.16))',
    'items-start': 'align-items: flex-start',
    'items-end': 'align-items: flex-end',
    'items-center': 'align-items: center',
    'items-baseline': 'align-items: baseline',
    'items-stretch': 'align-items: stretch',
    'justify-start': 'justify-content: flex-start',
    'justify-end': 'justify-content: flex-end',
    'justify-center': 'justify-content: center',
    'justify-between': 'justify-content: space-between',
    'justify-around': 'justify-content: space-around',
    'justify-evenly': 'justify-content: space-evenly',
    'self-auto': 'align-self: auto',
    'self-start': 'align-self: flex-start',
    'self-end': 'align-self: flex-end',
    'self-center': 'align-self: center',
    'self-stretch': 'align-self: stretch',
    'place-items-center': 'place-items: center',
    'overflow-auto': 'overflow: auto',
    'overflow-hidden': 'overflow: hidden',
    'overflow-visible': 'overflow: visible',
    'overflow-scroll': 'overflow: scroll',
    'overflow-x-auto': 'overflow-x: auto',
    'overflow-y-auto': 'overflow-y: auto',
    'overflow-x-hidden': 'overflow-x: hidden',
    'overflow-y-hidden': 'overflow-y: hidden',
    'overflow-y-scroll': 'overflow-y: scroll',
    'overscroll-contain': 'overscroll-behavior: contain',
    italic: 'font-style: italic',
    'not-italic': 'font-style: normal',
    uppercase: 'text-transform: uppercase',
    lowercase: 'text-transform: lowercase',
    capitalize: 'text-transform: capitalize',
    'normal-case': 'text-transform: none',
    underline: 'text-decoration-line: underline',
    'line-through': 'text-decoration-line: line-through',
    'no-underline': 'text-decoration-line: none',
    'underline-offset-2': 'text-underline-offset: 2px',
    'underline-offset-4': 'text-underline-offset: 4px',
    truncate: 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap',
    'text-ellipsis': 'text-overflow: ellipsis',
    'text-left': 'text-align: left',
    'text-center': 'text-align: center',
    'text-right': 'text-align: right',
    'text-justify': 'text-align: justify',
    'align-top': 'vertical-align: top',
    'align-middle': 'vertical-align: middle',
    'align-bottom': 'vertical-align: bottom',
    'align-super': 'vertical-align: super',
    'whitespace-nowrap': 'white-space: nowrap',
    'whitespace-pre-wrap': 'white-space: pre-wrap',
    'whitespace-pre-line': 'white-space: pre-line',
    'whitespace-normal': 'white-space: normal',
    'break-words': 'overflow-wrap: break-word',
    'break-all': 'word-break: break-all',
    'select-none': 'user-select: none',
    'select-text': 'user-select: text',
    'select-all': 'user-select: all',
    'tabular-nums': 'font-variant-numeric: tabular-nums',
    'antialiased': '-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale',
    'font-light': 'font-weight: 300',
    'font-normal': 'font-weight: 400',
    'font-medium': 'font-weight: 500',
    'font-semibold': 'font-weight: 600',
    'font-bold': 'font-weight: 700',
    'font-extrabold': 'font-weight: 800',
    'font-sans': 'font-family: "Inter", "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif',
    'font-serif': 'font-family: "EB Garamond", "Crimson Pro", "Noto Serif KR", Georgia, serif',
    'font-scripture': 'font-family: "Crimson Pro", "EB Garamond", "Noto Serif KR", Georgia, serif',
    'font-mono': 'font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    'leading-none': 'line-height: 1',
    'leading-tight': 'line-height: 1.25',
    'leading-snug': 'line-height: 1.375',
    'leading-normal': 'line-height: 1.5',
    'leading-relaxed': 'line-height: 1.625',
    'leading-loose': 'line-height: 2',
    'tracking-tighter': 'letter-spacing: -0.05em',
    'tracking-tight': 'letter-spacing: -0.025em',
    'tracking-normal': 'letter-spacing: 0em',
    'tracking-wide': 'letter-spacing: 0.025em',
    'tracking-wider': 'letter-spacing: 0.05em',
    'tracking-widest': 'letter-spacing: 0.1em',
    border: 'border-width: 1px; border-style: solid',
    'border-0': 'border-width: 0px',
    'border-2': 'border-width: 2px; border-style: solid',
    'border-4': 'border-width: 4px; border-style: solid',
    'border-t': 'border-top-width: 1px; border-top-style: solid',
    'border-r': 'border-right-width: 1px; border-right-style: solid',
    'border-b': 'border-bottom-width: 1px; border-bottom-style: solid',
    'border-l': 'border-left-width: 1px; border-left-style: solid',
    'border-x': 'border-left-width: 1px; border-right-width: 1px; border-left-style: solid; border-right-style: solid',
    'border-y': 'border-top-width: 1px; border-bottom-width: 1px; border-top-style: solid; border-bottom-style: solid',
    'border-t-0': 'border-top-width: 0px',
    'border-r-0': 'border-right-width: 0px',
    'border-b-0': 'border-bottom-width: 0px',
    'border-l-0': 'border-left-width: 0px',
    'border-x-0': 'border-left-width: 0px; border-right-width: 0px',
    'border-y-0': 'border-top-width: 0px; border-bottom-width: 0px',
    'border-l-2': 'border-left-width: 2px; border-left-style: solid',
    'border-l-4': 'border-left-width: 4px; border-left-style: solid',
    'border-b-2': 'border-bottom-width: 2px; border-bottom-style: solid',
    'border-t-2': 'border-top-width: 2px; border-top-style: solid',
    'border-r-2': 'border-right-width: 2px; border-right-style: solid',
    'border-dashed': 'border-style: dashed',
    'border-dotted': 'border-style: dotted',
    'border-double': 'border-style: double',
    'border-solid': 'border-style: solid',
    'border-none': 'border-style: none',
    'outline-none': 'outline: 2px solid transparent; outline-offset: 2px',
    shadow: 'box-shadow: 0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
    'shadow-sm': 'box-shadow: 0 1px 2px 0 rgba(0,0,0,0.06)',
    'shadow-md': 'box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
    'shadow-lg': 'box-shadow: 0 10px 15px -3px rgba(0,0,0,0.12), 0 4px 6px -4px rgba(0,0,0,0.1)',
    'shadow-xl': 'box-shadow: 0 20px 25px -5px rgba(0,0,0,0.15), 0 8px 10px -6px rgba(0,0,0,0.1)',
    'shadow-2xl': 'box-shadow: 0 25px 50px -12px rgba(0,0,0,0.28)',
    'shadow-inner': 'box-shadow: inset 0 2px 4px 0 rgba(0,0,0,0.06)',
    'shadow-none': 'box-shadow: none',
    'shadow-parchment': 'box-shadow: 0 2px 12px -2px var(--shadow-color)',
    'shadow-elevated': 'box-shadow: 0 8px 30px -6px var(--shadow-color)',
    'ring-1': 'box-shadow: 0 0 0 1px var(--tw-ring-color, var(--accent-gold))',
    'ring-2': 'box-shadow: 0 0 0 2px var(--tw-ring-color, var(--accent-gold))',
    'ring-inset': 'box-shadow: inset 0 0 0 1px var(--tw-ring-color, var(--accent-gold))',
    transition: 'transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform; transition-duration: 150ms; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1)',
    'transition-all': 'transition-property: all; transition-duration: 150ms; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1)',
    'transition-colors': 'transition-property: color, background-color, border-color, fill, stroke; transition-duration: 150ms',
    'transition-opacity': 'transition-property: opacity; transition-duration: 150ms',
    'transition-transform': 'transition-property: transform; transition-duration: 150ms',
    'duration-75': 'transition-duration: 75ms',
    'duration-100': 'transition-duration: 100ms',
    'duration-150': 'transition-duration: 150ms',
    'duration-200': 'transition-duration: 200ms',
    'duration-300': 'transition-duration: 300ms',
    'ease-in-out': 'transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1)',
    'ease-out': 'transition-timing-function: cubic-bezier(0, 0, 0.2, 1)',
    'cursor-pointer': 'cursor: pointer',
    'cursor-default': 'cursor: default',
    'cursor-grab': 'cursor: grab',
    'cursor-grabbing': 'cursor: grabbing',
    'cursor-not-allowed': 'cursor: not-allowed',
    'cursor-text': 'cursor: text',
    'pointer-events-none': 'pointer-events: none',
    'pointer-events-auto': 'pointer-events: auto',
    'resize-none': 'resize: none',
    'resize-y': 'resize: vertical',
    'backdrop-blur': 'backdrop-filter: blur(8px)',
    'backdrop-blur-sm': 'backdrop-filter: blur(4px)',
    'backdrop-blur-md': 'backdrop-filter: blur(12px)',
    'backdrop-blur-lg': 'backdrop-filter: blur(16px)',
    'animate-spin': 'animation: tw-spin 1s linear infinite',
    'animate-pulse': 'animation: tw-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    'animate-bounce': 'animation: tw-bounce 1s infinite',
    'sr-only': 'position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border-width: 0',
    'line-clamp-1': 'overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1',
    'line-clamp-2': 'overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2',
    'line-clamp-3': 'overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3',
    'line-clamp-4': 'overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4',
    'aspect-square': 'aspect-ratio: 1 / 1',
    'aspect-video': 'aspect-ratio: 16 / 9',
    'object-cover': 'object-fit: cover',
    'object-contain': 'object-fit: contain',
    'transform': 'transform: translate(var(--tw-translate-x, 0), var(--tw-translate-y, 0)) scale(var(--tw-scale-x, 1), var(--tw-scale-y, 1))',
    'appearance-none': 'appearance: none',
  };
  if (statics[util]) return statics[util];

  // Padding & Margin
  let m: RegExpMatchArray | null;
  if ((m = util.match(/^(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml)-(.+)$/))) {
    const [, prefix, val] = m;
    const sp = resolveSpace(val);
    if (!sp) return null;
    const v = sp === 'auto' ? 'auto' : `${sign}${sp}`;
    const map: Record<string, string> = {
      p: `padding: ${v}`,
      px: `padding-left: ${v}; padding-right: ${v}`,
      py: `padding-top: ${v}; padding-bottom: ${v}`,
      pt: `padding-top: ${v}`,
      pr: `padding-right: ${v}`,
      pb: `padding-bottom: ${v}`,
      pl: `padding-left: ${v}`,
      m: `margin: ${v}`,
      mx: `margin-left: ${v}; margin-right: ${v}`,
      my: `margin-top: ${v}; margin-bottom: ${v}`,
      mt: `margin-top: ${v}`,
      mr: `margin-right: ${v}`,
      mb: `margin-bottom: ${v}`,
      ml: `margin-left: ${v}`,
    };
    return map[prefix];
  }

  // Gap (match gap-x / gap-y BEFORE gap!)
  if ((m = util.match(/^(gap-x|gap-y|gap)-(.+)$/))) {
    const sp = resolveSpace(m[2]);
    if (!sp) return null;
    if (m[1] === 'gap') return `gap: ${sp}`;
    if (m[1] === 'gap-x') return `column-gap: ${sp}`;
    return `row-gap: ${sp}`;
  }

  // Arbitrary tracking / leading
  if ((m = util.match(/^tracking-\[(.+)\]$/))) {
    return `letter-spacing: ${m[1].replace(/_/g, ' ')}`;
  }
  if ((m = util.match(/^leading-\[(.+)\]$/))) {
    return `line-height: ${m[1].replace(/_/g, ' ')}`;
  }

  // Width / Height / Min / Max / Size
  if ((m = util.match(/^(min-w|min-h|max-w|max-h|size|w|h)-(.+)$/))) {
    const [, prop, val] = m;
    if (prop === 'max-w' && MAX_W[val]) return `max-width: ${MAX_W[val]}`;
    if (prop === 'max-h' && val === 'none') return 'max-height: none';
    if (prop === 'min-h' && val === 'none') return 'min-height: 0px';
    const isH = prop.endsWith('h');
    const sp = resolveSpace(val, isH);
    if (!sp) return null;
    if (prop === 'size') return `width: ${sp}; height: ${sp}`;
    const propMap: Record<string, string> = {
      w: 'width',
      h: 'height',
      'min-w': 'min-width',
      'min-h': 'min-height',
      'max-w': 'max-width',
      'max-h': 'max-height',
    };
    return `${propMap[prop]}: ${sp}`;
  }

  // Inset / Top / Right / Bottom / Left (match inset-x / inset-y BEFORE inset!)
  if ((m = util.match(/^(inset-x|inset-y|inset|top|right|bottom|left)-(.+)$/))) {
    const [, prop, val] = m;
    const sp = resolveSpace(val);
    if (!sp) return null;
    const v = sp === 'auto' ? 'auto' : `${sign}${sp}`;
    if (prop === 'inset') return `inset: ${v}`;
    if (prop === 'inset-x') return `left: ${v}; right: ${v}`;
    if (prop === 'inset-y') return `top: ${v}; bottom: ${v}`;
    return `${prop}: ${v}`;
  }

  // Z-index
  if ((m = util.match(/^z-(.+)$/))) {
    const val = m[1].startsWith('[') ? m[1].slice(1, -1) : m[1];
    return `z-index: ${val}`;
  }

  // Grid columns / spans
  if ((m = util.match(/^grid-cols-(\d+|\[.+\])$/))) {
    const val = m[1];
    if (val.startsWith('[')) return `grid-template-columns: ${val.slice(1, -1).replace(/_/g, ' ')}`;
    return `grid-template-columns: repeat(${val}, minmax(0, 1fr))`;
  }
  if ((m = util.match(/^col-span-(\d+|full)$/))) {
    return m[1] === 'full' ? 'grid-column: 1 / -1' : `grid-column: span ${m[1]} / span ${m[1]}`;
  }
  if ((m = util.match(/^grid-rows-(\d+)$/))) {
    return `grid-template-rows: repeat(${m[1]}, minmax(0, 1fr))`;
  }

  // Rounded
  if (util === 'rounded') return `border-radius: ${RADII.DEFAULT}`;
  if ((m = util.match(/^rounded(?:-(t|r|b|l|tl|tr|bl|br))?(?:-(none|sm|md|lg|xl|2xl|3xl|full|\[.+\]))?$/))) {
    const side = m[1];
    const sz = m[2] || 'DEFAULT';
    const r = sz.startsWith('[') ? sz.slice(1, -1) : RADII[sz];
    if (!r) return null;
    if (!side) return `border-radius: ${r}`;
    const map: Record<string, string> = {
      t: `border-top-left-radius: ${r}; border-top-right-radius: ${r}`,
      r: `border-top-right-radius: ${r}; border-bottom-right-radius: ${r}`,
      b: `border-bottom-left-radius: ${r}; border-bottom-right-radius: ${r}`,
      l: `border-top-left-radius: ${r}; border-bottom-left-radius: ${r}`,
      tl: `border-top-left-radius: ${r}`,
      tr: `border-top-right-radius: ${r}`,
      bl: `border-bottom-left-radius: ${r}`,
      br: `border-bottom-right-radius: ${r}`,
    };
    return map[side];
  }

  // Text size or text color
  if ((m = util.match(/^text-(.+)$/))) {
    const val = m[1];
    if (FONT_SIZES[val]) {
      const [fs, lh] = FONT_SIZES[val];
      return `font-size: ${fs}; line-height: ${lh}`;
    }
    if (val.startsWith('[') && val.endsWith(']')) {
      const inner = val.slice(1, -1);
      if (/^[\d.]/.test(inner)) return `font-size: ${inner}`;
      return `color: ${inner}`;
    }
    const c = resolveColor(val);
    if (c) return `color: ${c}`;
  }

  // Background color
  if ((m = util.match(/^bg-(.+)$/))) {
    if (m[1] === 'gradient-to-r') return 'background-image: linear-gradient(to right, var(--tw-gradient-from, transparent), var(--tw-gradient-to, transparent))';
    if (m[1] === 'gradient-to-b') return 'background-image: linear-gradient(to bottom, var(--tw-gradient-from, transparent), var(--tw-gradient-to, transparent))';
    if (m[1] === 'gradient-to-br') return 'background-image: linear-gradient(to bottom right, var(--tw-gradient-from, transparent), var(--tw-gradient-to, transparent))';
    const c = resolveColor(m[1]);
    if (c) return `background-color: ${c}`;
  }

  // Gradient stops
  if ((m = util.match(/^from-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `--tw-gradient-from: ${c}`;
  }
  if ((m = util.match(/^to-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `--tw-gradient-to: ${c}`;
  }

  // Border color
  if ((m = util.match(/^border-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `border-color: ${c}`;
  }
  if ((m = util.match(/^ring-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `--tw-ring-color: ${c}`;
  }
  if ((m = util.match(/^accent-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `accent-color: ${c}`;
  }
  if ((m = util.match(/^fill-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `fill: ${c}`;
  }
  if ((m = util.match(/^stroke-(.+)$/))) {
    const c = resolveColor(m[1]);
    if (c) return `stroke: ${c}`;
  }

  // Opacity
  if ((m = util.match(/^opacity-(\d+)$/))) {
    return `opacity: ${Number(m[1]) / 100}`;
  }

  // Scale / Rotate / Translate
  if ((m = util.match(/^scale-(\d+)$/))) {
    return `transform: scale(${Number(m[1]) / 100})`;
  }
  if ((m = util.match(/^rotate-(\d+)$/))) {
    return `transform: rotate(${sign}${m[1]}deg)`;
  }
  if ((m = util.match(/^translate-(x|y)-(.+)$/))) {
    const sp = resolveSpace(m[2]);
    if (sp) return `transform: translate${m[1].toUpperCase()}(${sign}${sp})`;
  }

  return null;
}

function collectFiles(dir: string, exts: string[]): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(full, exts));
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

export function buildCss(): void {
  const files = [
    path.join(ROOT, 'index.html'),
    ...collectFiles(path.join(ROOT, 'src'), ['.ts', '.tsx', '.css']),
  ];

  const candidateSet = new Set<string>();
  const tokenRe = /[a-zA-Z0-9_:\-\/\[\]\.#%(),]+/g;

  for (const f of files) {
    if (!fs.existsSync(f)) continue;
    const content = fs.readFileSync(f, 'utf8');
    let match: RegExpExecArray | null;
    while ((match = tokenRe.exec(content)) !== null) {
      const tok = match[0];
      if (tok.length >= 2 && tok.length <= 80) {
        candidateSet.add(tok);
      }
    }
  }

  // Base CSS from src/index.css (stripping @tailwind directives and unwrapping @layer base)
  let baseCss = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
  baseCss = baseCss
    .replace(/@tailwind\s+\w+;/g, '')
    .replace(/@layer\s+base\s*\{([\s\S]*?)\n\}/g, '$1');

  const resetCss = `
/* Minimal Preflight Reset */
*, ::before, ::after { box-sizing: border-box; border-width: 0; border-style: solid; border-color: var(--border-color); }
html { line-height: 1.5; -webkit-text-size-adjust: 100%; }
body { margin: 0; line-height: inherit; }
h1, h2, h3, h4, h5, h6 { font-size: inherit; font-weight: inherit; margin: 0; }
p, blockquote, figure, pre { margin: 0; }
ol, ul, menu { list-style: none; margin: 0; padding: 0; }
button, input, optgroup, select, textarea { font-family: inherit; font-size: 100%; color: inherit; margin: 0; padding: 0; }
button, select { text-transform: none; }
button { background-color: transparent; background-image: none; cursor: pointer; }
img, svg { display: block; }
a { color: inherit; text-decoration: inherit; }
@keyframes tw-spin { to { transform: rotate(360deg); } }
@keyframes tw-pulse { 50% { opacity: 0.5; } }
@keyframes tw-bounce { 0%, 100% { transform: translateY(-15%); } 50% { transform: none; } }
`;

  const baseRules: string[] = [];
  const stateRules: string[] = [];
  const mediaBuckets: Record<string, string[]> = {
    sm: [],
    md: [],
    lg: [],
    xl: [],
    '2xl': [],
  };

  // Special compound utilities (space-y-*, space-x-*, divide-y*, divide-*)
  for (const raw of candidateSet) {
    // Parse prefixes (sm:, md:, lg:, xl:, hover:, focus:, active:, disabled:, group-hover:, focus-within:, selection:)
    const parts = raw.split(':');
    const util = parts.pop()!;
    let bp: string | null = null;
    const states: string[] = [];
    let validPrefix = true;

    for (const p of parts) {
      if (BREAKPOINTS[p]) {
        bp = p;
      } else if (
        ['hover', 'focus', 'active', 'disabled', 'focus-within', 'group-hover', 'selection', 'placeholder', 'first', 'last', 'odd', 'even'].includes(p)
      ) {
        states.push(p);
      } else {
        validPrefix = false;
        break;
      }
    }
    if (!validPrefix) continue;

    // Handle space-y / space-x / divide-y
    let decl: string | null = null;
    let extraSelectorSuffix = '';
    const spaceMatch = util.match(/^space-(x|y)-(.+)$/);
    if (spaceMatch) {
      const sp = resolveSpace(spaceMatch[2]);
      if (sp) {
        extraSelectorSuffix = ' > :not([hidden]) ~ :not([hidden])';
        decl = spaceMatch[1] === 'y' ? `margin-top: ${sp}` : `margin-left: ${sp}`;
      }
    } else if (util === 'divide-y') {
      extraSelectorSuffix = ' > :not([hidden]) ~ :not([hidden])';
      decl = 'border-top-width: 1px; border-top-style: solid';
    } else if (util === 'divide-x') {
      extraSelectorSuffix = ' > :not([hidden]) ~ :not([hidden])';
      decl = 'border-left-width: 1px; border-left-style: solid';
    } else if (util.startsWith('divide-')) {
      const c = resolveColor(util.slice(7));
      if (c) {
        extraSelectorSuffix = ' > :not([hidden]) ~ :not([hidden])';
        decl = `border-color: ${c}`;
      }
    } else {
      decl = compileUtility(util);
    }

    if (!decl) continue;

    let selector = `.${escapeClass(raw)}${extraSelectorSuffix}`;
    for (const st of states) {
      if (st === 'group-hover') selector = `.group:hover ${selector}`;
      else if (st === 'selection') selector = `${selector}::selection`;
      else if (st === 'placeholder') selector = `${selector}::placeholder`;
      else if (st === 'first') selector = `${selector}:first-child`;
      else if (st === 'last') selector = `${selector}:last-child`;
      else if (st === 'odd') selector = `${selector}:nth-child(odd)`;
      else if (st === 'even') selector = `${selector}:nth-child(even)`;
      else selector = `${selector}:${st}`;
    }

    const rule = `${selector} { ${decl}; }`;
    if (bp) {
      mediaBuckets[bp].push(rule);
    } else if (states.length > 0) {
      stateRules.push(rule);
    } else {
      baseRules.push(rule);
    }
  }

  let mediaCss = '';
  for (const [bp, rules] of Object.entries(mediaBuckets)) {
    if (rules.length > 0) {
      mediaCss += `\n@media (min-width: ${BREAKPOINTS[bp]}) {\n${rules.join('\n')}\n}\n`;
    }
  }

  const distDir = path.join(ROOT, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  const finalCss = [resetCss, baseCss, '/* Generated Utilities */', ...baseRules, ...stateRules, mediaCss].join('\n');
  fs.writeFileSync(path.join(distDir, 'styles.css'), finalCss, 'utf8');
  console.log(`[build-css] Generated dist/styles.css (${baseRules.length + stateRules.length} base/state rules)`);
}

if (import.meta.main) {
  buildCss();
}
