import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';
import { About } from './About';
import { Banner } from './Banner';
import { FacebookFeed } from './FacebookFeed';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Reviews } from './Reviews';
import { VerticalFeatures } from './VerticalFeatures';

const Base = () => (
  <div className="bg-white text-gray-600 antialiased">
    <Meta title={AppConfig.title} description={AppConfig.description} />
    <Hero />
    <Reviews />
    <About />
    <VerticalFeatures />
    <FacebookFeed />

    <div id="contact" className="bg-primary-100">
      <Banner />
    </div>
    <Footer />
  </div>
);

export { Base };
