import { ServiceItem, ProjectItem, TestimonialItem } from '../types';

import heroImg from '../assets/images/brava_hero_banner_1785242297973.jpg';
import aboutTeamImg from '../assets/images/brava_about_team_1785242318844.jpg';
import projResidentialImg from '../assets/images/brava_project_residential_1785242332926.jpg';
import projCommercialImg from '../assets/images/brava_project_commercial_1785242348568.jpg';
import projRoofingImg from '../assets/images/brava_project_roofing_1785242367424.jpg';

export const COMPANY_DETAILS = {
  name: 'Brava Building Services',
  tagline: 'Reliable Building & Property Maintenance Services',
  phone: '+44 1274 68890',
  phoneDisplay: '+44 1274 68890',
  phoneRaw: 'tel:+44127468890',
  email: 'andy.owens@brava-hv.co.uk',
  address: '34 Shirley Rd, Bradford BD4 9PX, United Kingdom',
  postcode: 'BD4 9PX',
  city: 'Bradford',
  region: 'West Yorkshire',
  hours: {
    weekdays: '8:00 AM – 5:00 PM',
    saturday: 'By Appointment',
    sunday: 'Closed',
    emergency: '24/7 Callouts Available'
  },
  stats: {
    projectsCompleted: 580,
    satisfiedClients: 420,
    yearsExperience: 18,
    emergencyResponseMins: 45
  },
  images: {
    hero: heroImg,
    about: aboutTeamImg,
    residential: projResidentialImg,
    commercial: projCommercialImg,
    roofing: projRoofingImg
  }
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'property-maintenance',
    title: 'Property Maintenance',
    category: 'maintenance',
    shortDescription: 'Comprehensive ongoing and reactive maintenance for residential landlords and commercial property managers across West Yorkshire.',
    fullDescription: 'Our property maintenance solutions cover everything from routine structural inspections, minor fabric repairs, door & lock maintenance, leak resolution, and scheduled preventive upkeep to ensure your property remains compliant, safe, and pristine.',
    iconName: 'Wrench',
    keyBenefits: ['Scheduled Inspections', 'Rapid Landlord Response', 'Compliance Checklists', 'Fixed Price Contracts'],
    typicalTurnaround: 'Same day / 24h response',
    startingPriceHint: 'Free On-Site Survey'
  },
  {
    id: 'general-building-work',
    title: 'General Building Work',
    category: 'building',
    shortDescription: 'Expert structural work, bricklaying, pointings, wall repair, lintels, and property structural modifications.',
    fullDescription: 'From stone and brick repairs, wall openings, steel beam installations, to patio building and outdoor retaining structures, our skilled builders execute structural repairs with precision and compliance to UK Building Regulations.',
    iconName: 'Building2',
    keyBenefits: ['Structural Calculations', 'Brickwork Matching', 'Building Control Compliant', 'Clean Site Management'],
    typicalTurnaround: '1 - 5 days based on scale',
    startingPriceHint: 'Free Written Quote'
  },
  {
    id: 'commercial-maintenance',
    title: 'Commercial Maintenance',
    category: 'maintenance',
    shortDescription: 'Tailored facility upkeep for offices, retail units, schools, warehouses, and industrial estates in Bradford & West Yorkshire.',
    fullDescription: 'Keep your business operational without costly downtime. We provide planned preventive maintenance (PPM), office partition repairs, ceiling grid fixes, door closers, floor repairs, and out-of-hours facility works.',
    iconName: 'Briefcase',
    keyBenefits: ['Minimal Operations Disruption', 'Dedicated Account Manager', 'Out-of-Hours Execution', 'DBS Checked Tradespeople'],
    typicalTurnaround: 'Custom SLA options',
    startingPriceHint: 'Bespoke Contract'
  },
  {
    id: 'residential-projects',
    title: 'Residential Projects',
    category: 'interiors',
    shortDescription: 'Custom residential alterations, house updates, structural layouts, partition walls, and garden room creations.',
    fullDescription: 'Transforming houses into comfortable, modern homes. We oversee whole-house alterations, room reconfigurations, garage conversions, and bespoke residential upgrades tailored to your family’s needs.',
    iconName: 'Home',
    keyBenefits: ['Full Project Oversight', 'High End Finishes', 'Clean & Respectful Mechanics', 'Timeline Guarantees'],
    typicalTurnaround: '1 - 3 weeks',
    startingPriceHint: 'Competitive Rates'
  },
  {
    id: 'refurbishments',
    title: 'Refurbishments',
    category: 'interiors',
    shortDescription: 'Complete property overhauls for older homes, commercial spaces, and rental turnarounds to boost property value.',
    fullDescription: 'Revitalize worn or dated properties with end-to-end refurbishment services including damp proofing, plastering, kitchen/bathroom installs, re-wiring prep, and decorative finishing.',
    iconName: 'Sparkles',
    keyBenefits: ['Value-Adding Transformations', 'Turnkey Solution', 'Integrated Plumbing & Electrics', 'Quality Sign-Off'],
    typicalTurnaround: '2 - 4 weeks',
    startingPriceHint: 'Tailored Consultation'
  },
  {
    id: 'interior-renovations',
    title: 'Interior Renovations',
    category: 'interiors',
    shortDescription: 'Bespoke interior upgrades including drywalling, acoustic lining, stud partitions, ceiling replacements, and floor tiling.',
    fullDescription: 'Create inspiring interior living or workspace environments. We specialize in precision drywall installation, feature walling, acoustic insulation, laminate/tile flooring, and custom cabinetry boxing.',
    iconName: 'Layers',
    keyBenefits: ['Acoustic & Thermal Upgrades', 'Smooth Plaster Finish', 'Modern Flooring Solutions', 'Detailed Architectural Care'],
    typicalTurnaround: '3 - 7 days',
    startingPriceHint: 'Transparent Pricing'
  },
  {
    id: 'exterior-repairs',
    title: 'Exterior Repairs',
    category: 'exteriors',
    shortDescription: 'Weather-proofing masonry, render repairs, guttering replacement, pointing, fascia and soffit refurbishments.',
    fullDescription: 'Protect your building envelope against harsh Yorkshire weather. We repair damaged brickwork, apply breathable render systems, clear/replace UPVC gutters, and seal masonry vulnerabilities.',
    iconName: 'ShieldCheck',
    keyBenefits: ['Weather & Damp Proofing', 'Scaffolding Coordination', 'High Quality UPVC Materials', 'Storm Damage Cover'],
    typicalTurnaround: '1 - 3 days',
    startingPriceHint: 'Free Inspection'
  },
  {
    id: 'roofing-repairs',
    title: 'Roofing Repairs',
    category: 'exteriors',
    shortDescription: 'Emergency slate replacement, leak repairs, lead flashing work, chimney repointing, and flat roof rubber/felt repairs.',
    fullDescription: 'Expert roof maintenance for pitched slate, tile, and EPDM flat roofs. We quickly diagnose water ingress points, replace slipped tiles, re-lead valleys, and secure storm-damaged roofs.',
    iconName: 'Hammer',
    keyBenefits: ['Leak Diagnostics', 'Slate & Tile Matching', 'Leadwork Specialists', 'Guaranteed Roof Seals'],
    typicalTurnaround: '24h Emergency / 1-2 days',
    startingPriceHint: 'Rapid Quote'
  },
  {
    id: 'painting-decorating',
    title: 'Painting & Decorating',
    category: 'interiors',
    shortDescription: 'High-class internal and external decorating services with pristine surface preparation and durable trade paints.',
    fullDescription: 'Flawless paint finishes for homes, office interiors, communal stairwells, and shopfronts. We meticulously prepare walls, fill cracks, sand surfaces, and apply commercial-grade paint for lasting vibrance.',
    iconName: 'Paintbrush',
    keyBenefits: ['Dustless Preparation', 'Premium Trade Brands (Dulux/Crown)', 'Clean Edge Lines', 'Stain & Moisture Resistant Finishes'],
    typicalTurnaround: '2 - 5 days',
    startingPriceHint: 'Free Estimate'
  },
  {
    id: 'plastering',
    title: 'Plastering',
    category: 'interiors',
    shortDescription: 'Silky smooth skim coats, board re-plastering, lime plaster repairs, Artex removal, and rendering work.',
    fullDescription: 'Achieve mirror-smooth walls ready for decoration. Our master plasterers repair damaged plaster, board over uneven ceilings, skim old surfaces, and apply durable external render coats.',
    iconName: 'Grid',
    keyBenefits: ['Silky Smooth Finish', 'Artex Covering Experts', 'Damp-Resistant Plasters', 'Clean Floor Protection'],
    typicalTurnaround: '1 - 3 days',
    startingPriceHint: 'Fair Square Meter Rates'
  },
  {
    id: 'joinery',
    title: 'Joinery',
    category: 'interiors',
    shortDescription: 'Custom woodwork, timber framing, internal/external doors fitting, architraves, skirtings, and kitchen installs.',
    fullDescription: 'Precision timber craftsmanship. From fitting solid oak fire doors and fire safety compliant frames to custom boxing, stair handrails, skirting boards, and fitted kitchen units.',
    iconName: 'Ruler',
    keyBenefits: ['Custom Timber Fitting', 'Fire Door Certification Support', 'Squeak-Free Floorboards', 'Crisp Mitres & Joints'],
    typicalTurnaround: '1 - 4 days',
    startingPriceHint: 'Bespoke Quote'
  },
  {
    id: 'plumbing-support',
    title: 'Plumbing Support',
    category: 'maintenance',
    shortDescription: 'Resolving domestic and commercial pipe leaks, tap replacements, radiator installs, and drainage maintenance.',
    fullDescription: 'Prompt plumbing fixes including burst pipes, slow drainage, radiator valve replacements, sanitary ware installation, and water leak detection to keep water running smoothly.',
    iconName: 'Droplets',
    keyBenefits: ['Leak Isolation', 'Prompt Response', 'Sanitary Hardware Fitting', 'Clean Working Environment'],
    typicalTurnaround: 'Same day / 24h',
    startingPriceHint: 'Fixed Diagnostic Rate'
  },
  {
    id: 'electrical-coordination',
    title: 'Electrical Coordination',
    category: 'maintenance',
    shortDescription: 'Coordinated NICEIC-certified lighting upgrades, socket additions, consumer unit repairs, and emergency fixes.',
    fullDescription: 'We manage and coordinate fully qualified electrical engineers for lighting installs, emergency light testing, extra power points, fault diagnosis, and safety certification.',
    iconName: 'Zap',
    keyBenefits: ['Certified Technicians', 'Safety First Approach', 'LED Energy Efficient Upgrades', 'PAT Testing Support'],
    typicalTurnaround: 'Scheduled / Rapid Callout',
    startingPriceHint: 'Transparent Rates'
  },
  {
    id: 'emergency-repairs',
    title: 'Emergency Repairs',
    category: 'emergency',
    shortDescription: 'Rapid 24/7 response for water leaks, storm roof damage, broken locks, structural instability, and board-up services.',
    fullDescription: 'When unexpected property disasters strike, Brava Building Services responds quickly across Bradford and West Yorkshire. We stabilize, make safe, board up, and initiate permanent repair solutions.',
    iconName: 'PhoneCall',
    keyBenefits: ['Immediate Priority Dispatch', 'Emergency Boarding & Sealing', 'Direct Phone Line +44 1274 68890', 'Insurance Claim Reports'],
    typicalTurnaround: 'Within 60-90 minutes',
    startingPriceHint: 'Direct Hotline Call'
  }
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Shirley Road Residential Refurbishment',
    category: 'Residential',
    location: 'Shirley Rd, Bradford BD4',
    completionDate: 'June 2026',
    image: projResidentialImg,
    description: 'Full exterior brick re-pointing, new UPVC fascias, roof slate maintenance, and custom internal plastering for a Victorian semi-detached home.',
    highlights: ['Exterior Pointing', 'Roofing Overhaul', 'Internal Plastering', 'Decorating']
  },
  {
    id: 'p2',
    title: 'Commercial Office Space Renovation',
    category: 'Commercial',
    location: 'Bradford City Centre',
    completionDate: 'May 2026',
    image: projCommercialImg,
    description: 'Transformation of a 3,500 sq ft office interior featuring acoustic stud partition walls, new LED ceiling grids, commercial joinery, and durable floor finishes.',
    highlights: ['Acoustic Walls', 'Ceiling Grid Upgrade', 'Fire Doors Installation', 'Out-of-Hours Execution']
  },
  {
    id: 'p3',
    title: 'West Yorkshire Slate Roof Restoration',
    category: 'Maintenance',
    location: 'Shipley, Bradford',
    completionDate: 'April 2026',
    image: projRoofingImg,
    description: 'Comprehensive slate roof overhaul following heavy winter storm damage. Replaced 40+ cracked slates, renewed lead flashing, and repointed chimney stacks.',
    highlights: ['Storm Damage Fix', 'Code 4 Lead Flashing', 'Chimney Repointing', '10-Year Waterproofing Warranty']
  },
  {
    id: 'p4',
    title: 'Retail Shopfront & Exterior Facade Maintenance',
    category: 'Commercial',
    location: 'Leeds Road, Bradford',
    completionDate: 'March 2026',
    image: heroImg,
    description: 'Full exterior refurbishment including high-pressure stone cleaning, timber shopfront joinery restoration, protective weather-coating, and security door alignment.',
    highlights: ['Stone Cleaning', 'Timber Joinery Repair', 'Anti-Graffiti Sealant', 'Rapid 3-Day Turnaround']
  },
  {
    id: 'p5',
    title: 'Whole House Interior Overhaul & Skimming',
    category: 'Refurbishments',
    location: 'Ilkley, West Yorkshire',
    completionDate: 'February 2026',
    image: projResidentialImg,
    description: 'Complete interior plaster skimming of 4 bedrooms, living hall, and staircase. Included custom joinery architraves, skirting boards, and premium paint finish.',
    highlights: ['Smooth Skim Finish', 'Bespoke Skirting Boards', 'Dulux Trade Paint', 'Dust-Free Preparation']
  },
  {
    id: 'p6',
    title: 'Landlord Portfolio Emergency & PPM Contract',
    category: 'Maintenance',
    location: 'BD4 & BD5 District Bradford',
    completionDate: 'Ongoing 2026',
    image: aboutTeamImg,
    description: 'Ongoing reactive property maintenance for a 25-property residential portfolio. Rapid response for leak repairs, door lock fixes, and tenant safety upgrades.',
    highlights: ['24/7 Priority Hotline', 'Direct Tenant Scheduling', 'Comprehensive Maintenance Logs', 'Fully Insured Work']
  }
];

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 't1',
    name: 'David & Sarah Jenkins',
    role: 'Homeowners',
    location: 'Shirley Rd, Bradford BD4',
    rating: 5,
    comment: 'Brava Building Services were absolute professionals from start to finish. Andy and his team fixed our leaking roof and plastered our living room with flawless craftsmanship. Honest pricing and completely reliable!',
    date: '14 July 2026',
    verified: true,
    serviceUsed: 'Roofing Repairs & Plastering'
  },
  {
    id: 't2',
    name: 'Mark Stephenson',
    role: 'Property Manager',
    location: 'Bradford Commercial Hub',
    rating: 5,
    comment: 'We use Brava for all our commercial property maintenance across Bradford and Leeds. Their response time is unmatched, and the team always leaves work areas spotless. Highly recommended!',
    date: '28 June 2026',
    verified: true,
    serviceUsed: 'Commercial Maintenance'
  },
  {
    id: 't3',
    name: 'Gemma Thornton',
    role: 'Residential Landlord',
    location: 'West Yorkshire',
    rating: 5,
    comment: 'Andy Owens ran our full house refurbishment on time and on budget. Finding a trustworthy builder in West Yorkshire can be tough, but Brava exceeded all expectations.',
    date: '02 June 2026',
    verified: true,
    serviceUsed: 'Refurbishments & Joinery'
  },
  {
    id: 't4',
    name: 'Robert Firth',
    role: 'Store Owner',
    location: 'Leeds Road, Bradford',
    rating: 5,
    comment: 'Called Brava during a storm emergency when water was coming through our shop ceiling. They arrived within 45 minutes, patched the ingress point, and saved our stock. Exceptional service!',
    date: '18 May 2026',
    verified: true,
    serviceUsed: 'Emergency Repairs'
  }
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    title: 'Experienced Team',
    desc: 'Over 18 years of hands-on expertise in UK building repairs, joinery, plastering, and structural maintenance.',
    icon: 'Users'
  },
  {
    title: 'Quality Workmanship',
    desc: 'Uncompromising standards using premium UK-certified materials, adhering strictly to Building Regulations.',
    icon: 'Award'
  },
  {
    title: 'Honest Pricing',
    desc: 'Transparent, detailed written quotations with zero hidden costs or unexpected surcharges.',
    icon: 'ShieldDollar'
  },
  {
    title: 'Reliable Service',
    desc: 'Punctual, polite, and tidy tradespeople who respect your property and keep clean site management.',
    icon: 'Clock'
  },
  {
    title: 'Fully Insured',
    desc: 'Comprehensive £5M Public Liability Insurance for complete peace of mind on every project.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Fast Response',
    desc: 'Rapid local dispatch across Bradford and West Yorkshire with 24/7 emergency availability.',
    icon: 'Zap'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Reach out via phone (+44 1274 68890), email, or our online quote form with your property requirements.',
    icon: 'PhoneCall'
  },
  {
    step: '02',
    title: 'Site Inspection',
    description: 'Andy or a senior specialist visits your property in Bradford or West Yorkshire for a thorough site assessment.',
    icon: 'ClipboardCheck'
  },
  {
    step: '03',
    title: 'Free Quotation',
    description: 'Receive a clear, itemized written proposal detailing scope of work, timeline, and fixed transparent pricing.',
    icon: 'FileText'
  },
  {
    step: '04',
    title: 'Project Completion',
    description: 'Our qualified builders execute the project to high standards with a final quality sign-off and warranty.',
    icon: 'CheckCircle2'
  }
];
