import type { NavItem } from '@/types';

export const SERVICE_NAV_ITEMS: NavItem[] = [
  { label: 'Enterprise Networking', href: '/services/enterprise-networking' },
  { label: 'Industrial IoT', href: '/services/industrial-iot' },
  { label: 'Network Security', href: '/services/network-security' },
  { label: 'Cloud Services', href: '/services/cloud-services' },
  { label: 'AI Solutions & Intelligent Automation', href: '/services/ai-solutions' },
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Mobile App Development', href: '/services/mobile-app-development' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
];

export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'All Services', href: '/services' },
      ...SERVICE_NAV_ITEMS,
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

export const CONTACT_FORM_SERVICES = [
  'Enterprise Networking',
  'Industrial IoT',
  'Network Security',
  'Cloud Services',
  'AI Solutions & Intelligent Automation',
  'Web Development',
  'Mobile App Development',
  'Digital Marketing',
  'General Enquiry',
] as const;
