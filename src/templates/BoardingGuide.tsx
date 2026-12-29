import { boardingSteps } from './petCareCopy';

const BoardingGuide = () => (
  <ol className="pet-boarding-journey" role="list">
    {boardingSteps.map(({ title, description }, index) => (
      <li key={title}>
        <details open={index === 0}>
          <summary>
            <span className="pet-journey-number">
              <span className="sr-only">Step </span>
              {index + 1}
            </span>
            <span className="pet-journey-title">{title}</span>
            <span className="pet-journey-disclosure" aria-hidden="true" />
          </summary>
          <p>{description}</p>
        </details>
      </li>
    ))}
  </ol>
);

export { BoardingGuide };
