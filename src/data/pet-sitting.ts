// Everything the /pet-sitting page says about Shelby's Rover side business
// lives here, so a new review count or a changed service is a one-line edit.
// Rover rates are deliberately left out: Rover's profile is the one place
// they're kept current, and the page sends people there for them. The
// direct-booking rates for Crumbtopian Pet Care are further down.

export const rover = {
  profileUrl: 'https://www.rover.com/sit/shelbm77198',
  displayUrl: 'rover.com/sit/shelbm77198',
  // the name as it appears on the Rover listing, so the card matches it
  listingName: 'Shelby M.',
  // where most visits happen; requests from a little farther out are welcome
  serviceArea: 'North Portland',
  // As printed on the Rover self-promotion flyer (ratings as of Mar/Apr 2026).
  // The live numbers are on the Rover profile; update these when they change.
  rating: '5.0',
  reviewCount: 12,
  yearsExperience: 20,
  // Rover's referral credit for people booking their first Rover stay.
  newCustomerCredit: '$20',
  referralTermsUrl: 'https://www.rover.com/terms/referrals/',
};

export const services = [
  {
    emoji: '🏡',
    name: 'Drop-In Visits',
    lengths: '30 or 60 minutes',
    summary: "A check-in at your home while you're at work, out late, or away.",
    includes: [
      'Feeding and fresh water',
      'Potty break or litter scoop',
      'Play and cuddles',
      'Medication if needed',
    ],
    note: 'The hour-long visit adds extra play, enrichment, or grooming time.',
  },
  {
    emoji: '🦮',
    name: 'Dog Walking',
    lengths: '30 or 60 minutes',
    summary: "A leashed walk around your neighborhood to break up your dog's day.",
    includes: ['Leashed neighborhood walk', 'Fresh water', 'A paw wipe afterward'],
    note: 'The hour-long walk can be a longer route, or a walk plus play and feeding.',
  },
  {
    emoji: '🌙',
    name: 'House Sitting',
    lengths: 'Overnight',
    summary: 'I stay in your home so your pets keep their routine while you travel.',
    includes: [
      'Evening and morning care',
      'An overnight stay, 12 hours minimum',
      'Mail, plants, and trash bins included',
    ],
  },
];

export const pets = ['Dogs', 'Cats', 'Rabbits', 'Small pets'];

export const extras = [
  { emoji: '💊', text: 'Oral and topical medication, plus injections such as insulin after training' },
  { emoji: '🐾', text: 'More than one pet in the same home' },
  { emoji: '🎄', text: 'Holiday visits and last-minute requests' },
  { emoji: '🪴', text: 'Mail, plants, and trash bins on drop-in visits' },
  { emoji: '🚲', text: 'Visits outside North Portland, by request' },
];

export const goodToKnow = [
  {
    emoji: '🌉',
    text: "I mostly serve <strong>North Portland</strong>, St. Johns Bridge country. Not sure you're in range? Message me on Rover",
  },
  { emoji: '📸', text: 'A photo and a short update after <strong>every visit</strong>' },
  { emoji: '🦮', text: 'Dogs stay <strong>on leash</strong> and are walked one household at a time' },
  {
    emoji: '🌧️',
    text: 'In ice, heat advisories, or wildfire smoke, walks get shorter and <strong>indoor play</strong> takes over',
  },
  { emoji: '🔑', text: 'Your keys and door codes stay <strong>private</strong>, never shared' },
];

export const bookingSteps = [
  {
    title: 'Find me on Rover',
    body: 'Open my profile to check my availability and rates. New to Rover? You get a credit toward your first booking.',
  },
  {
    title: 'Say hello',
    body: "Message me through Rover with your dates and a little about your pet, and we'll set up a free meet-and-greet.",
  },
  {
    title: 'Meet and greet',
    body: 'I come by to meet your pet and learn their routine: feeding, medication, quirks, and how to get in.',
  },
  {
    title: 'Book your dates',
    body: 'Confirm the booking on Rover, where payment and messages stay in one place. Then expect plenty of photos.',
  },
];

// ---------------------------------------------------------------------------
// Crumbtopian Pet Care: direct booking for the 2027 services.
//
// The booking page at /pet-sitting/book takes requests only once BOTH of
// these are set: `bookingOpen` is true and `formEndpoint` has somewhere to
// send them (a form service's POST URL, such as https://formspree.io/f/…).
// Until then the form stays a locked preview behind the Coming Soon gate.
export const crumbtopian = {
  name: 'Crumbtopian Pet Care',
  launchYear: 2027,
  bookingOpen: true,
  formEndpoint: '',
  // the earliest date a direct booking can start
  availableFrom: '2027-01-01',
  availableFromLabel: 'January 2027',
  // Boarding at my home comes later. Until `boardingOpen` is true, the site
  // doesn't mention it: the form leaves out the boarding option and its
  // questions, and the pricing menu shows small-pet home visits in place of
  // the boarding table. Turning it on brings those back; the intros on the
  // pet care and booking pages would need a line about boarding too.
  boardingYear: 2028,
  boardingOpen: false,
  // shown in place of the form once a request is sent
  thanks:
    "Thanks for reaching out to Crumbtopian Pet Care! I'll reply within 24 hours to confirm your meet-and-greet. After we meet, I'll send the service agreement and intake form to finalize your booking.",
};

// Both pages ask this, so the pet care page never says booking is open
// while the booking page is still gated.
export const directBookingOpen = crumbtopian.bookingOpen && crumbtopian.formEndpoint !== '';

const { boardingOpen } = crumbtopian;

// What backs the business, from the paperwork. The liability policy runs
// Jan 1, 2027 to Jan 1, 2028 and renews each January; the Red Cross
// certificate is valid until Dec 1, 2028. Policy and certificate numbers,
// and the address on them, stay off the site.
export const credentials = [
  {
    emoji: '🛡️',
    title: 'Insured',
    body: 'Pet sitter liability insurance through Pet Care Insurance, starting January 1, 2027. Proof available on request.',
  },
  {
    emoji: '🩹',
    title: 'Red Cross certified',
    body: 'Cat and dog first aid and CPR, certified by the American Red Cross.',
  },
  {
    emoji: '📜',
    title: 'Registered business',
    body: 'Registered in Oregon as Shelby Mason DBA Crumbtopian Pet Care.',
  },
];

export const directBookingSteps = [
  {
    title: 'Send a booking request',
    body: "Tell me about your pet and the dates and services you need. It's a short form, not a commitment.",
  },
  {
    title: 'Meet and greet',
    body: 'We get together at your home or mine for a free meet-and-greet, so I can meet your pet and see the space.',
  },
  {
    title: 'I confirm your booking',
    body: 'I confirm after the meet-and-greet. No booking is final before then.',
  },
  {
    title: 'Sign and lock in',
    body: 'Sign the service agreement and intake form. Payment is due the day your booking starts, by Venmo, PayPal, Zelle, or Cash App.',
  },
];

// Direct-booking rates, from the business kit's pricing menu. These apply
// only to bookings made with Crumbtopian directly; Rover bookings use the
// rates on the Rover profile.
type PriceItem = { name: string; detail?: string; price: string; unit?: string };

// One line of the boarding and small-pet table: a night of boarding at my
// home, each additional pet, and 30- and 60-minute home visits for the same
// kind of pet. Visits come in 30-minute increments like drop-ins, and a
// 60-minute visit costs $13 more, the same step as a drop-in.
type BoardingRate = {
  pet: string;
  detail?: string;
  perNight: string;
  additional: string;
  additionalNote?: string;
  visit30: string;
  visit60: string;
  boardingOnly?: boolean;
};

const smallPetRates: BoardingRate[] = [
  // dogs book drop-in visits from the main menu, so this row shows only in
  // the boarding table
  {
    pet: 'Small dog',
    detail: 'Under 40 lb',
    perNight: '$55',
    additional: '+$35',
    visit30: '$25',
    visit60: '$38',
    boardingOnly: true,
  },
  { pet: 'Rabbit', perNight: '$35', additional: '+$10', additionalNote: 'bonded pair', visit30: '$22', visit60: '$35' },
  { pet: 'Guinea pig', perNight: '$25', additional: '+$8', visit30: '$20', visit60: '$33' },
  { pet: 'Chinchilla', perNight: '$25', additional: '+$8', visit30: '$20', visit60: '$33' },
  { pet: 'Hamster, mouse, rat, or other small rodent', perNight: '$20', additional: '+$6', visit30: '$20', visit60: '$33' },
];

export const directPricing: {
  services: PriceItem[];
  addOns: PriceItem[];
  boarding: { intro: string; rates: BoardingRate[]; notes: string[] };
  smallPets: { title: string; intro: string; rates: BoardingRate[]; notes: string[] };
  serviceArea: string;
} = {
  services: [
    {
      name: 'Drop-in visit, 30 min',
      detail: 'Feeding, fresh water, a potty break or litter scoop, play and cuddles, medication if needed, and a photo update',
      price: '$25',
    },
    {
      name: 'Drop-in visit, 60 min',
      detail: 'Everything in a 30-minute visit, plus extra play, enrichment, or grooming time',
      price: '$38',
    },
    {
      name: 'Dog walk, 30 min',
      detail: 'A leashed neighborhood walk, water, a paw wipe, and a photo update',
      price: '$25',
    },
    { name: 'Dog walk, 60 min', detail: 'A longer walk, or a walk plus play and feeding', price: '$38' },
    {
      name: 'Overnight house sitting',
      detail: 'Evening and morning care and an overnight stay in your home, 12 hours minimum',
      price: '$65',
      unit: 'per night',
    },
  ],
  addOns: [
    { name: 'Each additional dog', detail: 'In the same home', price: '+$12', unit: 'per visit' },
    { name: 'Each additional cat', detail: 'In the same home', price: '+$7', unit: 'per visit' },
    { name: 'Medication', detail: 'Oral or topical', price: 'Included' },
    { name: 'Injections', detail: 'Insulin and similar, after training', price: '+$10', unit: 'per visit' },
    {
      name: 'Holiday visit',
      detail: "Around Thanksgiving, Christmas, and New Year's, on dates announced each year",
      price: '+$8',
      unit: 'per visit',
    },
    {
      name: 'Holiday overnight',
      detail: boardingOpen ? 'House sitting or boarding on those same dates' : 'House sitting on those same dates',
      price: '+$10',
      unit: 'per night',
    },
    { name: 'Last-minute booking', detail: "Under 24 hours' notice", price: '+$5' },
    // Vancouver, WA visits are Rover only, so the direct menu leaves them out
    { name: 'Travel', detail: 'Beyond my 8-mile radius', price: '+$10', unit: 'per visit' },
    { name: 'Mail, plants, and trash bins', detail: 'Included with overnight stays', price: '+$5', unit: 'per drop-in' },
  ],
  // new with Crumbtopian
  boarding: {
    intro: `Boarding at my home starts in ${crumbtopian.boardingYear}, for small dogs, rabbits, and small pets. You provide the cage or enclosure, food, and bedding. Home visits for these pets start when I launch in ${crumbtopian.launchYear}.`,
    rates: smallPetRates,
    notes: [
      'Holiday boarding adds $10 per night and needs a $25 deposit at booking.',
      'Each additional animal on a home visit adds $5.',
    ],
  },
  // Shown in place of the boarding table while boarding is off: just the
  // home visit prices from the same rates.
  smallPets: {
    title: 'Small pet visits',
    intro: 'Home visits for rabbits, guinea pigs, chinchillas, and small rodents, priced per visit.',
    rates: smallPetRates.filter((rate) => !rate.boardingOnly),
    notes: ['Each additional animal on a home visit adds $5.'],
  },
  serviceArea:
    "I serve an 8-mile radius around <strong>North Portland</strong>. Direct booking isn't available in Vancouver, WA, so Vancouver visits stay on Rover.",
};

// The booking request form, from the business kit. It comes before the
// meet-and-greet; the full intake form follows once a booking is confirmed.
type BookingField = {
  label: string;
  name: string;
  type: 'text' | 'email' | 'tel' | 'date' | 'textarea' | 'select' | 'radio' | 'checkbox';
  required?: boolean;
  hint?: string;
  options?: string[];
  // earliest date, for date fields
  min?: string;
};

// `repeatable` sections get an "Add another pet" button when booking is open
export const bookingForm: { title: string; note?: string; repeatable?: boolean; fields: BookingField[] }[] = [
  {
    title: 'About you',
    fields: [
      { label: 'Full name', name: 'name', type: 'text', required: true },
      { label: 'Email', name: 'email', type: 'email', required: true },
      { label: 'Phone', name: 'phone', type: 'tel', required: true },
      {
        label: 'Home address, including unit',
        name: 'address',
        type: 'text',
        required: true,
        hint: "Used to confirm you're within my service area.",
      },
      {
        label: 'Preferred way to be contacted',
        name: 'contact-method',
        type: 'radio',
        options: ['Text', 'Email', 'Call'],
      },
    ],
  },
  {
    title: 'Your pet',
    note: 'Have more than one pet? Add each one below.',
    repeatable: true,
    fields: [
      { label: 'Name', name: 'pet-name', type: 'text', required: true },
      {
        label: 'Species',
        name: 'pet-species',
        type: 'select',
        required: true,
        options: [
          'Dog',
          'Cat',
          'Rabbit',
          'Guinea pig',
          'Chinchilla',
          'Hamster',
          'Mouse',
          'Rat',
          'Other small rodent',
          'Other',
        ],
      },
      { label: 'Breed and age', name: 'pet-breed-age', type: 'text', required: true },
      // required for dogs only, so it's a hint rather than a required field
      { label: 'Weight (dogs)', name: 'pet-weight', type: 'text', hint: 'Required for dogs.' },
      { label: 'Spayed or neutered', name: 'pet-fixed', type: 'radio', options: ['Yes', 'No'] },
      {
        label: 'Up to date on vaccinations',
        name: 'pet-vaccines',
        type: 'radio',
        required: true,
        options: ['Yes', 'No'],
        ...(boardingOpen
          ? {
              hint: 'For boarding, dogs need current vaccines, rabbits need a current RHDV2 vaccine, and small mammals need a recent health note from a vet.',
            }
          : {}),
      },
      {
        label: 'Any bite history, fear, or behavior concerns I should know about?',
        name: 'pet-behavior',
        type: 'textarea',
        required: true,
      },
      {
        label: 'Any health issues or medications?',
        name: 'pet-health',
        type: 'textarea',
        hint: 'Medication is included at no extra charge.',
      },
    ],
  },
  {
    title: 'What you need',
    fields: [
      {
        label: 'Services',
        name: 'services',
        type: 'checkbox',
        required: true,
        options: [
          'Drop-in visit, 30 min',
          'Drop-in visit, 60 min',
          'Dog walk, 30 min',
          'Dog walk, 60 min',
          'Overnight house sitting',
          ...(boardingOpen ? ['Boarding at my home'] : []),
        ],
        ...(boardingOpen
          ? {
              hint: 'Boarding is for small dogs under 40 lb, rabbits, guinea pigs, chinchillas, hamsters, mice, rats, and other small rodents.',
            }
          : {}),
      },
      {
        label: 'Start date',
        name: 'start-date',
        type: 'date',
        required: true,
        min: crumbtopian.availableFrom,
        hint: `Bookings start from ${crumbtopian.availableFromLabel}, with at least 24 hours' notice.`,
      },
      { label: 'End date', name: 'end-date', type: 'date', required: true, min: crumbtopian.availableFrom },
      ...(boardingOpen
        ? [{ label: 'For boarding, drop-off and pick-up times', name: 'boarding-times', type: 'text' } as BookingField]
        : []),
      { label: 'One-time or recurring?', name: 'frequency', type: 'radio', options: ['One-time', 'Recurring'] },
      { label: 'If recurring, which days and times?', name: 'recurring', type: 'text' },
      { label: 'Preferred visit times', name: 'visit-times', type: 'checkbox', options: ['Morning', 'Midday', 'Evening'] },
      {
        label: "Anything else you'd like included?",
        name: 'extras',
        type: 'checkbox',
        options: ['Mail', 'Plants', 'Trash bins'],
      },
      ...(boardingOpen
        ? [
            {
              label: 'For boarding, will you provide the cage or enclosure, food, and bedding?',
              name: 'boarding-supplies',
              type: 'radio',
              options: ['Yes', 'No'],
              hint: 'Required for rabbits, guinea pigs, chinchillas, and small rodents.',
            } as BookingField,
          ]
        : []),
    ],
  },
  {
    title: 'Meet-and-greet',
    fields: [
      { label: 'Two or three days and times that work for you', name: 'meet-times', type: 'textarea', required: true },
      { label: 'Would you like to meet at your home or mine?', name: 'meet-place', type: 'radio', options: ['Your home', 'Mine'] },
      { label: 'Who will be there?', name: 'meet-who', type: 'text' },
      { label: 'Parking, gate, or building access notes', name: 'meet-access', type: 'textarea' },
    ],
  },
  {
    title: 'How you found me',
    fields: [
      {
        label: 'How did you hear about Crumbtopian?',
        name: 'referral',
        type: 'select',
        options: ['Referral', 'Flyer', 'Google', 'Social media', 'Rover', 'Other'],
      },
    ],
  },
  {
    title: 'Before you send',
    fields: [
      {
        label: "I understand my booking isn't confirmed until after the meet-and-greet.",
        name: 'ack-confirmation',
        type: 'checkbox',
        required: true,
      },
      {
        // the agreement comes after the meet-and-greet, so nobody can have read it yet
        label: "I've read the pricing menu, and I'll sign the Pet Care Service Agreement before my booking is final.",
        name: 'ack-agreement',
        type: 'checkbox',
        required: true,
      },
    ],
  },
];
