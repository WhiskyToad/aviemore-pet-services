import Link from 'next/link';
import type { MouseEvent, ReactNode } from 'react';

import { ContactForm } from './ContactForm';

const dialogId = 'quick-contact';

type QuickContactLinkProps = {
  children: ReactNode;
  className?: string;
};

const QuickContactLink = ({ children, className }: QuickContactLinkProps) => {
  const openContact = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;

    const dialog = document.getElementById(dialogId);
    if (
      typeof HTMLDialogElement === 'undefined' ||
      !(dialog instanceof HTMLDialogElement) ||
      typeof dialog.showModal !== 'function'
    )
      return;

    event.preventDefault();
    if (!dialog.open) dialog.showModal();
  };

  return (
    <Link
      className={className}
      href="/contact/#contact-form"
      aria-haspopup="dialog"
      onClick={openContact}
    >
      {children}
    </Link>
  );
};

const QuickContact = () => (
  <dialog
    className="pet-contact-dialog"
    id={dialogId}
    aria-labelledby="quick-contact-title"
  >
    <div className="pet-contact-dialog-header">
      <h2 id="quick-contact-title">Contact Katy</h2>
      <form method="dialog">
        <button type="submit" className="pet-contact-close">
          Close
        </button>
      </form>
    </div>
    <ContactForm showHeading={false} />
  </dialog>
);

export { QuickContact, QuickContactLink };
