// ============================================================
// SEA SHARK CREATIVE — CENTRALIZED BRAND & CONTENT REPOSITORY
// All genuine agency details, services, team, and contact info.
// ============================================================

export const brand = {
  name: 'SEA SHARK CREATIVE',
  shortName: 'SEA SHARK',
  tagline: 'We Create. We Grow.',
  manifesto: "WE DON'T FOLLOW WAVES. WE CREATE THEM.",
  manifestoLine1: "WE DON'T FOLLOW WAVES.",
  manifestoLine2: 'WE CREATE THEM.',
  description:
    'We combine creative thinking, strategic content and digital marketing to help businesses build a stronger online presence and work towards meaningful growth.',
  coordinates: "21°10'N · 72°50'E",
}

export const contact = {
  email: 'seasharkcreative@gmail.com',
  phone: '8347718079', // 10-digit Indian number
  countryCode: '91',
  instagramHandle: '@seashark_creative',
  instagramUrl: 'https://www.instagram.com/seashark_creative/',
  location: 'Surat, Gujarat, India',
  whatsappMessage: "Hello Sea Shark Creative, I'd like to discuss working together.",
}
contact.whatsappUrl = `https://wa.me/${contact.countryCode}${contact.phone}?text=${encodeURIComponent(contact.whatsappMessage)}`
contact.phoneDisplay = `+${contact.countryCode} ${contact.phone}`

export const navLinks = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Services', href: '#services', index: '02' },
  { label: 'Craft', href: '#deliverables', index: '03' },
  { label: 'Process', href: '#workflow', index: '04' },
  { label: 'Why Us', href: '#why', index: '05' },
  { label: 'Team', href: '#team', index: '06' },
  { label: 'Contact', href: '#contact', index: '07' },
]

export const about = {
  eyebrow: '01 / Studio Manifesto',
  heading: 'Creative Thinking. Strategic Execution.',
  paragraphs: [
    'Sea Shark Creative helps brands communicate better. We turn business goals into clear, consistent content that people can understand and remember.',
    'Every project starts with understanding the business. From there we plan, create and publish work that supports your brand voice and strengthens your digital presence, one month at a time.',
  ],
  points: [
    'Creative problem-solving',
    'Strategic content',
    'Consistent brand communication',
    'Business-focused marketing',
  ],
}

// `icon` is mapped in components/Services.jsx
export const services = [
  {
    code: '01',
    icon: 'Share2',
    category: 'Presence',
    title: 'Social Media Management',
    text: 'Planning, posting and managing your social channels so your brand shows up consistently.',
    image: '/services/01-social-media-management.jpg',
    imageAlt: 'Dark Instagram-style social media management dashboard for Sea Shark Creative with analytics and content calendar',
  },
  {
    code: '02',
    icon: 'PenTool',
    category: 'Visuals',
    title: 'Graphic Design',
    text: 'Clean, on-brand visuals for posts, campaigns and everyday communication.',
    image: '/services/02-graphic-design.jpg',
    imageAlt: 'Graphic design studio desk featuring branding artwork, color palettes, drawing tablet, and design software',
  },
  {
    code: '03',
    icon: 'Sparkles',
    category: 'Identity',
    title: 'Logo Design & Branding',
    text: 'Logos and brand identities that give your business a clear and memorable look.',
    image: '/services/03-logo-design-branding.jpg',
    imageAlt: 'Nexora Brand cohesive navy and warm beige visual identity presentation with logo marks, cups, and stationery',
    imagePosition: 'object-[50%_42%]',
  },
  {
    code: '04',
    icon: 'Clapperboard',
    category: 'Motion',
    title: 'Reels Shooting & Video Production',
    text: 'Short-form video shot and edited to tell your brand story on social platforms.',
    image: '/services/04-reels-production.jpg',
    imageAlt: 'Cinematic matte-black cinema camera rig on motorized gimbal and tripod with studio lighting and prime lenses',
  },
  {
    code: '05',
    icon: 'Camera',
    category: 'Storytelling',
    title: 'Content Creation',
    text: 'Photos, videos, captions and creative assets made for your audience.',
    image: '/services/05-content-creation.jpg',
    imageAlt: 'Creative content production workspace with smartphone tripod setup, workflow diagram, and warm studio lamp',
  },
  {
    code: '06',
    icon: 'Compass',
    category: 'Direction',
    title: 'Content Strategy',
    text: 'A clear content direction and monthly plan built around your business goals.',
    image: '/services/06-content-strategy.jpg',
    imageAlt: 'Content strategy editorial artwork reading Content without strategy is just noise',
  },
  {
    code: '07',
    icon: 'Megaphone',
    category: 'Reach',
    title: 'Meta Ads Management',
    text: 'Setting up and managing Facebook and Instagram ads according to your agreed scope.',
    image: '/services/07-meta-ads-management.jpg',
    imageAlt: '3D Meta Ads Manager dashboard showing campaign performance charts and audience targeting panels',
  },
  {
    code: '08',
    icon: 'Monitor',
    category: 'Digital',
    title: 'Website Design',
    text: 'Responsive, easy-to-use websites that present your business professionally.',
    image: '/services/08-website-design.jpg',
    imageAlt: 'Responsive website UI/UX showcase displayed across laptop and smartphone screens',
  },
]

export const deliverables = {
  eyebrow: '03 / Selected Craft & Monthly Architecture',
  heading: 'Consistent Content. Strategic Direction.',
  intro: 'A typical monthly social media plan can include the following content.',
  items: [
    {
      count: '09',
      rawCount: '9',
      label: 'Reels',
      note: 'per month',
      discipline: 'Reels Shooting & Video Production',
      summary: 'Short-form video shot, paced and edited to tell your brand story across social feeds.',
      motif: 'motion',
    },
    {
      count: '03',
      rawCount: '3',
      label: 'Static Posts',
      note: 'per month',
      discipline: 'Graphic Design & Visual Systems',
      summary: 'Clean, on-brand single-frame compositions built for campaigns and everyday clarity.',
      motif: 'grid',
    },
    {
      count: '03',
      rawCount: '3',
      label: 'Carousel Posts',
      note: 'per month',
      discipline: 'Editorial Content & Storytelling',
      summary: 'Multi-slide narratives structured to educate, persuade and sustain swipe-through depth.',
      motif: 'depth',
    },
    {
      count: '25',
      rawCount: '25',
      label: 'Stories',
      note: 'per month',
      discipline: 'Social Media Management',
      summary: 'Daily pulse updates keeping your brand present, responsive and consistent in audience feeds.',
      motif: 'pulse',
    },
  ],
  showcaseCards: [
    {
      code: 'DISCIPLINE / A',
      title: 'Logo Design & Branding',
      subtitle: 'Visual Identity Architecture',
      description: 'Logos and brand identities that give your business a clear and memorable look.',
      motif: 'crest',
    },
    {
      code: 'DISCIPLINE / B',
      title: 'Website Design',
      subtitle: 'Responsive Digital Presence',
      description: 'Responsive, easy-to-use websites that present your business professionally.',
      motif: 'horizon',
    },
    {
      code: 'DISCIPLINE / C',
      title: 'Meta Ads Management',
      subtitle: 'Scoped Paid Distribution',
      description: 'Setting up and managing Facebook and Instagram ads according to your agreed scope.',
      motif: 'sonar',
    },
  ],
  feedNote: 'The six feed posts consist of three static posts and three carousel posts.',
  portfolioNote:
    'Selected client reels, brand decks and live deliverables are presented privately during discovery conversations.',
  additionalHeading: 'Additional services may include',
  additionalNote: 'Services are agreed individually with each client. Not every service is included in every engagement.',
  additional: [
    'Content planning',
    'Reel shooting',
    'Graphic design',
    'Content preparation',
    'Posting and scheduling',
    'Social media management',
    'Monthly performance reporting',
    "Meta Ads management, according to the client's agreed scope",
  ],
}

export const workflow = {
  eyebrow: '04 / Creative Process',
  heading: 'From Business Goals to Digital Growth.',
  steps: [
    { title: 'Discovery', text: "Understand the client's business, objectives and target audience." },
    { title: 'Research', text: 'Study competitors, market positioning and content opportunities.' },
    { title: 'Strategy', text: 'Develop a content strategy and monthly plan.' },
    { title: 'Creation', text: 'Produce reels, graphics, carousels and other approved content.' },
    { title: 'Approval', text: 'Share content with clients through WhatsApp for feedback and approval.' },
    { title: 'Publishing', text: 'Schedule and publish approved content.' },
    { title: 'Performance Review', text: 'Review monthly performance and identify opportunities to improve future campaigns.' },
  ],
}

export const why = {
  eyebrow: '05 / Studio Ethos',
  heading: 'More Than Content. A Creative Growth Partner.',
  intro:
    'We aim to support your business growth through thoughtful creative work and strategic digital marketing, with clear communication at every step.',
  points: [
    { title: 'Business-focused thinking', text: 'We start with your goals, not just with trends.' },
    { title: 'Creative execution', text: 'Ideas are turned into polished, on-brand content.' },
    { title: 'Consistent communication', text: 'Regular updates keep you informed and involved.' },
    { title: 'Strategy-led content', text: 'Every post has a purpose within a wider plan.' },
    { title: 'Performance monitoring', text: 'We review results each month to refine what comes next.' },
    { title: 'Collaborative relationships', text: 'We work alongside you as a partner, not just a supplier.' },
  ],
}

export const team = [
  { name: 'Shrimali Mehul', roles: ['Videographer', 'Video Editor', 'Social Media'] },
  { name: 'Shivam Bhardwaj', roles: ['Social Media Executive', 'Editor', 'Web Developer'] },
  { name: 'Shruti Rath', roles: ['Graphic Designer', 'Social Media Manager', 'Content Creator'] },
]

export const contactSection = {
  eyebrow: '07 / Start a Conversation',
  heading: "Let's Grow Something Together.",
  text: "Have a business to grow or a brand to build? Let's discuss how we can work together.",
}
