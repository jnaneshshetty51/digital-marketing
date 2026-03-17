import { BarChart, Smartphone, Monitor, Globe, PenTool, Zap } from "lucide-react";

export const services = [
    {
        slug: "performance-marketing",
        icon: <BarChart size={32} />,
        title: "Performance Marketing",
        tagline: "Every business wants leads and sales fast.",
        description: "We don't just run ads; we engineer revenue engines. Our performance marketing strategies are laser-focused on ROI, utilizing advanced targeting, A/B testing, and data analytics to turn every dollar spent into measurable growth.",
        features: [
            "Facebook/Instagram lead generation",
            "Google Search & Display ads",
            "Retargeting & funnel setup",
            "Conversion tracking & analytics"
        ],
        benefits: [
            "Immediate increase in qualified leads",
            "Transparent ROI tracking",
            "Scalable campaigns that grow with you",
            "Reduced cost per acquisition"
        ],
        process: [
            "Audit & Strategy: We analyze your current performance and define KPIs.",
            "Setup & Creative: We build high-converting landing pages and ad creatives.",
            "Launch & Optimize: We go live and continuously tweak for peak performance.",
            "Scale: We increase budget on winning campaigns to maximize returns."
        ]
    },
    {
        slug: "social-media-management",
        icon: <Smartphone size={32} />,
        title: "Social Media Management",
        tagline: "Businesses need consistent presence + premium creative quality.",
        description: "Your social media is your brand's 24/7 storefront. We curate a visually stunning and highly engaging presence that builds community, fosters trust, and keeps your audience coming back for more.",
        features: [
            "Instagram, LinkedIn, Facebook content",
            "Reels creation",
            "Monthly content calendar",
            "Engagement & DM handling"
        ],
        benefits: [
            "Consistent brand voice across platforms",
            "High-quality, trend-aware content",
            "Increased organic engagement",
            "Time saved for your internal team"
        ],
        process: [
            "Brand Persona: We define your voice, tone, and visual style.",
            "Content Planning: We map out a month of content in advance.",
            "Production: We shoot, edit, and design premium assets.",
            "Community Management: We engage with your followers daily."
        ]
    },
    {
        slug: "website-design-development",
        icon: <Monitor size={32} />,
        title: "Website Design & Dev",
        tagline: "Every brand needs a modern website.",
        description: "First impressions matter. We build lightning-fast, mobile-responsive, and aesthetically breathtaking websites that not only look good but also convert visitors into loyal customers.",
        features: [
            "Business websites",
            "Landing pages for ads",
            "E-commerce stores",
            "UI/UX + mobile optimization"
        ],
        benefits: [
            "Custom design unique to your brand",
            "SEO-friendly architecture",
            "Seamless user experience (UX)",
            "Easy-to-manage CMS"
        ],
        process: [
            "Discovery: We understand your goals and user needs.",
            "Wireframing: We map out the user journey and layout.",
            "Design & Dev: We bring the visuals to life with clean code.",
            "Launch: We test, optimize, and deploy your new site."
        ]
    },
    {
        slug: "seo-optimization",
        icon: <Globe size={32} />,
        title: "SEO Optimization",
        tagline: "Long-term traffic, brand visibility, trust-building.",
        description: "Stop chasing clicks and start attracting intent. Our SEO strategies help you dominate search results, driving sustainable organic traffic that builds authority and reduces reliance on paid ads.",
        features: [
            "On-page optimization",
            "Blogs/content strategy",
            "Technical SEO",
            "Backlinks & Local SEO"
        ],
        benefits: [
            "Sustainable long-term traffic",
            "Higher credibility and trust",
            "Better user experience",
            "Competitive advantage in search"
        ],
        process: [
            "Audit: We identify technical issues and opportunities.",
            "Keyword Research: We find high-value terms your customers use.",
            "On-Page Fixes: We optimize content and meta tags.",
            "Off-Page Strategy: We build quality backlinks and authority."
        ]
    },
    {
        slug: "branding-creative",
        icon: <PenTool size={32} />,
        title: "Branding & Creative",
        tagline: "Nobody takes a brand seriously without strong identity.",
        description: "A brand is more than a logo; it's a feeling. We craft cohesive visual identities that resonate with your target audience, telling your story in a way that is unforgettable and distinct.",
        features: [
            "Logo & brand guide",
            "Social media identity",
            "Marketing collateral",
            "Packaging design"
        ],
        benefits: [
            "Memorable brand recognition",
            "Consistent visual language",
            "Emotional connection with customers",
            "Professional market positioning"
        ],
        process: [
            "Brand Workshop: We dig deep into your values and vision.",
            "Concept Development: We explore visual directions.",
            "Refinement: We polish the chosen concept to perfection.",
            "Guidelines: We create a manual for consistent usage."
        ]
    },
    {
        slug: "marketing-automation",
        icon: <Zap size={32} />,
        title: "Marketing Automation",
        tagline: "Every business wants automated lead nurturing.",
        description: "Work smarter, not harder. We set up intelligent automation systems that nurture leads, personalize communication, and streamline your sales process, so you never miss an opportunity.",
        features: [
            "WhatsApp automation",
            "Email automation",
            "CRM setup (HubSpot, Zoho)",
            "Funnels + lead scoring"
        ],
        benefits: [
            "24/7 lead nurturing",
            "Personalized customer journeys",
            "Increased efficiency and productivity",
            "Better data and insights"
        ],
        process: [
            "Mapping: We outline your customer journey and touchpoints.",
            "Tech Setup: We configure your CRM and automation tools.",
            "Workflow Creation: We build the logic and email sequences.",
            "Testing: We ensure every trigger works perfectly."
        ]
    }
];
