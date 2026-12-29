import { Banner } from '../templates/Banner';
import { Base } from '../templates/Base';
import { ContentHeading } from '../templates/ContentHeading';
import { contactCopy } from '../templates/petCareCopy';

const ContactPage = () => (
  <Base
    title="Contact"
    description="Email or call Katy at Aviemore Pet Services."
  >
    <ContentHeading title="Contact us" />
    <section className="pet-container pet-prose pet-page-body">
      <h2>{contactCopy.title}</h2>
      {contactCopy.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
    <Banner />
  </Base>
);

export default ContactPage;
