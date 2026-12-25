export interface GalleryItem {
  id: string;
  title: string;
  category: 'villas' | 'master-planning';
  src: string;
  thumb: string;
  description?: string;
}

export interface MajorProject {
  title: string;
  category: 'towers' | 'residential' | 'industrial' | 'government';
  location: string;
  specs?: string;
  description?: string;
}

export const VILLA_GALLERY: GalleryItem[] = [
  {
    id: 'villa-1',
    title: 'Modern Villa Architectural Layout & Floor Plans',
    category: 'villas',
    src: '/assets/images/pro_slider_1.jpg',
    thumb: '/assets/images/pro_slider_1.jpg',
    description: 'Ground and first floor architectural layout plan with room specifications and council halls.',
  },
  {
    id: 'villa-2',
    title: 'Luxury Villa 3D Exterior Perspective',
    category: 'villas',
    src: '/assets/images/pro_slider_2.jpg',
    thumb: '/assets/images/pro_slider_2.jpg',
    description: 'Contemporary villa exterior rendering with entrance canopy, private parking, and landscaping.',
  },
  {
    id: 'villa-3',
    title: 'Villa Detailed Floor Plan & Spatial Distribution',
    category: 'villas',
    src: '/assets/images/pro_slider_3.jpg',
    thumb: '/assets/images/pro_slider_3.jpg',
    description: 'Functional residential layout highlighting living halls, majlis, dining, and suite bedrooms.',
  },
  {
    id: 'villa-4',
    title: 'Modern Classic Villa Exterior Design',
    category: 'villas',
    src: '/assets/images/pro_slider_4.jpg',
    thumb: '/assets/images/pro_slider_4.jpg',
    description: 'Two-story private luxury residence with stone cladding and decorative arches.',
  },
  {
    id: 'villa-5',
    title: 'Comprehensive Villa Engineering Scheme',
    category: 'villas',
    src: '/assets/images/pro_slider_5.jpg',
    thumb: '/assets/images/pro_slider_5.jpg',
    description: 'Structural and architectural engineering plans for residential villa construction.',
  },
  {
    id: 'villa-6',
    title: 'Palatial Villa Facade & Landscape Elevation',
    category: 'villas',
    src: '/assets/images/pro_slider_6.jpg',
    thumb: '/assets/images/pro_slider_6.jpg',
    description: 'Grand villa facade rendering showing decorative boundary wall and landscaped garden.',
  },
  {
    id: 'villa-7',
    title: 'Residential Villa Floor Layout & Dimensioning',
    category: 'villas',
    src: '/assets/images/pro_slider_7.jpg',
    thumb: '/assets/images/pro_slider_7.jpg',
    description: 'Detailed interior zoning including master suites, kitchen, and auxiliary service quarters.',
  },
  {
    id: 'villa-8',
    title: 'Villa Contemporary 3D Model',
    category: 'villas',
    src: '/assets/images/pro_slider_8.jpg',
    thumb: '/assets/images/pro_slider_8.jpg',
    description: 'Architectural visualization of luxury villa with modern color palette and glazing.',
  },
  {
    id: 'villa-9',
    title: 'Luxury Residence Boundary Elevation',
    category: 'villas',
    src: '/assets/images/pro_slider_9.jpg',
    thumb: '/assets/images/pro_slider_9.jpg',
    description: 'Front exterior view of residential property designed to UAE municipal standards.',
  },
];

export const MASTER_PLANNING_GALLERY: GalleryItem[] = Array.from({ length: 47 }, (_, i) => {
  const index = i + 1;
  const titles: Record<number, string> = {
    1: 'Master Planning Portfolio Introduction',
    2: 'Falcon City Residential Master Plan Overview',
    3: 'Urban Zoning & Community Infrastructure Layout',
    4: 'Mixed-Use Waterfront Development Scheme',
    5: 'Commercial & Hospitality Boulevard Master Plan',
    6: 'High-Density Residential Cluster Master Scheme',
    7: 'Falcon City Western Residence North Sector',
    8: 'Business Bay High-Rise Precinct Master Plan',
    9: 'Civic Center & Community Amenities Layout',
    10: 'Falcon City Phase 1 Master Plan & Roads',
    15: 'Commercial Tower & Retail Podium Architectural Concept',
    20: 'Automated Car Parking Multistory Facility Planning',
    25: 'Industrial Park & Logistics Zone Urban Layout',
    30: 'Sheikh Zayed Road High-Rise Tower Concept',
    35: 'Mixed-Use Community Hub & Green Spine Master Plan',
    40: 'Modern Architectural Elevation & Structural Scheme',
    45: 'Urban Master Plan Infrastructure & Landscaping',
  };

  return {
    id: `slide-${index}`,
    title: titles[index] || `Master Planning & Urban Development Project ${index}`,
    category: 'master-planning',
    src: `/assets/images/slide_${index}.jpg`,
    thumb: `/assets/images/slide_${index}.jpg`,
    description: `Urban master planning, zoning, and high-rise structural project developed under AREX engineering supervision.`,
  };
});

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  ...VILLA_GALLERY,
  ...MASTER_PLANNING_GALLERY,
];

export const MAJOR_PROJECTS: MajorProject[] = [
  // Towers & Commercial
  {
    title: 'Al Hikma Tower',
    category: 'towers',
    location: 'Sheikh Zayed Road, Dubai',
    specs: '2B + G + M + 60 Storeys',
    description: 'Iconic ultra-tall mixed-use skyscraper on Dubai\'s premier commercial highway.',
  },
  {
    title: 'Automated Car Parking Facility',
    category: 'towers',
    location: 'Sheikh Zayed Road, Dubai',
    specs: '5B + G + 15 Storeys (1,288 Cars Capacity)',
    description: 'High-tech automated robotics vehicle storage and retrieval tower structure.',
  },
  {
    title: 'The PAD Residential Building',
    category: 'towers',
    location: 'Business Bay (B.B.), Dubai',
    specs: '3B + G + 1P + 23 Storeys',
    description: 'Striking tilted-architecture luxury smart residential tower.',
  },
  {
    title: 'Burlington Tower',
    category: 'towers',
    location: 'Business Bay, Dubai',
    specs: '40 Storey Commercial & Office Development',
    description: 'Prestigious corporate office high-rise with waterfront canal views.',
  },
  {
    title: 'Madison Tower',
    category: 'towers',
    location: 'Dubai Media City',
    specs: '2B + G + 26 Storeys',
    description: 'Corporate commercial hub in the heart of Dubai Media City.',
  },
  {
    title: 'Manhatan Tower',
    category: 'towers',
    location: 'Jumeirah Village, Dubai',
    specs: 'G + 16 Storeys',
    description: 'Urban luxury residential development in Jumeirah Village.',
  },
  {
    title: 'Makateb Offices Buildings',
    category: 'towers',
    location: 'IMPZ, Dubai',
    specs: '2 Buildings (G+3) & 2 Buildings (G+6)',
    description: 'Multi-building corporate office park in International Media Production Zone.',
  },
  {
    title: 'One @ Business Bay',
    category: 'towers',
    location: 'Business Bay, Dubai',
    specs: 'G + 29 Storeys',
    description: 'Signature commercial tower in Business Bay business district.',
  },
  {
    title: 'Deyaar Office Tower',
    category: 'towers',
    location: 'Business Bay, Dubai',
    specs: '3B + G + 2P + 20 Storeys',
    description: 'Grade-A corporate office high-rise with advanced facilities.',
  },
  {
    title: 'Dolphin Tower',
    category: 'towers',
    location: 'Business Bay, Dubai',
    specs: '2B + G + 2P + 18 Storeys',
    description: 'Waterfront commercial and office development.',
  },
  {
    title: 'Waves Tower',
    category: 'towers',
    location: 'Business Bay, Dubai',
    specs: '2B + G + 3P + 18 Storeys',
    description: 'Modern residential and retail high-rise tower.',
  },
  {
    title: 'Hotel One',
    category: 'towers',
    location: 'Al Wasl, Dubai',
    specs: 'G + 5 Storeys',
    description: 'Boutique hospitality and leisure hotel building.',
  },

  // Residential Communities
  {
    title: 'Falcon City of Wonders – 365 Villas',
    category: 'residential',
    location: 'Dubai Land, Dubai',
    specs: '365 Master Planned Villas',
    description: 'Major master planned residential project including 202 villas, Community Center Phase 1, and 25 Western Residence North villas.',
  },
  {
    title: 'Fujairah Residential Villas Complex',
    category: 'residential',
    location: 'Al Quraia, Alfasil, & Deba – Fujairah',
    specs: '250 Villas Community Development',
    description: 'Master residential development spanning three Fujairah communities.',
  },
  {
    title: 'Private Luxury Residential Villas',
    category: 'residential',
    location: 'Dubai, Ras Al Khaimah & Abu Dhabi',
    specs: 'Bespoke Custom Residences',
    description: 'Custom architectural design, structural drawings, and luxury finish supervision.',
  },

  // Industrial & Logistics
  {
    title: 'Al Rawabi Administration & Cold Storage',
    category: 'industrial',
    location: 'Plot No. 2830133, Aleyas, Dubai',
    specs: 'Headquarters & Heavy Cold Storage',
    description: 'Administrative campus and advanced temperature-controlled logistics facility.',
  },
  {
    title: 'Farm Fresh Logistics Center',
    category: 'industrial',
    location: 'Dubai Investment Park (DIP)',
    specs: 'Central Logistics & Cold Warehousing',
    description: 'Heavy duty distribution hub and logistics infrastructure.',
  },
  {
    title: 'PPR Pipes Factory',
    category: 'industrial',
    location: 'Dubai Investment Park (DIP)',
    specs: 'Industrial Manufacturing Facility',
    description: 'Specialized manufacturing plant with heavy machinery foundations.',
  },
  {
    title: 'Al Muhaideb Building Materials Center',
    category: 'industrial',
    location: 'Techno Park, Dubai',
    specs: 'Sheds + Services + Administrative Offices',
    description: 'Integrated industrial complex for regional building materials distribution.',
  },
  {
    title: 'Industrial Sheds Complex (12 & 7 Units)',
    category: 'industrial',
    location: 'Ras Al Khor, Dubai',
    specs: 'Commercial Warehouses & Light Industry',
    description: 'Large-span industrial steel structural sheds with integrated offices.',
  },

  // Government & Infrastructure
  {
    title: 'Ministry of Public Works & Housing (MPWH) Projects',
    category: 'government',
    location: 'Dubai & Abu Dhabi',
    specs: '30+ Government & Institutional Projects',
    description: 'Comprehensive project management, supervision, and building maintenance programs.',
  },
  {
    title: 'Government Educational Compound & Schools',
    category: 'government',
    location: 'Al Mussafah, Abu Dhabi',
    specs: 'Educational Campus & Facilities',
    description: 'Turnkey engineering supervision for government educational buildings.',
  },
  {
    title: 'Strategic Bridges Infrastructure',
    category: 'government',
    location: 'Damascus, Syria',
    specs: 'President\'s Bridge & October Bridge',
    description: 'Civil and structural engineering oversight on strategic urban transit bridges.',
  },
];
