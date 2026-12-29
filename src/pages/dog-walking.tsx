import { Base } from '../templates/Base';
import { dogWalkingIntro, dogWalkingSections } from '../templates/petCareCopy';
import { PetDecoration } from '../templates/PetCharacters';
import { ServiceIntro } from '../templates/ServiceIntro';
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
    <div className="pet-container pet-page-body pet-illustrated-story">
      <div className="pet-prose">
        {dogWalkingSections.map(({ title, paragraphs }) => (
          <section key={title}>
            <h2>{title}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
      <PetDecoration pose="skye-walking" />
    </div>
  </Base>
);

export default DogWalkingPage;
