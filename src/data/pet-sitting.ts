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
// Crumbtopian Pet Care: direct booking, launching 2027.
//
// The booking page at /pet-sitting/book stays behind its Coming Soon gate
// until BOTH of these are set: `bookingOpen` is true (the business side is
// ready: agreement, insurance, payment) and `formEndpoint` has somewhere to
// send requests. Until then the form is a locked preview that can't be
// filled in or submitted.
export const crumbtopian = {
  name: 'Crumbtopian Pet Care',
  launchYear: 2027,
  bookingOpen: false,
  formEndpoint: '',
};

export const directBookingSteps = [
  {
    title: 'Send a booking request',
    body: "Tell me about your pet and the dates and services you need. It's a short form, not a commitment.",
  },
  {
    title: 'Meet and greet',
    body: 'I come by for a free meet-and-greet at your home to meet your pet and see the space.',
  },
  {
    title: 'I confirm your booking',
    body: 'I confirm after the meet-and-greet. No booking is final before then.',
  },
  {
    title: 'Sign and lock in',
    body: 'Sign the service agreement and intake form, then pay to lock in your dates.',
  },
];

// Direct-booking rates, from the business plan's pricing menu. These apply
// only to bookings made with Crumbtopian directly; Rover bookings use the
// rates on the Rover profile.
type PriceItem = { name: string; detail?: string; price: string; unit?: string };

export const directPricing: { services: PriceItem[]; addOns: PriceItem[]; serviceArea: string } = {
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
    // new with Crumbtopian; priced before direct booking opens
    { name: 'Boarding', detail: 'Overnight care for your pet at my home', price: 'TBD' },
    { name: 'Exotic pet care', detail: 'Any pet besides a cat, dog, or rabbit', price: 'TBD' },
  ],
  addOns: [
    { name: 'Each additional dog', detail: 'In the same home', price: '+$12', unit: 'per visit' },
    { name: 'Each additional cat', detail: 'In the same home', price: '+$7', unit: 'per visit' },
    { name: 'Medication', detail: 'Oral or topical', price: 'Included' },
    { name: 'Injections', detail: 'Insulin and similar, after training', price: '+$10', unit: 'per visit' },
    { name: 'Last-minute booking', detail: "Under 24 hours' notice", price: '+$5' },
    { name: 'Travel', detail: 'Vancouver, WA, or beyond my 8-mile radius', price: '+$10', unit: 'per visit' },
    { name: 'Mail, plants, and trash bins', detail: 'Included with overnight stays', price: '+$5', unit: 'per drop-in' },
  ],
  serviceArea: 'I serve an 8-mile radius around <strong>North Portland</strong>, including Vancouver, WA.',
};

// The booking request form, from the business plan. It comes before the
// meet-and-greet; the full intake form follows once a booking is confirmed.
type BookingField = {
  label: string;
  name: string;
  type: 'text' | 'email' | 'tel' | 'date' | 'textarea' | 'select' | 'radio' | 'checkbox';
  required?: boolean;
  hint?: string;
  options?: string[];
};

export const bookingForm: { title: string; note?: string; fields: BookingField[] }[] = [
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
    note: 'One set per pet. You can add more than one.',
    fields: [
      { label: 'Name', name: 'pet-name', type: 'text', required: true },
      { label: 'Species', name: 'pet-species', type: 'select', required: true, options: ['Dog', 'Cat', 'Rabbit', 'Other'] },
      { label: 'Breed and age', name: 'pet-breed-age', type: 'text', required: true },
      { label: 'Weight (dogs)', name: 'pet-weight', type: 'text' },
      { label: 'Spayed or neutered', name: 'pet-fixed', type: 'radio', options: ['Yes', 'No'] },
      {
        label: 'Up to date on vaccinations',
        name: 'pet-vaccines',
        type: 'radio',
        required: true,
        options: ['Yes', 'No'],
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
          'Boarding',
          'Exotic pet care',
        ],
      },
      { label: 'Start date', name: 'start-date', type: 'date', required: true },
      { label: 'End date', name: 'end-date', type: 'date', required: true },
      { label: 'One-time or recurring?', name: 'frequency', type: 'radio', options: ['One-time', 'Recurring'] },
      { label: 'If recurring, which days and times?', name: 'recurring', type: 'text' },
      { label: 'Preferred visit times', name: 'visit-times', type: 'checkbox', options: ['Morning', 'Midday', 'Evening'] },
      {
        label: "Anything else you'd like included?",
        name: 'extras',
        type: 'checkbox',
        options: ['Mail', 'Plants', 'Trash bins'],
      },
    ],
  },
  {
    title: 'Meet-and-greet',
    fields: [
      { label: 'Two or three days and times that work for you', name: 'meet-times', type: 'textarea', required: true },
      { label: 'Who will be home for the meet-and-greet?', name: 'meet-who', type: 'text' },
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
        label: "I've read the pricing menu and the Pet Care Service Agreement.",
        name: 'ack-agreement',
        type: 'checkbox',
        required: true,
      },
    ],
  },
];
