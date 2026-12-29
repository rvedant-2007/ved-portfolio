import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';

/**
 * Magnetic button where the ENTIRE button surface (background, border, text, icon)
 * pulls smoothly toward the pointer using GSAP quickTo, while an outer stationary
 * wrapper preserves a rock-solid hit area so edges never jitter.
 *
 * Disabled automatically on coarse/touch pointers and prefers-reduced-motion.
 */
export default function MagneticButton({
  as = 'a',
  href,
  onClick,
  target,
  rel,
  className = '',
  children,
  icon = null,
  strength = 0.32,
  maxOffset = 12,
  ...rest
}) {
  const hitAreaRef = useRef(null);
  const buttonRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const hitArea = hitAreaRef.current;
    const button = buttonRef.current;
    const inner = innerRef.current;
    if (!hitArea || !button) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || isReduced) return;

    const btnX = gsap.quickTo(button, 'x', { duration: 0.45, ease: 'power3.out' });
    const btnY = gsap.quickTo(button, 'y', { duration: 0.45, ease: 'power3.out' });
    const innerX = inner ? gsap.quickTo(inner, 'x', { duration: 0.45, ease: 'power3.out' }) : null;
    const innerY = inner ? gsap.quickTo(inner, 'y', { duration: 0.45, ease: 'power3.out' }) : null;

    const onMove = (e) => {
      const rect = hitArea.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const tx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
      const ty = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));

      btnX(tx);
      btnY(ty);
      innerX?.(tx * 0.28);
      innerY?.(ty * 0.28);
    };

    const onLeave = () => {
      btnX(0);
      btnY(0);
      innerX?.(0);
      innerY?.(0);
    };

    hitArea.addEventListener('pointermove', onMove);
    hitArea.addEventListener('pointerleave', onLeave);

    return () => {
      hitArea.removeEventListener('pointermove', onMove);
      hitArea.removeEventListener('pointerleave', onLeave);
    };
  }, [strength, maxOffset]);

  const Component = as;

  return (
    <span ref={hitAreaRef} className="inline-flex">
      <Component
        ref={buttonRef}
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        className={`magnetic-btn group inline-flex items-center justify-center will-change-transform ${className}`}
        {...rest}
      >
        <span ref={innerRef} className="inline-flex items-center gap-2.5 will-change-transform">
          <span className="btn-roll-mask">
            <span className="btn-roll-inner">
              <span>{children}</span>
              <span aria-hidden="true">{children}</span>
            </span>
          </span>
          {icon ? (
            <span className="inline-flex items-center" aria-hidden="true">
              {icon}
            </span>
          ) : null}
        </span>
      </Component>
    </span>
  );
}
