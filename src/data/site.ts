export const site = {
  name: 'Storey Fireplace & Chimney',
  short: 'Storey',
  phone: '(517) 782-4033',
  phoneHref: 'tel:5177824033',
  email: 'Storeyfireplace@gmail.com',
  address: {
    street: '3904 Francis St',
    city: 'Jackson',
    state: 'MI',
    zip: '49203',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Storey+Fireplace+%26+Chimney+3904+Francis+St+Jackson+MI+49203',
  mapsEmbed:
    'https://www.google.com/maps?q=3904+Francis+St,+Jackson,+MI+49203&output=embed',
  facebook: 'https://www.facebook.com/storey.fireplace',
  reviewUrl:
    'https://www.google.com/search?q=Storey+Fireplace+%26+Chimney+49203#lrd=0x883d24f6ce4729ed:0x613f18a66d64c92e,3,,,',
  firebuilder: 'https://firebuilder.travisindustries.com/#/select',
  founded: 1954,
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/reviews/', label: 'Reviews' },
  { href: '/contact/', label: 'Contact' },
];

/** day: 0 = Sunday. open/close in 24h decimal hours. */
export const hours = [
  { label: 'Monday', short: 'Mon', day: 1, open: 9, close: 17 },
  { label: 'Tuesday', short: 'Tue', day: 2, open: 9, close: 16 },
  { label: 'Wednesday', short: 'Wed', day: 3, open: 9, close: 16 },
  { label: 'Thursday', short: 'Thu', day: 4, open: 9, close: 16 },
  { label: 'Friday', short: 'Fri', day: 5, open: 9, close: 17 },
  { label: 'Saturday', short: 'Sat', day: 6, open: 9, close: 12 },
  { label: 'Sunday', short: 'Sun', day: 0, open: null, close: null },
] as const;

export const fmtHour = (h: number) => {
  const suffix = h >= 12 ? 'pm' : 'am';
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}${suffix}`;
};

export const brands = [
  'Comfort Bilt',
  'Lopi',
  'Fireplace Xtrordinair',
  'True North',
  'Pacific Energy',
  'Firechief',
  'Jøtul',
  'Real Fyre',
  'Majestic Logs',
  'Tempest Torch',
];

export const reviews = [
  {
    name: "Anne Rene' L",
    text: 'Good service from the entire staff in purchasing and installation. I have used them for four projects now and will always go back to them. Very reasonable rates and quick service. Thank you to Wyatt and Jared for all your help.',
  },
  {
    name: 'Suzanne Adams',
    text: 'If anyone is in the market for a top-notch company to install the fireplace of their dreams Storey is the one. We just had a river rock gas fireplace installed and couldn’t be happier. Jared and his crew did an A+ job and it came out better than I imagined. The first thing that impressed me was the manner in which they began work by putting down tarps to protect my floors, taking away much of my worries and anxiety. When they were done, no matter how long it took, they cleaned up after themselves. Nowadays this alone was a relief knowing they respected our home. My ideas were met with an open mind and Jared was able to envision exactly what I was looking for. I have been told that our new fireplace looks as if it’s always been in my home. I would highly recommend this professional company to anyone looking for a beautiful fireplace, we plan on enjoying ours for years to come.',
    featured: true,
  },
  {
    name: 'Jen Gallagher',
    text: 'Storey Stone installed a new gas fireplace in our home to replace our old insert. Jared and Dylan did a fantastic job! Quality craftsmanship, timely completion from start to finish, responsive and helpful. Our fireplace is gorgeous!',
  },
  {
    name: 'Bobert3659',
    text: 'Storey Fireplace & Chimney came out and replaced my falling-over chimney. They did a great job removing the old chimney without making a giant mess and took their time and did it right flashing in the new chimney. Only took a couple days and they cleaned up all their mess before they left. Definitely would recommend them to anyone needing chimney or fireplace work.',
  },
  {
    name: 'Jackie Monasmith',
    text: 'Storey is a NUMBER #1 BUSINESS in Jackson! They have a great team and Jared provides above & beyond service!!! Take your needs to our local fireplace store STOREY… stop buying online! We need local BUSINESSES!!',
  },
  {
    name: 'Sam Barnes',
    text: 'Chris and his colleague installed a new gas log fireplace today and did a great job. They took care to protect our floors during the installation and cleaned up when they were done.',
  },
  {
    name: 'Marie Zaski',
    text: 'The guys called before they came so they were able to get here earlier than my scheduled appointment, which worked out well for me. They had my fireplace screen fixed in about 5 minutes, answered a slew of questions about the ignition box and the pilot and were very personable and knowledgeable. I recommend Storey to anyone needing fireplace work. They do a great job!',
  },
  {
    name: 'Bailey Miller',
    text: 'Chris installed a wood pellet stove at our house and did a fantastic job. He was extremely helpful, as was the front desk.',
  },
  {
    name: 'Deborah Meads',
    text: 'Has everything for your fireplace and stone needs.',
  },
];
