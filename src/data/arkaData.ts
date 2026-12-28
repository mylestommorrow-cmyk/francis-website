export const ARKA_ASSETS = {
  logo: '/assets/aistudio/arka_frames_3468d221.jpeg',
  servicesSlide: '/assets/aistudio/nduati_16b2fac1.jpeg',
  contactCard: '/assets/aistudio/francis_05b5a46a.jpeg',
} as const;

export const PREVIEW_IMAGES = {
  heroConstruction: '/src/assets/images/hero_construction_site_1798478774130.jpg',
  heroFinished: '/src/assets/images/hero_finished_building_1798478774493.jpg',
  entrance: '/src/assets/images/scene_entrance_canopy_1798478775403.jpg',
  interior: '/src/assets/images/scene_interior_fitout_1798478774722.jpg',
  rooftop: '/src/assets/images/scene_rooftop_view_1798478775910.jpg',
  facadeDetail: '/src/assets/images/gallery_facade_detail_1798478775883.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Arka Frame Contractors Ltd',
  shortName: 'Arka Frame',
  tagline: 'Reliable and Efficient Construction Services.',
  motto: 'Committed to Excellence, Innovation and Sustainable practices.',
  ceoName: 'Francis Nduati',
  ceoRole: 'Chief Executive Officer',
  phoneDisplay: '+254 714 989 401',
  phoneHref: 'tel:+254714989401',
  email: 'arkaframecontractors@gmail.com',
  emailHref: 'mailto:arkaframecontractors@gmail.com',
  addressLines: [
    'P.O. Box 20681-00100',
    'Kivi, Milimani',
    'Nairobi, Kenya',
  ],
  locationShort: 'Milimani, Nairobi, Kenya',
} as const;

export interface CoreService {
  number: string;
  title: string;
  description: string;
  scope: string[];
}

export const CORE_SERVICES: CoreService[] = [
  {
    number: '01',
    title: 'General Building Construction',
    description:
      'End-to-end delivery of residential, commercial, and institutional buildings from excavation and substructure through structural framing and finishing.',
    scope: ['Foundations & substructure', 'Reinforced concrete frames', 'Masonry & envelope works'],
  },
  {
    number: '02',
    title: 'Civil Engineering Works',
    description:
      'Precision site grading, drainage networks, retaining structures, access roads, and municipal infrastructure engineered for long-term durability.',
    scope: ['Earthworks & grading', 'Drainage & stormwater', 'Access roads & paving'],
  },
  {
    number: '03',
    title: 'Project Management & Consultancy',
    description:
      'Disciplined planning, scheduling, contractor coordination, quality assurance, and site supervision keeping delivery on program and budget.',
    scope: ['Program scheduling', 'Site supervision', 'Quality & safety oversight'],
  },
  {
    number: '04',
    title: 'Quantity Surveying & Estimation',
    description:
      'Transparent bills of quantities, tender evaluation, interim valuations, and ongoing cost control from feasibility through final account.',
    scope: ['Bills of quantities', 'Cost planning', 'Valuations & final accounts'],
  },
  {
    number: '05',
    title: 'Interior Fit-outs & Partitions',
    description:
      'Refined spatial transformations including acoustic partitions, ceilings, joinery, flooring, and turnkey commercial or residential interiors.',
    scope: ['Glazed & gypsum partitions', 'Suspended ceilings', 'Flooring & bespoke joinery'],
  },
  {
    number: '06',
    title: 'Mechanical Works',
    description:
      'Coordinated installation and commissioning of plumbing, HVAC, water reticulation, fire suppression, and building mechanical systems.',
    scope: ['Plumbing & water systems', 'HVAC & ventilation', 'Fire protection services'],
  },
];

export type SceneVariant = 'exterior' | 'entrance' | 'interior' | 'rooftop';

export interface ScrollScene {
  id: SceneVariant;
  chapter: string;
  label: string;
  lineOne: string;
  lineTwoItalic: string;
  caption: string;
  placeholderNote: string;
  image: string;
  alt: string;
}

export const SCROLL_SCENES: ScrollScene[] = [
  {
    id: 'exterior',
    chapter: '01',
    label: 'Exterior',
    lineOne: 'Form meets',
    lineTwoItalic: 'the skyline.',
    caption: 'Primary architectural elevation, facade rhythm, and siting.',
    placeholderNote: 'Concept preview · Exterior — Replace with completed project photo',
    image: PREVIEW_IMAGES.heroFinished,
    alt: 'Contemporary completed building exterior at dusk with stone and dark steel mullions (concept preview)',
  },
  {
    id: 'entrance',
    chapter: '02',
    label: 'Entrance',
    lineOne: 'Threshold of',
    lineTwoItalic: 'quiet arrival.',
    caption: 'Approach sequence, canopy framing, and material transition.',
    placeholderNote: 'Concept preview · Entrance — Replace with completed arrival photo',
    image: PREVIEW_IMAGES.entrance,
    alt: 'Modern building entrance canopy with cedar timber soffit and stone walls (concept preview)',
  },
  {
    id: 'interior',
    chapter: '03',
    label: 'Interior',
    lineOne: 'Light shaped',
    lineTwoItalic: 'by structure.',
    caption: 'Fit-out precision, partitions, ceiling geometry, and daylight.',
    placeholderNote: 'Concept preview · Interior — Replace with completed interior photo',
    image: PREVIEW_IMAGES.interior,
    alt: 'Minimalist interior fit-out with acoustic glass partitions and timber ceiling battens (concept preview)',
  },
  {
    id: 'rooftop',
    chapter: '04',
    label: 'Rooftop View',
    lineOne: 'Elevated above',
    lineTwoItalic: 'the horizon.',
    caption: 'Upper-level terrace engineering, parapets, and sweeping outlook.',
    placeholderNote: 'Concept preview · Rooftop — Replace with completed rooftop photo',
    image: PREVIEW_IMAGES.rooftop,
    alt: 'Rooftop terrace with glass balustrade overlooking city skyline at sunset (concept preview)',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  recommendedRatio: string;
  size: 'tall' | 'wide' | 'square' | 'compact';
  offsetClass: string;
  tone: 'navy' | 'sand' | 'slate' | 'warm' | 'charcoal' | 'stone';
  drawing: 'elevation' | 'section' | 'grid' | 'interior' | 'detail' | 'plan';
  note: string;
  image: string;
  imagePosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'slot-01',
    title: 'Primary Building Elevation',
    category: 'General Construction',
    recommendedRatio: '4:5 vertical',
    size: 'tall',
    offsetClass: 'md:mt-0',
    tone: 'navy',
    drawing: 'elevation',
    note: 'Concept preview for presentation. Replace with a completed Arka Frame exterior photograph.',
    image: PREVIEW_IMAGES.heroFinished,
    imagePosition: 'object-center',
  },
  {
    id: 'slot-02',
    title: 'Structural Frame Progress',
    category: 'Site Execution',
    recommendedRatio: '16:10 landscape',
    size: 'wide',
    offsetClass: 'md:mt-16',
    tone: 'stone',
    drawing: 'grid',
    note: 'Concept preview for presentation. Replace with active Arka Frame site supervision photography.',
    image: PREVIEW_IMAGES.heroConstruction,
    imagePosition: 'object-center',
  },
  {
    id: 'slot-03',
    title: 'Interior Fit-Out & Partitioning',
    category: 'Interior Works',
    recommendedRatio: '1:1 square',
    size: 'square',
    offsetClass: 'md:-mt-8',
    tone: 'sand',
    drawing: 'interior',
    note: 'Concept preview for presentation. Replace with completed interior joinery or partition photography.',
    image: PREVIEW_IMAGES.interior,
    imagePosition: 'object-center',
  },
  {
    id: 'slot-04',
    title: 'Arrival & Canopy Works',
    category: 'Civil & Exterior',
    recommendedRatio: '4:3 landscape',
    size: 'compact',
    offsetClass: 'md:mt-12',
    tone: 'slate',
    drawing: 'plan',
    note: 'Concept preview for presentation. Replace with finished entrance, paving, or civil works documentation.',
    image: PREVIEW_IMAGES.entrance,
    imagePosition: 'object-center',
  },
  {
    id: 'slot-05',
    title: 'Facade Material Detail',
    category: 'Finishing',
    recommendedRatio: '4:5 vertical',
    size: 'tall',
    offsetClass: 'md:-mt-4',
    tone: 'warm',
    drawing: 'detail',
    note: 'Concept preview for presentation. Replace with close-up masonry, timber, concrete, or glazing craft.',
    image: PREVIEW_IMAGES.facadeDetail,
    imagePosition: 'object-center',
  },
  {
    id: 'slot-06',
    title: 'Rooftop Terrace & Outlook',
    category: 'Completed Delivery',
    recommendedRatio: '16:10 landscape',
    size: 'wide',
    offsetClass: 'md:mt-20',
    tone: 'charcoal',
    drawing: 'section',
    note: 'Concept preview for presentation. Replace with rooftop, terrace, or aerial site completion photography.',
    image: PREVIEW_IMAGES.rooftop,
    imagePosition: 'object-bottom',
  },
];

export interface MaterialTile {
  id: 'stone' | 'timber' | 'concrete' | 'glass';
  name: string;
  spec: string;
  note: string;
  textureClass: string;
}

export const MATERIALS: MaterialTile[] = [
  {
    id: 'stone',
    name: 'Stone',
    spec: 'Dressed masonry & natural cladding',
    note: 'Durable regional stone selected for retaining walls, plinths, and enduring elevations.',
    textureClass: 'texture-stone',
  },
  {
    id: 'timber',
    name: 'Timber',
    spec: 'Hardwood joinery & acoustic battens',
    note: 'Warm kiln-dried timber detailing for interior partitions, doors, ceilings, and screens.',
    textureClass: 'texture-timber',
  },
  {
    id: 'concrete',
    name: 'Concrete',
    spec: 'Structural RC frames & fair-faced finish',
    note: 'Engineered reinforced concrete foundations, slabs, cores, and exposed architectural planes.',
    textureClass: 'texture-concrete',
  },
  {
    id: 'glass',
    name: 'Glass',
    spec: 'Curtain walling & acoustic glazing',
    note: 'Slim-profile architectural glass balancing daylight depth, weather sealing, and thermal comfort.',
    textureClass: 'texture-glass',
  },
];
