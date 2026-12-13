export const CONTACT_CONFIG = {
  businessName: 'RADHE IT NETWORKS',
  officialAddress: 'Anantapur - 515001, Andhra Pradesh, India',
  city: 'Anantapur',
  postalCode: '515001',
  region: 'Andhra Pradesh',
  country: 'India',
  countryCode: 'IN',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Anantapur+515001,+Andhra+Pradesh,+India&t=&z=13&ie=UTF8&iwloc=&output=embed',

  // Primary business email (Contact page, Footer, Privacy Policy, and schema)
  businessEmail: 'veereshk@radheitnetworks.com',

  // Private chatbot WhatsApp number (used ONLY inside the WhatsApp destination URL builder; never visibly displayed)
  chatbotWhatsApp: {
    digits: '918309674031',
  },

  // Official Google Form for project enquiries
  googleEnquiryFormUrl: 'https://forms.gle/jfNh5EajLzoSiUHJA',
} as const;

export interface ChatbotOption {
  id: string;
  label: string;
  message: string;
}

export const WHATSAPP_CHATBOT_CONFIG = {
  greeting: 'Hello! Welcome to RADHE IT NETWORKS. How can we assist you today?',
  subtitle: 'Select a service category below to connect with our team on WhatsApp.',
  options: [
    {
      id: 'enterprise-networking',
      label: 'Enterprise Networking',
      message:
        'Hello RADHE IT NETWORKS, I am interested in your Enterprise Networking services. Please share more details.',
    },
    {
      id: 'industrial-iot',
      label: 'Industrial IoT',
      message:
        'Hello RADHE IT NETWORKS, I am interested in your Industrial IoT solutions. Please share more details.',
    },
    {
      id: 'network-security',
      label: 'Network Security',
      message:
        'Hello RADHE IT NETWORKS, I am interested in your Network Security solutions. Please share more details.',
    },
    {
      id: 'cloud-services',
      label: 'Cloud Services',
      message:
        'Hello RADHE IT NETWORKS, I am interested in your Cloud Services. Please share more details.',
    },
    {
      id: 'ai-solutions',
      label: 'AI Solutions & Intelligent Automation',
      message:
        'Hello RADHE IT NETWORKS, I am interested in your AI Solutions & Intelligent Automation services. Please share more details.',
    },
    {
      id: 'web-development',
      label: 'Web Development',
      message:
        'Hello RADHE IT NETWORKS, I am interested in your Web Development services. Please share more details.',
    },
    {
      id: 'mobile-app-development',
      label: 'Mobile App Development',
      message:
        'Hello RADHE IT NETWORKS, I am interested in your Mobile App Development services. Please share more details.',
    },
    {
      id: 'digital-marketing',
      label: 'Digital Marketing',
      message:
        'Hello RADHE IT NETWORKS, I am interested in your Digital Marketing services. Please share more details.',
    },
    {
      id: 'general-enquiry',
      label: 'General Enquiry',
      message:
        'Hello RADHE IT NETWORKS, I have a general enquiry regarding your technology and digital solutions.',
    },
  ] satisfies ChatbotOption[],
} as const;

export function buildChatbotWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_CONFIG.chatbotWhatsApp.digits}?text=${encodeURIComponent(message)}`;
}
