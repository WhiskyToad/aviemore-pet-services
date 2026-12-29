import { Base } from '../templates/Base';
import { ContentHeading } from '../templates/ContentHeading';
import { Reviews } from '../templates/Reviews';

const TestimonialsPage = () => (
  <Base
    title="Testimonials"
    description="Read what local pet owners say about Aviemore Pet Services."
  >
    <ContentHeading title="Testimonials" />
    <Reviews />
  </Base>
);

export default TestimonialsPage;
