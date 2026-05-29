import { Section } from '@/layout/Section';

import { Icon } from '../icon/Icon';

const reviews = [
  {
    name: 'Sarah W.',
    review:
      'Highly recommend Katy at Aviemore Pet Services! After being away for a week, I came back to very happy and spoiled kitties! Katy went the extra mile by fully changing their litter trays and putting the bins outside too! Lots of photos and updates while I was away too!',
    rating: 5,
  },
  {
    name: 'Emma A.',
    review:
      'Katy did a great job of looking after my animals at my home while I was away (cats & hens). She is trustworthy, reliable, and my animals were well cared for. Katy sent an update with photos from each visit. I would recommend Aviemore Pet Services.',
    rating: 5,
  },
  {
    name: 'Anthony K.',
    review: `Great cat sitting service and always good to know my cat Willow is in safe friendly hands when I'm away. Katy's service is very much recommended.`,
    rating: 5,
  },
  {
    name: 'Katie E.',
    review: `Our dog loves going for walks with Katy, and enjoys getting to socialise with other dogs on her group walk. We enjoy getting the photo updates. Katy is helpful and reliable. Highly recommend.`,
    rating: 5,
  },
  {
    name: 'Emily A.',
    review: `Maud is loving her walks with Katy... solo at the moment until we build up her confidence but, hopefully, joining group walks soon! Katy is so kind and loving with Maudie who is quite a nervous and reactive wee girl. Maud and I cannot recommend Katy highly enough!`,
    rating: 5,
  },
  {
    name: 'Alexander D',
    review: `Our dogs love their trips out with Katy. She always sends loads of pics of them having fun too. Highly recommend.`,
    rating: 5,
  },
];

const Reviews = () => (
  <section className="overflow-hidden bg-white">
    <Section
      title="Trusted by Local Pet Owners"
      description="Real feedback from clients who rely on Katy for walks, visits, updates, and peace of mind."
      yPadding="py-12"
    >
      <div className="motion-soft-reveal mx-auto mb-8 flex max-w-3xl flex-col items-center gap-3 rounded-md border border-primary-100 bg-primary-100/60 px-6 py-4 text-center sm:flex-row sm:justify-center sm:text-left">
        <div className="flex items-center gap-2 text-3xl font-bold text-primary-800">
          <Icon name="star" className="size-7 text-yellow-500" />
          5.0
        </div>
        <div>
          <p className="font-bold text-gray-900">Consistent five-star care</p>
          <p className="text-sm leading-6 text-gray-700">
            Clients mention reliability, trustworthiness, photo updates, and
            happy pets.
          </p>
        </div>
      </div>

      <div className="review-carousel-mask -mx-3 overflow-hidden py-2">
        <div className="review-scroll-track flex w-max gap-5">
          {[0, 1].map((group) => (
            <div key={group} className="flex gap-5" aria-hidden={group === 1}>
              {reviews.map((review, index) => (
                <article
                  key={`${review.name}-${group}`}
                  className="motion-hover-lift flex w-[320px] shrink-0 flex-col justify-between rounded-md border border-gray-200 bg-white p-6 shadow-sm hover:border-primary-200 hover:shadow-lg md:w-[380px]"
                  aria-labelledby={`review-title-${group}-${index}`}
                >
                  <div>
                    <div
                      className="text-lg text-yellow-500"
                      role="img"
                      aria-label={`Rating: ${review.rating} out of 5 stars`}
                    >
                      {'★'.repeat(review.rating)}
                    </div>
                    <p className="mt-4 leading-7 text-gray-700">
                      &quot;{review.review}&quot;
                    </p>
                  </div>
                  <h3
                    id={`review-title-${group}-${index}`}
                    className="mt-6 text-base font-bold text-primary-800"
                  >
                    {review.name}
                  </h3>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <a
          href="https://www.facebook.com/profile.php?id=61557780885635"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-primary-200 px-4 py-2 text-sm font-bold text-primary-800 transition hover:border-primary-400 hover:bg-primary-100"
        >
          Read more reviews on Facebook
        </a>
      </div>
    </Section>
  </section>
);

export { Reviews };
