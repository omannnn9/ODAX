import type { SVGProps } from 'react';

/*
 * The ODAX wordmark, traced from the supplied logo artwork: a geometric slab alphabet with a
 * diagonal cut through the O, D and A, and an X built from two crossing diagonals. The company
 * name is OPTIMIZE · DIGITALIZE · AUTOMATE · EXECUTE, so each letterform carries its step.
 * One solid colour, as the pack requires — no gradient, outline or shadow on the mark.
 */
const LETTERS = {
  O: 'M0 0h56l-56 78V0Zm56 0v78H34l22-31V0Z',
  D: 'M62 0h56l-56 78V0Zm56 0v78H96l22-31V0Z',
  A: 'M148 78V0h22v46l-22 32Zm22-16 22-31h12v47h22V0h-13l-43 62Zm-22-15 22-31h56l-11 16h-32l-7 15h-28Z',
  X: 'M238 78 272 30l-34-30h30l19 17L306 0h30l-34 30 34 48h-30l-19-17-19 17h-30Z'
};

/**
 * The four-step rule beneath the wordmark: three teal steps, one gold, one per letter.
 * `accent` marks the gold step, so every entry states it rather than relying on inference.
 */
const STEPS: { x: number; width: number; accent: boolean }[] = [
  { x: 0, width: 78, accent: false },
  { x: 94, width: 78, accent: false },
  { x: 188, width: 78, accent: false },
  { x: 282, width: 84, accent: true }
];

const LetterPaths = ({ tone }: { tone: 'dark' | 'light' }) => (
  <g fill={tone === 'light' ? 'var(--odax-navy)' : 'var(--odax-white)'}>
    <path d={LETTERS.O} />
    <path d={LETTERS.D} transform="translate(72 0)" />
    <path d={LETTERS.A} />
    <path d={LETTERS.X} />
  </g>
);

/**
 * The primary lockup mark: the wordmark with the four-step rule beneath it. The rule inherits the
 * teal and gold tokens unless the caller overrides `--step-teal` and `--step-accent`.
 */
const OdaxGlyph = ({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) => (
  <span className={`odax-glyph${tone === 'light' ? ' odax-glyph--on-light' : ''} ${className}`} aria-hidden="true">
    <svg className="odax-glyph__word" viewBox="0 0 366 172" role="presentation" focusable="false">
      <LetterPaths tone={tone} />
      <g className="odax-glyph__steps" transform="translate(0 165)">
        {STEPS.map(step => (
          <rect
            key={step.x}
            className={step.accent ? 'odax-glyph__step-accent' : undefined}
            x={step.x}
            y="0"
            width={step.width}
            height="7"
            rx="3.5"
          />
        ))}
      </g>
    </svg>
    <span className="sr-only">ODAX</span>
  </span>
);

/** The wordmark on its own, for the footer watermark and the preloader. */
const OdaxWord = ({
  tone = 'dark',
  title,
  ...props
}: Omit<SVGProps<SVGSVGElement>, 'children'> & { tone?: 'dark' | 'light'; title?: string }) => (
  <svg
    viewBox="0 0 366 78"
    role={title ? 'img' : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
    focusable="false"
    {...props}
  >
    <LetterPaths tone={tone} />
  </svg>
);

export { OdaxWord, LETTERS, STEPS };
export default OdaxGlyph;
