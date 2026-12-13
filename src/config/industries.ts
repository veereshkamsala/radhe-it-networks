import type { IndustryItem } from '@/types';
import manufacturingImg from '@/assets/images/industry-manufacturing.jpg';
import corporateImg from '@/assets/images/industry-corporate.jpg';
import smbImg from '@/assets/images/about-architecture.jpg';
import healthcareImg from '@/assets/images/industry-healthcare.jpg';
import educationImg from '@/assets/images/industry-education.jpg';
import retailImg from '@/assets/images/industry-commercial.jpg';
import logisticsImg from '@/assets/images/industry-warehousing.jpg';
import industrialOpsImg from '@/assets/images/industrial-iot.jpg';
import professionalImg from '@/assets/images/digital-marketing.jpg';

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'manufacturing',
    title: 'Manufacturing',
    subtitle: 'Smart Factories, Assembly Lines & Production Facilities',
    iconName: 'Factory',
    image: manufacturingImg,
    imageAlt: 'Automated manufacturing plant floor with robotic assembly lines and control cabinets',
    description:
      'Production environments require resilient wired and fiber connectivity, clear separation between operational equipment and office networks, real-time sensor telemetry, and automated reporting dashboards.',
    requirements: [
      'Rugged industrial connectivity and redundant switching across production bays',
      'Sensor integration, equipment monitoring, and centralized IoT dashboards',
      'Network segmentation and next-generation firewalls protecting OT/IT boundaries',
      'Automated production reporting and AI-assisted workflow alerts',
    ],
    applicableServices: [
      { label: 'Industrial IoT', href: '/services/industrial-iot' },
      { label: 'Network Security', href: '/services/network-security' },
      { label: 'AI Solutions', href: '/services/ai-solutions' },
    ],
  },
  {
    slug: 'corporate-enterprises',
    title: 'Corporate Enterprises',
    subtitle: 'Multi-Floor Headquarters, Branch Offices & Campuses',
    iconName: 'Building2',
    image: corporateImg,
    imageAlt: 'Modern glass corporate enterprise campus illuminated at twilight',
    description:
      'Multi-site enterprises need deterministic LAN/WAN performance, high-density wireless coverage, cloud scalability, zero-trust perimeter controls, and intelligent internal automation.',
    requirements: [
      'Enterprise LAN/WAN design, high-density Wi-Fi, and proactive network monitoring',
      'Cloud infrastructure migration, hybrid cloud networking, and disaster recovery',
      'Network access control, encrypted VPNs, and firewall policy governance',
      'AI knowledge assistants, document intelligence, and corporate web platforms',
    ],
    applicableServices: [
      { label: 'Enterprise Networking', href: '/services/enterprise-networking' },
      { label: 'Cloud Services', href: '/services/cloud-services' },
      { label: 'AI Solutions', href: '/services/ai-solutions' },
    ],
  },
  {
    slug: 'small-and-medium-businesses',
    title: 'Small and Medium Businesses',
    subtitle: 'Growing Offices, Regional Teams & Scaling Operations',
    iconName: 'Landmark',
    image: smbImg,
    imageAlt: 'Modern collaborative office operations center with dark glass architecture',
    description:
      'Growing businesses benefit from reliable office networking, practical cloud hosting, modern web and mobile customer channels, and AI automation that frees small teams from repetitive manual work.',
    requirements: [
      'Dependable office LAN, enterprise Wi-Fi, and firewall security without complexity',
      'Scalable cloud hosting, automated backups, and business continuity planning',
      'Website modernization, mobile apps, and digital marketing for online visibility',
      'Website/WhatsApp AI chatbots and automated enquiry routing',
    ],
    applicableServices: [
      { label: 'Cloud Services', href: '/services/cloud-services' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
    ],
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    subtitle: 'Hospitals, Clinics, Diagnostic Centers & Medical Facilities',
    iconName: 'HeartPulse',
    image: healthcareImg,
    imageAlt: 'Hospital clinical imaging control room with dual diagnostic workstations',
    description:
      'Clinical facilities rely on continuous network availability, segmented networks isolating medical systems from guest access, reliable cloud backups, and accessible digital patient portals.',
    requirements: [
      'Redundant wired switching and reliable wireless coverage across clinical wards',
      'Strict network segmentation and firewall hardening for sensitive clinical networks',
      'Resilient cloud backup, disaster recovery, and environmental monitoring',
      'Patient-friendly websites, mobile scheduling apps, and AI FAQ assistants',
    ],
    applicableServices: [
      { label: 'Enterprise Networking', href: '/services/enterprise-networking' },
      { label: 'Network Security', href: '/services/network-security' },
      { label: 'Cloud Services', href: '/services/cloud-services' },
    ],
  },
  {
    slug: 'education',
    title: 'Education',
    subtitle: 'Universities, Colleges, Schools & Training Campuses',
    iconName: 'GraduationCap',
    image: educationImg,
    imageAlt: 'Modern multi-story university smart campus library atrium with digital workspaces',
    description:
      'Educational campuses serve high concentrations of concurrent student and faculty devices across classrooms, libraries, and labs, paired with digital portals and outreach campaigns.',
    requirements: [
      'High-density campus Wi-Fi engineered for concurrent classrooms and auditoriums',
      'Network access control and firewall policies separating faculty, student, and guest access',
      'Institutional websites, student/faculty mobile apps, and cloud portals',
      'AI-assisted student enquiry chatbots and digital admissions visibility',
    ],
    applicableServices: [
      { label: 'Enterprise Networking', href: '/services/enterprise-networking' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development' },
    ],
  },
  {
    slug: 'retail',
    title: 'Retail',
    subtitle: 'Multi-Outlet Stores, Showrooms & Modern Commerce',
    iconName: 'ShoppingBag',
    image: retailImg,
    imageAlt: 'Modern commercial smart building and connected retail complex at dusk',
    description:
      'Retail brands depend on uninterrupted point-of-sale connectivity, secure branch VPNs, engaging e-commerce websites and mobile apps, and targeted digital marketing to drive customer footfall and online orders.',
    requirements: [
      'Reliable in-store Wi-Fi, POS connectivity, and secure store-to-headquarters VPNs',
      'E-commerce websites, loyalty/ordering mobile apps, and cloud hosting',
      'AI customer support chatbots and automated order/enquiry notifications',
      'SEO, social media marketing, and campaign management',
    ],
    applicableServices: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
      { label: 'Network Security', href: '/services/network-security' },
    ],
  },
  {
    slug: 'logistics',
    title: 'Logistics',
    subtitle: 'Warehouses, Distribution Hubs & Supply Chain Sites',
    iconName: 'Warehouse',
    image: logisticsImg,
    imageAlt: 'High-bay automated logistics warehouse with enterprise overhead wireless access points',
    description:
      'High-bay racking and wide dispatch yards demand specialized wireless engineering for handheld scanners, connected IoT tracking, mobile dispatch apps, and cloud inventory platforms.',
    requirements: [
      'High-density warehouse wireless networks eliminating scanner dead zones',
      'IoT environmental/cold-chain monitoring and connected facility sensors',
      'Mobile apps for dispatch, barcode workflows, and real-time admin dashboards',
      'Secure WAN/VPN links connecting distributed hubs to central cloud ERPs',
    ],
    applicableServices: [
      { label: 'Industrial IoT', href: '/services/industrial-iot' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development' },
      { label: 'Enterprise Networking', href: '/services/enterprise-networking' },
    ],
  },
  {
    slug: 'industrial-operations',
    title: 'Industrial Operations',
    subtitle: 'Processing Units, Energy Facilities & Remote Field Sites',
    iconName: 'Settings',
    image: industrialOpsImg,
    imageAlt: 'Engineer working with connected industrial equipment and automation hardware',
    description:
      'Distributed industrial operations require continuous equipment monitoring, remote data acquisition, hardened network perimeters, and AI-assisted analytics to spot operational bottlenecks early.',
    requirements: [
      'Remote equipment monitoring, sensor integration, and industrial data acquisition',
      'Hardened network security architectures and encrypted remote access VPNs',
      'Cloud telemetry storage, IoT dashboards, and disaster recovery readiness',
      'Automated anomaly alerts and AI-assisted operational reporting',
    ],
    applicableServices: [
      { label: 'Industrial IoT', href: '/services/industrial-iot' },
      { label: 'Network Security', href: '/services/network-security' },
      { label: 'Cloud Services', href: '/services/cloud-services' },
    ],
  },
  {
    slug: 'professional-services',
    title: 'Professional Services',
    subtitle: 'Consulting Firms, Legal, Financial & Advisory Practices',
    iconName: 'Briefcase',
    image: professionalImg,
    imageAlt: 'Executive glass boardroom featuring digital analytics and modern workspace infrastructure',
    description:
      'Advisory and service organizations rely on secure client data handling, dependable cloud collaboration, document intelligence automation, and authoritative corporate websites.',
    requirements: [
      'Next-generation firewalls, secure remote access VPNs, and network hardening',
      'Document intelligence for automated extraction, classification, and fast search',
      'Cloud hosting, backup, and business continuity infrastructure',
      'Polished corporate websites, SEO, and AI-powered client enquiry workflows',
    ],
    applicableServices: [
      { label: 'AI Solutions', href: '/services/ai-solutions' },
      { label: 'Network Security', href: '/services/network-security' },
      { label: 'Web Development', href: '/services/web-development' },
    ],
  },
];
