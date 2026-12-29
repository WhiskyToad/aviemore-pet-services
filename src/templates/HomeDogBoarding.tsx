import { BoardingGuide } from './BoardingGuide';
import { ContentHeading } from './ContentHeading';
import {
  boardingClosing,
  boardingCredentials,
  boardingFeatures,
  boardingIntroduction,
} from './petCareCopy';
import { PetDecoration } from './PetCharacters';
import { PhotoFrame } from './PhotoFrame';
import { QuickContactLink } from './QuickContact';

const HomeDogBoarding = () => (
  <>
    <ContentHeading title="Home Dog Boarding" badge="Planned for 2027" />
    <div className="pet-container pet-boarding-credentials">
      <section className="pet-prose">
        <h2>{boardingCredentials.title}</h2>
        <p>{boardingCredentials.description}</p>
      </section>
    </div>
    <div className="pet-boarding-features">
      {boardingFeatures.map(({ title, paragraphs, photo, shape }) => (
        <section className="pet-boarding-feature" key={title}>
          <div className="pet-container pet-page-body pet-boarding-feature-inner">
            <div className="pet-prose pet-boarding-feature-copy">
              <h2>{title}</h2>
              <div>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <PhotoFrame photo={photo} shape={shape} />
          </div>
        </section>
      ))}
    </div>
    <section
      className="pet-container pet-page-body pet-boarding-process"
      id="boarding-introduction"
      aria-labelledby="boarding-introduction-title"
    >
      <div className="pet-prose">
        <h2 id="boarding-introduction-title">{boardingIntroduction.title}</h2>
        <p>{boardingIntroduction.intro}</p>
      </div>
      <div className="pet-boarding-journey-copy">
        <BoardingGuide />
        <p>{boardingIntroduction.sharedStays}</p>
      </div>
    </section>
    <div className="pet-boarding-closing">
      <div className="pet-container pet-illustrated-panel">
        <div className="pet-prose">
          <p>{boardingClosing}</p>
          <QuickContactLink className="pet-action">Contact us</QuickContactLink>
        </div>
        <PetDecoration pose="skye-resting" />
      </div>
    </div>
  </>
);

export { HomeDogBoarding };
