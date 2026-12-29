import { testimonials, testimonialsIntro } from './petCareCopy';

const Reviews = () => (
  <div className="pet-container pet-prose pet-page-body">
    <div className="pet-testimonials-intro">
      {testimonialsIntro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
    <ul className="pet-review-list">
      {testimonials.map(({ name, review }) => (
        <li key={name}>
          <figure>
            <blockquote>
              <p>{review}</p>
            </blockquote>
            <figcaption>{name}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <p>
      <a href="https://www.facebook.com/profile.php?id=61557780885635">
        Read more reviews on Facebook
      </a>
    </p>
  </div>
);

export { Reviews };
