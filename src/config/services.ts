import type { ServiceItem } from '@/types';
import enterpriseNetworkImg from '@/assets/images/enterprise-network.jpg';
import industrialIotImg from '@/assets/images/industrial-iot.jpg';
import networkSecurityImg from '@/assets/images/network-security.jpg';
import cloudServicesImg from '@/assets/images/cloud-services.jpg';
import aiSolutionsImg from '@/assets/images/about-architecture.jpg';
import webDevImg from '@/assets/images/web-development.jpg';
import mobileAppImg from '@/assets/images/mobile-app-development.jpg';
import digitalMarketingImg from '@/assets/images/digital-marketing.jpg';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'enterprise-networking',
    number: '01',
    title: 'Enterprise Networking',
    shortTitle: 'Enterprise Networking',
    category: 'infrastructure',
    href: '/services/enterprise-networking',
    enquiryValue: 'Enterprise Networking',
    iconName: 'Network',
    image: enterpriseNetworkImg,
    imageAlt: 'High-density fiber optic and structured network cabling inside enterprise server racks',
    tagline: 'Enterprise LAN, WAN & High-Density Wireless',
    shortDescription:
      'Enterprise LAN and WAN architecture, routers and switches, high-density Wi-Fi, optimization, and proactive network monitoring.',
    heroHeading: 'Resilient Enterprise Network Architecture.',
    heroDescription:
      'Enterprise LAN and WAN, network architecture and design, routers and switches, enterprise Wi-Fi, high-density wireless networks, deployment, optimization, monitoring, troubleshooting, and architecture consultation.',
    ctaLabel: 'Discuss Your Networking Requirements',
    introHeading: 'Network Architecture Engineered for Sustained Business Uptime',
    introParagraphs: [
      'Organizations rely on predictable, low-latency connectivity across every desk, floor, and branch location. RADHE IT NETWORKS delivers enterprise LAN and WAN design, router and switch deployments, and high-density wireless infrastructure built for demanding workloads.',
      'From initial network architecture consultation and structured deployment to optimization, continuous monitoring, and troubleshooting, our engineering approach ensures clean documentation and long-term operational reliability.',
    ],
    capabilities: [
      {
        title: 'Enterprise LAN and WAN',
        description:
          'Segmented core, distribution, and access topologies connecting offices, campuses, and branch facilities cleanly.',
      },
      {
        title: 'Network Architecture and Design',
        description:
          'Redundant switching, logical IP/VLAN design, and architecture consultation tailored to organizational growth.',
      },
      {
        title: 'Routers and Switches Deployment',
        description:
          'Enterprise routing and managed switching configurations staged for availability, QoS, and straightforward maintenance.',
      },
      {
        title: 'Enterprise Wi-Fi & High-Density Wireless Networks',
        description:
          'Wireless planning and controller-based access point deployments engineered for dense user environments and seamless roaming.',
      },
      {
        title: 'Network Optimization, Monitoring & Troubleshooting',
        description:
          'Bandwidth diagnostics, link health visibility, configuration tuning, and rapid root-cause troubleshooting.',
      },
    ],
    challenges: [
      'Wireless congestion, dead zones, and roaming drops in high-density offices or campuses',
      'Single points of failure in legacy switching and undocumented network closets',
      'Inconsistent branch WAN performance impacting cloud applications and collaboration',
      'Slow incident resolution caused by limited network monitoring visibility',
    ],
    benefits: [
      {
        title: 'Consistent Multi-Site Performance',
        description: 'Clean QoS prioritization and deterministic LAN/WAN throughput across teams.',
      },
      {
        title: 'High-Density Wireless Reliability',
        description: 'Stable Wi-Fi coverage engineered for peak concurrency and modern devices.',
      },
      {
        title: 'Scalable Infrastructure Design',
        description: 'Modular switching and architecture ready to expand cleanly with new sites and users.',
      },
    ],
    relevantIndustries: [
      'Corporate Enterprises',
      'Education',
      'Healthcare',
      'Small and Medium Businesses',
    ],
    relatedSlugs: ['network-security', 'cloud-services', 'industrial-iot'],
    faqs: [
      {
        question: 'Do you provide network architecture consultation before deployment?',
        answer:
          'Yes. We review site layouts, traffic profiles, redundancy goals, and endpoint density before finalizing switching, routing, and wireless designs.',
      },
      {
        question: 'Can you optimize and troubleshoot an existing slow enterprise network?',
        answer:
          'Yes. We perform structured diagnostics, VLAN/routing reviews, wireless optimization, and hardware tuning to eliminate bottlenecks.',
      },
      {
        question: 'Do you support high-density wireless deployments for campuses and offices?',
        answer:
          'Yes. We engineer enterprise Wi-Fi deployments designed specifically for dense user concurrency across multi-floor offices, lecture halls, and commercial facilities.',
      },
    ],
    seo: {
      title: 'Enterprise Networking | RADHE IT NETWORKS',
      description:
        'Enterprise LAN and WAN, network architecture and design, routers and switches, high-density enterprise Wi-Fi, optimization, monitoring, and troubleshooting.',
    },
  },
  {
    slug: 'industrial-iot',
    number: '02',
    title: 'Industrial IoT',
    shortTitle: 'Industrial IoT',
    category: 'infrastructure',
    href: '/services/industrial-iot',
    enquiryValue: 'Industrial IoT',
    iconName: 'Cpu',
    image: industrialIotImg,
    imageAlt: 'Engineer configuring connected industrial hardware and automation wiring on a factory floor',
    tagline: 'Connected Devices, Sensors & Operational Telemetry',
    shortDescription:
      'Industrial IoT solutions, sensor integration, remote equipment monitoring, data acquisition, smart infrastructure, and IoT dashboards.',
    heroHeading: 'Connected Operations and Real-Time Industrial Visibility.',
    heroDescription:
      'Industrial IoT solutions, connected devices, sensor integration, industrial monitoring, remote equipment monitoring, data acquisition, smart infrastructure, industrial connectivity, IoT dashboards, and IoT application integration.',
    ctaLabel: 'Explore Industrial IoT Solutions',
    introHeading: 'Turning Distributed Field Equipment Into Actionable Operational Data',
    introParagraphs: [
      'Industrial plants, warehouses, and distributed utility installations generate critical equipment signals that often remain isolated on the floor. RADHE IT NETWORKS integrates industrial connectivity, sensors, and data acquisition gateways that bring operational visibility into unified dashboards.',
      'By connecting field assets securely to central monitoring applications, teams gain faster anomaly awareness, cleaner maintenance coordination, and structured telemetry across multiple sites.',
    ],
    capabilities: [
      {
        title: 'Industrial IoT Solutions & Connected Devices',
        description:
          'End-to-end integration of industrial gateways, edge controllers, and networked field devices built for demanding environments.',
      },
      {
        title: 'Sensor Integration & Data Acquisition',
        description:
          'Reliable telemetry ingestion from temperature, power, environmental, and machine-status sensors into structured data pipelines.',
      },
      {
        title: 'Industrial & Remote Equipment Monitoring',
        description:
          'Continuous visibility into distributed machinery, utility subsystems, and remote facility equipment from centralized screens.',
      },
      {
        title: 'Smart Infrastructure & Industrial Connectivity',
        description:
          'Resilient wired, fiber, and industrial wireless links connecting shop floors, warehouses, and smart facility systems.',
      },
      {
        title: 'IoT Dashboards & Application Integration',
        description:
          'Custom IoT monitoring dashboards, threshold alerts, and API integration into business reporting and maintenance workflows.',
      },
    ],
    challenges: [
      'Lack of real-time visibility into remote machinery health and operating thresholds',
      'Manual equipment checks delaying anomaly detection across large industrial sites',
      'Isolated sensor and telemetry feeds disconnected from central operational dashboards',
      'Challenging RF and physical conditions on factory floors and high-bay warehouses',
    ],
    benefits: [
      {
        title: 'Enhanced Operational Visibility',
        description: 'Monitor equipment status, environmental readings, and site metrics in one place.',
      },
      {
        title: 'Faster Issue Awareness',
        description: 'Automated status tracking and alert triggers help teams respond before downtime escalates.',
      },
      {
        title: 'Connected Business Workflows',
        description: 'Integrate IoT telemetry directly with enterprise dashboards, cloud storage, and analytics.',
      },
    ],
    relevantIndustries: [
      'Manufacturing',
      'Industrial Operations',
      'Logistics',
      'Healthcare',
    ],
    relatedSlugs: ['enterprise-networking', 'cloud-services', 'ai-solutions'],
    faqs: [
      {
        question: 'How does Industrial IoT improve visibility across factory and field operations?',
        answer:
          'Industrial IoT connects sensors, controllers, and equipment gateways to centralized dashboards, enabling continuous status tracking, data logging, and timely alerts across sites.',
      },
      {
        question: 'Can IoT telemetry integrate with our existing web portals or cloud applications?',
        answer:
          'Yes. We design IoT application integrations and custom dashboards so equipment data flows cleanly into your operational tools.',
      },
    ],
    seo: {
      title: 'Industrial IoT Solutions | RADHE IT NETWORKS',
      description:
        'Industrial IoT solutions, sensor integration, remote equipment monitoring, data acquisition, smart infrastructure, industrial connectivity, and IoT dashboards.',
    },
  },
  {
    slug: 'network-security',
    number: '03',
    title: 'Network Security',
    shortTitle: 'Network Security',
    category: 'infrastructure',
    href: '/services/network-security',
    enquiryValue: 'Network Security',
    iconName: 'ShieldCheck',
    image: networkSecurityImg,
    imageAlt: 'Illuminated circuit board representing enterprise network security and perimeter protection',
    tagline: 'Next-Generation Firewalls, Segmentation & Secure Access',
    shortDescription:
      'Next-generation firewall solutions, network access control, VPNs, network segmentation, threat visibility, and network hardening.',
    heroHeading: 'Layered Protection for Modern Connected Networks.',
    heroDescription:
      'Next-generation firewall solutions, network security architecture, network access control, secure remote access, VPN solutions, network segmentation, security monitoring, threat visibility, security assessments, and network hardening.',
    ctaLabel: 'Strengthen Your Network Security',
    introHeading: 'Disciplined Security Architecture Across Core, Branch, and Remote Access',
    introParagraphs: [
      'Expanding cloud workloads, remote workforces, and connected IoT devices widen the attack surface of modern organizations. RADHE IT NETWORKS designs structured network security architectures combining next-generation firewalls, strict network segmentation, and encrypted access controls.',
      'We focus on practical, maintainable security controls—hardening infrastructure configurations, enforcing clear access policies, and improving threat visibility without slowing down legitimate operations.',
    ],
    capabilities: [
      {
        title: 'Next-Generation Firewall Solutions',
        description:
          'Deployment, policy design, and gateway configuration for modern perimeter protection and application-aware traffic control.',
      },
      {
        title: 'Network Security Architecture & Segmentation',
        description:
          'Zone-based VLAN and firewall segmentation isolating corporate users, guest Wi-Fi, servers, and industrial endpoints.',
      },
      {
        title: 'Network Access Control & Secure Remote Access',
        description:
          'Endpoint onboarding controls alongside encrypted site-to-site and remote access VPN solutions for distributed teams.',
      },
      {
        title: 'Security Monitoring & Threat Visibility',
        description:
          'Structured log aggregation, traffic anomaly inspection, and continuous awareness across perimeter gateways.',
      },
      {
        title: 'Security Assessments & Network Hardening',
        description:
          'Configuration reviews, ACL cleanup, and baseline hardening across switches, routers, wireless networks, and firewalls.',
      },
    ],
    challenges: [
      'Flat internal networks allowing unrestricted lateral movement across departments or IoT devices',
      'Unreviewed legacy firewall rules and overly broad access policies',
      'Unsecured or unstable remote access pathways for distributed employees and branches',
      'Limited visibility into perimeter events and anomalous outbound network traffic',
    ],
    benefits: [
      {
        title: 'Reduced Lateral Exposure',
        description: 'Segmentation separates critical business infrastructure from guest and field traffic.',
      },
      {
        title: 'Encrypted Distributed Connectivity',
        description: 'Reliable VPN tunnels connect remote users and branch locations safely.',
      },
      {
        title: 'Cleaner Policy Governance',
        description: 'Structured, documented firewall rules aligned with operational requirements.',
      },
    ],
    relevantIndustries: [
      'Corporate Enterprises',
      'Healthcare',
      'Manufacturing',
      'Professional Services',
    ],
    relatedSlugs: ['enterprise-networking', 'cloud-services', 'industrial-iot'],
    faqs: [
      {
        question: 'Why is network segmentation important alongside a firewall?',
        answer:
          'Segmentation divides internal networks into controlled zones—such as corporate, guest, server, and IoT—so issues in one zone cannot spread freely to sensitive systems.',
      },
      {
        question: 'Can you review and harden our existing firewall and switch configurations?',
        answer:
          'Yes. We conduct configuration and ACL reviews to remove outdated rules, tighten access controls, and strengthen baseline network hygiene.',
      },
    ],
    seo: {
      title: 'Network Security Solutions | RADHE IT NETWORKS',
      description:
        'Next-generation firewall solutions, network access control, VPNs, network segmentation, threat visibility, security assessments, and network hardening.',
    },
  },
  {
    slug: 'cloud-services',
    number: '04',
    title: 'Cloud Services',
    shortTitle: 'Cloud Services',
    category: 'infrastructure',
    href: '/services/cloud-services',
    enquiryValue: 'Cloud Services',
    iconName: 'Cloud',
    image: cloudServicesImg,
    imageAlt: 'Enterprise cloud server clusters and optical fiber interconnects in a dark data center',
    tagline: 'Cloud Infrastructure, Migration, Hybrid Cloud & Continuity',
    shortDescription:
      'Scalable cloud infrastructure, cloud migration, secure hosting, backup, hybrid networking, disaster recovery, and optimization.',
    heroHeading: 'Build, Scale and Secure Your Business in the Cloud.',
    heroDescription:
      'Modernize your IT infrastructure with scalable cloud solutions, secure hosting, cloud migration and intelligent infrastructure management.',
    ctaLabel: 'Explore Cloud Solutions',
    introHeading: 'Modern Cloud Infrastructure Designed for Agility, Security, and Continuity',
    introParagraphs: [
      'Businesses moving beyond rigid on-premise hardware need cloud environments that balance elasticity, predictable cost, and disciplined security. RADHE IT NETWORKS designs, migrates, and manages cloud and hybrid infrastructure tailored to your operational workloads.',
      'From structured cloud migrations and secure server management to resilient cloud storage, disaster recovery planning, and performance monitoring, we help organizations modernize with confidence.',
    ],
    capabilities: [
      {
        title: 'Cloud Infrastructure Solutions & Hosting',
        description:
          'Architected compute, storage, and application hosting environments built for business applications, portals, and workloads.',
      },
      {
        title: 'Cloud Migration & Hybrid Cloud Solutions',
        description:
          'Phased workload migration from legacy servers to cloud or hybrid architectures connecting on-premise networks with cloud environments.',
      },
      {
        title: 'Cloud Server Management & Networking',
        description:
          'Ongoing server configuration, virtual network topology design, encrypted connectivity, and structured environment governance.',
      },
      {
        title: 'Cloud Storage, Backup & Disaster Recovery',
        description:
          'Automated off-site backup strategies, high-availability storage tiers, and business continuity recovery planning.',
      },
      {
        title: 'Cloud Security, Monitoring & Optimization',
        description:
          'Access hardening, resource utilization tracking, infrastructure monitoring, and cloud performance optimization.',
      },
    ],
    challenges: [
      'Aging single-server on-premise setups creating hardware bottlenecks and downtime risks',
      'Complex workload migrations requiring minimal interruption to daily business operations',
      'Inconsistent backup and disaster recovery preparedness for critical business data',
      'Unmonitored cloud resources leading to performance dips or inefficient capacity usage',
    ],
    benefits: [
      {
        title: 'Scalability & Flexibility',
        description: 'Adjust compute and storage capacity cleanly as seasonal or business demands shift.',
      },
      {
        title: 'Infrastructure Modernization & Efficiency',
        description: 'Replace rigid legacy silos with streamlined, centrally managed cloud resources.',
      },
      {
        title: 'Data Availability & Business Continuity',
        description: 'Resilient cloud backup and disaster recovery workflows protect critical operations.',
      },
    ],
    relevantIndustries: [
      'Corporate Enterprises',
      'Small and Medium Businesses',
      'Healthcare',
      'Retail',
    ],
    relatedSlugs: ['network-security', 'ai-solutions', 'web-development'],
    faqs: [
      {
        question: 'Can we keep certain systems on-premise while moving others to the cloud?',
        answer:
          'Yes. Hybrid cloud architectures let you retain local systems where required while securely connecting cloud-hosted applications, backups, and portals over encrypted links.',
      },
      {
        question: 'How do you approach cloud migration without disrupting business operations?',
        answer:
          'We evaluate dependencies first, replicate and test workloads in a staged environment, and execute planned cutovers with verified backups and rollback steps.',
      },
    ],
    seo: {
      title: 'Cloud Services & Infrastructure Solutions | RADHE IT NETWORKS',
      description:
        'Scalable cloud infrastructure, cloud migration, secure hosting, server management, backup, hybrid cloud, disaster recovery, and cloud performance optimization.',
    },
  },
  {
    slug: 'ai-solutions',
    number: '05',
    title: 'AI Solutions & Intelligent Automation',
    shortTitle: 'AI Solutions & Intelligent Automation',
    category: 'intelligence',
    href: '/services/ai-solutions',
    enquiryValue: 'AI Solutions & Intelligent Automation',
    iconName: 'Sparkles',
    image: aiSolutionsImg,
    imageAlt: 'Dark enterprise technology command center displaying intelligent workflow and network topology nodes',
    tagline: 'AI Chatbots, Workflow Automation & Document Intelligence',
    shortDescription:
      'AI chatbots, business process automation, AI API integration, intelligent web/mobile apps, document intelligence, and AI analytics.',
    heroHeading: 'Make Your Business Smarter with AI.',
    heroDescription:
      'Transform business operations through AI-powered applications, intelligent automation and integrated digital solutions designed to simplify workflows, improve productivity and create smarter customer experiences.',
    ctaLabel: 'Discuss Your AI Project',
    introHeading: 'Practical AI Development, Integration, and Automation Built Around Your Workflows',
    introParagraphs: [
      'Artificial intelligence delivers measurable business value when integrated thoughtfully into real operational workflows—automating repetitive coordination, accelerating information retrieval, and improving customer responsiveness.',
      'RADHE IT NETWORKS designs and integrates custom AI solutions using proven third-party AI platforms, APIs, and modern software engineering—connecting intelligent assistants, document processing, and analytics directly to the tools your business already uses.',
    ],
    capabilities: [
      {
        title: 'AI Chatbots & Virtual Assistants',
        description:
          'Website AI chatbots, WhatsApp chatbot integration, intelligent FAQ assistants, lead qualification workflows, and automated customer interactions.',
      },
      {
        title: 'Business Process Automation',
        description:
          'Repetitive task automation, intelligent workflow orchestration, automated reporting, business notifications, and cross-system integrations.',
      },
      {
        title: 'AI Integration Services',
        description:
          'AI API integration into existing websites and business applications, intelligent search, and AI-assisted information processing.',
      },
      {
        title: 'AI-Powered Web & Mobile Applications',
        description:
          'Intelligent business portals, smart dashboards, and Android/iOS mobile apps featuring AI-powered search and automated workflows.',
      },
      {
        title: 'Document Intelligence & AI Data Analytics',
        description:
          'Document data extraction, classification, automated document retrieval, intelligent business reporting, and decision-support analytics.',
      },
    ],
    challenges: [
      'Teams spending hours on repetitive manual data entry, triage, and status notifications',
      'Delayed customer responses outside business hours across website and WhatsApp channels',
      'Critical operational information buried across unstructured PDFs, forms, and spreadsheets',
      'Disconnected legacy tools lacking intelligent search or automated reporting',
    ],
    benefits: [
      {
        title: 'Improved Productivity & Less Manual Work',
        description: 'Automate repetitive tasks and speed up routine information processing across teams.',
      },
      {
        title: 'Faster Customer & Lead Engagement',
        description: 'Provide structured 24/7 FAQ assistance and intelligent lead qualification workflows.',
      },
      {
        title: 'Clearer Operational Visibility',
        description: 'Turn business and document data into structured dashboards and actionable trends.',
      },
    ],
    relevantIndustries: [
      'Corporate Enterprises',
      'Small and Medium Businesses',
      'Healthcare',
      'Professional Services',
    ],
    relatedSlugs: ['cloud-services', 'web-development', 'mobile-app-development'],
    faqs: [
      {
        question: 'Can you integrate AI capabilities into our existing website or business software?',
        answer:
          'Yes. Our AI integration services connect suitable third-party AI APIs and automation workflows directly into existing web portals, mobile apps, and internal business systems.',
      },
      {
        question: 'How do you handle accuracy and reliability in AI business workflows?',
        answer:
          'We follow a structured six-stage implementation process—starting with requirement analysis and opportunity mapping, followed by scoped architecture, integration, testing, and ongoing validation.',
      },
    ],
    seo: {
      title: 'AI Solutions & Intelligent Automation | RADHE IT NETWORKS',
      description:
        'AI chatbots, WhatsApp automation, business process automation, AI API integration, AI web and mobile apps, document intelligence, and AI analytics.',
    },
  },
  {
    slug: 'web-development',
    number: '06',
    title: 'Web Development',
    shortTitle: 'Web Development',
    category: 'digital',
    href: '/services/web-development',
    enquiryValue: 'Web Development',
    iconName: 'Globe',
    image: webDevImg,
    imageAlt: 'Dark-mode enterprise software interface and modular web architecture visualization',
    tagline: 'Corporate Websites, Web Apps & AI-Enabled Portals',
    shortDescription:
      'Corporate, business, portfolio, and e-commerce websites, custom web applications, responsive UI/UX, modernization, and AI features.',
    heroHeading: 'High-Performance Web Platforms Engineered for Business Growth.',
    heroDescription:
      'Corporate website development, business websites, portfolio websites, e-commerce websites, custom web applications, responsive UI/UX, website modernization, API and CMS integration, maintenance, and AI-powered website features.',
    ctaLabel: 'Start Your Website Project',
    introHeading: 'Modern Web Engineering Combining Design Clarity, Speed, and Integration',
    introParagraphs: [
      'Your website and digital portals shape how clients, partners, and prospective buyers evaluate your organization. RADHE IT NETWORKS builds responsive, fast-loading websites and custom web applications designed around clear user journeys and clean technical architecture.',
      'Whether launching a corporate presence, modernizing a legacy site, integrating CMS/API workflows, or embedding AI-powered search and assistants, every build is engineered for maintainability and search readiness.',
    ],
    capabilities: [
      {
        title: 'Corporate, Business, Portfolio & E-Commerce Websites',
        description:
          'Tailored multi-page websites built with cohesive brand identity, conversion-focused structure, and mobile-first responsiveness.',
      },
      {
        title: 'Custom Web Applications & Responsive UI/UX',
        description:
          'Interactive client portals, operational dashboards, and intuitive interfaces crafted for usability across desktop and mobile.',
      },
      {
        title: 'Website Modernization & Performance',
        description:
          'Upgrading slow or outdated sites into clean, fast, accessible web experiences optimized for Core Web Vitals.',
      },
      {
        title: 'API Integration, CMS Integration & Maintenance',
        description:
          'Connecting forms, payment gateways, CRMs, and content management systems alongside dependable ongoing maintenance.',
      },
      {
        title: 'AI-Powered Website Features',
        description:
          'Integrating intelligent site search, conversational assistants, and automated lead-routing workflows.',
      },
    ],
    challenges: [
      'Outdated websites that underperform on mobile devices or fail to build enterprise trust',
      'Slow load speeds and poor technical SEO limiting organic visibility',
      'Manual enquiry handling without clean API or CMS integrations',
      'Fragmented user experiences across disconnected microsites and portals',
    ],
    benefits: [
      {
        title: 'Enterprise-Grade Credibility',
        description: 'Polished visual hierarchy and clear messaging tailored to your target audience.',
      },
      {
        title: 'Fast Edge Performance',
        description: 'Optimized assets and clean static/edge rendering for instant responsiveness.',
      },
      {
        title: 'Integration-Ready Architecture',
        description: 'Seamless connections to APIs, CMS tools, analytics, and AI assistants.',
      },
    ],
    relevantIndustries: [
      'Corporate Enterprises',
      'Retail',
      'Professional Services',
      'Education',
    ],
    relatedSlugs: ['ai-solutions', 'mobile-app-development', 'digital-marketing'],
    faqs: [
      {
        question: 'Can you modernize our existing website without losing important pages or SEO value?',
        answer:
          'Yes. We map existing URLs and content, preserve key functionality, and rebuild on fast modern web architecture with clean metadata and redirects where needed.',
      },
      {
        question: 'Can you add AI chatbots or intelligent search to a corporate website?',
        answer:
          'Yes. We build websites ready for conversational AI assistants, intelligent search, and automated enquiry routing.',
      },
    ],
    seo: {
      title: 'Web Development & Custom Web Applications | RADHE IT NETWORKS',
      description:
        'Corporate and e-commerce website development, custom web apps, responsive UI/UX, modernization, API and CMS integration, maintenance, and AI website features.',
    },
  },
  {
    slug: 'mobile-app-development',
    number: '07',
    title: 'Mobile App Development',
    shortTitle: 'Mobile App Development',
    category: 'digital',
    href: '/services/mobile-app-development',
    enquiryValue: 'Mobile App Development',
    iconName: 'Smartphone',
    image: mobileAppImg,
    imageAlt: 'Enterprise smartphone displaying clean dark-mode mobile analytics and operational dashboards',
    tagline: 'Android, iOS, Cross-Platform & AI-Enabled Mobile Apps',
    shortDescription:
      'Android, iOS, and cross-platform business apps, API integration, admin dashboards, mobile UI/UX, testing, maintenance, and AI features.',
    heroHeading: 'Purposeful Mobile Applications Built for Users and Operations.',
    heroDescription:
      'Android application development, iOS application development, cross-platform development, business mobile applications, API integration, admin dashboards, mobile UI/UX, application testing, maintenance, and AI-powered mobile features.',
    ctaLabel: 'Discuss Your Mobile App',
    introHeading: 'End-to-End Mobile Engineering From UI/UX Design to Admin Dashboards',
    introParagraphs: [
      'Modern businesses rely on mobile applications to connect with customers, streamline field operations, and deliver real-time workflows in the palm of the hand. RADHE IT NETWORKS builds Android, iOS, and cross-platform mobile apps engineered for reliability and intuitive daily use.',
      'Alongside the mobile experience, we deliver supporting API integrations, centralized admin dashboards, structured QA testing, ongoing maintenance, and optional AI-powered mobile features.',
    ],
    capabilities: [
      {
        title: 'Android, iOS & Cross-Platform Development',
        description:
          'Clean, responsive mobile apps engineered for smooth performance and consistent usability across smartphones and tablets.',
      },
      {
        title: 'Business Mobile Applications & Mobile UI/UX',
        description:
          'User-centric interfaces designed for service booking, field reporting, inventory tracking, and customer engagement.',
      },
      {
        title: 'API Integration & Admin Dashboards',
        description:
          'Secure backend data synchronization paired with web-based admin dashboards for operational control and reporting.',
      },
      {
        title: 'Application Testing & Maintenance',
        description:
          'Thorough device testing, version updates, bug resolution, and ongoing platform compatibility maintenance.',
      },
      {
        title: 'AI-Powered Mobile Features',
        description:
          'Embedding intelligent mobile assistants, smart search, and automated workflow triggers directly inside mobile apps.',
      },
    ],
    challenges: [
      'Field teams managing updates across disconnected spreadsheets and chat threads',
      'Inconsistent UI/UX between Android and iOS customer experiences',
      'Mobile apps lacking centralized web admin controls or reliable API syncing',
      'Post-launch instability due to missing structured testing and maintenance',
    ],
    benefits: [
      {
        title: 'Unified Multi-Platform Experience',
        description: 'Deliver polished, responsive workflows across Android and iOS efficiently.',
      },
      {
        title: 'Connected Backend & Admin Control',
        description: 'Manage users, content, and live operational data from integrated admin dashboards.',
      },
      {
        title: 'Future-Ready Smart Workflows',
        description: 'Enhance user productivity with optional AI search and automated mobile assistance.',
      },
    ],
    relevantIndustries: [
      'Logistics',
      'Healthcare',
      'Retail',
      'Education',
    ],
    relatedSlugs: ['web-development', 'ai-solutions', 'cloud-services'],
    faqs: [
      {
        question: 'Do you build both the mobile app and its backend admin dashboard?',
        answer:
          'Yes. We deliver complete mobile ecosystems including Android/iOS client apps, REST API integrations, and web admin dashboards.',
      },
      {
        question: 'Do you provide ongoing testing and maintenance after launch?',
        answer:
          'Yes. We support structured QA testing prior to release and ongoing maintenance for OS updates, feature improvements, and stability.',
      },
    ],
    seo: {
      title: 'Mobile App Development (Android & iOS) | RADHE IT NETWORKS',
      description:
        'Android, iOS, and cross-platform business mobile apps, API integration, admin dashboards, mobile UI/UX, testing, maintenance, and AI-powered mobile features.',
    },
  },
  {
    slug: 'digital-marketing',
    number: '08',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    category: 'digital',
    href: '/services/digital-marketing',
    enquiryValue: 'Digital Marketing',
    iconName: 'TrendingUp',
    image: digitalMarketingImg,
    imageAlt: 'Executive glass boardroom display presenting digital growth analytics and audience reach curves',
    tagline: 'SEO, Social Media, Content Strategy & Digital Branding',
    shortDescription:
      'Search engine optimization, social media marketing, content strategy, digital branding, campaign management, and performance analysis.',
    heroHeading: 'Structured Digital Visibility Built Around Measurable Strategy.',
    heroDescription:
      'Search Engine Optimization, Social Media Marketing, Content Strategy, Digital Branding, Website Optimization, Marketing Campaign Management, Online Visibility Strategy, and Performance Analysis.',
    ctaLabel: 'Grow Your Digital Presence',
    introHeading: 'Consistent Brand Visibility Aligned With Real Business Goals',
    introParagraphs: [
      'A credible digital presence brings together clear brand positioning, technical website quality, relevant content, and disciplined channel execution. RADHE IT NETWORKS helps organizations strengthen their online visibility and connect with target audiences across search and social channels.',
      'We combine practical SEO foundations, social media marketing, content strategy, and campaign performance analysis—focusing on transparent, measurable improvements rather than unrealistic ranking promises.',
    ],
    capabilities: [
      {
        title: 'Search Engine Optimization & Website Optimization',
        description:
          'Technical site structure, on-page metadata, semantic heading hygiene, and content alignment to support organic discovery.',
      },
      {
        title: 'Social Media Marketing & Campaign Management',
        description:
          'Consistent channel planning, brand creatives, and targeted campaign execution across key social platforms.',
      },
      {
        title: 'Content Strategy & Digital Branding',
        description:
          'Clear messaging frameworks, educational industry content, and cohesive visual identity across digital touchpoints.',
      },
      {
        title: 'Online Visibility Strategy & Performance Analysis',
        description:
          'Structured reporting on engagement, traffic trends, and enquiry pathways to guide continuous campaign refinement.',
      },
    ],
    challenges: [
      'Inconsistent brand messaging across website pages and social media profiles',
      'Weak search visibility caused by missing technical SEO and structured content',
      'Unclear campaign performance without disciplined analytics review',
      'Disconnected landing pages failing to convert visitor interest into enquiries',
    ],
    benefits: [
      {
        title: 'Cohesive Digital Branding',
        description: 'Present a unified, authoritative voice across search, social, and web properties.',
      },
      {
        title: 'Data-Informed Refinement',
        description: 'Regular performance analysis helps focus effort on channels that generate engagement.',
      },
      {
        title: 'Aligned Web & Campaign Funnels',
        description: 'Pair marketing campaigns seamlessly with fast, conversion-ready web pages.',
      },
    ],
    relevantIndustries: [
      'Retail',
      'Small and Medium Businesses',
      'Education',
      'Professional Services',
    ],
    relatedSlugs: ['web-development', 'ai-solutions', 'mobile-app-development'],
    faqs: [
      {
        question: 'Can you optimize our website alongside running digital marketing campaigns?',
        answer:
          'Yes. Aligning technical SEO, landing-page clarity, and campaign messaging ensures visitors land on fast, relevant pages with clear enquiry paths.',
      },
      {
        question: 'How do you measure and report campaign progress?',
        answer:
          'We focus on transparent performance analysis—reviewing traffic trends, audience engagement, and enquiry activity over time rather than promising guaranteed rankings.',
      },
    ],
    seo: {
      title: 'Digital Marketing & SEO Services | RADHE IT NETWORKS',
      description:
        'Search Engine Optimization, Social Media Marketing, Content Strategy, Digital Branding, Website Optimization, Campaign Management, and Performance Analysis.',
    },
  },
];

export const INFRASTRUCTURE_SERVICES = SERVICES.filter((s) => s.category === 'infrastructure');
export const INTELLIGENCE_AND_DIGITAL_SERVICES = SERVICES.filter((s) => s.category !== 'infrastructure');

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceItem => Boolean(item));
}
