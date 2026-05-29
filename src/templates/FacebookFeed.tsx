import Script from 'next/script';

import { Icon } from '../icon/Icon';
import { Section } from '../layout/Section';

const facebookPageUrl =
  'https://www.facebook.com/profile.php?id=61557780885635';

const FacebookFeed = () => (
  <>
    <div id="fb-root" />
    <Script
      src="https://connect.facebook.net/en_GB/sdk.js#xfbml=1&version=v21.0"
      strategy="lazyOnload"
      crossOrigin="anonymous"
    />

    <section className="border-y border-gray-200 bg-gray-50">
      <Section yPadding="py-12">
        <div className="motion-soft-reveal mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-700">
            Social updates
          </p>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-gray-900">
            Recent Photos and Walks
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-700">
            A live Facebook preview of recent pet photos, walk updates, and
            local Aviemore adventures.
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-[1fr_500px] md:items-start">
          <div className="motion-soft-reveal-delay-1 grid gap-3 md:pt-6">
            <div className="flex items-start gap-3 rounded-md border border-primary-100 bg-white p-4 text-sm font-semibold text-gray-800 shadow-sm">
              <Icon
                name="camera"
                className="mt-0.5 size-5 shrink-0 text-primary-700"
              />
              Walk photos and visit updates from recent bookings.
            </div>
            <div className="flex items-start gap-3 rounded-md border border-primary-100 bg-white p-4 text-sm font-semibold text-gray-800 shadow-sm">
              <Icon
                name="heart"
                className="mt-0.5 size-5 shrink-0 text-primary-700"
              />
              A feel for Katy&apos;s calm, friendly approach with different
              pets.
            </div>
            <a
              href={facebookPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="motion-hover-lift inline-flex w-fit items-center rounded-md bg-[#1877F2] px-5 py-3 font-bold text-white shadow-lg shadow-blue-900/20 hover:bg-[#0f65d8]"
            >
              Open Facebook
            </a>
          </div>

          <div className="motion-soft-reveal-delay-2 overflow-hidden rounded-md border border-gray-200 bg-white p-3 shadow-xl shadow-gray-900/10">
            <div
              className="fb-page mx-auto"
              data-href={facebookPageUrl}
              data-tabs="timeline"
              data-width="500"
              data-height="520"
              data-small-header="true"
              data-adapt-container-width="true"
              data-hide-cover="true"
              data-show-facepile="false"
            >
              <blockquote
                cite={facebookPageUrl}
                className="fb-xfbml-parse-ignore text-center text-sm font-semibold text-primary-800"
              >
                <a href={facebookPageUrl}>Aviemore Pet Services on Facebook</a>
              </blockquote>
            </div>
          </div>
        </div>
      </Section>
    </section>
  </>
);

export { FacebookFeed };
