export interface VpsPlan {
  id: string;
  name: string;
  tagline: string;
  featured?: boolean;
  monthlyInr: number;
  yearlyMonthlyInr: number;
  monthlyUsd: number;
  yearlyMonthlyUsd: number;
  specs: {
    cpu: string;
    ram: string;
    storage: string;
    bandwidth: string;
    ips: string;
  };
  checklist: string[];
}

export interface CalculatorPlan {
  id: string;
  name: string;
  cpu: string;
  ram: string;
  storage: string;
  bandwidth: string;
  ips: string;
  monthlyInr: number;
  yearlyMonthlyInr: number;
  monthlyUsd: number;
  yearlyMonthlyUsd: number;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ComparisonRow {
  feature: string;
  vps: string;
  dedicated: string;
  cloud: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const VPS_PLANS: VpsPlan[] = [
  {
    id: 'nvme-2',
    name: 'NVMe 2',
    tagline: 'Entry KVM NVMe virtual server for lightweight apps, APIs & staging',
    monthlyInr: 800,
    yearlyMonthlyInr: 670,
    monthlyUsd: 10,
    yearlyMonthlyUsd: 8,
    specs: {
      cpu: '1 Core',
      ram: '2 GB',
      storage: '50 GB NVMe',
      bandwidth: '1 TB',
      ips: '1 IP',
    },
    checklist: [
      'True KVM hardware virtualization',
      'Dedicated IPs: 1 IPv4 + /64 IPv6',
      '50 GB Enterprise NVMe storage',
      '1 TB monthly transfer bandwidth',
      'Instant vertical CPU & RAM scaling',
      'Automated weekly snapshots',
      'L3/L4 DDoS firewall & protection',
      'Free Let’s Encrypt SSL automation',
      'Free DNS management & full SSH root',
      'Support: 24×7×365 Sysadmin team',
      '30-day money-back guarantee',
    ],
  },
  {
    id: 'nvme-4',
    name: 'NVMe 4',
    tagline: 'Balanced KVM NVMe node for production websites, SaaS & containers',
    featured: true,
    monthlyInr: 1000,
    yearlyMonthlyInr: 830,
    monthlyUsd: 12,
    yearlyMonthlyUsd: 10,
    specs: {
      cpu: '2 Cores',
      ram: '4 GB',
      storage: '100 GB NVMe',
      bandwidth: '2 TB',
      ips: '1 IP',
    },
    checklist: [
      'True KVM hardware virtualization',
      'Dedicated IPs: 1 IPv4 + /64 IPv6',
      '100 GB Enterprise NVMe storage',
      '2 TB monthly transfer bandwidth',
      'Zero-downtime live resource upgrades',
      'Automated daily snapshots + 1-click rollback',
      '2.5 Tbps inline DDoS shield & WAF rules',
      'Free wildcard SSL & private VLAN networking',
      'VNC rescue console + full SSH root access',
      'Support: 24×7×365 Priority response',
      '30-day money-back guarantee',
    ],
  },
  {
    id: 'nvme-8',
    name: 'NVMe 8',
    tagline: 'High-performance NVMe compute for busy databases, Docker & clusters',
    monthlyInr: 2600,
    yearlyMonthlyInr: 2170,
    monthlyUsd: 31,
    yearlyMonthlyUsd: 26,
    specs: {
      cpu: '4 Cores',
      ram: '8 GB',
      storage: '200 GB NVMe',
      bandwidth: '3 TB',
      ips: '1 IP',
    },
    checklist: [
      'True KVM hardware virtualization',
      'Dedicated IPs: 1 IPv4 + /64 IPv6',
      '200 GB Enterprise NVMe storage',
      '3 TB monthly transfer bandwidth',
      'Live CPU, RAM & NVMe volume expansion',
      'Daily & weekly automated snapshot retention',
      'Enterprise DDoS mitigation & kernel hardening',
      'Private VPC network + BGP / custom rDNS',
      'Full Root + HTML5 VNC & Rescue ISO mount',
      'Dedicated Senior VPS Engineer',
      '30-day money-back guarantee',
    ],
  },
];

export const CALCULATOR_PLANS: CalculatorPlan[] = [
  {
    id: 'nvme-2',
    name: 'NVMe 2',
    cpu: '1 Core',
    ram: '2 GB',
    storage: '50 GB',
    bandwidth: '1 TB',
    ips: '1',
    monthlyInr: 800,
    yearlyMonthlyInr: 670,
    monthlyUsd: 10,
    yearlyMonthlyUsd: 8,
  },
  {
    id: 'nvme-4',
    name: 'NVMe 4',
    cpu: '2 Cores',
    ram: '4 GB',
    storage: '100 GB',
    bandwidth: '2 TB',
    ips: '1',
    monthlyInr: 1000,
    yearlyMonthlyInr: 830,
    monthlyUsd: 12,
    yearlyMonthlyUsd: 10,
  },
  {
    id: 'nvme-8',
    name: 'NVMe 8',
    cpu: '4 Cores',
    ram: '8 GB',
    storage: '200 GB',
    bandwidth: '3 TB',
    ips: '1',
    monthlyInr: 2600,
    yearlyMonthlyInr: 2170,
    monthlyUsd: 31,
    yearlyMonthlyUsd: 26,
  },
  {
    id: 'nvme-12',
    name: 'NVMe 12',
    cpu: '4 Cores',
    ram: '12 GB',
    storage: '300 GB',
    bandwidth: '4 TB',
    ips: '1',
    monthlyInr: 3100,
    yearlyMonthlyInr: 2580,
    monthlyUsd: 37,
    yearlyMonthlyUsd: 31,
  },
  {
    id: 'nvme-12-plus',
    name: 'NVMe 12+',
    cpu: '6 Cores',
    ram: '12 GB',
    storage: '350 GB',
    bandwidth: '5 TB',
    ips: '1',
    monthlyInr: 4100,
    yearlyMonthlyInr: 3420,
    monthlyUsd: 49,
    yearlyMonthlyUsd: 41,
  },
  {
    id: 'nvme-16',
    name: 'NVMe 16',
    cpu: '6 Cores',
    ram: '16 GB',
    storage: '400 GB',
    bandwidth: '6 TB',
    ips: '1',
    monthlyInr: 5200,
    yearlyMonthlyInr: 4330,
    monthlyUsd: 63,
    yearlyMonthlyUsd: 52,
  },
  {
    id: 'nvme-16-plus',
    name: 'NVMe 16+',
    cpu: '8 Cores',
    ram: '16 GB',
    storage: '450 GB',
    bandwidth: '8 TB',
    ips: '1',
    monthlyInr: 7800,
    yearlyMonthlyInr: 6500,
    monthlyUsd: 94,
    yearlyMonthlyUsd: 78,
  },
  {
    id: 'nvme-32',
    name: 'NVMe 32',
    cpu: '8 Cores',
    ram: '32 GB',
    storage: '500 GB',
    bandwidth: '16 TB',
    ips: '1',
    monthlyInr: 10400,
    yearlyMonthlyInr: 8670,
    monthlyUsd: 125,
    yearlyMonthlyUsd: 104,
  },
];

export const KEY_FEATURES: FeatureItem[] = [
  {
    id: 'kvm-isolation',
    title: 'True KVM Isolation',
    description:
      'Every VPS runs inside an isolated KVM hypervisor kernel with guaranteed vCPU, RAM, and zero noisy-neighbor interference.',
    icon: 'cpu',
  },
  {
    id: 'nvme-speed',
    title: 'Gen4 NVMe Performance',
    description:
      'Enterprise NVMe SSD arrays in hardware RAID-10 deliver ultra-low latency and up to 6× faster IOPS than standard SATA SSDs.',
    icon: 'zap',
  },
  {
    id: 'root-access',
    title: 'Full Root & VNC Access',
    description:
      'Complete SSH root privileges, custom kernel parameters, Docker/Kubernetes support, and browser-based HTML5 VNC rescue console.',
    icon: 'terminal',
  },
  {
    id: 'advanced-security',
    title: 'Always-On DDoS Shield',
    description:
      'Automated 2.5 Tbps inline network scrubbing, custom cloud firewall rules, and isolated private VLAN networking.',
    icon: 'shield',
  },
  {
    id: 'uptime-sla',
    title: '99.99% Uptime SLA',
    description:
      'Redundant N+1 power feeds, dual-homed Tier-1 BGP carriers, and live host-node health monitoring back our network guarantee.',
    icon: 'activity',
  },
  {
    id: 'instant-os',
    title: '60-Second Provisioning',
    description:
      'Deploy clean VPS OS templates or 1-click Docker & control panel stacks automatically in under a minute.',
    icon: 'rocket',
  },
  {
    id: 'easy-scaling',
    title: 'Seamless Vertical Scaling',
    description:
      'Upgrade vCPU cores, ECC memory, and NVMe storage on demand as your traffic grows—without migrating IP addresses.',
    icon: 'trending-up',
  },
  {
    id: 'expert-support',
    title: '24×7 Sysadmin Assistance',
    description:
      'Direct access to certified VPS & cloud virtualization engineers around the clock via ticket, live chat, and phone.',
    icon: 'headphones',
  },
  {
    id: 'ecc-memory',
    title: 'Enterprise ECC DDR5 Memory',
    description:
      'Error-correcting DDR5 RAM prevents silent memory corruption and keeps Redis, PostgreSQL, and API workloads stable.',
    icon: 'layers',
  },
  {
    id: 'zero-overselling',
    title: 'Zero RAM Overselling',
    description:
      'Strictly dedicated memory pages ensure your applications always have 100% of their purchased RAM ready under peak load.',
    icon: 'server',
  },
  {
    id: '10gbps-networking',
    title: '10 Gbps Redundant Uplinks',
    description:
      'Dual-bonded 10 Gbps network ports per hypervisor deliver low-latency routing with static IPv4 and routed /64 IPv6.',
    icon: 'network',
  },
  {
    id: 'live-snapshots',
    title: 'Live Snapshots & Backups',
    description:
      'Capture point-in-time KVM snapshots before major updates and restore cleanly with automated offsite backup retention.',
    icon: 'refresh-cw',
  },
];

export const HARDWARE_PERFORMANCE: FeatureItem[] = [
  {
    id: 'epyc-cpu',
    title: 'AMD EPYC & Xeon Processors',
    description:
      'Latest-generation high-clock server processors engineered for concurrent web requests, CI/CD builds, and database queries.',
    icon: 'cpu',
  },
  {
    id: 'ecc-ram',
    title: 'Enterprise ECC DDR5 Memory',
    description:
      'Error-correcting DDR5 RAM prevents silent memory corruption and keeps Redis, PostgreSQL, and JVM workloads stable.',
    icon: 'layers',
  },
  {
    id: 'nvme-raid',
    title: 'Hardware RAID-10 NVMe',
    description:
      'Mirrored and striped enterprise NVMe drives protect your data against drive failure while maximizing read/write throughput.',
    icon: 'hard-drive',
  },
  {
    id: 'no-overselling',
    title: 'Zero RAM Overselling',
    description:
      'Strictly allocated memory pages ensure your applications always have 100% of their purchased RAM ready under peak load.',
    icon: 'server',
  },
  {
    id: '10gbps-uplinks',
    title: '10 Gbps Redundant Uplinks',
    description:
      'Dual-bonded 10 Gbps network ports per hypervisor deliver sub-millisecond routing across Asia, Europe, and North America.',
    icon: 'network',
  },
  {
    id: 'heavy-workloads',
    title: 'Container & Microservice Ready',
    description:
      'Native nested virtualization, Docker, Kubernetes (K3s), and Podman support out of the box for modern cloud-native stacks.',
    icon: 'database',
  },
];

export const SECURITY_RELIABILITY: FeatureItem[] = [
  {
    id: 'ddos-protection',
    title: 'DDoS Protection & Network Filtering',
    description:
      'Always-on 2.5 Tbps inline DDoS mitigation automatically detects and filters volumetric and protocol attacks before traffic reaches your KVM VPS.',
    icon: 'shield',
  },
  {
    id: 'network-monitoring',
    title: 'Network Monitoring & Hardware Reliability',
    description:
      'Continuous 24×7 automated latency and link telemetry paired with ECC DDR5 memory, hardware RAID-10 NVMe drives, and dual redundant PSUs.',
    icon: 'activity',
  },
  {
    id: 'sla-guarantee',
    title: 'Secure Data Centers & SLA Guarantee',
    description:
      'ISO-certified Tier-III/IV facilities protected by biometric physical access controls and backed by our 99.99% hypervisor & network uptime SLA.',
    icon: 'award',
  },
];

export const WHATS_INCLUDED: FeatureItem[] = [
  {
    id: 'inc-kvm',
    title: '100% Isolated KVM Hardware Virtualization',
    description: '',
    icon: 'cpu',
  },
  {
    id: 'inc-cpu',
    title: 'Dedicated AMD EPYC / Intel Xeon vCPU Cores',
    description: '',
    icon: 'cpu',
  },
  {
    id: 'inc-ram',
    title: 'Guaranteed DDR5 ECC Server Memory',
    description: '',
    icon: 'layers',
  },
  {
    id: 'inc-nvme',
    title: 'Enterprise PCIe Gen4 NVMe RAID-10 Storage',
    description: '',
    icon: 'hard-drive',
  },
  {
    id: 'inc-console',
    title: 'Full Root SSH & Out-of-Band HTML5 VNC Console',
    description: '',
    icon: 'terminal',
  },
  {
    id: 'inc-ip',
    title: 'Dedicated IPv4 Addresses & Routed /64 IPv6 Subnet',
    description: '',
    icon: 'globe',
  },
  {
    id: 'inc-uplink',
    title: 'Redundant 1 Gbps – 10 Gbps Tier-1 Uplinks',
    description: '',
    icon: 'network',
  },
  {
    id: 'inc-ddos',
    title: 'Always-On 2.5 Tbps Multi-Terabit DDoS Mitigation',
    description: '',
    icon: 'shield',
  },
  {
    id: 'inc-panels',
    title: 'cPanel, Plesk, CyberPanel & Docker Stack Ready',
    description: '',
    icon: 'code',
  },
  {
    id: 'inc-noc',
    title: '24×7×365 Certified VPS NOC & 99.99% Uptime SLA',
    description: '',
    icon: 'headphones',
  },
  {
    id: 'inc-backups',
    title: 'Automated Offsite Backups & Live KVM Snapshots',
    description: '',
    icon: 'refresh-cw',
  },
  {
    id: 'inc-vlan',
    title: 'Edge Cloud Firewall, Private VLANs & 24/7 Telemetry',
    description: '',
    icon: 'lock',
  },
];

export const WHO_IS_IT_FOR: FeatureItem[] = [
  {
    id: 'who-devs',
    title: 'Developers',
    description:
      'Enjoy full root SSH access, modern CLI tooling, Docker/Podman workflows, and rapid snapshot rollbacks.',
    icon: 'code',
  },
  {
    id: 'who-startups',
    title: 'Startups',
    description:
      'Launch fast on reliable KVM VPS hardware that scales cleanly from 2 vCPU to 32 vCPU as users and databases grow.',
    icon: 'rocket',
  },
  {
    id: 'who-smb',
    title: 'Small Businesses',
    description:
      'Dependable hosting for business portals, billing tools, and internal apps backed by our 99.99% uptime SLA.',
    icon: 'briefcase',
  },
  {
    id: 'who-ecommerce',
    title: 'E-Commerce Teams',
    description:
      'Low-latency NVMe RAID-10 storage, Redis caching, and DDoS shielding for responsive peak checkouts.',
    icon: 'shopping-bag',
  },
  {
    id: 'who-agencies',
    title: 'Web Development Agencies',
    description:
      'Manage multiple client workloads on isolated cPanel, Plesk, or DirectAdmin VPS nodes with effortless backups.',
    icon: 'layout',
  },
  {
    id: 'who-enterprise',
    title: 'Enterprises',
    description:
      'Isolated KVM instances, redundant gigabit interconnects, private VLAN isolation, and formal uptime SLAs.',
    icon: 'building',
  },
  {
    id: 'who-db',
    title: 'Database & Analytics Teams',
    description:
      'Unthrottled ECC memory channels and PCIe Gen4 IOPS built for PostgreSQL, MariaDB, and analytics workloads.',
    icon: 'database',
  },
  {
    id: 'who-saas',
    title: 'SaaS & API Backends',
    description:
      'Predictable KVM compute with zero RAM overselling and zero noisy neighbors for high-concurrency production APIs.',
    icon: 'network',
  },
  {
    id: 'who-devops',
    title: 'DevOps & CI/CD Pipelines',
    description:
      'Run automated build runners, container registries, and isolated staging environments on high-speed NVMe storage.',
    icon: 'terminal',
  },
  {
    id: 'who-media',
    title: 'Media & Streaming Apps',
    description:
      'High-throughput 10 Gbps uplinks and generous monthly bandwidth quotas for fast media, audio, and asset delivery.',
    icon: 'monitor',
  },
  {
    id: 'who-realtime',
    title: 'Real-Time & Game Servers',
    description:
      'High-clock vCPU execution, low-latency Tier-1 BGP routing, and always-on Layer 3/4 DDoS scrubbing.',
    icon: 'zap',
  },
  {
    id: 'who-vpn',
    title: 'VPN & Private Gateways',
    description:
      'Deploy WireGuard, OpenVPN, and secure corporate mesh gateways with dedicated static IPv4 and /64 IPv6 subnets.',
    icon: 'lock',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Architecture & Isolation',
    vps: 'Hardware-virtualized KVM slice on enterprise EPYC nodes',
    dedicated: '100% single-tenant physical bare-metal server',
    cloud: 'Distributed multi-node clustered cloud compute & storage',
  },
  {
    feature: 'CPU & Compute Power',
    vps: '2 to 32 dedicated/high-frequency KVM vCPU cores',
    dedicated: '8 to 128 physical bare-metal CPU cores',
    cloud: 'Elastic vCPU clusters with burst & horizontal scaling',
  },
  {
    feature: 'Memory (ECC RAM)',
    vps: '4 GB – 128 GB guaranteed DDR5 ECC RAM',
    dedicated: '32 GB – 1 TB+ physical DDR5 ECC RAM',
    cloud: '4 GB – 512 GB elastic cloud memory pools',
  },
  {
    feature: 'Storage Architecture',
    vps: 'Local Gen4 NVMe RAID-10 arrays for ultra-low latency',
    dedicated: 'Direct PCIe NVMe / SAS drives with hardware RAID',
    cloud: 'Triple-replicated Ceph / SAN distributed block storage',
  },
  {
    feature: 'Failover & Uptime',
    vps: '99.99% SLA with automated snapshot recovery',
    dedicated: '99.99% Hardware & Power SLA + 2-hr parts replacement',
    cloud: '99.995% instant multi-node automatic live failover',
  },
  {
    feature: 'Resource Scalability',
    vps: 'Instant vertical upgrades (vCPU, RAM, NVMe) in seconds',
    dedicated: 'Scheduled hardware RAM/disk upgrades or clustering',
    cloud: 'Instant vertical & horizontal auto-scaling across nodes',
  },
  {
    feature: 'Root & Console Access',
    vps: 'Full SSH root + HTML5 VNC console & rescue ISO',
    dedicated: 'Full SSH root + out-of-band IPMI / iDRAC KVM',
    cloud: 'Full SSH root + API, Terraform & cloud console',
  },
  {
    feature: 'Network & Uplinks',
    vps: '1 Gbps – 10 Gbps uplinks + 2.5 Tbps DDoS shield',
    dedicated: '10 Gbps – 20 Gbps dedicated uplinks + BGP routing',
    cloud: '10 Gbps private VPC mesh + load balancers',
  },
  {
    feature: 'Best For',
    vps: 'SaaS apps, web agencies, APIs, Docker & e-commerce',
    dedicated: 'Heavy databases, Proxmox hosts & compliance workloads',
    cloud: 'High-availability clusters & mission-critical auto-scaling',
  },
  {
    feature: 'Main Benefit',
    vps: 'Best price-to-performance ratio with 60s deployment',
    dedicated: 'Maximum raw bare-metal power & zero shared hardware',
    cloud: 'Zero single point of failure & multi-node redundancy',
  },
];

export const VPS_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Provisioning & KVM',
    question: 'How fast is my KVM VPS deployed after ordering?',
    answer:
      'All pre-configured and custom KVM VPS instances are provisioned automatically within 60 seconds of order confirmation. Your chosen OS image, SSH keys, static IPv4/IPv6, and VNC console credentials are ready immediately in your client portal.',
  },
  {
    id: 'faq-2',
    category: 'Root & Snapshots',
    question: 'Do I get full root access and HTML5 VNC console control?',
    answer:
      'Yes. Every VPS includes full root access via SSH, unrestricted kernel/sysctl tuning, Docker & container support, plus an out-of-band browser-based HTML5 VNC console and rescue ISO mounting so you are never locked out.',
  },
  {
    id: 'faq-3',
    category: 'Provisioning & KVM',
    question: 'Can I scale my vCPU, RAM, or NVMe storage later without migrating?',
    answer:
      'Yes. You can vertically scale CPU cores, ECC RAM, and NVMe storage right from your dashboard at any time. Your static IP addresses, OS configuration, and data remain completely intact.',
  },
  {
    id: 'faq-4',
    category: 'Root & Snapshots',
    question: 'How do automated snapshots and off-node backups work?',
    answer:
      'Live KVM snapshots capture the exact point-in-time state of your NVMe volume before risky updates so you can roll back in one click. Off-node encrypted backups store daily or weekly copies in an isolated storage cluster for disaster recovery.',
  },
  {
    id: 'faq-5',
    category: 'Network & SLA',
    question: 'Can I run cPanel, DirectAdmin, CyberPanel, Docker, or custom ISOs?',
    answer:
      'Absolutely. Because SuperVPSServers runs true KVM virtualization (never OpenVZ containers), you can install cPanel/WHM, DirectAdmin, Plesk, CyberPanel, Docker, Kubernetes, WireGuard VPN, or upload your own custom bootable ISO.',
  },
  {
    id: 'faq-6',
    category: 'Network & SLA',
    question: 'What DDoS protection, IP subnets, and uptime SLA are included?',
    answer:
      'Every VPS includes a 99.99% network & hypervisor uptime SLA, up to 10 Gbps uplinks, 2.5 Tbps inline L3/L4 DDoS scrubbing, static IPv4 (additional /29 or /28 subnets available), a routed /64 IPv6 block, and instant rDNS (PTR) management.',
  },
];
