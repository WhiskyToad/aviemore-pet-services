import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';

import { AppConfig } from '../utils/AppConfig';
import { woodlandDogs } from '../utils/petPhotos';
import { homeCopy } from './petCareCopy';
import { PhotoFrame } from './PhotoFrame';
import { QuickContactLink } from './QuickContact';

const pages = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Home Dog Boarding', path: '/home-dog-boarding' },
  { label: 'Dog Walking', path: '/dog-walking' },
  { label: 'Cat Visits', path: '/cat-visits' },
  { label: 'Testimonials', path: '/testimonials' },
];

const SiteHeader = () => {
  const { pathname } = useRouter();

  return (
    <header className="pet-header">
      <div className="pet-container">
        <Link className="pet-brand" href="/">
          <Image
            src="/assets/images/aps_logo.png"
            alt=""
            width={90}
            height={75}
          />
          {AppConfig.site_name}
        </Link>
        <nav className="pet-nav" aria-label="Main navigation">
          {pages.map(({ label, path }) => (
            <Link
              key={path}
              href={path}
              aria-current={pathname === path ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
          {pathname === '/contact' ? (
            <a href="#contact-form" aria-current="page">
              Contact
            </a>
          ) : (
            <QuickContactLink>Contact</QuickContactLink>
          )}
        </nav>
      </div>
    </header>
  );
};

const Hero = () => (
  <>
    <section className="pet-hero" aria-labelledby="welcome-title">
      <div className="pet-intro">
        <h1 id="welcome-title">{AppConfig.site_name}</h1>
        <p>Dog walking, home dog boarding and cat visits in the Cairngorms.</p>
      </div>
      <PhotoFrame photo={woodlandDogs} shape="panorama" priority />
    </section>
    <div className="pet-container pet-home-intro pet-page-body">
      <div className="pet-prose">
        {homeCopy.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="pet-service-links">
        <h2>Pet care services</h2>
        <Link href="/dog-walking">
          Dog Walking <span aria-hidden="true">↗</span>
        </Link>
        <Link href="/cat-visits">
          Cat Visits <span aria-hidden="true">↗</span>
        </Link>
        <Link href="/home-dog-boarding">
          Home Dog Boarding <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  </>
);

export { Hero, SiteHeader };
