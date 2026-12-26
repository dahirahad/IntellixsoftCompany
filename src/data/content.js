// Update your real Intellixsoft contact details here before launching.
export const CONTACT = {
  brand: 'Intellixsoft',
  email: '[YOUR EMAIL]',
  phone: '+92 302 7815371',
  address: 'Ruhul Plaza, Bahawalpur, Punjab, Pakistan',
  ceo: '[CEO NAME]',
  availability: 'Serving local clients in Bahawalpur & international teams worldwide',
  responseNote: 'Typically replies within one business day via WhatsApp or email.',
  // Add verified profile URLs when ready (leave empty string to keep hidden).
  socials: {
    linkedin: '',
    instagram: '',
    facebook: '',
    github: '',
    youtube: '',
  },
};

export const isPlaceholder = (val) => !val || /^\[.*\]$/.test(String(val).trim());

export const getWhatsAppDigits = () => {
  if (isPlaceholder(CONTACT.phone)) return '';
  const digits = String(CONTACT.phone).replace(/\D/g, '');
  if (!digits) return '';
  // Automatically normalize local Pakistani numbers (03XXXXXXXXX -> 923XXXXXXXXX)
  if (digits.length === 11 && digits.startsWith('0')) return `92${digits.slice(1)}`;
  return digits;
};

export const getWhatsAppUrl = (message = '') => {
  const digits = getWhatsAppDigits();
  if (!digits) return '';
  return message
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${digits}`;
};

// Existing 6 Intellixsoft services (kept intact per brand setup).
// Tuple shape kept clean as objects for clarity & extensibility.
export const SERVICES = [
  {
    id: 'web',
    name: 'Web Development',
    shortName: 'Web Dev',
    category: 'Build',
    icon: 'Code2',
    tagline: 'Fast, conversion-focused websites and custom web apps engineered for how your business actually works.',
    summary: 'Websites and web apps built around how your business works.',
    highlights: ['Company websites', 'Online stores', 'Custom web apps', 'React & Node.js', 'Responsive UI/UX', 'Ongoing maintenance'],
    tools: ['React.js', 'Next.js', 'HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'WordPress'],
    deliverables: [
      { title: 'Business & Company Websites', desc: 'Clean, SEO-ready pages that clarify your offer and turn visitors into WhatsApp and email enquiries.' },
      { title: 'E-commerce Storefronts', desc: 'Structured product catalogs, carts, checkout flows, and order management tailored for local or global sales.' },
      { title: 'Custom Web Applications', desc: 'Dashboards, client portals, booking tools, and internal software built on reliable modern stacks.' },
    ],
    problems: [
      'Outdated websites that lose trust on mobile screens.',
      'Slow page loads hurting search visibility and conversions.',
      'Manual spreadsheets or disconnected workflows slowing your team.',
    ],
    solutions: [
      'Mobile-first React and modern frontend architecture with clean SEO structure.',
      'Performance-tuned pages built for fast loads and accessible navigation.',
      'Scalable backend APIs and databases designed around your exact workflow.',
    ],
    benefits: [
      'Clear written scope and architecture before coding starts.',
      'Full responsiveness across phone, tablet, laptop, and desktop.',
      'Easy future upgrades without rebuilding from scratch.',
      'Clean handover of source code and hosting access.',
    ],
    needs: 'Your business goals, rough page list, logo/brand assets, and any websites whose style you like.',
    faqs: [
      ['How long does a website take?', 'Timeline depends on the number of pages and custom features. We share a clear milestone schedule with your written scope.'],
      ['Will my website be mobile-friendly and SEO-ready?', 'Yes. Every website is built responsive-first with semantic HTML, metadata, and clean performance practices.'],
      ['Do you provide maintenance after launch?', 'Yes. We agree on a post-launch support option covering updates, fixes, and enhancements.'],
    ],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    shortName: 'AI & ML',
    category: 'Build',
    icon: 'BrainCircuit',
    tagline: 'Practical machine learning models and data workflows that turn raw records into useful decisions.',
    summary: 'Models that predict, sort and recommend using your data.',
    highlights: ['Predictive modeling', 'Recommendation systems', 'Classification', 'Data analysis', 'Intelligent automation', 'Custom integrations'],
    tools: ['Python', 'pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'PostgreSQL', 'MongoDB'],
    deliverables: [
      { title: 'Prediction & Forecasting', desc: 'Estimate demand, sales trends, churn risk, or operational load from your historical records.' },
      { title: 'Recommendation Engines', desc: 'Surface the most relevant product, article, or service for each visitor based on real signals.' },
      { title: 'Classification & Data Sorting', desc: 'Automatically label text, images, support tickets, or tabular records to save manual review time.' },
    ],
    problems: [
      'Valuable historical data sitting unused in CSVs and databases.',
      'Manual forecasting or tagging that wastes team hours.',
      'Uncertainty about whether AI actually fits your specific problem.',
    ],
    solutions: [
      'Honest data feasibility audit before committing to a full build.',
      'Clean preprocessing pipelines and benchmarked baseline models.',
      'API-ready deployment so models plug straight into your web app or workflow.',
    ],
    benefits: [
      'Realistic expectations grounded in your actual dataset quality.',
      'Interpretable evaluation metrics explained in plain language.',
      'Modular Python code ready for future retraining and scaling.',
      'Focused proof-of-concept before investing in larger infrastructure.',
    ],
    needs: 'A representative sample of your data and the specific decision or workflow you want to improve.',
    faqs: [
      ['How much data do I need to start?', 'It depends on the problem. We review a sample dataset first before promising model accuracy or scope.'],
      ['Can a model connect to my existing website or app?', 'Yes. Models can be exposed via lightweight API endpoints integrated with your frontend or backend.'],
      ['Do you guarantee 100% accuracy?', 'No responsible ML team guarantees perfection. We measure baseline accuracy honestly and iterate based on real validation results.'],
    ],
  },
  {
    id: 'marketing',
    name: 'Digital Marketing',
    shortName: 'Marketing',
    category: 'Grow',
    icon: 'TrendingUp',
    tagline: 'Structured campaigns, SEO foundations, and clear reporting that bring the right audience to your offer.',
    summary: 'Campaigns that put your offer in front of the right people.',
    highlights: ['Social media marketing', 'Search engine optimization', 'Content strategy', 'Lead generation', 'Meta & Google Ads', 'Clear reporting'],
    tools: ['Meta Ads', 'Google Ads', 'Google Analytics', 'Search Console'],
    deliverables: [
      { title: 'Social Media Management', desc: 'Consistent content calendars, platform-ready posts, and audience messaging built around your brand voice.' },
      { title: 'Search & Paid Campaigns', desc: 'On-page SEO basics combined with focused Google and Meta Ads structured for measurable enquiries.' },
      { title: 'Plain-Language Reporting', desc: 'Clear monthly snapshots of reach, clicks, leads, and next-step improvements—without confusing vanity jargon.' },
    ],
    problems: [
      'Posting inconsistently without a clear plan or message.',
      'Ad budgets spent on broad audiences that rarely convert.',
      'Confusing reports that hide whether campaigns are paying off.',
    ],
    solutions: [
      'Audience-first campaign structure aligned with a single clear conversion goal.',
      'Iterative creative and copy testing tied directly to enquiry tracking.',
      'Transparent dashboards showing spend, leads, and optimization decisions.',
    ],
    benefits: [
      'Focused strategy tailored to local Pakistani or international markets.',
      'Clear separation between ad spend and service fee.',
      'Aligned creative visuals when paired with our design team.',
      'Regular check-ins with practical next-step recommendations.',
    ],
    needs: 'Your target audience, main offer, monthly ad budget range, and access to relevant social/ad accounts.',
    faqs: [
      ['Is the ad budget included in your fee?', 'No. Ad spend is paid directly to Meta or Google separately from our management fee unless agreed otherwise in writing.'],
      ['Do you guarantee a fixed number of sales or leads?', 'No honest agency guarantees specific ad outcomes because markets, offers, and budgets vary. We focus on disciplined testing and transparent optimization.'],
      ['Can you target international markets as well as Bahawalpur?', 'Yes. Campaigns can be configured for Bahawalpur, across Pakistan, or international regions.'],
    ],
  },
  {
    id: 'design',
    name: 'Graphic Design',
    shortName: 'Design',
    category: 'Grow',
    icon: 'Palette',
    tagline: 'Distinctive brand identities, sharp marketing creatives, and polished UI/UX systems that feel unmistakably yours.',
    summary: 'Logos, social posts and brand visuals that look like you.',
    highlights: ['Logo & brand identity', 'Social media creatives', 'UI/UX design', 'Marketing collateral', 'Thumbnails & banners', 'Pitch decks'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    deliverables: [
      { title: 'Logo & Visual Identity', desc: 'Original concepts, typography pairings, color systems, and concise usage guidelines you can grow with.' },
      { title: 'Social & Campaign Creatives', desc: 'Scroll-stopping posts, carousels, ad banners, and YouTube thumbnails built for clarity at mobile sizes.' },
      { title: 'UI/UX & Brand Kits', desc: 'Clean interface wireframes in Figma and consistent visual kits so your web and marketing always align.' },
    ],
    problems: [
      'Generic templates that make a strong business look forgettable.',
      'Inconsistent fonts, colors, and layouts across platforms.',
      'Low click-through on ads and posts because visuals lack hierarchy.',
    ],
    solutions: [
      'Cohesive visual systems designed from scratch around your positioning.',
      'Reusable templates and clear component rules for everyday posting.',
      'Developer-ready Figma files when your brand moves into web build.',
    ],
    benefits: [
      'Clear revision rounds agreed upfront in your project scope.',
      'Exported assets ready for web, social media, and print.',
      'Seamless handoff directly to our web and marketing teams.',
      'Practical designs engineered for real readability on small screens.',
    ],
    needs: 'Your brand name, target audience, preferred tone, and a few visual references you admire.',
    faqs: [
      ['Do I receive source files?', 'Yes—editable source file formats and full handover ownership are clearly listed inside your project quote.'],
      ['How many revision rounds are included?', 'Each scope defines a clear number of revision rounds so feedback stays focused and schedules stay predictable.'],
      ['Can you redesign an existing brand without starting from zero?', 'Yes. We can refresh your typography, color rules, and social templates while keeping recognizable elements intact.'],
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube Automation',
    shortName: 'YouTube Auto',
    category: 'Automate',
    icon: 'PlaySquare',
    tagline: 'End-to-end research, scripting, editing, thumbnail design, and publishing organized as one dependable pipeline.',
    summary: 'Scripts, editing and uploads run as one steady pipeline.',
    highlights: ['Niche & topic research', 'Scriptwriting', 'Video editing', 'Thumbnail design', 'SEO titles & metadata', 'Scheduled publishing'],
    tools: ['Premiere Pro', 'CapCut', 'YouTube Studio', 'Photoshop'],
    deliverables: [
      { title: 'Research & Scriptwriting', desc: 'Structured topic pipelines and retention-focused scripts tailored to your channel niche and audience.' },
      { title: 'Video Production & Thumbnails', desc: 'Tight pacing, captions, sound balance, visual storytelling, and click-worthy thumbnails designed to match the hook.' },
      { title: 'Publishing & Optimization', desc: 'SEO titles, descriptions, chapters, tags, and consistent upload scheduling through YouTube Studio.' },
    ],
    problems: [
      'Channels stalling because scripting, editing, and uploads take too many hours.',
      'Inconsistent upload schedules hurting viewer return rates.',
      'Mismatched titles, thumbnails, and video hooks lowering watch time.',
    ],
    solutions: [
      'Repeatable weekly production checklist from topic approval to upload.',
      'Dedicated editing and thumbnail pairing focused on clear storytelling.',
      'Organized asset tracking and review checkpoints before every release.',
    ],
    benefits: [
      'Consistent publishing rhythm without managing multiple freelancers.',
      'Clear per-video or monthly workflow pricing agreed in advance.',
      'Creative control retained through topic and script approval steps.',
      'Cross-support from our graphic design and marketing team.',
    ],
    needs: 'Your channel niche, target viewer profile, channel access permissions, and reference channels whose pacing you like.',
    faqs: [
      ['Is channel monetisation guaranteed?', 'No. YouTube controls monetisation approvals and algorithm performance, so no honest team can guarantee monetisation or view counts.'],
      ['Can I approve scripts before editing begins?', 'Yes. Script and topic sign-off are built directly into the pipeline before editing starts.'],
      ['Do you create thumbnails and Shorts too?', 'Yes. Thumbnail design and short-form repurposing can be included in your scope.'],
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook Automation',
    shortName: 'Facebook Auto',
    category: 'Automate',
    icon: 'BotMessageSquare',
    tagline: 'Consistent scheduled publishing, smart instant replies, and structured lead capture that keep your page active.',
    summary: 'Scheduled posts and replies that keep your page active.',
    highlights: ['Content calendars', 'Scheduled publishing', 'Instant auto-replies', 'Lead capture flows', 'Human handoff rules', 'Page activity support'],
    tools: ['Meta Business Suite', 'Messenger Automation', 'Meta Ads'],
    deliverables: [
      { title: 'Scheduled Content Calendar', desc: 'Branded posts queued cleanly in advance so your Facebook page stays active without daily manual effort.' },
      { title: 'Smart Auto-Replies', desc: 'Prompt answers for common questions—pricing ranges, hours, location, and services—inside Messenger.' },
      { title: 'Lead Capture & Handoff', desc: 'Guided prompts that gather contact details from interested visitors and route warm chats to your team.' },
    ],
    problems: [
      'Slow Messenger replies costing warm local and international enquiries.',
      'Pages going quiet for weeks during busy operational periods.',
      'Repeating the same FAQ answers manually dozens of times a day.',
    ],
    solutions: [
      'Structured FAQ reply flows set up cleanly inside Meta Business Suite.',
      'Advance weekly or monthly content scheduling aligned with promotions.',
      'Smooth escalation rules so a real person can take over complex chats anytime.',
    ],
    benefits: [
      'Faster first-response experience for prospective customers.',
      'Consistent brand presence across feed posts and inbox.',
      'Easy handover for your sales or support team to follow up.',
      'Pairs naturally with our Digital Marketing and Design services.',
    ],
    needs: 'Facebook Page admin/editor access, your top customer FAQs, current offers, and preferred tone of voice.',
    faqs: [
      ['Can a real person take over an automated chat?', 'Yes. Automated flows are configured to handle common questions first and seamlessly hand conversations to your team whenever needed.'],
      ['Does this use official Meta tools?', 'Yes. We configure schedules and reply flows using Meta Business Suite and compliant messaging tools.'],
      ['Can you also design the posts being scheduled?', 'Yes. You can pair Facebook Automation with our Graphic Design service for cohesive visuals.'],
    ],
  },
];

export const INDUSTRIES = [
  ['Education', 'Admission websites, student portals, and enrollment campaigns.', 'GraduationCap'],
  ['Healthcare', 'Appointment booking flows and clear patient information websites.', 'Stethoscope'],
  ['Retail & E-commerce', 'Online stores, product creatives, and conversion-focused ads.', 'ShoppingBag'],
  ['Real Estate', 'Property listings, showcase sites, and WhatsApp lead capture.', 'Building2'],
  ['Food & Hospitality', 'Digital menus, ordering interfaces, and active social media.', 'UtensilsCrossed'],
  ['Creators & Media', 'YouTube and Facebook content production and automation pipelines.', 'Video'],
];

export const WHY_CHOOSE = [
  {
    icon: 'Target',
    title: 'Client-focused solutions',
    desc: 'Every screen, model, and campaign starts from your actual business goal—not a recycled template.',
  },
  {
    icon: 'Cpu',
    title: 'Modern technology',
    desc: 'We build with dependable, widely supported tools across web, Python ML, design, and automation.',
  },
  {
    icon: 'Sparkles',
    title: 'Creative problem-solving',
    desc: 'Designers, developers, and marketers sit under one roof so visuals and engineering reinforce each other.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Quality-driven development',
    desc: 'Written scope upfront, responsive testing, accessibility care, and clean maintainable code.',
  },
  {
    icon: 'MessageSquareText',
    title: 'Transparent communication',
    desc: 'Honest timelines, plain-language updates, and zero inflated promises or hidden fees.',
  },
  {
    icon: 'Layers',
    title: 'Scalable digital solutions',
    desc: 'Start lean with one service today and expand seamlessly into new features, ML, or marketing later.',
  },
];

export const STANDARDS = [
  ['Written scope', 'Features, timeline, and cost are agreed clearly before work begins.'],
  ['Regular updates', 'You review real progress at every milestone—never left guessing.'],
  ['Your ownership', 'Handover of source files, designs, and account access is agreed in writing.'],
  ['Care after launch', 'Structured support options for fixes, updates, and ongoing growth.'],
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    lead: 'Chief Technology Officer',
    desc: 'Understand your business goals, target audience, constraints, and what success looks like.',
    output: 'Clear discovery summary & written scope with timeline and cost.',
    icon: 'Compass',
  },
  {
    num: '02',
    title: 'Strategize',
    lead: 'Design lead',
    desc: 'Plan the technical architecture, user journeys, visual system, and campaign or automation roadmap.',
    output: 'Approved wireframes, brand direction, and implementation plan.',
    icon: 'PenTool',
  },
  {
    num: '03',
    title: 'Develop',
    lead: 'Web and ML lead',
    desc: 'Build, test, review, and optimize in focused milestones so you can inspect working progress early.',
    output: 'Responsive, tested product, model, or automated workflow ready for review.',
    icon: 'Code2',
  },
  {
    num: '04',
    title: 'Deliver & Grow',
    lead: 'Marketing lead',
    desc: 'Launch smoothly, hand over documentation and access, and support ongoing improvements or marketing.',
    output: 'Live launch, handover pack, and optional growth & support plan.',
    icon: 'Rocket',
  },
];

// Clearly labeled CONCEPT SHOWCASES (NOT fictional client case studies).
export const PORTFOLIO_CATEGORIES = ['All', 'Web Development', 'Machine Learning', 'Graphic Design', 'Digital Marketing', 'Automation'];

export const PORTFOLIO_ITEMS = [
  {
    id: 'concept-commerce-web',
    title: 'Modular E-commerce Storefront',
    category: 'Web Development',
    serviceId: 'web',
    isConcept: true,
    accent: 'lime',
    shortDesc: 'Sample architecture for a fast, mobile-first retail storefront with category filtering, cart drawer, and WhatsApp order checkout.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    highlights: ['Mobile-first product grid & quick view', 'SEO-structured product pages', 'Direct WhatsApp & online order flow'],
    previewType: 'browser',
  },
  {
    id: 'concept-demand-ml',
    title: 'Sales & Demand Forecasting Notebook',
    category: 'Machine Learning',
    serviceId: 'ml',
    isConcept: true,
    accent: 'indigo',
    shortDesc: 'Reference ML pipeline demonstrating data cleaning, baseline time-series comparison, and plain-language forecast visuals for SMEs.',
    tech: ['Python', 'pandas', 'Scikit-learn', 'TensorFlow'],
    highlights: ['Automated missing-data & outlier checks', 'Clear baseline vs. tuned model metrics', 'Exportable API-ready prediction script'],
    previewType: 'analytics',
  },
  {
    id: 'concept-brand-kit',
    title: 'Modern Identity & Social Kit',
    category: 'Graphic Design',
    serviceId: 'design',
    isConcept: true,
    accent: 'lime',
    shortDesc: 'Concept brand identity package showing typography hierarchy, color tokens, logo lockups, and reusable social post templates.',
    tech: ['Figma', 'Adobe Illustrator', 'Photoshop'],
    highlights: ['Primary & compact logo variations', 'Color accessibility & typography guide', 'Editable social & banner templates'],
    previewType: 'brand',
  },
  {
    id: 'concept-lead-funnel',
    title: 'Local Service Lead Funnel',
    category: 'Digital Marketing',
    serviceId: 'marketing',
    isConcept: true,
    accent: 'indigo',
    shortDesc: 'Blueprint connecting search-optimized landing pages, targeted Meta/Google Ads, and clear weekly enquiry reporting.',
    tech: ['Meta Ads', 'Google Ads', 'Google Analytics'],
    highlights: ['Audience segmentation & message testing', 'Conversion event tracking setup', 'Plain-language weekly lead summary'],
    previewType: 'funnel',
  },
  {
    id: 'concept-yt-pipeline',
    title: 'Faceless Channel Production System',
    category: 'Automation',
    serviceId: 'youtube',
    isConcept: true,
    accent: 'lime',
    shortDesc: 'Workflow template organizing topic research, script approval, editing passes, thumbnail design, and scheduled uploads.',
    tech: ['Premiere Pro', 'CapCut', 'YouTube Studio'],
    highlights: ['Reusable script-to-publish checklist', 'Paired title & thumbnail review step', 'Consistent upload calendar cadence'],
    previewType: 'video',
  },
  {
    id: 'concept-fb-replies',
    title: 'Messenger Enquiry & Handoff Flow',
    category: 'Automation',
    serviceId: 'facebook',
    isConcept: true,
    accent: 'indigo',
    shortDesc: 'Sample Meta Business Suite flow handling common FAQ replies, gathering project details, and routing warm leads to humans.',
    tech: ['Meta Business Suite', 'Messenger Flows'],
    highlights: ['Instant answers for pricing & hours', 'Guided contact-capture prompts', 'One-tap escalation to live team'],
    previewType: 'chat',
  },
];

export const TECH_STACK = [
  {
    group: 'Frontend',
    desc: 'Fast, responsive, accessible interfaces built for modern browsers and mobile devices.',
    items: ['React.js', 'Next.js', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    group: 'Backend',
    desc: 'Structured server logic and clean APIs designed for reliability and scale.',
    items: ['Node.js', 'Express.js', 'Python'],
  },
  {
    group: 'Database',
    desc: 'Practical relational and document databases matched to your data shape.',
    items: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    group: 'AI & ML',
    desc: 'Data analysis, classical ML models, and deep learning frameworks.',
    items: ['Python', 'pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch'],
  },
  {
    group: 'Design',
    desc: 'Interface systems, vector brand marks, and crisp campaign creatives.',
    items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
  },
  {
    group: 'Marketing & Automation',
    desc: 'Campaign measurement, paid acquisition, video pipelines, and page automation.',
    items: ['Google Analytics', 'Google Ads', 'Meta Ads', 'Meta Business Suite', 'Premiere Pro', 'CapCut', 'YouTube Studio'],
  },
];

// Keep empty by default so NO fake testimonials are ever rendered!
// Populate with real, verified client quotes once received.
export const TESTIMONIALS = [];

export const HOME_FAQS = [
  [
    'What services does Intellixsoft provide?',
    'We offer six focused digital services under one roof: Web Development, Machine Learning, Digital Marketing, Graphic Design, YouTube Automation, and Facebook Automation. You can start with a single service or combine several into one coordinated plan.',
  ],
  [
    'How can I start a project?',
    'Send us a quick message through our Contact page (via WhatsApp) or select the services you need inside our project builder. We respond with clarifying questions, then share a clear written scope, timeline, and quote before work begins.',
  ],
  [
    'Do you work with international clients?',
    'Yes. Intellixsoft is based in Bahawalpur, Pakistan and supports both local businesses across Pakistan and remote international clients with clear written updates and flexible communication.',
  ],
  [
    'How much does a website cost?',
    'Pricing depends on page count, custom functionality, design complexity, and integrations. You can explore our indicative starting ranges on the Services & Packages page (in PKR or USD), and we always confirm an exact quote after reviewing your scope.',
  ],
  [
    'Do you provide ongoing support?',
    'Yes. After launch, we agree on a support and maintenance option covering bug fixes, updates, content tweaks, or ongoing marketing and automation management.',
  ],
  [
    'Can I hire Intellixsoft for custom AI or machine learning development?',
    'Yes. Share a sample of your dataset and the decision you want to improve. We review feasibility honestly before recommending a baseline model, proof of concept, or full integration.',
  ],
];

export const BUDGET_OPTIONS = [
  'Not sure yet — help me scope',
  'Under PKR 50,000 / Under $300',
  'PKR 50,000 – 150,000 / $300 – $900',
  'PKR 150,000 – 350,000 / $900 – $2,000',
  'PKR 350,000+ / $2,000+',
];

export const PACKAGES = [
  ['Website', ['45,000', '90,000', '200,000'], ['500', '1,200', '3,000']],
  ['Branding & Design', ['20,000', '50,000', '120,000'], ['200', '700', '2,000']],
  ['Social Media (monthly)', ['20,000', '40,000', '75,000'], ['250', '500', '1,000']],
  ['Video Editing (monthly)', ['15,000', '30,000', '60,000'], ['200', '450', '900']],
];

export const store = { pick: [] };
