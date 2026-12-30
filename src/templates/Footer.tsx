import { FooterCopyright } from '../footer/FooterCopyright';

const Footer = () => (
  <footer className="pet-footer">
    <div className="pet-container">
      <a
        className="mb-2 inline-block underline"
        href="/customer-privacy-policy.pdf"
      >
        Privacy policy (PDF)
      </a>
      <FooterCopyright />
    </div>
  </footer>
);

export { Footer };
