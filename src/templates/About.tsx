import Image from 'next/image';

import type { IconName } from '../icon/Icon';
import { Icon } from '../icon/Icon';
import { Section } from '../layout/Section';

const credentials = [
  {
    icon: 'shield',
    label: 'Fully insured for dog walking and home visits',
  },
  {
    icon: 'check',
    label: 'Police checked for added peace of mind',
  },
  {
    icon: 'home',
    label: 'Safe, separate crates for dog transport',
  },
  {
    icon: 'camera',
    label: 'Regular photo updates from walks and visits',
  },
] satisfies Array<{ icon: IconName; label: string }>;

const renderCredentialIcon = (credential: (typeof credentials)[number]) => {
  return (
    <Icon
      name={credential.icon}
      className="mt-0.5 size-5 shrink-0 text-primary-700"
    />
  );
};

const About = () => (
  <section className="bg-gray-50">
    <Section
      title="Meet Katy"
      description="A local, experienced animal lover caring for pets like they are her own."
    >
      <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <img
          src="/assets/images/selfie.jpg"
          alt="Katy with Skye, Marty and Zara"
          className="motion-soft-reveal aspect-[4/5] w-full rounded-md object-cover object-left shadow-xl shadow-gray-900/10"
        />

        <div className="motion-soft-reveal-delay-1">
          <div className="space-y-5 text-lg leading-8 text-gray-700">
            <p>
              I&apos;m Katy, pawrent to Collie Skye and cats Marty and Zara. I
              started Aviemore Pet Services in April 2024 with cat care, then
              added dog walking after local pet owners asked for more regular
              help.
            </p>
            <p>
              I grew up with Border Collies and have always been confident
              around dogs, including walking friends&apos; and family dogs. I
              love being out in all weathers with Skye, finding safe, enjoyable
              routes around Aviemore.
            </p>
            <p>
              I am also an experienced cat owner and have previously volunteered
              with Cats Protection, fostering cats while they waited for their
              forever homes.
            </p>
            <p>
              Every pet has their own personality. My aim is to understand their
              routines, build trust gently, and become a familiar human friend
              they are happy to see.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {credentials.map((credential) => (
              <div
                key={credential.label}
                className="motion-hover-lift flex items-center gap-3 rounded-md border border-primary-200 bg-white p-4 text-sm font-semibold text-gray-800 shadow-sm"
              >
                {renderCredentialIcon(credential)}
                <span>{credential.label}</span>
              </div>
            ))}
          </div>

          <div className="motion-hover-lift mt-4 grid items-center gap-5 rounded-md border border-primary-200 bg-white p-5 shadow-sm sm:grid-cols-[140px_1fr]">
            <div className="rounded-md bg-primary-100 p-2">
              <Image
                src="/assets/images/first-aid.png"
                alt="Pet first aid trained"
                width={150}
                height={225}
                className="mx-auto h-48 w-auto object-contain"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Pet first aid trained
              </h3>
              <p className="mt-2 leading-7 text-gray-700">
                Extra reassurance that Katy can respond calmly and practically
                if a pet needs immediate care.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  </section>
);

export { About };
