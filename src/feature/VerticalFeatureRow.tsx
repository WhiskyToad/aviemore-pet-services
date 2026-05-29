import className from 'classnames';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';

import { Icon } from '../icon/Icon';

type IVerticalFeatureRowProps = {
  title: string;
  description: ReactNode;
  image: string;
  imageAlt: string;
  highlights?: string[];
  reverse?: boolean;
};

const VerticalFeatureRow = (props: IVerticalFeatureRowProps) => {
  const verticalFeatureClass = className(
    'mt-20',
    'flex',
    'flex-wrap',
    'items-center',
    'gap-y-8',
    {
      'flex-row-reverse': props.reverse,
    },
  );

  const router = useRouter();

  return (
    <div className={verticalFeatureClass}>
      <div className="motion-soft-reveal w-full sm:w-1/2 sm:px-6">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-700">
          Service
        </p>
        <h3 className="text-3xl font-bold text-gray-900">{props.title}</h3>
        <div className="mt-5 space-y-4 text-lg leading-8 text-gray-700">
          {props.description}
        </div>

        {props.highlights && (
          <div className="mt-6 grid gap-3">
            {props.highlights.map((highlight) => (
              <div
                key={highlight}
                className="motion-hover-lift flex items-start gap-3 rounded-md border border-primary-100 bg-white px-4 py-3 text-sm font-semibold text-gray-800 shadow-sm"
              >
                <Icon
                  name="check"
                  className="mt-0.5 size-4 shrink-0 text-primary-700"
                />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="w-full p-6 sm:w-1/2">
        <img
          src={`${router.basePath}${props.image}`}
          alt={props.imageAlt}
          className="motion-soft-reveal-delay-1 aspect-square w-full rounded-md border border-gray-200 object-cover shadow-xl shadow-gray-900/10"
        />
      </div>
    </div>
  );
};

export { VerticalFeatureRow };
