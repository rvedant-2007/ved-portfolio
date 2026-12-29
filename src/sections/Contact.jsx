import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/gsapConfig';
import { useSplitLineReveal } from '../animations/useSplitReveal';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../config/siteConfig';

export default function Contact() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useSplitLineReveal(sectionRef, '.contact-split-heading', {
    start: 'top 85%',
    stagger: 0.1,
    duration: 0.9,
  });

  useSplitLineReveal(sectionRef, '.contact-split-copy', {
    start: 'top 86%',
    stagger: 0.06,
    duration: 0.72,
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.contact-reveal-item', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-actions-wrap',
            start: 'top 88%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = siteConfig.contact.email;
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      } finally {
        document.body.removeChild(input);
      }
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-charcoal py-24 text-charcoal-ink md:py-32 lg:py-36"
      aria-labelledby="contact-heading"
    >
      <div className="site-container">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-charcoal-muted">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-charcoal-accent"
              aria-hidden="true"
            />
            <span>04 / Contact</span>
          </p>

          <h2
            id="contact-heading"
            className="contact-split-heading text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-[1.08] tracking-[-0.038em] text-charcoal-ink"
          >
            Let&apos;s build something together.
          </h2>

          <p className="contact-split-copy mx-auto mt-6 max-w-[52ch] text-base leading-[1.68] text-charcoal-muted md:text-lg">
            Have a project in mind? Need a website for your business? Or just want to talk about an
            idea? I&apos;d love to hear from you.
          </p>

          <div className="contact-actions-wrap mt-10 flex flex-col items-center gap-8 md:mt-12">
            {/* Primary & Secondary CTAs */}
            <div className="contact-reveal-item flex flex-wrap items-center justify-center gap-6">
              <MagneticButton
                href={`mailto:${siteConfig.contact.email}`}
                className="rounded-[4px] bg-charcoal-ink px-7 py-3.5 text-sm font-medium text-charcoal transition-colors duration-200 hover:bg-charcoal-accent hover:text-charcoal"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
              >
                Send me an email
              </MagneticButton>

              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link group border-b border-charcoal-rule pb-1 text-sm font-medium text-charcoal-ink transition-colors hover:border-charcoal-ink"
              >
                <span>DM me on Instagram</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Direct visible email + copy button */}
            <div className="contact-reveal-item flex flex-col items-center gap-3 border-t border-charcoal-rule pt-7 sm:flex-row sm:gap-5">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="editorial-link text-lg font-medium tracking-[-0.015em] text-charcoal-ink transition-colors hover:text-charcoal-accent md:text-xl"
              >
                {siteConfig.contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-charcoal-rule px-3 py-1.5 text-xs font-medium text-charcoal-ink transition-colors hover:border-charcoal-ink hover:bg-charcoal-ink/8 cursor-pointer"
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={2} className="text-charcoal-accent" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
