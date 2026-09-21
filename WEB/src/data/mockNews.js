// =========================================================
// MOCK NEWS — Demo news articles
// =========================================================

export const mockNews = [
  {
    id: 1,
    category: 'Cybersecurity',
    title: 'Advanced Persistent Threats: New Tactics Targeting Financial Infrastructure',
    excerpt: 'Security researchers have identified a new wave of APT campaigns specifically targeting banking and financial networks across the MENA region with sophisticated lateral movement techniques.',
    date: '2026-09-18',
    region: 'MENA',
    image: '/assets/APT10_targeting_methodology.png',
    featured: true,
    imageColor: '#ef4444',
  },
  {
    id: 2,
    category: 'Network',
    title: 'SD-WAN Adoption Accelerates in Enterprise Multi-Site Deployments',
    excerpt: 'Organizations are increasingly replacing traditional MPLS with SD-WAN solutions for branch connectivity, achieving up to 40% cost reduction while improving application performance.',
    date: '2026-09-17',
    region: 'World',
    featured: false,
    imageColor: '#3b82f6',
    image: '/assets/images.png',
  },
  {
    id: 3,
    category: 'Technology',
    title: 'Next-Generation Firewall Market Evolves with AI-Powered Threat Detection',
    excerpt: 'Leading NGFW vendors are integrating machine learning models directly into firewall processing units, enabling real-time threat classification without external cloud dependencies.',
    date: '2026-09-17',
    region: 'World',
    featured: false,
    imageColor: '#8b5cf6',
    image: '/assets/next-generation-firewall-market.webp',
  },
  {
    id: 4,
    category: 'Infrastructure',
    title: 'Green Data Centers: Tunisia Explores Sustainable Computing Infrastructure',
    excerpt: 'Tunisia announces plans to build solar-powered data center facilities, positioning itself as a regional hub for environmentally sustainable cloud computing in North Africa.',
    date: '2026-09-16',
    region: 'Tunisia',
    featured: false,
    imageColor: '#22c55e',
    image: '/assets/images (1).png',
  },
  {
    id: 5,
    category: 'Cloud',
    title: 'Multi-Cloud Strategies Reshape Enterprise Network Architecture',
    excerpt: 'Enterprise IT leaders are adopting hybrid multi-cloud approaches, requiring new network designs that seamlessly connect on-premise infrastructure with multiple cloud providers.',
    date: '2026-09-16',
    region: 'World',
    featured: false,
    imageColor: '#06b6d4',
    image: '/assets/xenonstack-multicloud-strategy.webp',
  },
  {
    id: 6,
    category: 'AI',
    title: 'AI-Driven Network Operations: From Monitoring to Autonomous Remediation',
    excerpt: 'AIOps platforms are advancing beyond anomaly detection to automated incident response, with early adopters reporting 60% reduction in mean time to resolution for network issues.',
    date: '2026-09-15',
    region: 'World',
    featured: false,
    imageColor: '#f59e0b',
    image: '/assets/images.jpg',
  },
  {
    id: 7,
    category: 'Cybersecurity',
    title: 'Zero Trust Architecture: Implementation Best Practices for Financial Sector',
    excerpt: 'Financial institutions are accelerating Zero Trust adoption with micro-segmentation and continuous verification, driven by regulatory requirements and evolving threat landscapes.',
    date: '2026-09-15',
    region: 'Africa',
    featured: false,
    imageColor: '#ef4444',
  },
  {
    id: 8,
    category: 'Telecom',
    title: '5G Private Networks Transform Industrial IoT Connectivity',
    excerpt: 'Private 5G deployments in manufacturing and logistics are enabling ultra-reliable low-latency communications for critical industrial applications and autonomous systems.',
    date: '2026-09-14',
    region: 'World',
    featured: false,
    imageColor: '#64748b',
  },
  {
    id: 9,
    category: 'Network',
    title: 'OSPF vs. BGP: Evolving Routing Protocols for Modern Enterprise Networks',
    excerpt: 'Network architects are re-evaluating routing protocol choices as enterprise networks grow more complex, with new extensions to OSPF and BGP addressing modern scalability requirements.',
    date: '2026-09-14',
    region: 'World',
    featured: false,
    imageColor: '#3b82f6',
  },
  {
    id: 10,
    category: 'Technology',
    title: 'Digital Transformation in Banking: North Africa Leading Innovation Wave',
    excerpt: 'North African banks are investing heavily in digital infrastructure modernization, with mobile banking and API-driven services driving a new era of financial technology innovation.',
    date: '2026-09-13',
    region: 'Africa',
    featured: false,
    imageColor: '#8b5cf6',
  },
  {
    id: 11,
    category: 'Infrastructure',
    title: 'Edge Computing Deployment Strategies for Distributed Enterprise Networks',
    excerpt: 'Edge computing architectures are being integrated with existing network infrastructure to reduce latency and improve performance for branch office and remote site applications.',
    date: '2026-09-13',
    region: 'World',
    featured: false,
    imageColor: '#22c55e',
  },
  {
    id: 12,
    category: 'Cybersecurity',
    title: 'FortiGate Security Fabric: Unified Threat Management Across Multi-Site Networks',
    excerpt: 'Fortinet extends Security Fabric capabilities with enhanced automation and cross-site threat intelligence sharing, enabling coordinated security responses across distributed deployments.',
    date: '2026-09-12',
    region: 'World',
    featured: false,
    imageColor: '#ef4444',
  },
  {
    id: 13,
    category: 'Cloud',
    title: 'Sovereign Cloud: Tunisia Develops National Cloud Strategy',
    excerpt: 'Government-backed initiative to establish sovereign cloud infrastructure aims to ensure data residency compliance while fostering local technology ecosystem growth.',
    date: '2026-09-12',
    region: 'Tunisia',
    featured: false,
    imageColor: '#06b6d4',
  },
  {
    id: 14,
    category: 'Network',
    title: 'VPN Performance Optimization: Best Practices for IPsec Tunnel Management',
    excerpt: 'Network engineers share proven strategies for optimizing IPsec VPN performance in hub-and-spoke architectures, including MTU tuning, QoS policies, and advanced encryption selection.',
    date: '2026-09-11',
    region: 'World',
    featured: false,
    imageColor: '#3b82f6',
  },
  {
    id: 15,
    category: 'AI',
    title: 'Predictive Network Analytics: Anticipating Failures Before They Occur',
    excerpt: 'Machine learning models trained on historical network telemetry data are enabling predictive maintenance capabilities that identify potential failures hours or days in advance.',
    date: '2026-09-11',
    region: 'World',
    featured: false,
    imageColor: '#f59e0b',
  },
  {
    id: 16,
    category: 'Technology',
    title: 'MENA Region Emerges as Global Technology Investment Hub',
    excerpt: 'Technology investment in the Middle East and North Africa continues to surge, with enterprise IT spending projected to grow 8.5% year-over-year across the region.',
    date: '2026-09-10',
    region: 'MENA',
    featured: false,
    imageColor: '#8b5cf6',
  },
];

export function getNewsByCategory(category) {
  if (category === 'All') return mockNews;
  return mockNews.filter(n => n.category === category);
}

export function getNewsByRegion(region) {
  if (region === 'All') return mockNews;
  return mockNews.filter(n => n.region === region);
}

export function getFeaturedNews() {
  return mockNews.filter(n => n.featured);
}

export const newsCategories = ['All', 'Network', 'Cybersecurity', 'Technology', 'Infrastructure', 'Cloud', 'AI', 'Telecom'];
export const newsRegions = ['All', 'World', 'Africa', 'MENA', 'Tunisia'];
