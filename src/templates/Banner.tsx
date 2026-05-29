import { Button } from '../button/Button';
import { Icon } from '../icon/Icon';

const contactDetails = [
  {
    icon: 'mail',
    label: 'Email',
    value: 'katy@aviemorepetservices.co.uk',
    href: 'mailto:katy@aviemorepetservices.co.uk',
  },
  {
    icon: 'phone',
    label: 'Phone',
    value: '+44 7443 656966',
    href: 'tel:+447443656966',
  },
] as const;

const Banner = () => {
  return (
    <div className="mx-auto max-w-screen-lg px-6 py-16">
      <div className="grid items-stretch gap-8 md:grid-cols-[1fr_1fr]">
        <div className="motion-soft-reveal">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-700">
            Enquiries
          </p>
          <h2 className="text-4xl font-bold leading-tight text-gray-900">
            Ready to talk through care for your pet?
          </h2>
          <p className="mt-5 text-lg leading-8 text-gray-700">
            Email or call Katy directly.
          </p>
        </div>

        <div className="motion-soft-reveal-delay-1 rounded-md border border-primary-200 bg-white shadow-xl shadow-gray-900/10">
          <div className="border-b border-primary-100 bg-primary-100/70 px-6 py-5">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-700">
              Contact Katy
            </p>
            <h3 className="mt-2 text-2xl font-bold text-gray-900">Contact</h3>
          </div>

          <div className="p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="mailto:katy@aviemorepetservices.co.uk"
                aria-label="Email Katy"
                className="inline-flex"
              >
                <Button xl>Email Katy</Button>
              </a>
              <a
                href="tel:+447443656966"
                aria-label="Call Katy"
                className="inline-flex"
              >
                <Button xl>Call Katy</Button>
              </a>
            </div>

            <div className="mt-6 grid gap-3 border-t border-gray-200 pt-5">
              {contactDetails.map((detail) => (
                <a
                  key={detail.label}
                  href={detail.href}
                  className="flex items-center gap-3 rounded-md border border-gray-200 p-3 text-sm transition hover:border-primary-200 hover:bg-primary-100/50"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-100 text-primary-800">
                    <Icon name={detail.icon} className="size-4" />
                  </span>
                  <span>
                    <span className="block font-bold text-gray-900">
                      {detail.label}
                    </span>
                    <span className="break-all text-gray-700">
                      {detail.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Banner };
