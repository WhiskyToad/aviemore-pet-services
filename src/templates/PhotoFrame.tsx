import Image from 'next/image';

type PetPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type PhotoShape = 'landscape' | 'portrait' | 'panorama';

type PhotoFrameProps = {
  photo: PetPhoto;
  shape: PhotoShape;
  priority?: boolean;
  sizes?: string;
};

const photoSizes: Record<PhotoShape, string> = {
  landscape: '(max-width: 47rem) 90vw, (max-width: 70rem) 47vw, 32rem',
  portrait: '(max-width: 29rem) 90vw, 24rem',
  panorama: '(max-width: 47rem) 100vw, 61vw',
};

const PhotoFrame = ({
  photo,
  shape,
  priority,
  sizes = photoSizes[shape],
}: PhotoFrameProps) => (
  <figure className="pet-photo-frame" data-shape={shape}>
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      priority={priority}
    />
  </figure>
);

export type { PetPhoto, PhotoShape };
export { PhotoFrame };
