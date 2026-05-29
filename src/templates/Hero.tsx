import Image from 'next/image';
import { useEffect } from 'react';

import { Background } from '../background/Background';
import { Button } from '../button/Button';
import type { IconName } from '../icon/Icon';
import { Icon } from '../icon/Icon';
import { Logo } from './Logo';

const trustHighlights = [
  {
    icon: 'shield',
    title: 'Fully insured',
    description: 'Professional cover for regular walks and home visits.',
  },
  {
    icon: 'check',
    title: 'Police checked',
    description: 'A trusted local service for pets, homes, and keys.',
  },
  {
    icon: 'camera',
    title: 'Photo updates',
    description: 'Friendly visit updates so you know how they got on.',
  },
] satisfies Array<{ description: string; icon: IconName; title: string }>;

const renderTrustMedia = (highlight: (typeof trustHighlights)[number]) => {
  return (
    <div className="mb-4 flex size-10 items-center justify-center rounded-md bg-white text-primary-800 shadow-sm">
      <Icon name={highlight.icon} />
    </div>
  );
};

const Hero = () => {
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');

      if (anchor) {
        e.preventDefault();
        const targetId = anchor.getAttribute('href')?.substring(1);
        const targetElement = document.getElementById(targetId || '');

        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop,
            behavior: 'smooth',
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <Background color="bg-white">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 py-5">
        <Logo />
        <a
          href="#contact"
          className="hidden rounded-md border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-800 transition hover:border-primary-400 hover:bg-primary-100 sm:inline-flex"
        >
          Contact Katy
        </a>
      </div>

      <section className="relative isolate overflow-hidden bg-[url('/assets/images/banner.png')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/85 via-gray-950/60 to-gray-950/25" />

        <header className="motion-soft-reveal relative z-10 mx-auto flex min-h-[460px] max-w-screen-xl flex-col justify-center px-6 py-12 text-white md:min-h-[500px]">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-primary-200 md:tracking-[0.28em]">
            Dog walking and pet visits in Aviemore
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Reliable, personal pet care from someone your pet can know and trust
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-100 md:text-xl">
            Calm, caring dog walks, pop-in visits, and pet taxi support across
            Aviemore, Carrbridge, Boat of Garten, and Glenmore.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:katy@aviemorepetservices.co.uk"
              aria-label="Email Katy"
            >
              <Button xl>Email Katy</Button>
            </a>
            <a href="tel:+447443656966" aria-label="Call Katy">
              <Button xl>Call Katy</Button>
            </a>
          </div>
          <p className="mt-5 text-sm font-medium text-gray-200">
            Fully insured, police checked, and happy to send updates after each
            visit.
          </p>
        </header>
      </section>

      <div className="border-b border-primary-100 bg-white">
        <div className="mx-auto grid max-w-screen-xl gap-4 px-6 py-8 md:grid-cols-3">
          {trustHighlights.map((highlight) => (
            <div
              key={highlight.title}
              className="motion-hover-lift rounded-md border border-primary-100 bg-primary-100/60 p-5"
            >
              {renderTrustMedia(highlight)}
              <h2 className="text-lg font-bold text-gray-900">
                {highlight.title}
              </h2>
              <p className="mt-2 leading-7 text-gray-700">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mx-auto max-w-screen-xl px-6 pb-10">
          <div className="motion-hover-lift grid items-center gap-6 rounded-md border border-primary-200 bg-primary-100/70 p-6 shadow-sm md:grid-cols-[190px_1fr]">
            <div className="rounded-md bg-primary-200/40 p-2">
              <Image
                src="/assets/images/first-aid.png"
                alt="Pet first aid trained"
                width={190}
                height={285}
                className="mx-auto h-64 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-700">
                Additional reassurance
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                Pet first aid trained
              </h2>
              <p className="mt-3 max-w-2xl text-lg leading-8 text-gray-700">
                Katy has completed pet first aid training, adding another layer
                of calm, practical care for walks and home visits.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Background>
  );
};

export { Hero };
