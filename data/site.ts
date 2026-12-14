export type Service = { title: string; desc: string; points: string[]; color: string; icon: string };
export type Project = { name: string; category: string; description: string; image?: string; url: string; from: string; to: string };

export const NAV_LINKS = [
  { label: 'Home', href: '#home' }, { label: 'Services', href: '#services' }, { label: 'About', href: '#about' },
  { label: 'Our Work', href: '#work' }, { label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  { title: 'Professional Business Websites', desc: 'Modern responsive websites, business landing pages and e-commerce stores that showcase your business online.', points: ['Responsive websites', 'Landing pages', 'E-commerce'], color: '#9333EA', icon: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>' },
  { title: 'AI Agents & Chatbots', desc: 'Intelligent customer support that holds automated conversations and qualifies leads around the clock.', points: ['Customer support', 'Lead qualification', '24/7 assistance'], color: '#22D3EE', icon: '<rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 3v4M9 13h.01M15 13h.01"/>' },
  { title: 'WhatsApp Integration', desc: 'Turn conversations into customers with automated replies and instant lead notifications.', points: ['Business API', 'Auto replies', 'Lead alerts'], color: '#2563EB', icon: '<path d="M4 20l1.5-4A8 8 0 1 1 8 18.5z"/>' },
  { title: 'Custom Business Software', desc: 'Management systems, inventory tools and admin dashboards built around your workflow.', points: ['Inventory', 'Admin dashboards', 'Custom workflows'], color: '#9333EA', icon: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>' },
  { title: 'Lead Management & Automation', desc: 'Collect leads automatically, follow up with customers and connect your CRM.', points: ['Lead collection', 'Follow-ups', 'CRM integrations'], color: '#22D3EE', icon: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>' },
];

export const BENEFITS = ['Modern & Responsive Design', 'AI-Powered Solutions', 'Easy Communication', 'On-Time Delivery', 'Ongoing Support'];

// Add real projects here. Put screenshots in /public/projects and set image: '/projects/name.png'
export const PROJECTS: Project[] = [
  { name: 'Local Business Website', category: 'Website · Sample concept', description: 'A fast, mobile-first site for a local service business.',image:'/Web.png', url:'/logo-mark.png' , from: '#9333EA', to: '#2563EB' },
  { name: 'WhatsApp Lead Bot', category: 'AI & Automation · Sample concept', description: 'Captures enquiries and notifies the owner instantly.', image:'Ai.png',url: '/Ai.png', from: '#2563EB', to: '#22D3EE' },
  { name: 'Inventory Dashboard', category: 'Custom Software · Sample concept', description: 'Stock levels and orders in one admin view.', image:'Stock.png',url: '/Stock.png', from: '#22D3EE', to: '#9333EA' },
];


export const STEPS = [
  { title: 'Discover', text: 'Understand your business and requirements.' },
  { title: 'Design', text: 'Create a premium and user-friendly experience.' },
  { title: 'Develop', text: 'Build and integrate the required technology.' },
  { title: 'Launch & Support', text: 'Deploy, test, and provide ongoing support.' },
];
