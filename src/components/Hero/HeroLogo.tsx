import { useId, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { LETTERS, STEPS } from '../brand/OdaxMark';
import DecryptedText from '../reactbits/DecryptedText/DecryptedText';

gsap.registerPlugin(useGSAP);

// The meaning of the name, one word per step of the four-step rule, annotated beneath the horizon.
const LABELS = ['Optimize', 'Digitalize', 'Automate', 'Execute'] as const;
const STEP_TEAL = '#129AB0';
const STEP_GOLD = '#D4A017';

/**
 * The hero's signature moment: the ODAX wordmark rising out of the horizon. The stems emerge from
 * below the horizon line, the steps of the four-step rule light in turn, then the wordmark settles.
 * The element is clipped at its bottom edge, which sits exactly on the horizon line, and the
 * pointer response is a small rotation about the base so the mark moves as one rigid body.
 */
const HeroLogo = () => {
  const root = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);
  const uid = useId().replace(/:/g, '');
  const ids = { blur: `glow-${uid}` };

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const light = () => setLit(true);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        light();
        return;
      }

      gsap
        .timeline({ delay: 0.2, defaults: { ease: 'expo.out' } })
        .from(q('[data-stem]'), { yPercent: 104, duration: 1.4, stagger: 0.12 })
        .fromTo(
          q('[data-step]'),
          { attr: { width: 0 } },
          { attr: { width: (index: number) => STEPS[index].width }, duration: 0.5, stagger: 0.12 },
          0.75
        )
        .fromTo(q('[data-glow]'), { opacity: 0 }, { opacity: 0.55, duration: 0.5, ease: 'power2.out' }, 1.4)
        .to(q('[data-glow]'), { opacity: 0.34, duration: 1.4, ease: 'power3.out' })
        .add(light, 1.7);

      if (!window.matchMedia('(pointer: fine)').matches) return;
      const body = q('[data-tilt]')[0];
      const turn = gsap.quickTo(body, 'rotationY', { duration: 1, ease: 'power3.out' });
      const onMove = (event: PointerEvent) => turn((event.clientX / window.innerWidth - 0.5) * 16);
      window.addEventListener('pointermove', onMove, { passive: true });
      return () => window.removeEventListener('pointermove', onMove);
    },
    { scope: root }
  );

  return (
    <div ref={root} className="hero-mark" aria-hidden="true">
      <div className="hero-mark__frame">
        <div className="hero-mark__body" data-tilt>
          {/* viewBox leaves room above and beside the mark for its glow; the bottom edge is the horizon. */}
          <svg className="hero-mark__svg" viewBox="-30 -30 426 240" overflow="visible" focusable="false">
            <defs>
              {/* Mark glow: a soft teal halo behind the wordmark, blur ≈ 15% of the mark size. */}
              <filter id={ids.blur} x="-40%" y="-40%" width="180%" height="200%">
                <feGaussianBlur stdDeviation="9" />
              </filter>
            </defs>
            <g data-glow filter={`url(#${ids.blur})`} fill="#129AB0" opacity="0">
              <path d={LETTERS.O} />
              <path d={LETTERS.D} transform="translate(72 0)" />
              <path d={LETTERS.A} />
              <path d={LETTERS.X} />
            </g>
            <g fill="#FFFFFF">
              <path data-stem d={LETTERS.O} />
              <path data-stem d={LETTERS.D} transform="translate(72 0)" />
              <path data-stem d={LETTERS.A} />
              <path data-stem d={LETTERS.X} />
            </g>
            <g transform="translate(0 165)">
              {STEPS.map(step => (
                <rect
                  key={step.x}
                  data-step
                  x={step.x}
                  y="0"
                  width={step.width}
                  height="7"
                  rx="3.5"
                  fill={step.accent ? STEP_GOLD : STEP_TEAL}
                />
              ))}
            </g>
          </svg>
        </div>
      </div>
      <ul className="hero-mark__labels">
        {lit &&
          LABELS.map(label => (
            <li key={label} className="hero-mark__label">
              <DecryptedText text={label} animateOn="view" sequential speed={45} characters="ODAX/\_" />
            </li>
          ))}
      </ul>
    </div>
  );
};

export default HeroLogo;
