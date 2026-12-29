import { Base } from '../templates/Base';
import { dogWalkingIntro, dogWalkingSections } from '../templates/petCareCopy';
import { ServiceIntro } from '../templates/ServiceIntro';
import { SkyeBallChase } from '../templates/SkyeBallChase';
import { woodlandDogs } from '../utils/petPhotos';

const DogWalkingPage = () => (
  <Base
    title="Dog Walking"
    description="Small group and solo dog walks in the Aviemore area."
  >
    <ServiceIntro title="Dog Walking" photo={woodlandDogs} shape="landscape">
      {dogWalkingIntro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </ServiceIntro>
    <SkyeBallChase />
    <div className="pet-container pet-prose pet-page-body">
      {dogWalkingSections.map(({ title, paragraphs }) => (
        <section key={title}>
          <h2>{title}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </div>
  </Base>
);

export default DogWalkingPage;
