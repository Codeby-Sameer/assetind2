/**
 * ASSETIND — Centralized Editable Site Content
 * ------------------------------------------------------------------
 * All copy, statistics, timelines, initiatives, events, gallery items,
 * news articles, leadership profiles, testimonials, and contact details
 * below are EDITABLE PLACEHOLDER CONTENT intended for client review.
 *
 * Replace each section with official, verified ASSETIND information
 * before production launch.
 */

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Our Mission', href: '#mission', id: 'mission' },
  { label: 'Initiatives', href: '#initiatives', id: 'initiatives' },
  { label: 'Activities', href: '#activities', id: 'activities' },
  { label: 'Events', href: '#events', id: 'events' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'News', href: '#news', id: 'news' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const heroContent = {
  eyebrow: 'National Community Development Network · assetind.org',
  headline: 'Empowering People. Strengthening Communities. Creating Opportunities.',
  subtext:
    'A collaborative platform dedicated to collective development, inclusive leadership, and enduring social progress across communities. Editable overview text pending official ASSETIND objectives.',
  primaryCta: 'Explore Our Work',
  secondaryCta: 'Get Involved',
  image: '/images/hero-community.jpg',
  imageAlt:
    'Diverse Indian community leaders, educators, women entrepreneurs, and youth collaborating in a sunlit open architectural pavilion surrounded by greenery.',
  captionTitle: 'Collective Dialogue & Shared Stewardship',
  captionSub: 'Illustrative community imagery · Replace with official photography',
  quickLinks: [
    { label: 'Our Story', href: '#about', meta: '01' },
    { label: 'Focus Areas', href: '#what-we-do', meta: '02' },
    { label: 'Upcoming Events', href: '#events', meta: '03' },
    { label: 'Leadership', href: '#leadership', meta: '04' },
  ],
};

export interface TimelineItem {
  phase: string;
  yearLabel: string;
  title: string;
  summary: string;
  detail: string;
}

export const storyContent = {
  eyebrow: 'Our Story',
  title: 'Built around unity, shared purpose, and long-term community progress.',
  lead: 'ASSETIND is envisioned as a credible, people-centered national organization bringing together citizens, mentors, institutions, and civic partners to advance sustainable community development.',
  body: 'This introductory narrative serves as an editable template. Once official founding documents and objectives are provided, this section can reflect ASSETIND’s exact origin story, constitutional charter, geographic footprint, and institutional milestones.',
  purposeTitle: 'Our Purpose (Placeholder)',
  purposeText:
    'To nurture a supportive ecosystem where individuals and communities gain access to guidance, collaborative networks, awareness, and opportunities for dignified growth.',
  visionTitle: 'Our Vision (Editable Draft)',
  visionText:
    'To contribute toward cohesive, self-reliant, and empowered communities guided by mutual respect, social responsibility, and shared prosperity.',
  missionDraftTitle: 'Our Mission (Editable Draft)',
  missionDraftText:
    'To convene committed members, coordinate purposeful initiatives, and build institutional partnerships that translate collective goodwill into measurable community value.',
  image: '/images/story-collaboration.jpg',
  imageAlt: 'Community fellows reviewing plans together on a sunlit campus terrace.',
  timeline: [
    {
      phase: 'Phase 01',
      yearLabel: 'Year 1 · Placeholder',
      title: 'Foundation & Shared Vision',
      summary: 'Initial convening of founding members, community voices, and guiding principles.',
      detail:
        'Replace with ASSETIND’s actual founding year, registration milestone, and core founding charter.',
    },
    {
      phase: 'Phase 02',
      yearLabel: 'Year 2–3 · Placeholder',
      title: 'Early Outreach & Dialogue',
      summary: 'Launch of grassroots listening sessions, awareness drives, and volunteer circles.',
      detail:
        'Replace with early flagship outreach campaigns, inaugural meetings, and founding districts.',
    },
    {
      phase: 'Phase 03',
      yearLabel: 'Year 4–5 · Placeholder',
      title: 'Structured Programs & Chapters',
      summary: 'Establishing thematic working groups, regional coordination, and leadership councils.',
      detail:
        'Replace with verified regional chapters, partner institutions, and committee milestones.',
    },
    {
      phase: 'Phase 04',
      yearLabel: 'Present · Placeholder',
      title: 'National Collaboration',
      summary: 'Strengthening cross-sector partnerships, annual convenings, and knowledge sharing.',
      detail:
        'Replace with current strategic priorities, MOUs, and annual flagship programs.',
    },
    {
      phase: 'Phase 05',
      yearLabel: 'Ahead · Editable Roadmap',
      title: 'Future Vision & Scale',
      summary: 'Deepening institutional sustainability, youth leadership, and inclusive impact.',
      detail:
        'Replace with ASSETIND’s official 5-year or long-term strategic vision roadmap.',
    },
  ] as TimelineItem[],
};

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon: 'users' | 'compass' | 'sparkles' | 'handshake' | 'shield' | 'trending';
}

export const missionContent = {
  eyebrow: 'Our Mission',
  statement:
    '“When communities unite with shared responsibility and clear purpose, opportunity becomes something we build together — not something left to chance.”',
  statementNote: 'Draft thematic statement · Replace with official ASSETIND mission text',
  supportingText:
    'Inspired by the organizational clarity of national-level chambers and community institutions, this section pairs bold editorial conviction with core guiding values ready for client confirmation.',
  image: '/images/mission-dialogue.jpg',
  imageAlt:
    'Three community organizers collaborating over plans inside a sunlit contemporary library.',
  values: [
    {
      id: 'unity',
      title: 'Unity',
      description: 'Bringing diverse voices together under a shared commitment to collective wellbeing.',
      icon: 'users',
    },
    {
      id: 'empowerment',
      title: 'Empowerment',
      description: 'Equipping individuals with confidence, guidance, and agency to shape their own futures.',
      icon: 'sparkles',
    },
    {
      id: 'opportunity',
      title: 'Opportunity',
      description: 'Creating constructive pathways for learning, mentorship, and dignified advancement.',
      icon: 'compass',
    },
    {
      id: 'collaboration',
      title: 'Collaboration',
      description: 'Building enduring bridges among citizens, educators, enterprises, and institutions.',
      icon: 'handshake',
    },
    {
      id: 'responsibility',
      title: 'Social Responsibility',
      description: 'Acting with accountability, transparency, and respect for long-term community trust.',
      icon: 'shield',
    },
    {
      id: 'growth',
      title: 'Inclusive Growth',
      description: 'Promoting balanced progress that uplifts households, youth, and regional ecosystems.',
      icon: 'trending',
    },
  ] as CoreValue[],
};

export interface FocusCategory {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  sampleFocusPoints: string[];
  image: string;
  imageAlt: string;
  tag: string;
}

export const whatWeDoContent = {
  eyebrow: 'What We Do',
  badge: 'Editable Example Categories',
  title: 'Example areas of focus shaping our community framework.',
  description:
    'These six pillars illustrate how ASSETIND’s portfolio can be presented. They are editable example categories — not verified ASSETIND services — and can be tailored to the organization’s official charter.',
  categories: [
    {
      id: 'community-development',
      number: '01',
      title: 'Community Development',
      shortDescription:
        'Facilitating locally grounded dialogue, civic participation, and shared neighborhood initiatives.',
      fullDescription:
        'Placeholder scope describing collaborative efforts that strengthen local infrastructure, community spaces, and participatory planning. Replace with verified ASSETIND community development activities.',
      sampleFocusPoints: [
        'Local dialogue circles and stakeholder consultations',
        'Participatory planning for shared civic resources',
        'Volunteer-led neighborhood improvement drives',
      ],
      image: '/images/cat-community.jpg',
      imageAlt: 'Community members gathered beneath a shaded banyan tree in collaborative discussion.',
      tag: 'Example Category',
    },
    {
      id: 'awareness-programs',
      number: '02',
      title: 'Awareness Programs',
      shortDescription:
        'Hosting informational sessions, public dialogues, and campaigns on timely civic and social themes.',
      fullDescription:
        'Placeholder scope for structured public education, rights and entitlements awareness, and community dialogue forums. Replace with confirmed outreach topics and campaign partners.',
      sampleFocusPoints: [
        'Regional awareness roundtables and town halls',
        'Accessible print and digital informational toolkits',
        'Preventive health, financial, and civic literacy sessions',
      ],
      image: '/images/cat-awareness.jpg',
      imageAlt: 'Attentive young community delegates participating in a sunlit awareness session.',
      tag: 'Example Category',
    },
    {
      id: 'educational-initiatives',
      number: '03',
      title: 'Educational Initiatives',
      shortDescription:
        'Encouraging continuous learning through mentorship circles, reading spaces, and academic guidance.',
      fullDescription:
        'Placeholder scope covering mentorship programs, scholarship facilitation, and learning resource collaborations. Replace with ASSETIND’s official educational initiatives and eligibility details.',
      sampleFocusPoints: [
        'Peer and mentor-led academic guidance workshops',
        'Community library and digital learning support',
        'Career orientation sessions for students and youth',
      ],
      image: '/images/cat-education.jpg',
      imageAlt: 'Educators and community planners reviewing learning materials in a sunlit library.',
      tag: 'Example Category',
    },
    {
      id: 'welfare-activities',
      number: '04',
      title: 'Welfare Activities',
      shortDescription:
        'Supporting dignity-centered community care, seasonal drives, and inclusive household outreach.',
      fullDescription:
        'Placeholder scope illustrating compassionate social welfare coordination, volunteer support networks, and community wellness camps. Update with verified programs and beneficiary safeguards.',
      sampleFocusPoints: [
        'Seasonal essential-support and community relief drives',
        'Elder care and inclusive family support gatherings',
        'Partner-coordinated wellness and outreach camps',
      ],
      image: '/images/cat-welfare.jpg',
      imageAlt: 'Elders and community families seated together in a respectful courtyard gathering.',
      tag: 'Example Category',
    },
    {
      id: 'skill-development',
      number: '05',
      title: 'Skill Development',
      shortDescription:
        'Building practical capabilities, digital readiness, and livelihood confidence for emerging talent.',
      fullDescription:
        'Placeholder scope outlining hands-on workshops, vocational mentorship, and entrepreneurship orientation. Replace with finalized curricula, training partners, and cohort schedules.',
      sampleFocusPoints: [
        'Digital literacy and workplace readiness bootcamps',
        'Hands-on craft, service, and enterprise workshops',
        'Mentor matching for first-generation professionals',
      ],
      image: '/images/cat-skills.jpg',
      imageAlt: 'Young professionals and mentors collaborating with laptops and sketches in a sunlit studio.',
      tag: 'Example Category',
    },
    {
      id: 'collaboration-networking',
      number: '06',
      title: 'Collaboration & Networking',
      shortDescription:
        'Convening members, institutions, and civic leaders to exchange knowledge and co-create initiatives.',
      fullDescription:
        'Placeholder scope for annual summits, chapter exchanges, and institutional partnerships modeled on leading national chambers and associations. Customize with verified network formats.',
      sampleFocusPoints: [
        'Inter-chapter learning exchanges and annual convenings',
        'Cross-sector roundtables with partner organizations',
        'Structured member directories and peer mentoring circles',
      ],
      image: '/images/cat-networking.jpg',
      imageAlt: 'Diverse community professionals and leaders conversing across a wooden conference table.',
      tag: 'Example Category',
    },
  ] as FocusCategory[],
};

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export const impactContent = {
  eyebrow: 'Our Impact',
  disclaimer:
    'Sample / Placeholder Figures — For layout review only. Replace with verified ASSETIND organizational data before launch.',
  title: 'Measuring collective progress with transparency and accountability.',
  description:
    'A clear editorial space reserved for ASSETIND’s verified reach, membership strength, program outcomes, and partner ecosystem.',
  metrics: [
    {
      id: 'chapters',
      value: 24,
      suffix: '+',
      label: 'Regional Chapters',
      context: 'Sample figure representing potential state or city chapters',
    },
    {
      id: 'members',
      value: 12500,
      suffix: '+',
      label: 'Members & Participants',
      context: 'Sample figure for active members, fellows, and volunteers',
    },
    {
      id: 'programs',
      value: 140,
      suffix: '+',
      label: 'Programs Conducted',
      context: 'Sample figure covering workshops, drives, and dialogues',
    },
    {
      id: 'partners',
      value: 48,
      suffix: '+',
      label: 'Partner Institutions',
      context: 'Sample figure for civic, academic, and corporate allies',
    },
  ] as ImpactMetric[],
};

export interface InitiativeItem {
  id: string;
  category: string;
  status: string;
  title: string;
  summary: string;
  fullStory: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const initiativesContent = {
  eyebrow: 'Initiatives & Programs',
  badge: 'Editable Templates',
  title: 'Flagship pathways for collaborative change.',
  description:
    'Structured like established national institutions, these sample program spotlights showcase how ASSETIND can highlight key annual initiatives, fellowships, and flagship convenings.',
  items: [
    {
      id: 'national-conclave',
      category: 'Annual Convening',
      status: 'Sample Program',
      title: 'National Community Leadership Conclave',
      summary:
        'A flagship annual forum bringing together chapter leaders, mentors, policymakers, and community builders to share lessons and align annual priorities.',
      fullStory:
        'This placeholder program illustrates how a premier national annual summit or conclave can be presented on the homepage. Include keynote themes, delegate profiles, outcome reports, and registration dates once confirmed.',
      highlights: [
        'Plenary dialogues and thematic roundtable tracks',
        'Showcase of regional chapter milestones and learnings',
        'Networking sessions connecting mentors and partner bodies',
      ],
      image: '/images/initiative-summit.jpg',
      imageAlt: 'Community members and facilitators seated in a wide outdoor courtyard dialogue.',
      featured: true,
    },
    {
      id: 'enterprise-mentorship',
      category: 'Capacity Building',
      status: 'Sample Program',
      title: 'Skill & Livelihood Mentorship Circle',
      summary:
        'Hands-on learning cohorts designed to pair aspiring youth and women leaders with experienced practitioners across digital, craft, and enterprise domains.',
      fullStory:
        'Replace this editable placeholder with verified cohort structures, training durations, partner institutions, and participant stories when official program briefs are finalized.',
      highlights: [
        'Small-group practical studios and peer review',
        'Guided project assignments and portfolio feedback',
        'Ongoing mentor check-ins across participating chapters',
      ],
      image: '/images/initiative-women.jpg',
      imageAlt: 'Mentor guiding young women and peers using laptops and sketches in a sunlit studio.',
    },
    {
      id: 'youth-fellowship',
      category: 'Next-Gen Leadership',
      status: 'Sample Program',
      title: 'Emerging Civic Leaders Fellowship',
      summary:
        'A youth-focused fellowship cultivating responsible leadership, community research, and cross-regional collaboration among future changemakers.',
      fullStory:
        'Inspired by next-generation wings of leading national chambers, this editable program template offers a dignified home for ASSETIND’s youth engagement, campus partnerships, and innovation initiatives.',
      highlights: [
        'Cross-city learning labs and collaborative fieldwork',
        'Guided leadership communication and civic workshops',
        'Annual cohort presentation and alumni network',
      ],
      image: '/images/initiative-youth.jpg',
      imageAlt: 'Young Indian fellows brainstorming sustainable community ideas on a sunlit brick terrace.',
    },
  ] as InitiativeItem[],
};

export interface EventItem {
  id: string;
  day: string;
  month: string;
  year: string;
  title: string;
  location: string;
  format: string;
  category: string;
  description: string;
  status: 'upcoming' | 'past';
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  span?: 'wide' | 'normal';
}

export const eventsContent = {
  eyebrow: 'Events & Activities',
  badge: 'Sample Schedule',
  title: 'Gatherings, programs, and moments from across the network.',
  description:
    'Stay connected with upcoming dialogues, review past activities, and browse highlights from community programs. All dates, venues, and photos below are placeholders for client review.',
  upcoming: [
    {
      id: 'evt-annual-summit',
      day: '18',
      month: 'JAN',
      year: '2027',
      title: 'ASSETIND Annual Community Forum (Placeholder)',
      location: 'New Delhi · Venue To Be Announced',
      format: 'In-Person & Livestream',
      category: 'Flagship Summit',
      description:
        'Annual leadership dialogue gathering chapter representatives, guest speakers, and institutional partners to outline priorities for the year ahead.',
      status: 'upcoming',
      image: '/images/hero-community.jpg',
    },
    {
      id: 'evt-skill-workshop',
      day: '06',
      month: 'FEB',
      year: '2027',
      title: 'Regional Skill & Collaboration Workshop (Placeholder)',
      location: 'Pune · Sample Chapter Host',
      format: 'Interactive Workshop',
      category: 'Capacity Building',
      description:
        'Hands-on learning clinic connecting emerging community leaders with mentors in digital tools, communications, and project stewardship.',
      status: 'upcoming',
      image: '/images/cat-skills.jpg',
    },
    {
      id: 'evt-youth-roundtable',
      day: '21',
      month: 'FEB',
      year: '2027',
      title: 'Next-Gen Civic Dialogue & Orientation (Placeholder)',
      location: 'Virtual / Hybrid Session',
      format: 'Online Roundtable',
      category: 'Youth Wing',
      description:
        'Open introductory gathering for prospective members, students, and volunteers interested in contributing to upcoming community initiatives.',
      status: 'upcoming',
      image: '/images/initiative-youth.jpg',
    },
  ] as EventItem[],
  past: [
    {
      id: 'past-courtyard',
      day: '12',
      month: 'NOV',
      year: '2026',
      title: 'Community Listening & Outreach Consultation (Sample)',
      location: 'Regional Hub · Placeholder',
      format: 'Field Consultation',
      category: 'Community Development',
      description:
        'Participatory courtyard dialogue bringing together local residents, elders, and organizers to identify shared development priorities.',
      status: 'past',
      image: '/images/cat-community.jpg',
    },
    {
      id: 'past-library-review',
      day: '28',
      month: 'SEP',
      year: '2026',
      title: 'Annual Charter & Knowledge Review Meeting (Sample)',
      location: 'National Secretariat · Placeholder',
      format: 'Working Session',
      category: 'Governance',
      description:
        'Collaborative review of program frameworks, documentation standards, and cross-chapter learning resources.',
      status: 'past',
      image: '/images/mission-dialogue.jpg',
    },
    {
      id: 'past-mentors-day',
      day: '14',
      month: 'AUG',
      year: '2026',
      title: 'Mentors & Partners Exchange Forum (Sample)',
      location: 'Bengaluru · Placeholder',
      format: 'Roundtable',
      category: 'Collaboration',
      description:
        'Afternoon convening celebrating institutional partnerships and outlining collaborative opportunities for upcoming cohorts.',
      status: 'past',
      image: '/images/cat-networking.jpg',
    },
  ] as EventItem[],
  gallery: [
    {
      id: 'gal-1',
      title: 'Open Pavilion Leadership Dialogue',
      category: 'Convenings',
      caption: 'Temporary editorial photograph · Replace with official event photography.',
      image: '/images/hero-community.jpg',
      imageAlt: 'Community leaders collaborating in a sunlit timber pavilion.',
      span: 'wide',
    },
    {
      id: 'gal-2',
      title: 'Grassroots Courtyard Consultation',
      category: 'Community',
      caption: 'Temporary editorial photograph · Replace with field outreach photography.',
      image: '/images/cat-community.jpg',
      imageAlt: 'Residents and planners gathered under mature banyan trees.',
    },
    {
      id: 'gal-3',
      title: 'Design & Digital Skill Studio',
      category: 'Learning',
      caption: 'Temporary editorial photograph · Replace with workshop photography.',
      image: '/images/cat-skills.jpg',
      imageAlt: 'Instructor guiding young learners inside a bright studio.',
    },
    {
      id: 'gal-4',
      title: 'Campus Fellows Brainstorm',
      category: 'Youth Wing',
      caption: 'Temporary editorial photograph · Replace with fellowship photography.',
      image: '/images/initiative-youth.jpg',
      imageAlt: 'Young fellows collaborating outdoors over notebooks and plans.',
    },
    {
      id: 'gal-5',
      title: 'Knowledge & Strategy Table',
      category: 'Governance',
      caption: 'Temporary editorial photograph · Replace with planning session photography.',
      image: '/images/mission-dialogue.jpg',
      imageAlt: 'Three organizers examining plans in a sunlit library.',
    },
    {
      id: 'gal-6',
      title: 'Inclusive Participation Circle',
      category: 'Dialogue',
      caption: 'Temporary editorial photograph · Replace with verified activity photo.',
      image: '/images/cat-awareness.jpg',
      imageAlt: 'Attentive young participants seated together taking notes.',
    },
  ] as GalleryItem[],
};

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  imageAlt: string;
}

export const newsContent = {
  eyebrow: 'News & Updates',
  badge: 'Placeholder Dispatches',
  title: 'Press notes, announcements, and community reflections.',
  description:
    'A clean editorial newsroom layout modeled on national-level chambers to share official press releases, annual reports, and stories from the field.',
  articles: [
    {
      id: 'news-1',
      date: 'December 2026 · Sample',
      category: 'Announcement',
      readTime: '3 min read',
      title: 'Previewing ASSETIND’s Renewed Digital Home & Member Portal Concept',
      excerpt:
        'An overview of the new editorial direction designed to strengthen transparency, member storytelling, and national-level collaboration.',
      content: [
        'This placeholder article demonstrates how official announcements, press releases, and organizational milestones will be presented inside ASSETIND’s newsroom.',
        'Once finalized branding and approved objectives are delivered, editors can publish verified updates, downloadable PDFs, and partner announcements in this structured format.',
      ],
      image: '/images/cat-networking.jpg',
      imageAlt: 'Professionals conversing across a warm wooden table during a planning session.',
    },
    {
      id: 'news-2',
      date: 'November 2026 · Sample',
      category: 'Community Story',
      readTime: '4 min read',
      title: 'Strengthening Local Participation Through Collaborative Listening Circles',
      excerpt:
        'How structured community consultations help align organizational priorities with real household and regional aspirations.',
      content: [
        'Replace this sample dispatch with verified stories from ASSETIND’s programs, chapters, and community partners.',
        'Strong editorial storytelling communicates dignity, accountability, and shared ownership rather than transactional charity.',
      ],
      image: '/images/cat-community.jpg',
      imageAlt: 'Community consultation circle shaded by lush banyan trees.',
    },
    {
      id: 'news-3',
      date: 'October 2026 · Sample',
      category: 'Learning & Growth',
      readTime: '3 min read',
      title: 'Building Practical Pathways for Youth & Emerging Community Mentors',
      excerpt:
        'Reflections on designing workshops that pair practical skill development with long-term peer and mentor support.',
      content: [
        'Use this newsroom slot to highlight fellowship launches, educational partnerships, cohort reflections, and annual reports.',
        'Every entry can link to full editorial pages, downloadable publications, or event registration flows.',
      ],
      image: '/images/initiative-women.jpg',
      imageAlt: 'Young learners and mentor reviewing notebooks and laptops together.',
    },
  ] as NewsItem[],
};

export type LeadershipRoleGroup = 'All' | 'Board of Directors' | 'Management Team' | 'Advisory Council';

export interface LeaderProfile {
  id: string;
  name: string;
  initials: string;
  designation: string;
  group: Exclude<LeadershipRoleGroup, 'All'>;
  location: string;
  bio: string;
  quote?: string;
  /** Drop a verified photo path here (e.g. '/images/leader-chairman.jpg') to replace the editorial monogram portrait. */
  imageUrl?: string;
  accentTone: 'forest' | 'terracotta' | 'charcoal' | 'sage';
  featured?: boolean;
}

export const leadershipContent = {
  eyebrow: 'Leadership & Governance',
  badge: 'Placeholder Profiles',
  title: 'Guided by committed stewards, advisors, and national leadership.',
  description:
    'Inspired by the institutional structure of DICCI and ASSOCHAM, this leadership directory separates executive governance, management, and advisory stewardship. All names and portraits below are placeholders.',
  leaders: [
    {
      id: 'chair',
      name: 'Placeholder Name — Chairman',
      initials: 'CH',
      designation: 'Chairman / Founder (Sample)',
      group: 'Board of Directors',
      location: 'National Secretariat',
      bio: 'Replace with the official biography of ASSETIND’s Chairman or Founder, highlighting organizational vision, public leadership experience, and commitment to community empowerment.',
      quote:
        'True institutional strength is measured by the opportunities we open for others and the trust we uphold across every community we serve.',
      accentTone: 'forest',
      featured: true,
    },
    {
      id: 'president',
      name: 'Placeholder Name — President',
      initials: 'PR',
      designation: 'National President (Sample)',
      group: 'Board of Directors',
      location: 'National Secretariat',
      bio: 'Replace with official bio covering national chapter coordination, institutional partnerships, and strategic initiatives.',
      accentTone: 'terracotta',
    },
    {
      id: 'board-1',
      name: 'Placeholder Name — Board Member',
      initials: 'BM',
      designation: 'Director, Community Programs (Sample)',
      group: 'Board of Directors',
      location: 'Western Region',
      bio: 'Editable profile slot for board governance, oversight, and regional representation.',
      accentTone: 'charcoal',
    },
    {
      id: 'board-2',
      name: 'Placeholder Name — Board Member',
      initials: 'VP',
      designation: 'Vice President & Treasurer (Sample)',
      group: 'Board of Directors',
      location: 'Southern Region',
      bio: 'Editable profile slot highlighting financial stewardship, accountability, and compliance.',
      accentTone: 'sage',
    },
    {
      id: 'mgmt-1',
      name: 'Placeholder Name — Secretary General',
      initials: 'SG',
      designation: 'Secretary General / Executive Director (Sample)',
      group: 'Management Team',
      location: 'New Delhi Secretariat',
      bio: 'Editable operational leadership profile overseeing programs, member relations, and secretariat teams.',
      accentTone: 'forest',
    },
    {
      id: 'mgmt-2',
      name: 'Placeholder Name — Programs Lead',
      initials: 'PL',
      designation: 'Head of Initiatives & Outreach (Sample)',
      group: 'Management Team',
      location: 'Northern Region',
      bio: 'Editable profile coordinating awareness programs, educational initiatives, and chapter activities.',
      accentTone: 'terracotta',
    },
    {
      id: 'adv-1',
      name: 'Placeholder Name — Senior Advisor',
      initials: 'SA',
      designation: 'Policy & Strategy Advisor (Sample)',
      group: 'Advisory Council',
      location: 'Advisory Council',
      bio: 'Editable slot for distinguished educators, civic leaders, or subject-matter advisors.',
      accentTone: 'charcoal',
    },
    {
      id: 'adv-2',
      name: 'Placeholder Name — Community Advisor',
      initials: 'CA',
      designation: 'Social Impact Advisor (Sample)',
      group: 'Advisory Council',
      location: 'Advisory Council',
      bio: 'Editable slot highlighting academic, CSR, or grassroots mentorship guidance.',
      accentTone: 'sage',
    },
  ] as LeaderProfile[],
};

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  chapter: string;
  initials: string;
}

export const testimonialsContent = {
  eyebrow: 'Community Voices',
  badge: 'Placeholder Testimonials',
  title: 'Reflections from members, mentors, and partners.',
  description:
    'Clearly marked sample testimonials illustrating the tone and structure for verified member feedback and partner endorsements.',
  items: [
    {
      id: 'test-1',
      quote:
        '“This sample testimonial illustrates how a member might describe finding meaningful mentorship, purposeful collaboration, and a welcoming national network through ASSETIND.”',
      name: 'Sample Member Name A',
      role: 'Community Member (Placeholder)',
      chapter: 'Western Chapter · Sample',
      initials: 'MA',
    },
    {
      id: 'test-2',
      quote:
        '“This placeholder endorsement represents feedback from an institutional partner highlighting transparency, thoughtful coordination, and measurable respect for community voices.”',
      name: 'Sample Partner Name B',
      role: 'Institutional Partner (Placeholder)',
      chapter: 'Academic Collaborator · Sample',
      initials: 'PB',
    },
    {
      id: 'test-3',
      quote:
        '“This example quote shows how youth fellows or volunteers can share personal stories of growth, leadership confidence, and lasting civic relationships.”',
      name: 'Sample Fellow Name C',
      role: 'Youth Volunteer (Placeholder)',
      chapter: 'Northern Chapter · Sample',
      initials: 'FC',
    },
  ] as TestimonialItem[],
};

export const joinContent = {
  eyebrow: 'Join Our Community',
  title: 'Be Part of the Change.',
  description:
    'Whether you wish to become a member, volunteer your time and expertise, or explore institutional collaboration, there is a meaningful role for you inside ASSETIND.',
  note: 'Interactive preview forms below are configured for client review — wire to your official CRM or email endpoint upon launch.',
};

export const contactContent = {
  about:
    'ASSETIND (assetind.org) is presented here as a modern national-level social-impact and community-development platform draft. Official logo, color palette, mission objectives, and verified details will be updated upon client approval.',
  email: 'info@assetind.org (Placeholder)',
  phone: '+91 (000) 000-0000 (Placeholder)',
  address: 'National Secretariat Address Line, City, State — PIN Code (Placeholder)',
  hours: 'Monday – Friday, 9:30 AM – 6:00 PM IST (Sample)',
  socials: [
    { name: 'LinkedIn', href: '#contact' },
    { name: 'X / Twitter', href: '#contact' },
    { name: 'Instagram', href: '#contact' },
    { name: 'YouTube', href: '#contact' },
  ],
};
