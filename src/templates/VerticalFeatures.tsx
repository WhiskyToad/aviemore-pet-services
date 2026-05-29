import { VerticalFeatureRow } from '../feature/VerticalFeatureRow';
import { Section } from '../layout/Section';

const VerticalFeatures = () => (
  <Section
    title="Pet Care Services"
    description="Dependable care shaped around your pet, your routine, and the local Aviemore area."
  >
    <VerticalFeatureRow
      title="Dog Walking"
      description={
        <>
          <p>
            Group and solo walks for dogs who need reliable exercise, fresh air,
            and kind handling while you are at work or away from home.
          </p>
          <p>
            Group walks are kept small, with careful introductions so
            personalities are matched well. For dogs who prefer quieter time,
            solo walks offer the same care at their own pace.
          </p>
        </>
      }
      highlights={[
        'Small group walks in the Aviemore area',
        'Solo walks for quieter, older, or reactive dogs',
        'Separate secure crates for transport',
      ]}
      image="/assets/images/feature.jpg"
      imageAlt="Dog walking service"
    />
    <VerticalFeatureRow
      title="Pet Pop in Service"
      description={
        <>
          <p>
            Home visits for cats, hens, and other pets who are happiest staying
            in familiar surroundings while you are away.
          </p>
          <p>
            Visits can include feeding, fresh water, litter trays, playtime,
            fuss, and photo updates so you can relax knowing they are settled.
          </p>
        </>
      }
      highlights={[
        "Care in your pet's own home",
        'Feeding, fresh water, cleaning, and play',
        'Helpful updates after each visit',
      ]}
      image="/assets/images/feature2.jpg"
      imageAlt="Pet pop in service"
      reverse
    />
    <VerticalFeatureRow
      title="Specialised care"
      description={
        <>
          <p>
            Every pet is different, and some need a more tailored approach. I am
            happy to talk through routines, medication, nervous temperaments, or
            specific care needs before you book.
          </p>
          <p>
            The aim is simple: practical, thoughtful care that keeps your pet
            comfortable and keeps you informed.
          </p>
        </>
      }
      highlights={[
        'Medication and routine support by arrangement',
        'Patient care for nervous pets',
        "Individual notes for each animal's needs",
      ]}
      image="/assets/images/feature3.jpg"
      imageAlt="Specialised pet care service"
    />
  </Section>
);

export { VerticalFeatures };
