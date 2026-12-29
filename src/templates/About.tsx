import { katyAndSkye } from '../utils/petPhotos';
import {
  aboutIntro,
  aboutLifeWithAnimals,
  aboutSections,
  aboutTitle,
} from './petCareCopy';
import { PetDecoration } from './PetCharacters';
import { PhotoFrame } from './PhotoFrame';

const About = () => (
  <>
    <section
      className="pet-container pet-about-intro pet-page-body"
      aria-labelledby="about-title"
    >
      <div className="pet-prose">
        <h1 id="about-title">{aboutTitle}</h1>
        <p>{aboutIntro}</p>
      </div>
      <PhotoFrame photo={katyAndSkye} shape="portrait" priority />
    </section>
    <div className="pet-about-story">
      <div className="pet-container pet-page-body pet-illustrated-story">
        <div className="pet-prose">
          {[aboutLifeWithAnimals, ...aboutSections].map(
            ({ title, paragraphs }) => (
              <section key={title}>
                <h2>{title}</h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ),
          )}
        </div>
        <PetDecoration pose="marty" />
      </div>
    </div>
  </>
);

export { About };
