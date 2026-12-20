import victoriaPortrait from '../assets/images/team/victoria-adebisi.jpg';
import samuelPortrait from '../assets/images/team/samuel-adebayo.jpg';

/*
 * NOTE: Static team catalog — will be fetched from the backend API in production.
 * Endpoints:
 *   GET /api/v1/team
 *   GET /api/v1/team/:slug
 */

function makePlaceholderPortrait(initials, accentColor) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 380" fill="none">
    <path d="M160 44c38 0 68 30 68 68s-30 68-68 68-68-30-68-68 30-68 68-68z" fill="#061612" fill-opacity="0.9"/>
    <path d="M48 370c8-78 52-122 112-122s104 44 112 122H48z" fill="#061612" fill-opacity="0.92"/>
    <circle cx="160" cy="112" r="56" fill="${accentColor}" fill-opacity="0.16"/>
    <text x="160" y="126" text-anchor="middle" font-family="Georgia, serif" font-size="38" font-weight="600" fill="#FAF9F5">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const TEAM_MEMBERS = [
  {
    id: 'victoria-adebisi',
    slug: 'victoria-adebisi',
    name: 'Dr. Victoria Adebisi',
    role: 'Principal Architect',
    discipline: 'Architecture & Innovation',
    cardBg: 'bg-[#BFE0CD]',
    portrait: victoriaPortrait,
    shortBio:
      'Leads architectural direction, spatial planning, and climate-responsive residential design across Avencrest Integrated Limited developments.',
    fullBio: [
      'Dr. Victoria Adebisi oversees architectural concept development and spatial strategy at Avencrest Integrated Limited. Her work focuses on balancing natural light, cross-ventilation, and tactile local materials suited to West African urban climates.',
      'Before leading design at Avencrest Integrated Limited, she advised on residential masterplans and mixed-use infill projects across Lagos, Ibadan, and Abuja, mentoring multidisciplinary teams from feasibility through detailed construction drawings.',
    ],
    qualifications: ['PhD Architecture', 'MNIA Certified Architect', '12+ Years Experience'],
    specialties: [
      'Climate-Responsive Architecture',
      'Residential Masterplanning',
      'Timber & Louver Facade Systems',
    ],
    featuredProjectIds: ['ikoyi-residence', 'victoria-island-retreat'],
    email: 'contact@avencrestintegratedlimited.com',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'damilola-fanisi',
    slug: 'damilola-fanisi',
    name: 'Damilola Fanisi',
    role: 'Development Strategist',
    discipline: 'Strategy & Partnerships',
    cardBg: 'bg-[#F6D75B]',
    portrait: makePlaceholderPortrait('DF', '#F6D75B'),
    shortBio:
      'Directs development feasibility, landowner partnerships, and client advisory from initial brief through handover.',
    fullBio: [
      'Damilola Fanisi leads project strategy, development structuring, and stakeholder alignment at Avencrest Integrated Limited. She works closely with private clients, landowners, and institutional partners to turn raw sites into clear, viable developments.',
      'Her focus on transparent governance, disciplined budgeting, and clear communication ensures every engagement begins with realistic assumptions and ends with enduring value.',
    ],
    qualifications: ['MSc Real Estate Development', 'Development Advisory Lead', '10+ Years Experience'],
    specialties: [
      'Feasibility & Site Evaluation',
      'Joint-Venture Structuring',
      'Client & Investor Relations',
    ],
    featuredProjectIds: ['marina-residence', 'avencrest-commercial'],
    email: 'contact@avencrestintegratedlimited.com',
    linkedin: 'https://linkedin.com',
  },
  {
    id: 'samuel-adebayo',
    slug: 'samuel-adebayo',
    name: 'Dr. Samuel Adebayo',
    role: 'Head of Construction',
    discipline: 'Construction & Delivery',
    cardBg: 'bg-[#FAF9F5]',
    portrait: samuelPortrait,
    shortBio:
      'Heads structural execution, site quality assurance, and turnkey delivery across residential and commercial builds.',
    fullBio: [
      'Dr. Samuel Adebayo directs construction operations, engineering coordination, and on-site quality control for Avencrest Integrated Limited projects. He translates architectural intent into durable structures built to strict material and safety standards.',
      'With a background in structural engineering and large-scale project delivery, he oversees contractor coordination, milestone tracking, and final commissioning across every Avencrest Integrated Limited build.',
    ],
    qualifications: ['PhD Structural Engineering', 'COREN Registered Engineer', '14+ Years Experience'],
    specialties: [
      'Structural Execution & QA',
      'Turnkey Site Supervision',
      'Cost & Schedule Control',
    ],
    featuredProjectIds: ['garden-collection', 'terrace-collection'],
    email: 'contact@avencrestintegratedlimited.com',
    linkedin: 'https://linkedin.com',
  },
];

export function getTeamMemberBySlug(slug) {
  return TEAM_MEMBERS.find((member) => member.slug === slug);
}
