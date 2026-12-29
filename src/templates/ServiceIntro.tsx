import type { ReactNode } from 'react';

import type { PetPhoto, PhotoShape } from './PhotoFrame';
import { PhotoFrame } from './PhotoFrame';
import { QuickContactLink } from './QuickContact';

type ServiceIntroProps = {
  children: ReactNode;
  title: string;
  photo: PetPhoto;
  shape: Extract<PhotoShape, 'landscape' | 'portrait'>;
};

const ServiceIntro = ({ children, title, photo, shape }: ServiceIntroProps) => (
  <section
    className="pet-service-intro"
    data-photo-shape={shape}
    aria-labelledby="service-title"
  >
    <div className="pet-prose pet-service-copy">
      <h1 id="service-title">{title}</h1>
      {children}
      <QuickContactLink className="pet-action">Contact us</QuickContactLink>
    </div>
    <PhotoFrame
      photo={photo}
      shape={shape}
      sizes="(max-width: 47rem) 100vw, 58vw"
      priority
    />
  </section>
);

export { ServiceIntro };
