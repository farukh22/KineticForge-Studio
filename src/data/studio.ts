export type AppCategory = 'utility' | 'game';

export interface StudioAppItem {
  id: string;
  name: string;
  packageId?: string;
  shortCategory: string;
  category: AppCategory;
  platform: string;
  processingMode: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  highlights: string[];
  privacyNote: string;
  playStoreUrl?: string;
  privacyPolicyUrl?: string;
  featured?: boolean;
}

export interface LegalCredential {
  id: string;
  label: string;
  value: string;
  href?: string;
  monospace?: boolean;
  copyable?: boolean;
  fullWidth?: boolean;
}

export interface PolicyExternalLink {
  label: string;
  href: string;
}

export interface PrivacyPolicySectionItem {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: PolicyExternalLink[];
}

export const STUDIO_INFO = {
  brandName: 'KineticForge Studio',
  legalEntity: 'GUJARAT CONSTRUCTION',
  unitDescriptor: 'KineticForge Studio (Registered Unit 2 under Udyam)',
  heroSubtitle: 'A Digital Software & Mobile Game Publishing Unit of Gujarat Construction',
  heroTagline:
    'Building reliable Android productivity utilities, field reporting tools, and engaging casual puzzle games for users worldwide.',
  enterpriseOverview:
    "KineticForge Studio is the dedicated software development and digital publishing division of GUJARAT CONSTRUCTION, an MSME-registered enterprise headquartered in Nadiad, Gujarat, India. Expanding from Gujarat Construction's operational foundation in real estate and infrastructure, KineticForge Studio builds lightweight, user-friendly Android applications and casual games.",
  udyamNumber: 'UDYAM-GJ-12-0009848',
  dunsNumber: '640439197',
  address: '2, Mustaq Society, Nr. Bhoja Talavadi, Nadiad, District Kheda, Gujarat – 387001, India',
  privacyAddress: '2, Mustaq Society, Nr. Bhoja Talavadi, Nadiad, District Kheda, Gujarat – 387001, India',
  supportEmail: 'contact@kineticforgestudio.in',
  supportPhone: '+91 9898195259',
  heroImage: '/src/assets/images/hero_kineticforge_studio_1796556426070.jpg',
  heroImageAlt:
    'Modern dark-slate engineering desk at KineticForge Studio with a smartphone displaying topographic grid data and drafting instruments',
} as const;

export const LEGAL_CREDENTIALS: LegalCredential[] = [
  {
    id: 'legal-entity',
    label: 'Legal Entity Name',
    value: STUDIO_INFO.legalEntity,
    copyable: true,
  },
  {
    id: 'unit-name',
    label: 'Studio / Unit Name',
    value: STUDIO_INFO.unitDescriptor,
  },
  {
    id: 'udyam-no',
    label: 'MSME (Udyam) Registration No.',
    value: STUDIO_INFO.udyamNumber,
    monospace: true,
    copyable: true,
  },
  {
    id: 'duns-no',
    label: 'D-U-N-S® Number',
    value: STUDIO_INFO.dunsNumber,
    monospace: true,
    copyable: true,
  },
  {
    id: 'registered-address',
    label: 'Registered Address',
    value: STUDIO_INFO.address,
    copyable: true,
    fullWidth: true,
  },
  {
    id: 'support-email',
    label: 'Official Business & Support Email',
    value: STUDIO_INFO.supportEmail,
    href: `mailto:${STUDIO_INFO.supportEmail}`,
    monospace: true,
    copyable: true,
  },
  {
    id: 'support-phone',
    label: 'Support Phone',
    value: STUDIO_INFO.supportPhone,
    monospace: true,
    copyable: true,
  },
];

export const STUDIO_APPS: StudioAppItem[] = [
  {
    id: 'gps-fields-area-measure',
    name: 'GPS Fields Area Measure',
    packageId: 'com.gpsfieldsareameasure.gpsareacalculator',
    shortCategory: 'Field Measurement Utility',
    category: 'utility',
    platform: 'Android',
    processingMode: 'On-Device GPS & Local Saves',
    summary:
      'GPS land area and perimeter measurement utility featuring GPS Walk Mode, polygon mapping, OpenStreetMap & Esri World Imagery layers, and PDF/PNG report export.',
    imagePath: '/src/assets/images/app_gps_fields_area_1797727004457.jpg',
    imageAlt:
      'GPS Fields Area Measure on a dark-slate Android smartphone showing a satellite farmland boundary polygon with warm amber GPS corner pins beside a steel scale ruler',
    highlights: [
      'Measure land plots, fields, and perimeters using on-device GPS Walk Mode or manual boundary pin placement on satellite and street map layers.',
      'Optional city and area search via OpenStreetMap & Nominatim, plus high-resolution Esri World Imagery map tiles.',
      'Export PDF or PNG field reports with an optional "Include GPS Location / Geo-Tag" toggle; saved plots and unit preferences remain strictly local on your device.',
    ],
    privacyNote:
      'Location access runs solely on-device to center the map, record GPS Walk Mode points, and optionally stamp coordinates onto exported PDF/PNG reports (toggleable anytime via "Include GPS Location / Geo-Tag"). Saved plots are stored locally and never uploaded to KineticForge Studio servers. Uses Google AdMob (banner, interstitial, optional rewarded ads). Estimates are for planning purposes and not a substitute for certified legal land surveys.',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.gpsfieldsareameasure.gpsareacalculator',
    privacyPolicyUrl: '/privacy-gps-fields-area-measure.html',
    featured: true,
  },
  {
    id: 'scientific-calculator-991',
    name: 'Scientific Calculator 991',
    packageId: 'com.kineticforgestudio.scientificcalculator',
    shortCategory: 'Scientific Calculator',
    category: 'utility',
    platform: 'Android',
    processingMode: '100% Offline Math Engine',
    summary:
      'Offline scientific calculator featuring S⇔D fractions, EQN equation solver, function graphing, BASE-N conversions, unit converter, and True Night OLED mode.',
    imagePath: '/src/assets/images/app_scientific_calc_991_1797337504520.jpg',
    imageAlt:
      'Scientific Calculator 991 on a dark-slate Android smartphone displaying a True Night OLED parabolic graph alongside an engineering ruler',
    highlights: [
      '100% offline scientific math engine with natural S⇔D fraction toggles, EQN linear/polynomial equation solver, and engineering notation.',
      'Interactive 2D function graphing, BASE-N programmer calculations (DEC, HEX, BIN, OCT), and comprehensive unit converter.',
      'True Night OLED dark display engineered for low-glare study and lab sessions, with calculation history and preferences stored locally via Android SharedPreferences.',
    ],
    privacyNote:
      'Calculation history and settings are stored strictly locally via Android SharedPreferences with no user account required. Uses Google AdMob banner ads with regional consent managed via Google UMP (Settings → Ad Privacy Settings).',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.kineticforgestudio.scientificcalculator',
    privacyPolicyUrl: '/privacy-calculator-991.html',
    featured: true,
  },
  {
    id: 'geotag-pro',
    name: 'GeoTag Pro: GPS Map Camera',
    shortCategory: 'Field Reporting Utility',
    category: 'utility',
    platform: 'Android',
    processingMode: 'On-Device Stamping & Export',
    summary:
      'Field-reporting and GPS photo-stamping utility with customizable industry templates and instant PDF export.',
    imagePath: '/src/assets/images/app_geotag_pro_1796556426993.jpg',
    imageAlt:
      'GeoTag Pro field reporting smartphone over architectural blueprints and topographic contour coordinates',
    highlights: [
      'Automatic latitude, longitude, elevation, and timestamp overlays embedded directly onto site photographs.',
      'Customizable templates tailored for construction inspections, civil engineering logs, real estate verification, and site audits.',
      'One-tap multi-photo PDF field report generation performed locally on your Android device.',
    ],
    privacyNote:
      'Photos, GPS coordinates, and exported PDF reports are processed and stored locally on the user device unless explicitly shared by the user.',
    featured: true,
  },
  {
    id: 'photo-puzzle',
    name: 'Photo Puzzle',
    shortCategory: 'Casual Puzzle Game',
    category: 'game',
    platform: 'Android',
    processingMode: 'Offline Play Ready',
    summary:
      'Engaging 200-level picture and tile-merging jigsaw puzzle game with multiple difficulty modes.',
    imagePath: '/src/assets/images/app_photo_puzzle_1796556427889.jpg',
    imageAlt:
      'Photo Puzzle precision interlocking slate, indigo, and brass mosaic puzzle tiles',
    highlights: [
      '200 handcrafted progression levels combining classic picture assembly with tactile tile-merging mechanics.',
      'Multiple grid dimensions and difficulty modes suited for quick breaks or extended focus sessions.',
      'Local progress saving so players can resume puzzles anytime without requiring an account.',
    ],
    privacyNote:
      'Game progress and puzzle states are saved locally on the device. Ad-supported editions integrate Google AdMob and Google Play Services.',
  },
  {
    id: 'pdf-tools',
    name: 'PDF-Tools: All-in-One Utility',
    shortCategory: 'Document Utility',
    category: 'utility',
    platform: 'Android',
    processingMode: 'Offline-First Processing',
    summary:
      'Lightweight offline-first Android document toolkit for PDF merging, splitting, compression, and OCR.',
    imagePath: '/src/assets/images/app_pdf_tools_1796556429707.jpg',
    imageAlt:
      'PDF-Tools architectural document folios and translucent layers with an optical amber scan beam',
    highlights: [
      'Merge multiple PDFs, extract specific page ranges, and reorder pages with zero cloud upload wait times.',
      'Smart file compression designed to keep drawings, invoices, and reports shareable over mobile networks.',
      'Built-in optical character recognition (OCR) to extract selectable text directly on-device.',
    ],
    privacyNote:
      'Document operations—including merging, splitting, compression, and OCR—run locally on the user device so sensitive files stay under user control.',
  },
  {
    id: 'novacalc-pro',
    name: 'NovaCalc Pro',
    shortCategory: 'Scientific Calculator',
    category: 'utility',
    platform: 'Android',
    processingMode: 'Instant Local Engine',
    summary:
      'Precision scientific calculator designed for students, engineers, and everyday calculations.',
    imagePath: '/src/assets/images/app_novacalc_pro_1796556429610.jpg',
    imageAlt:
      'NovaCalc Pro precision anodized dark-slate scientific calculator keypad with warm amber enter key and drafting compass',
    highlights: [
      'Full trigonometric, logarithmic, exponential, fraction, and engineering-notation functions.',
      'Clear expression history tape with tabular alignment for verifying multi-step equations.',
      'Distraction-free layout engineered for fast one-handed entry in classrooms, offices, and job sites.',
    ],
    privacyNote:
      'Calculations and expression history remain strictly local on the device with no account sign-in required.',
  },
  {
    id: 'tug-dice',
    name: 'Tug Dice',
    shortCategory: 'Casual Tabletop Game',
    category: 'game',
    platform: 'Android',
    processingMode: 'Fast-Paced Sessions',
    summary: 'Fast-paced casual multiplayer and tabletop dice game.',
    imagePath: '/src/assets/images/app_tug_dice_1796556430859.jpg',
    imageAlt:
      'Tug Dice matte obsidian and electric indigo precision dice with warm amber pips on a dark slate tabletop board',
    highlights: [
      'Quick, intuitive tug-of-war dice rounds built for solo practice or pass-and-play sessions with friends.',
      'Balanced risk-reward rolling mechanics with clean tabletop visual feedback and crisp score tracking.',
      'Compact Android footprint optimized for smooth frame rates across entry-level and flagship devices.',
    ],
    privacyNote:
      'Match states and local scores are maintained on-device. Free releases may utilize Google AdMob and Google Play Services for ads and stability diagnostics.',
  },
];

export const PRIVACY_POLICY = {
  title: 'Privacy Policy — KineticForge Studio (Gujarat Construction)',
  effectiveDate: 'December 19, 2026',
  intro:
    'This Privacy Policy describes how KineticForge Studio, the software development and mobile game publishing unit of GUJARAT CONSTRUCTION, handles information across our official website and Android applications—including GPS Fields Area Measure (com.gpsfieldsareameasure.gpsareacalculator), Scientific Calculator 991 (com.kineticforgestudio.scientificcalculator), GeoTag Pro, Photo Puzzle, PDF-Tools, NovaCalc Pro, and Tug Dice.',
  sections: [
    {
      id: 'data-collection',
      number: '01.',
      title: 'Data Collection & Local Processing',
      paragraphs: [
        'KineticForge Studio builds utility applications and casual mobile games with a local-first architecture. KineticForge Studio and GUJARAT CONSTRUCTION do not directly collect, sell, or store personal data on proprietary servers, and no user account or sign-in is required to use our apps.',
        'For GPS Fields Area Measure (com.gpsfieldsareameasure.gpsareacalculator), precise and approximate location access is requested solely on-device to center the map, record boundary points during GPS Walk Mode, and optionally include coordinates and area names in exported PDF or PNG reports (which users can disable anytime via the in-app "Include GPS Location / Geo-Tag" toggle). Saved land plots and unit preferences are stored strictly locally on your device and are never uploaded to KineticForge Studio servers.',
        'For Scientific Calculator 991 (com.kineticforgestudio.scientificcalculator), the mathematical calculation engine runs 100% offline. Calculation history, angle/display preferences, and app settings are stored strictly locally on your device using Android SharedPreferences and are never transmitted to KineticForge Studio.',
        'Across our broader portfolio—including GPS-stamped field photos, merged PDF documents, and casual puzzle game progress—user files and app states are processed and kept locally on your Android device whenever possible, remaining under your control until you choose to export, share, or delete them.',
      ],
    },
    {
      id: 'map-tiles-and-search',
      number: '02.',
      title: 'Map Tiles, Area Search & Accuracy Notice',
      paragraphs: [
        'In GPS Fields Area Measure (com.gpsfieldsareameasure.gpsareacalculator), map rendering and optional city or area search connect directly to third-party mapping services: OpenStreetMap & Nominatim for street map tiles and geocoding search, and Esri World Imagery for satellite map tiles.',
        'Accuracy Notice: GPS area and perimeter calculations generated by GPS Fields Area Measure are estimates intended for planning and reference purposes only, and are not a substitute for certified legal land surveys performed by licensed professionals.',
      ],
      links: [
        {
          label: 'OpenStreetMap & Nominatim Privacy Policy',
          href: 'https://wiki.osmfoundation.org/wiki/Privacy_Policy',
        },
        {
          label: 'Esri Privacy Overview (Esri World Imagery)',
          href: 'https://www.esri.com/en-us/privacy/overview',
        },
      ],
    },
    {
      id: 'third-party-services',
      number: '03.',
      title: 'Third-Party Services & Ads',
      paragraphs: [
        'To keep our free Android utilities and casual games accessible worldwide, apps including Scientific Calculator 991 (banner ads) and GPS Fields Area Measure (banner, interstitial, and optional rewarded ads) integrate third-party advertising through Google AdMob (Google Mobile Ads SDK) as well as standard Google Play Services.',
        'When displaying ads or maintaining app stability, Google AdMob and Google Mobile Ads SDK may automatically collect and share limited technical data—encrypted in transit—for advertising, analytics, and fraud prevention purposes:',
      ],
      bullets: [
        'Device or other IDs (such as the Google Advertising ID / AAID), which you can reset or limit in your Android device settings.',
        'Approximate location derived from your IP address for regional ad delivery and compliance.',
        'App interactions (such as ad impressions, clicks, and basic interaction events) used to measure ad delivery and prevent invalid traffic.',
        'Crash logs and diagnostics (performance data and error reports) used strictly to maintain app stability and resolve software defects.',
      ],
      links: [
        {
          label: 'Google Privacy Policy',
          href: 'https://policies.google.com/privacy',
        },
        {
          label: 'How Google uses information from partner sites and apps',
          href: 'https://policies.google.com/technologies/partner-sites',
        },
      ],
    },
    {
      id: 'regional-consent',
      number: '04.',
      title: 'Regional Privacy Consent (Google UMP)',
      paragraphs: [
        'For users in the European Economic Area (EEA), the United Kingdom (UK), and applicable US states, Scientific Calculator 991 and compatible ad-supported KineticForge Studio apps use Google’s User Messaging Platform (UMP) SDK to request and respect your regional privacy and advertising consent choices before loading personalized ads.',
        'You can review, update, or withdraw your advertising consent preferences at any time directly inside Scientific Calculator 991 by navigating to Settings → Ad Privacy Settings.',
      ],
    },
    {
      id: 'childrens-privacy',
      number: '05.',
      title: "Children's Privacy",
      paragraphs: [
        'GPS Fields Area Measure (com.gpsfieldsareameasure.gpsareacalculator), Scientific Calculator 991 (com.kineticforgestudio.scientificcalculator), and our other applications are general-audience utilities and casual games unless explicitly designated otherwise on Google Play. Our apps are not directed to children under the age of 13, and KineticForge Studio / GUJARAT CONSTRUCTION do not knowingly collect personally identifiable information from children under 13.',
        'If you are a parent or legal guardian and believe that a child under 13 has provided personal information through our support channels or services, please contact us using the details below so we can promptly review and remove the information.',
      ],
    },
    {
      id: 'contact-details',
      number: '06.',
      title: 'Contact Details & Policy Updates',
      paragraphs: [
        'We may update this Privacy Policy periodically to reflect new Android releases, SDK updates, or regulatory changes. Any updates take effect when posted on this page and on our standalone app policy pages.',
        'For privacy inquiries, data questions, Google Play verification correspondence, or technical support, please contact our registered office:',
      ],
    },
  ] as PrivacyPolicySectionItem[],
};
