export const site = {
  name: 'Siftain Ahmad',
  role: 'AI product builder',
  url: 'https://siftainahmad.com',
  email: import.meta.env.PUBLIC_EMAIL, // set in .env; the button is hidden without it
  github: 'https://github.com/SiftainAhmad',
  linkedin: 'https://www.linkedin.com/in/siftain-ahmad',
  resume: '/SiftainAhmad_Resume.pdf',
  paper: 'https://link.springer.com/chapter/10.1007/978-3-031-64070-4_22',
  location: 'Hyderabad, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'GMT+5:30',
  auction: 'https://auction.siftainahmad.com/',
  auctionRepo: 'https://github.com/SiftainAhmad/ipl-mock-auction',
};

export const nav = [
  { label: 'Auction Room', href: '/projects/ipl-auction' },
  { label: 'Work', href: '/#work' },
  { label: 'How I design', href: '/#principles' },
  { label: 'Background', href: '/#background' },
  { label: 'Contact', href: '/#contact' },
];
