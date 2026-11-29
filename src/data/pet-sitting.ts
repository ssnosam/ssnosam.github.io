// Everything the /pet-sitting page says about Shelby's Rover side business
// lives here, so a new review count or a changed service is a one-line edit.
// Rates are deliberately left out: Rover's profile is the one place they're
// kept current, and the page sends people there for them.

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
