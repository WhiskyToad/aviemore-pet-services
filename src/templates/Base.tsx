import { useRouter } from 'next/router';
import type { ReactNode } from 'react';

import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';
import { Footer } from './Footer';
import { SiteHeader } from './Hero';
import { QuickContact } from './QuickContact';

type BaseProps = {
  children: ReactNode;
  title?: string;
  description?: string;
};

const Base = ({
  children,
  title,
  description = AppConfig.description,
}: BaseProps) => {
  const { pathname } = useRouter();

  return (
    <div className="pet-site">
      <Meta
        title={title ? `${title} | ${AppConfig.title}` : AppConfig.title}
        description={description}
      />
      <SiteHeader />
      <main>{children}</main>
      <Footer />
      {pathname !== '/contact' && <QuickContact />}
    </div>
  );
};

export { Base };
