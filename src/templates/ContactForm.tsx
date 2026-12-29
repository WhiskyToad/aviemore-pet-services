import type { FormEvent } from 'react';
import { useId, useState } from 'react';

import { AppConfig } from '../utils/AppConfig';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

const ContactForm = ({ showHeading = true }: { showHeading?: boolean }) => {
  const formId = useId();
  const [status, setStatus] = useState<FormStatus>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    setStatus('sending');

    try {
      const response = await fetch('/api/send-email/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();

      if (!response.ok || result.success !== true) {
        setStatus('error');
        return;
      }

      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form
      className="pet-form"
      onSubmit={submit}
      aria-busy={status === 'sending'}
    >
      {showHeading && <h2>Send a message</h2>}
      <div className="pet-form-fields">
        <div className="pet-form-field">
          <label htmlFor={`${formId}-name`}>Name</label>
          <input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            maxLength={100}
            required
          />
        </div>
        <div className="pet-form-field">
          <label htmlFor={`${formId}-email`}>Email</label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>
        <div className="pet-form-field">
          <label htmlFor={`${formId}-message`}>Message</label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={4}
            maxLength={4000}
            required
          />
        </div>
        <div hidden>
          <label htmlFor={`${formId}-website`}>Leave this field empty</label>
          <input
            id={`${formId}-website`}
            name="website"
            autoComplete="off"
            tabIndex={-1}
          />
        </div>
      </div>
      <div className="pet-form-actions">
        <button
          type="submit"
          className="pet-action pet-form-send"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {status === 'sent' && (
          <p role="status">Your message has been sent to Katy.</p>
        )}
        {status === 'error' && (
          <p role="alert">We couldn’t send your message. Please try again.</p>
        )}

        <p className="pet-contact-alternative">
          <span>Text or call Katy</span>
          <a
            href={`tel:${AppConfig.contactPhone.number}`}
            aria-label={`Call Katy on ${AppConfig.contactPhone.label}`}
          >
            {AppConfig.contactPhone.label}
          </a>
        </p>
      </div>
    </form>
  );
};

export { ContactForm };
