import { Base } from '../templates/Base';
import { Hero } from '../templates/Hero';
import { PetDecoration } from '../templates/PetCharacters';
import { QuickContactLink } from '../templates/QuickContact';

const Index = () => (
  <Base>
    <Hero />
    <section className="pet-home-contact" aria-labelledby="home-contact-title">
      <div className="pet-container pet-illustrated-panel">
        <div>
          <h2 id="home-contact-title">Get in touch with Katy</h2>
          <QuickContactLink className="pet-action">Contact us</QuickContactLink>
        </div>
        <PetDecoration pose="skye-sitting" />
      </div>
    </section>
  </Base>
);

export default Index;
