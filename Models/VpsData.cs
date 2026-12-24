namespace SuperVPSServers.Models;

public static class VpsData
{
    public static readonly List<VpsPlan> VpsPlans =
    [
        new VpsPlan
        {
            Id = "nvme-2",
            Name = "SMALL BIZ",
            Tagline = "Entry KVM NVMe virtual server for lightweight apps, APIs & staging",
            OriginalMonthlyInr = 1000,
            MonthlyInr = 800,
            YearlyMonthlyInr = 667,
            OriginalMonthlyUsd = 13.375m,
            MonthlyUsd = 10.7m,
            YearlyMonthlyUsd = 8.92m,
            Specs = new VpsSpecs
            {
                Cpu = "1 Core",
                Ram = "2 GB",
                Storage = "50 GB NVMe",
                Bandwidth = "1 TB",
                Ips = "1 IP"
            },
            Checklist =
            [
                "True KVM hardware virtualization",
                "Dedicated IPs: 1 IPv4 + /64 IPv6",
                "50 GB Enterprise NVMe storage",
                "1 TB monthly transfer bandwidth",
                "Instant vertical CPU & RAM scaling",
                "Automated weekly snapshots",
                "L3/L4 DDoS firewall & protection",
                "Free Let’s Encrypt SSL automation",
                "Free DNS management & full SSH root",
                "Support: 24×7×365 Sysadmin team",
                "30-day money-back guarantee"
            ]
        },
        new VpsPlan
        {
            Id = "nvme-4",
            Name = "SME",
            Tagline = "Balanced KVM NVMe node for production websites, SaaS & containers",
            Featured = true,
            OriginalMonthlyInr = 1250,
            MonthlyInr = 1000,
            YearlyMonthlyInr = 833,
            OriginalMonthlyUsd = 16.625m,
            MonthlyUsd = 13.3m,
            YearlyMonthlyUsd = 11.08m,
            Specs = new VpsSpecs
            {
                Cpu = "2 Cores",
                Ram = "4 GB",
                Storage = "100 GB NVMe",
                Bandwidth = "2 TB",
                Ips = "1 IP"
            },
            Checklist =
            [
                "True KVM hardware virtualization",
                "Dedicated IPs: 1 IPv4 + /64 IPv6",
                "100 GB Enterprise NVMe storage",
                "2 TB monthly transfer bandwidth",
                "Zero-downtime live resource upgrades",
                "Automated daily snapshots + 1-click rollback",
                "2.5 Tbps inline DDoS shield & WAF rules",
                "Free wildcard SSL & private VLAN networking",
                "VNC rescue console + full SSH root access",
                "Support: 24×7×365 Priority response",
                "30-day money-back guarantee"
            ]
        },
        new VpsPlan
        {
            Id = "nvme-8",
            Name = "CORPORATE",
            Tagline = "High-performance NVMe compute for busy databases, Docker & clusters",
            OriginalMonthlyInr = 3250,
            MonthlyInr = 2600,
            YearlyMonthlyInr = 2167,
            OriginalMonthlyUsd = 43.375m,
            MonthlyUsd = 34.7m,
            YearlyMonthlyUsd = 28.92m,
            Specs = new VpsSpecs
            {
                Cpu = "4 Cores",
                Ram = "8 GB",
                Storage = "200 GB NVMe",
                Bandwidth = "3 TB",
                Ips = "1 IP"
            },
            Checklist =
            [
                "True KVM hardware virtualization",
                "Dedicated IPs: 1 IPv4 + /64 IPv6",
                "200 GB Enterprise NVMe storage",
                "3 TB monthly transfer bandwidth",
                "Live CPU, RAM & NVMe volume expansion",
                "Daily & weekly automated snapshot retention",
                "Enterprise DDoS mitigation & kernel hardening",
                "Private VPC network + BGP / custom rDNS",
                "Full Root + HTML5 VNC & Rescue ISO mount",
                "Dedicated Senior VPS Engineer",
                "30-day money-back guarantee"
            ]
        }
    ];

    public static readonly List<CalculatorPlan> CalculatorPlans =
    [
        new CalculatorPlan { Id = "nvme-2", Name = "NVMe 2", Cpu = "1 Core", Ram = "2 GB", Storage = "50 GB", Bandwidth = "1 TB", Ips = "1", MonthlyInr = 800, YearlyMonthlyInr = 667, MonthlyUsd = 10.7m, YearlyMonthlyUsd = 8.92m },
        new CalculatorPlan { Id = "nvme-4", Name = "NVMe 4", Cpu = "2 Cores", Ram = "4 GB", Storage = "100 GB", Bandwidth = "2 TB", Ips = "1", MonthlyInr = 1000, YearlyMonthlyInr = 833, MonthlyUsd = 13.3m, YearlyMonthlyUsd = 11.08m },
        new CalculatorPlan { Id = "nvme-8", Name = "NVMe 8", Cpu = "4 Cores", Ram = "8 GB", Storage = "200 GB", Bandwidth = "3 TB", Ips = "1", MonthlyInr = 2600, YearlyMonthlyInr = 2167, MonthlyUsd = 34.7m, YearlyMonthlyUsd = 28.92m },
        new CalculatorPlan { Id = "nvme-12", Name = "NVMe 12", Cpu = "4 Cores", Ram = "12 GB", Storage = "300 GB", Bandwidth = "4 TB", Ips = "1", MonthlyInr = 3100, YearlyMonthlyInr = 2583, MonthlyUsd = 41.3m, YearlyMonthlyUsd = 34.42m },
        new CalculatorPlan { Id = "nvme-12-plus", Name = "NVMe 12+", Cpu = "6 Cores", Ram = "12 GB", Storage = "350 GB", Bandwidth = "5 TB", Ips = "1", MonthlyInr = 4100, YearlyMonthlyInr = 3417, MonthlyUsd = 54.7m, YearlyMonthlyUsd = 45.58m },
        new CalculatorPlan { Id = "nvme-16", Name = "NVMe 16", Cpu = "6 Cores", Ram = "16 GB", Storage = "400 GB", Bandwidth = "6 TB", Ips = "1", MonthlyInr = 5200, YearlyMonthlyInr = 4333, MonthlyUsd = 69.3m, YearlyMonthlyUsd = 57.75m },
        new CalculatorPlan { Id = "nvme-16-plus", Name = "NVMe 16+", Cpu = "8 Cores", Ram = "16 GB", Storage = "450 GB", Bandwidth = "8 TB", Ips = "1", MonthlyInr = 7800, YearlyMonthlyInr = 6500, MonthlyUsd = 104, YearlyMonthlyUsd = 86.67m },
        new CalculatorPlan { Id = "nvme-32", Name = "NVMe 32", Cpu = "8 Cores", Ram = "32 GB", Storage = "500 GB", Bandwidth = "16 TB", Ips = "1", MonthlyInr = 10400, YearlyMonthlyInr = 8667, MonthlyUsd = 138.7m, YearlyMonthlyUsd = 115.58m }
    ];

    public static readonly List<FeatureItem> KeyFeatures =
    [
        new FeatureItem { Id = "kvm-isolation", Title = "True KVM Isolation", Description = "Isolated KVM kernel with guaranteed vCPU, RAM, and zero noisy neighbors.", Icon = "cpu" },
        new FeatureItem { Id = "nvme-speed", Title = "Gen4 NVMe Performance", Description = "Hardware RAID-10 NVMe arrays deliver up to 6× faster IOPS than SATA SSDs.", Icon = "zap" },
        new FeatureItem { Id = "root-access", Title = "Full Root & VNC Access", Description = "Full SSH root, Docker support, and browser HTML5 VNC rescue console.", Icon = "terminal" },
        new FeatureItem { Id = "advanced-security", Title = "Always-On DDoS Shield", Description = "2.5 Tbps inline scrubbing, cloud firewall rules, and private VLANs.", Icon = "shield" },
        new FeatureItem { Id = "uptime-sla", Title = "99.99% Uptime SLA", Description = "Redundant N+1 power and dual-homed Tier-1 BGP carriers back our SLA.", Icon = "activity" },
        new FeatureItem { Id = "instant-os", Title = "60-Second Provisioning", Description = "Launch clean OS images or 1-click Docker stacks in under a minute.", Icon = "rocket" },
        new FeatureItem { Id = "easy-scaling", Title = "Seamless Vertical Scaling", Description = "Upgrade vCPU, RAM, and NVMe on demand without migrating your IP.", Icon = "trending-up" },
        new FeatureItem { Id = "expert-support", Title = "24×7 Sysadmin Assistance", Description = "Certified VPS engineers on call 24×7 via ticket, chat, and phone.", Icon = "headphones" },
        new FeatureItem { Id = "ecc-memory", Title = "Enterprise ECC DDR5 Memory", Description = "Error-correcting DDR5 RAM keeps databases and APIs rock-solid.", Icon = "layers" },
        new FeatureItem { Id = "zero-overselling", Title = "Zero RAM Overselling", Description = "Dedicated memory pages ensure 100% purchased RAM under peak load.", Icon = "server" },
        new FeatureItem { Id = "10gbps-networking", Title = "10 Gbps Redundant Uplinks", Description = "Dual-bonded 10 Gbps ports with static IPv4 and routed /64 IPv6.", Icon = "network" },
        new FeatureItem { Id = "live-snapshots", Title = "Live Snapshots & Backups", Description = "Point-in-time KVM snapshots and automated offsite backup retention.", Icon = "refresh-cw" }
    ];

    public static readonly List<FeatureItem> SecurityReliability =
    [
        new FeatureItem { Id = "ddos-protection", Title = "DDoS Protection & Network Filtering", Description = "Always-on 2.5 Tbps inline DDoS mitigation automatically detects and filters volumetric and protocol attacks before traffic reaches your KVM VPS.", Icon = "shield" },
        new FeatureItem { Id = "network-monitoring", Title = "Network Monitoring & Hardware Reliability", Description = "Continuous 24×7 automated latency and link telemetry paired with ECC DDR5 memory, hardware RAID-10 NVMe drives, and dual redundant PSUs.", Icon = "activity" },
        new FeatureItem { Id = "sla-guarantee", Title = "Secure Data Centers & SLA Guarantee", Description = "ISO-certified Tier-III/IV facilities protected by biometric physical access controls and backed by our 99.99% hypervisor & network uptime SLA.", Icon = "award" }
    ];

    public static readonly List<GlanceSpec> GlanceSpecs =
    [
        new GlanceSpec { Label = "KVM Hypervisor", Value = "AMD EPYC & Intel Xeon" },
        new GlanceSpec { Label = "Out-of-Band Access", Value = "Full Root SSH & HTML5 VNC" },
        new GlanceSpec { Label = "NVMe RAID Storage", Value = "Enterprise Gen4 RAID-10" },
        new GlanceSpec { Label = "Network & Uplinks", Value = "1 Gbps – 10 Gbps Unmetered" },
        new GlanceSpec { Label = "DDoS & Firewall", Value = "2.5 Tbps Inline Shield" },
        new GlanceSpec { Label = "Uptime & Support SLA", Value = "99.99% SLA & 24×7 NOC" }
    ];

    public static readonly List<FeatureItem> WhatsIncluded =
    [
        new FeatureItem { Id = "inc-kvm", Title = "100% Isolated KVM Hardware Virtualization", Icon = "cpu" },
        new FeatureItem { Id = "inc-cpu", Title = "Dedicated AMD EPYC / Intel Xeon vCPU Cores", Icon = "cpu" },
        new FeatureItem { Id = "inc-ram", Title = "Guaranteed DDR5 ECC Server Memory", Icon = "layers" },
        new FeatureItem { Id = "inc-nvme", Title = "Enterprise PCIe Gen4 NVMe RAID-10 Storage", Icon = "hard-drive" },
        new FeatureItem { Id = "inc-console", Title = "Full Root SSH & Out-of-Band HTML5 VNC Console", Icon = "terminal" },
        new FeatureItem { Id = "inc-ip", Title = "Dedicated IPv4 Addresses & Routed /64 IPv6 Subnet", Icon = "globe" },
        new FeatureItem { Id = "inc-uplink", Title = "Redundant 1 Gbps – 10 Gbps Tier-1 Uplinks", Icon = "network" },
        new FeatureItem { Id = "inc-ddos", Title = "Always-On 2.5 Tbps Multi-Terabit DDoS Mitigation", Icon = "shield" },
        new FeatureItem { Id = "inc-panels", Title = "cPanel, Plesk, CyberPanel & Docker Stack Ready", Icon = "code" },
        new FeatureItem { Id = "inc-noc", Title = "24×7×365 Certified VPS NOC & 99.99% Uptime SLA", Icon = "headphones" },
        new FeatureItem { Id = "inc-backups", Title = "Automated Offsite Backups & Live KVM Snapshots", Icon = "refresh-cw" },
        new FeatureItem { Id = "inc-vlan", Title = "Edge Cloud Firewall, Private VLANs & 24/7 Telemetry", Icon = "lock" }
    ];

    public static readonly List<FeatureItem> WhoIsItFor =
    [
        new FeatureItem { Id = "who-devs", Title = "Developers", Description = "Enjoy full root SSH access, modern CLI tooling, Docker/Podman workflows, and rapid snapshot rollbacks.", Icon = "code" },
        new FeatureItem { Id = "who-startups", Title = "Startups", Description = "Launch fast on reliable KVM VPS hardware that scales cleanly from 2 vCPU to 32 vCPU as users and databases grow.", Icon = "rocket" },
        new FeatureItem { Id = "who-smb", Title = "Small Businesses", Description = "Dependable hosting for business portals, billing tools, and internal apps backed by our 99.99% uptime SLA.", Icon = "briefcase" },
        new FeatureItem { Id = "who-ecommerce", Title = "E-Commerce Teams", Description = "Low-latency NVMe RAID-10 storage, Redis caching, and DDoS shielding for responsive peak checkouts.", Icon = "shopping-bag" },
        new FeatureItem { Id = "who-agencies", Title = "Web Development Agencies", Description = "Manage multiple client workloads on isolated cPanel, Plesk, or DirectAdmin VPS nodes with effortless backups.", Icon = "layout" },
        new FeatureItem { Id = "who-enterprise", Title = "Enterprises", Description = "Isolated KVM instances, redundant gigabit interconnects, private VLAN isolation, and formal uptime SLAs.", Icon = "building" },
        new FeatureItem { Id = "who-db", Title = "Database & Analytics Teams", Description = "Unthrottled ECC memory channels and PCIe Gen4 IOPS built for PostgreSQL, MariaDB, and analytics workloads.", Icon = "database" },
        new FeatureItem { Id = "who-saas", Title = "SaaS & API Backends", Description = "Predictable KVM compute with zero RAM overselling and zero noisy neighbors for high-concurrency production APIs.", Icon = "network" },
        new FeatureItem { Id = "who-devops", Title = "DevOps & CI/CD Pipelines", Description = "Run automated build runners, container registries, and isolated staging environments on high-speed NVMe storage.", Icon = "terminal" },
        new FeatureItem { Id = "who-media", Title = "Media & Streaming Apps", Description = "High-throughput 10 Gbps uplinks and generous monthly bandwidth quotas for fast media, audio, and asset delivery.", Icon = "monitor" },
        new FeatureItem { Id = "who-realtime", Title = "Real-Time & Game Servers", Description = "High-clock vCPU execution, low-latency Tier-1 BGP routing, and always-on Layer 3/4 DDoS scrubbing.", Icon = "zap" },
        new FeatureItem { Id = "who-vpn", Title = "VPN & Private Gateways", Description = "Deploy WireGuard, OpenVPN, and secure corporate mesh gateways with dedicated static IPv4 and /64 IPv6 subnets.", Icon = "lock" }
    ];

    public static readonly List<ComparisonRow> ComparisonRows =
    [
        new ComparisonRow { Feature = "Architecture & Isolation", Vps = "Hardware-virtualized KVM slice on enterprise EPYC nodes", Dedicated = "100% single-tenant physical bare-metal server", Cloud = "Distributed multi-node clustered cloud compute & storage" },
        new ComparisonRow { Feature = "CPU & Compute Power", Vps = "2 to 32 dedicated/high-frequency KVM vCPU cores", Dedicated = "8 to 128 physical bare-metal CPU cores", Cloud = "Elastic vCPU clusters with burst & horizontal scaling" },
        new ComparisonRow { Feature = "Memory (ECC RAM)", Vps = "4 GB – 128 GB guaranteed DDR5 ECC RAM", Dedicated = "32 GB – 1 TB+ physical DDR5 ECC RAM", Cloud = "4 GB – 512 GB elastic cloud memory pools" },
        new ComparisonRow { Feature = "Storage Architecture", Vps = "Local Gen4 NVMe RAID-10 arrays for ultra-low latency", Dedicated = "Direct PCIe NVMe / SAS drives with hardware RAID", Cloud = "Triple-replicated Ceph / SAN distributed block storage" },
        new ComparisonRow { Feature = "Failover & Uptime", Vps = "99.99% SLA with automated snapshot recovery", Dedicated = "99.99% Hardware & Power SLA + 2-hr parts replacement", Cloud = "99.995% instant multi-node automatic live failover" },
        new ComparisonRow { Feature = "Resource Scalability", Vps = "Instant vertical upgrades (vCPU, RAM, NVMe) in seconds", Dedicated = "Scheduled hardware RAM/disk upgrades or clustering", Cloud = "Instant vertical & horizontal auto-scaling across nodes" },
        new ComparisonRow { Feature = "Root & Console Access", Vps = "Full SSH root + HTML5 VNC console & rescue ISO", Dedicated = "Full SSH root + out-of-band IPMI / iDRAC KVM", Cloud = "Full SSH root + API, Terraform & cloud console" },
        new ComparisonRow { Feature = "Network & Uplinks", Vps = "1 Gbps – 10 Gbps uplinks + 2.5 Tbps DDoS shield", Dedicated = "10 Gbps – 20 Gbps dedicated uplinks + BGP routing", Cloud = "10 Gbps private VPC mesh + load balancers" },
        new ComparisonRow { Feature = "Best For", Vps = "SaaS apps, web agencies, APIs, Docker & e-commerce", Dedicated = "Heavy databases, Proxmox hosts & compliance workloads", Cloud = "High-availability clusters & mission-critical auto-scaling" },
        new ComparisonRow { Feature = "Main Benefit", Vps = "Best price-to-performance ratio with 60s deployment", Dedicated = "Maximum raw bare-metal power & zero shared hardware", Cloud = "Zero single point of failure & multi-node redundancy" }
    ];

    public static readonly List<FaqItem> VpsFaqs =
    [
        new FaqItem { Id = "faq-1", Category = "Provisioning & KVM", Question = "How fast is my KVM VPS deployed after ordering?", Answer = "All pre-configured and custom KVM VPS instances are provisioned automatically within 60 seconds of order confirmation. Your chosen OS image, SSH keys, static IPv4/IPv6, and VNC console credentials are ready immediately in your client portal." },
        new FaqItem { Id = "faq-2", Category = "Root & Snapshots", Question = "Do I get full root access and HTML5 VNC console control?", Answer = "Yes. Every VPS includes full root access via SSH, unrestricted kernel/sysctl tuning, Docker & container support, plus an out-of-band browser-based HTML5 VNC console and rescue ISO mounting so you are never locked out." },
        new FaqItem { Id = "faq-3", Category = "Provisioning & KVM", Question = "Can I scale my vCPU, RAM, or NVMe storage later without migrating?", Answer = "Yes. You can vertically scale CPU cores, ECC RAM, and NVMe storage right from your dashboard at any time. Your static IP addresses, OS configuration, and data remain completely intact." },
        new FaqItem { Id = "faq-4", Category = "Root & Snapshots", Question = "How do automated snapshots and off-node backups work?", Answer = "Live KVM snapshots capture the exact point-in-time state of your NVMe volume before risky updates so you can roll back in one click. Off-node encrypted backups store daily or weekly copies in an isolated storage cluster for disaster recovery." },
        new FaqItem { Id = "faq-5", Category = "Network & SLA", Question = "Can I run cPanel, DirectAdmin, CyberPanel, Docker, or custom ISOs?", Answer = "Absolutely. Because SuperVPSServers runs true KVM virtualization (never OpenVZ containers), you can install cPanel/WHM, DirectAdmin, Plesk, CyberPanel, Docker, Kubernetes, WireGuard VPN, or upload your own custom bootable ISO." },
        new FaqItem { Id = "faq-6", Category = "Network & SLA", Question = "What DDoS protection, IP subnets, and uptime SLA are included?", Answer = "Every VPS includes a 99.99% network & hypervisor uptime SLA, up to 10 Gbps uplinks, 2.5 Tbps inline L3/L4 DDoS scrubbing, static IPv4 (additional /29 or /28 subnets available), a routed /64 IPv6 block, and instant rDNS (PTR) management." },
        new FaqItem { Id = "faq-7", Category = "Provisioning & KVM", Question = "What is a KVM VPS server, and how does it differ from Shared Hosting?", Answer = "Unlike Shared Web Hosting—where multiple clients share the same OS and server resources—a KVM VPS runs inside an isolated hardware-virtualized kernel with dedicated vCPU cores, guaranteed ECC RAM, Gen4 NVMe storage, and full root access. It delivers predictable performance, stronger security, and complete control for growing businesses and applications." },
        new FaqItem { Id = "faq-8", Category = "Provisioning & KVM", Question = "Can I host multiple websites within one VPS plan?", Answer = "Yes. You can host as many websites and domains as your vCPU, RAM, and NVMe storage allow by adding secondary domains through a control panel (cPanel, Plesk, DirectAdmin, or CyberPanel) or configuring NGINX/Apache virtual hosts directly." },
        new FaqItem { Id = "faq-9", Category = "Support & Billing", Question = "Is there a money-back guarantee?", Answer = "Yes. All standard pre-configured KVM VPS plans include a 100% risk-free, 30-day money-back guarantee. Custom high-capacity orders, third-party software licenses (such as cPanel or Plesk), and completed one-time migration engagements are excluded." },
        new FaqItem { Id = "faq-10", Category = "Network & SLA", Question = "Is email hosting included in my VPS package?", Answer = "Yes. Because you receive full root access and dedicated IPv4 with custom rDNS/PTR support, you can run unlimited email domains and mailboxes using cPanel/Plesk/CyberPanel or dedicated mail stacks such as Mailcow, Postfix, and Dovecot." },
        new FaqItem { Id = "faq-11", Category = "Network & SLA", Question = "Do you include protection from viruses and malware?", Answer = "Every VPS is protected at the network edge by 2.5 Tbps inline DDoS scrubbing. Inside your server, you can install ClamAV, Imunify360, or CSF/Fail2Ban—and our Fully Managed Server plans include proactive malware scanning, firewall hardening, and security patching." },
        new FaqItem { Id = "faq-12", Category = "Root & Snapshots", Question = "Can I divide my VPS package and resell hosting to clients?", Answer = "Yes. With true KVM virtualization and full root access, you can install WHM/cPanel, Plesk, or DirectAdmin to partition your VPS into isolated customer hosting accounts and resell custom web hosting packages." },
        new FaqItem { Id = "faq-13", Category = "Support & Billing", Question = "Who do I get in touch with if I need help?", Answer = "Our certified 24×7×365 support team is always ready to help. Submit a ticket anytime via support.celexsa.com, call us directly at +91 74016 66633, or reach out through our Contact page." }
    ];

    public static readonly List<FeatureItem> MgmtCareCards =
    [
        new FeatureItem { Id = "patching", Title = "OS & Kernel Patching", Description = "Scheduled security updates, CVE vulnerability remediation, and kernel live-patching with zero surprise reboots.", Icon = "refresh-cw" },
        new FeatureItem { Id = "hardening", Title = "Firewall & SSH Hardening", Description = "CSF/UFW firewall policy management, Fail2Ban intrusion blocking, key-only SSH enforcement, and malware scans.", Icon = "shield" },
        new FeatureItem { Id = "monitoring", Title = "24×7 Service Monitoring", Description = "1-minute health checks across HTTP, NGINX, MySQL/PostgreSQL, Redis, and disk I/O with rapid engineer intervention.", Icon = "activity" },
        new FeatureItem { Id = "tuning", Title = "Stack Performance Tuning", Description = "Custom PHP-FPM, NGINX/Apache, MariaDB/PostgreSQL, and sysctl tuning tailored to your exact VPS traffic profile.", Icon = "zap" },
        new FeatureItem { Id = "backups", Title = "Backup & Snapshot Audits", Description = "Automated daily off-node backup schedules verified with periodic test restores so your data is always recoverable.", Icon = "hard-drive" },
        new FeatureItem { Id = "panels", Title = "Control Panel Administration", Description = "Expert administration for cPanel/WHM, Plesk, DirectAdmin, CyberPanel, and containerized Docker Compose stacks.", Icon = "layers" }
    ];

    public static readonly List<FeatureItem> MgmtWhoCards =
    [
        new FeatureItem { Id = "w1", Title = "Business owners", Description = "Business owners who have no in-house IT team and need reliable experts handling server operations.", Icon = "briefcase" },
        new FeatureItem { Id = "w2", Title = "Online stores", Description = "Online stores that cannot afford downtime or sluggish checkouts during sales and festival rushes.", Icon = "shopping-bag" },
        new FeatureItem { Id = "w3", Title = "Agencies & web developers", Description = "Agencies and web developers looking after many client sites who want to delegate backend server care.", Icon = "users" },
        new FeatureItem { Id = "w4", Title = "Start-ups", Description = "Start-ups that want expert enterprise server administration without hiring a full-time in-house sysadmin.", Icon = "rocket" },
        new FeatureItem { Id = "w5", Title = "Companies with external servers", Description = "Companies with servers elsewhere that want a reliable team to take over day-to-day care and maintenance.", Icon = "server" },
        new FeatureItem { Id = "w6", Title = "Mission-Critical Databases", Description = "Companies running production databases requiring strict backup validation, tuning, and firewall isolation.", Icon = "database" }
    ];

    public static readonly List<FeatureItem> MgmtWhyCards =
    [
        new FeatureItem { Id = "y1", Title = "Real VPS Engineers 24×7", Description = "Direct escalation to RHCSA/LPIC certified engineers—never scripted Tier-1 bots.", Icon = "headphones" },
        new FeatureItem { Id = "y2", Title = "Snapshot-First Safety", Description = "Every major kernel or stack upgrade is preceded by a verified KVM rollback snapshot.", Icon = "shield" },
        new FeatureItem { Id = "y3", Title = "Transparent Change Logs", Description = "Clear post-action reports documenting every sysctl, firewall, and config improvement.", Icon = "terminal" },
        new FeatureItem { Id = "y4", Title = "15-Minute Incident Response SLA", Description = "Automated 1-minute monitoring triggers rapid human triage before downtime affects your users.", Icon = "zap" }
    ];

    public static readonly List<FaqItem> MgmtFaqs =
    [
        new FaqItem { Id = "mfaq-1", Category = "Provisioning & KVM", Question = "Can I add Server Management to an existing VPS or another provider?", Answer = "Yes. Our managed sysadmin plans cover both SuperVPSServers.com KVM VPS instances and external VPS or cloud servers." },
        new FaqItem { Id = "mfaq-2", Category = "Root & Snapshots", Question = "Do I still keep root SSH access if I choose Fully Managed?", Answer = "Yes, you never lose ownership or root access. Our engineers collaborate alongside your team, document configuration changes, and maintain proactive monitoring and hardening." },
        new FaqItem { Id = "mfaq-3", Category = "Network & SLA", Question = "What is the response time SLA for Critical outages?", Answer = "Business and Complete management tiers include 24×7×365 priority monitoring with under 15-minute incident response for service-down alerts." }
    ];

    public static readonly List<FeatureItem> FearCards =
    [
        new FeatureItem { Id = "f1", Title = "Data Loss & Desync", Description = "We use transactional database freezing and final delta rsync so not a single byte is lost.", Icon = "database" },
        new FeatureItem { Id = "f2", Title = "Extended DNS Downtime", Description = "We reduce TTLs to 300s in advance, ensuring instant worldwide cutover with zero traffic blackout.", Icon = "globe" },
        new FeatureItem { Id = "f3", Title = "Dropped Client Emails", Description = "Dual-delivery mail routing and final incremental IMAP synchronization preserve every inbox message.", Icon = "headphones" },
        new FeatureItem { Id = "f4", Title = "Hidden Bugs & Errors", Description = "You preview and test your dynamic pages on the new VPS via local hosts mapping before DNS flips.", Icon = "shield" }
    ];

    public static readonly List<FeatureItem> SupportedWorkloads =
    [
        new FeatureItem { Id = "w1", Title = "Control Panel Accounts", Description = "Complete migration of cPanel/WHM, Plesk, DirectAdmin, CyberPanel, and Webmin accounts including files, DNS zones, mailboxes, and crons.", Icon = "monitor" },
        new FeatureItem { Id = "w2", Title = "Databases & Replication", Description = "MySQL, MariaDB, PostgreSQL, Redis, and MongoDB transfers with zero data loss, character set preservation, and query engine optimization.", Icon = "database" },
        new FeatureItem { Id = "w3", Title = "Custom VPS Web Stacks", Description = "Laravel, Node.js, Python/Django, WordPress, Magento, Ruby on Rails, and Docker containerized workloads on clean LEMP/LAMP architectures.", Icon = "code" },
        new FeatureItem { Id = "w4", Title = "Corporate Mail & IMAP Inboxes", Description = "Complete transfer of mail accounts, folder hierarchies, sent items, mail filters, and DNS authentication records (SPF, DKIM, DMARC).", Icon = "globe" },
        new FeatureItem { Id = "w5", Title = "Bare Metal to KVM VPS", Description = "Physical or legacy server transfer, raw volume synchronization, service adaptation, and hypervisor driver configuration.", Icon = "hard-drive" },
        new FeatureItem { Id = "w6", Title = "Cross-Cloud Provider Transfers", Description = "Migration from AWS EC2/RDS, DigitalOcean, Hetzner, Linode, Google Cloud Platform, Microsoft Azure, OVH, or GoDaddy.", Icon = "server" }
    ];

    public static readonly List<MigrationRunbook> MigrationRunbooks =
    [
        new MigrationRunbook { Badge = "Upgrade", DarkBadge = false, Title = "Shared hosting to KVM VPS", Description = "Ideal for sites that have outgrown shared hosting and need dedicated resources." },
        new MigrationRunbook { Badge = "Transfer", DarkBadge = true, Title = "Another VPS to SuperVPSServers.com", Description = "Move from another provider, with your current host kept running until the switch." },
        new MigrationRunbook { Badge = "Consolidate", DarkBadge = false, Title = "Dedicated server to KVM VPS", Description = "Modernize legacy physical servers onto isolated, high-speed NVMe KVM infrastructure." },
        new MigrationRunbook { Badge = "Fast & Automated", DarkBadge = true, Title = "Same-Panel Migration", Description = "cPanel to cPanel, Plesk to Plesk, or DirectAdmin to DirectAdmin with complete 1:1 settings." },
        new MigrationRunbook { Badge = "Cost Optimization", DarkBadge = false, Title = "Panel to Pure LEMP", Description = "Move away from expensive panel license fees to fast native NGINX, CyberPanel, or HestiaCP." },
        new MigrationRunbook { Badge = "Internal Move", DarkBadge = true, Title = "Between SuperVPSServers.com plans", Description = "Moving to a bigger or different plan within our platform with zero data reconfiguration." }
    ];

    public static readonly List<MigrationStep> MigrationSteps =
    [
        new MigrationStep { Num = 1, Title = "Server Assessment", Description = "The engineer checks the existing server, website, databases, storage, and email configuration." },
        new MigrationStep { Num = 2, Title = "Migration Preparation", Description = "The engineer prepares the new KVM VPS and configures the required settings for migration." },
        new MigrationStep { Num = 3, Title = "Data Migration", Description = "The engineer transfers website files, databases, emails, and other data to the new VPS." },
        new MigrationStep { Num = 4, Title = "Server Testing & Verification", Description = "The engineer tests the new VPS to ensure it is working properly and verifies website access, databases, emails, security, and configurations." },
        new MigrationStep { Num = 5, Title = "Server Activation", Description = "The engineer points the domain to the new VPS and verifies that the website and services are running correctly." },
        new MigrationStep { Num = 6, Title = "Post-Migration Monitoring", Description = "The engineer monitors VPS performance, checks for issues, and provides technical support after migration." }
    ];

    public static readonly List<FaqItem> MigrationFaqs =
    [
        new FaqItem { Id = "mig-1", Category = "Downtime & Timelines", Question = "Will my website or store experience any downtime during migration?", Answer = "No. Your current server remains 100% active and serves visitors normally while we copy data in the background. After staging tests pass, we run a rapid final database catchup sync and point DNS. Visitors transition seamlessly with zero downtime." },
        new FaqItem { Id = "mig-2", Category = "Downtime & Timelines", Question = "How long does a typical VPS server migration take?", Answer = "Most single VPS nodes or control panel accounts are completely migrated, verified, and cut over within 4 to 8 hours. Large databases (100+ GB) or multi-node clusters are scheduled over a planned 24 to 48 hour window with zero disruption." },
        new FaqItem { Id = "mig-3", Category = "Email & Stack Upgrades", Question = "What happens to incoming emails while the migration is happening?", Answer = "We lower DNS MX record TTLs beforehand and perform a secondary incremental mail sync right after DNS changes propagate. Any message received on the old server during propagation is synced over automatically so no emails are dropped." },
        new FaqItem { Id = "mig-4", Category = "Email & Stack Upgrades", Question = "Can you migrate legacy servers onto modern KVM VPS infrastructure?", Answer = "Yes, this is one of our most common requests. Instead of risky in-place upgrades, we provision a fresh NVMe KVM VPS node, migrate your data cleanly, update PHP/database runtimes safely, and verify everything thoroughly before cutover." },
        new FaqItem { Id = "mig-5", Category = "Safety & Rollback", Question = "What if something doesn't work after going live?", Answer = "Your old server is kept completely intact and online for at least 7 days. In the unlikely event of an unforeseen issue, we can roll back DNS to the source server within 60 seconds with zero data disruption." },
        new FaqItem { Id = "mig-6", Category = "Safety & Rollback", Question = "Can I test my websites on the new VPS before updating DNS?", Answer = "Yes. After syncing your data, we provide private staging preview instructions (local hosts mapping) so you can log into your admin panels, test checkout flows, and verify database integrity before we switch live DNS." }
    ];

    public static readonly List<ClientItem> InternationalClients =
    [
        new ClientItem { Id = "vestas", Name = "Vestas", Group = "international", ImagePath = "/images/clients/vestas.png", ImageAlt = "Vestas" },
        new ClientItem { Id = "star-tower", Name = "Star Tower and Parts", Group = "international", ImagePath = "/images/clients/star-tower.png", ImageAlt = "Star Tower and Parts Trading DMCC" },
        new ClientItem { Id = "microsoft", Name = "Microsoft", Group = "international" },
        new ClientItem { Id = "red-hat", Name = "Red Hat", Group = "international", ImagePath = "/images/clients/red-hat.png", ImageAlt = "Red Hat" },
        new ClientItem { Id = "suse", Name = "SUSE", Group = "international", ImagePath = "/images/clients/suse.png", ImageAlt = "SUSE" },
        new ClientItem { Id = "esab", Name = "ESAB", Group = "international", ImagePath = "/images/clients/esab.png", ImageAlt = "ESAB" },
        new ClientItem { Id = "valeo", Name = "Valeo", Group = "international", ImagePath = "/images/clients/valeo.png", ImageAlt = "Valeo" },
        new ClientItem { Id = "nvt-phybridge", Name = "NVT Phybridge", Group = "international", ImagePath = "/images/clients/nvt-phybridge.png", ImageAlt = "NVT Phybridge" },
        new ClientItem { Id = "svm", Name = "SVM", Group = "international", ImagePath = "/images/clients/svm.png", ImageAlt = "SVM" },
        new ClientItem { Id = "western-union", Name = "Western Union", Group = "international", ImagePath = "/images/clients/western-union.png", ImageAlt = "Western Union" },
        new ClientItem { Id = "uzbekistan-airways", Name = "Uzbekistan Airways", Group = "international", ImagePath = "/images/clients/uzbekistan-airways.png", ImageAlt = "Uzbekistan Airways" },
        new ClientItem { Id = "irish-web", Name = "Irish Web Solutions", Group = "international", ImagePath = "/images/clients/irish-web.png", ImageAlt = "Irish Web Solutions" },
        new ClientItem { Id = "vtn-vcash", Name = "VTN VCASH", Group = "international" },
        new ClientItem { Id = "tph", Name = "TPH (The Printing House)", Group = "international", ImagePath = "/images/clients/tph.png", ImageAlt = "TPH The Printing House", DarkCard = true },
        new ClientItem { Id = "clean-cayman", Name = "Clean Cayman", Group = "international", ImagePath = "/images/clients/clean-cayman.png", ImageAlt = "Clean Cayman" }
    ];

    public static readonly List<ClientItem> IndianClients =
    [
        new ClientItem { Id = "tvs", Name = "TVS Motor", Group = "indian", ImagePath = "/images/clients/tvs.png", ImageAlt = "TVS Motor" },
        new ClientItem { Id = "mercedes-benz", Name = "Mercedes-Benz", Group = "indian", ImagePath = "/images/clients/mercedes-benz.png", ImageAlt = "Mercedes-Benz", DarkCard = true },
        new ClientItem { Id = "hyundai", Name = "Hyundai India", Group = "indian", ImagePath = "/images/clients/hyundai.png", ImageAlt = "Hyundai India" },
        new ClientItem { Id = "vestas-india", Name = "Vestas India", Group = "indian", ImagePath = "/images/clients/vestas-india.png", ImageAlt = "Vestas India" },
        new ClientItem { Id = "hindustan-motors", Name = "Hindustan Motors", Group = "indian", ImagePath = "/images/clients/hindustan-motors.png", ImageAlt = "Hindustan Motors" },
        new ClientItem { Id = "zoho", Name = "Zoho", Group = "indian", ImagePath = "/images/clients/zoho.png", ImageAlt = "Zoho" },
        new ClientItem { Id = "coast-guard", Name = "Indian Coast Guard", Group = "indian", ImagePath = "/images/clients/coast-guard.png", ImageAlt = "Indian Coast Guard" },
        new ClientItem { Id = "congress", Name = "Indian National Congress", Group = "indian", ImagePath = "/images/clients/congress.png", ImageAlt = "Indian National Congress" },
        new ClientItem { Id = "csk", Name = "Chennai Super Kings", Group = "indian", ImagePath = "/images/clients/csk.png", ImageAlt = "Chennai Super Kings" },
        new ClientItem { Id = "exnora", Name = "ExNoRa International", Group = "indian", ImagePath = "/images/clients/exnora.png", ImageAlt = "ExNoRa International" },
        new ClientItem { Id = "witco", Name = "Witco", Group = "indian", ImagePath = "/images/clients/witco.png", ImageAlt = "Witco" },
        new ClientItem { Id = "tata-communications", Name = "Tata Communications", Group = "indian", ImagePath = "/images/clients/tata-communications.png", ImageAlt = "Tata Communications" },
        new ClientItem { Id = "sunbeam-schools", Name = "Sunbeam Schools", Group = "indian", ImagePath = "/images/clients/sunbeam-schools.png", ImageAlt = "Sunbeam Schools" },
        new ClientItem { Id = "chettinad", Name = "Chettinad Group of Companies", Group = "indian", ImagePath = "/images/clients/chettinad.png", ImageAlt = "Chettinad Group of Companies" },
        new ClientItem { Id = "govt-tn", Name = "Government of Tamil Nadu", Group = "indian", ImagePath = "/images/clients/govt-tn.png", ImageAlt = "Government of Tamil Nadu" },
        new ClientItem { Id = "tnpcb", Name = "TNPCB", Group = "indian", ImagePath = "/images/clients/tnpcb.png", ImageAlt = "TNPCB Tamil Nadu Pollution Control Board" },
        new ClientItem { Id = "anjappar", Name = "Anjappar", Group = "indian", ImagePath = "/images/clients/anjappar.png", ImageAlt = "Anjappar" },
        new ClientItem { Id = "sdb", Name = "SDB Since 1971", Group = "indian", ImagePath = "/images/clients/sdb.png", ImageAlt = "SDB Since 1971" }
    ];
}
