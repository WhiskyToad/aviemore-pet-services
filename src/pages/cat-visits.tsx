import { Base } from '../templates/Base';
import { catVisits } from '../templates/petCareCopy';
import { PetDecoration } from '../templates/PetCharacters';
import { ServiceIntro } from '../templates/ServiceIntro';
import { catVisit } from '../utils/petPhotos';

const CatVisitsPage = () => (
  <Base
    title="Cat Visits"
    description="Cat visits in Aviemore and the surrounding area."
  >
    <ServiceIntro title="Cat Visits" photo={catVisit} shape="portrait">
      <h2>{catVisits.title}</h2>
      {catVisits.intro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </ServiceIntro>
    <div className="pet-container pet-page-body pet-illustrated-story">
      <div className="pet-prose">
        {catVisits.details.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <PetDecoration pose="zara" />
    </div>
  </Base>
);

export default CatVisitsPage;
