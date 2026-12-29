import Image from 'next/image';

const poses = {
  'skye-sitting': { image: 'ruffday-collie.webp', width: 360, height: 432 },
  'skye-walking': { image: 'ruffday-walk.webp', width: 400, height: 300 },
  'skye-resting': { image: 'ruffday-rest.webp', width: 480, height: 240 },
  marty: { image: 'marty.webp', width: 420, height: 280 },
  zara: { image: 'zara.webp', width: 360, height: 432 },
};

type PetDecorationProps = {
  pose: keyof typeof poses;
};

const PetDecoration = ({ pose }: PetDecorationProps) => {
  const { image, width, height } = poses[pose];

  return (
    <Image
      className="pet-section-pet"
      data-pose={pose}
      src={`/assets/images/${image}`}
      alt=""
      width={width}
      height={height}
      aria-hidden="true"
      unoptimized
    />
  );
};

export { PetDecoration };
