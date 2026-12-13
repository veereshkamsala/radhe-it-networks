import type { ImageMetadata } from 'astro';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export type ServiceCategory = 'infrastructure' | 'intelligence' | 'digital';

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  href: string;
  enquiryValue: string;
  iconName: string;
  image: ImageMetadata;
  imageAlt: string;
  tagline: string;
  shortDescription: string;
  heroHeading: string;
  heroDescription: string;
  ctaLabel: string;
  introHeading: string;
  introParagraphs: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  challenges: string[];
  benefits: {
    title: string;
    description: string;
  }[];
  relevantIndustries: string[];
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
  seo: {
    title: string;
    description: string;
  };
}

export interface IndustryItem {
  slug: string;
  title: string;
  subtitle: string;
  iconName: string;
  image: ImageMetadata;
  imageAlt: string;
  description: string;
  requirements: string[];
  applicableServices: {
    label: string;
    href: string;
  }[];
}
