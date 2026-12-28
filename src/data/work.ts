// Public facts only: the problem, my role and the results. No architecture, models or vendors.
export interface Work {
  slug: string;
  name: string;
  kind: string;
  site: string;
  siteLabel: string;
  headline: string;
  summary: string;
  problem: string;
  role: string;
  built: { title: string; text: string }[];
  results: { value: string; label: string }[];
}

export const work: Work[] = [
  {
    slug: 'wowmenu',
    name: 'WowMenu',
    kind: 'Restaurant AI, UAE',
    site: 'https://wowmenu.me',
    siteLabel: 'wowmenu.me',
    headline: 'The AI engine behind a restaurant platform',
    summary: 'Digital menus with an AI assistant that sells for the restaurant, and a back office that shows owners what it earns them.',
    problem: 'A restaurant menu is usually a photo or a PDF. It cannot answer a guest, suggest a full meal or tell the owner which offer worked. WowMenu turns it into something that can, for guests at the table and for owners in the back office.',
    role: 'I built the AI engine behind the product, and the tool our team uses to reach new restaurants.',
    built: [
      { title: 'Menu ingestion', text: 'Menu photos, PDFs or a delivery-app link become a structured digital menu with prices, variants and allergens.' },
      { title: 'Dish recommendations', text: "A guest describes the table and gets whole-meal suggestions, drawn only from that restaurant's real dishes." },
      { title: 'Campaign recommendations', text: "Finds slow periods in a restaurant's orders and proposes a ready-made offer with an honest forecast range." },
      { title: 'Revenue impact', text: 'Measures like for like what the product adds to the bill, and says "not available" rather than guess.' },
      { title: 'Restaurant outreach', text: 'Shortlists promising restaurants from a list of 10,000+ in Dubai, researches each one and drafts a personal email and WhatsApp message to send in one click. Internal tool.' },
    ],
    results: [
      { value: '50+', label: 'restaurants live on the platform' },
      { value: '−67%', label: 'inference cost on the recommendation pipeline' },
      { value: '−36%', label: 'response time on the same pipeline' },
    ],
  },
  {
    slug: 'truval',
    name: 'truval',
    kind: 'Real estate, UAE',
    site: 'https://truval.ae',
    siteLabel: 'truval.ae',
    headline: 'Property price estimates for the UAE market',
    summary: 'Property price estimates for the UAE market, from a model trained on more than a million records.',
    problem: 'It is hard to tell whether the price asked for a property is fair. truval gives an estimate learned from the market to compare it with.',
    role: 'I prepared the data, built the model and wrote the API that serves its estimates.',
    built: [
      { title: 'Data preparation', text: 'More than a million property records, including where each property is, made ready for training.' },
      { title: 'The price model', text: 'Improved step by step, with the error measured each time.' },
      { title: 'The service', text: 'An API that returns an estimate to the product.' },
    ],
    results: [
      { value: '1M+', label: 'property records used for training' },
      { value: '0.94', label: 'R-squared, up from 0.85' },
      { value: '7%', label: 'average error (MAPE), down from 15%' },
    ],
  },
  {
    slug: 'leadly',
    name: 'Leadly',
    kind: 'Lead discovery',
    site: 'https://leadly.hyveai.tech',
    siteLabel: 'leadly.hyveai.tech',
    headline: 'Event leads, found and checked automatically',
    summary: 'Finds upcoming-event leads for an events company, then checks, scores and de-duplicates them.',
    problem: 'An events company needs to hear about upcoming events early. Searching news and the web by hand is slow, and the same event turns up many times.',
    role: 'I designed and built it end to end.',
    built: [
      { title: 'Discovery', text: 'Looks for upcoming events across news, web search and 16+ feeds.' },
      { title: 'Checking', text: 'Validates each lead before it is passed on.' },
      { title: 'Scoring and de-duplication', text: 'Ranks what is left and merges repeats of the same event.' },
    ],
    results: [
      { value: '25–30', label: 'leads in a full run' },
      { value: '$1.20', label: 'approximate cost of a full run' },
      { value: '16+', label: 'feeds watched, plus news and web search' },
    ],
  },
];
