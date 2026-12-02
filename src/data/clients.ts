// ─────────────────────────────────────────────────────────────────────────────
// PAST CLIENTS
//
// Shown in the "Clients" section on the Still Work page. Each entry links
// straight to the client's social profile, so visitors can browse everything
// you made for them without adding each post to the site.
//
// To add a client, copy one block below and change the fields.
// ─────────────────────────────────────────────────────────────────────────────

export interface Client {
  /** Display name */
  name: string;
  /** Short line about the work you did for them */
  description: string;
  /** Social handle shown on the card, without the @ */
  handle: string;
  /** Platform label shown on the card */
  platform: string;
  /** Full profile URL */
  url: string;
}

export const clients: Client[] = [
  {
    name: 'Kawaii Corner',
    description: 'Retail store social media: product drops, giveaways and events',
    handle: 'kawaiicornervb',
    platform: 'Instagram',
    url: 'https://www.instagram.com/kawaiicornervb/',
  },
  {
    name: 'VCU Wilder School',
    description: 'University social media: event coverage, promos and features',
    handle: 'wilderschoolvcu',
    platform: 'Instagram',
    url: 'https://www.instagram.com/wilderschoolvcu/',
  },
];
