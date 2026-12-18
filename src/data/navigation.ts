import { withBase } from '../utils/paths';

export interface NavLinkItem {
  label: string;
  href: string;
  badge?: string;
}

export const DESKTOP_TOP_LINKS: NavLinkItem[] = [
  { label: 'Home', href: withBase('/') },
  { label: 'Gallery', href: withBase('/#gallery') },
];

export const DESKTOP_EXPLORE_LINKS: NavLinkItem[] = [
  { label: 'How It Works', href: withBase('/#how-it-works') },
  { label: 'Future Letters', href: withBase('/#future-letters'), badge: 'Coming Soon' },
  { label: 'My Memories', href: withBase('/about#my-memories'), badge: 'Coming Soon' },
  { label: 'FAQ', href: withBase('/#faq') },
];

export const MOBILE_DRAWER_PRIMARY_LINKS: NavLinkItem[] = [
  { label: 'Home', href: withBase('/') },
  { label: 'Gallery', href: withBase('/#gallery') },
];

export const MOBILE_DRAWER_EXPLORE_LINKS: NavLinkItem[] = DESKTOP_EXPLORE_LINKS;

export const MOBILE_DRAWER_COMPANY_LINKS: NavLinkItem[] = [
  { label: 'About Us', href: withBase('/about') },
  { label: 'Contact', href: withBase('/contact') },
  { label: 'Privacy Policy', href: withBase('/privacy') },
  { label: 'Terms of Service', href: withBase('/terms') },
];

export const FOOTER_COLUMNS: { title: string; links: NavLinkItem[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Create Postcard', href: withBase('/create') },
      { label: 'Future Letters', href: withBase('/#future-letters'), badge: 'Coming Soon' },
      { label: 'My Memories', href: withBase('/about#my-memories'), badge: 'Coming Soon' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: withBase('/') },
      { label: 'Gallery', href: withBase('/#gallery') },
      { label: 'How It Works', href: withBase('/#how-it-works') },
      { label: 'About Us', href: withBase('/about') },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: withBase('/#faq') },
      { label: 'Contact Us', href: withBase('/contact') },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: withBase('/privacy') },
      { label: 'Terms of Service', href: withBase('/terms') },
    ],
  },
];
