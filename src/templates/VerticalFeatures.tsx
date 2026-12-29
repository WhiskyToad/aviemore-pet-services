const services = [
  {
    title: 'Dog walking',
    description: 'Small group walks and solo walks.',
  },
  {
    title: 'Pet home visits',
    description: 'Pop-in visits for cats, hens and other pets.',
  },
  {
    title: 'Pet taxi',
    description: 'Pet transport with separate, secure crates for dogs.',
  },
];

const VerticalFeatures = () => (
  <section
    className="pet-services"
    id="services"
    aria-labelledby="services-title"
  >
    <div className="pet-container pet-services-inner">
      <h2 id="services-title">Services</h2>
      <ul className="pet-service-list">
        {services.map(({ title, description }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export { VerticalFeatures };
