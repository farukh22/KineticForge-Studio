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
  fullDescription?: string;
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
  developerPlayStoreUrl: 'https://play.google.com/store/apps/developer?id=KineticForge+Studio',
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
    id: 'geotag-pro',
    name: 'GeoTag Pro: GPS Map Camera',
    packageId: 'com.geotagpro.gpsmapcamera',
    shortCategory: 'Productivity & Tools · Productivity',
    category: 'utility',
    platform: 'Android',
    processingMode: 'On-Device Stamping & PDF Export',
    summary:
      'Field-reporting and GPS photo-stamping utility with customizable industry templates, custom company watermarks, and instant PDF export.',
    fullDescription:
      'GeoTag Pro: GPS Map Camera is an Android field-reporting and GPS photo-stamping utility built for site engineers, auditors, and field teams. Capture verifiable site photographs stamped with live GPS coordinates, street addresses, and timestamps, apply customizable industry templates and company watermarks, and generate batch PDF inspection reports directly on your device.',
    imagePath: '/src/assets/images/app_geotag_pro_1796556426993.jpg',
    imageAlt:
      'GeoTag Pro field reporting smartphone over architectural blueprints and topographic contour coordinates',
    highlights: [
      'GPS coordinates, address & date stamping embedded cleanly onto every field photograph.',
      'Customizable Construction, Solar, Land Survey, and Bank Audit industry templates.',
      'Custom company watermarks and one-tap batch PDF field report generation and sharing.',
    ],
    privacyNote:
      'Photos, GPS coordinates, and exported PDF reports are processed and stored locally on the user device unless explicitly shared by the user.',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.geotagpro.gpsmapcamera',
    featured: true,
  },
  {
    id: 'scientific-calculator-991',
    name: 'Scientific Calculator 991',
    packageId: 'com.kineticforgestudio.scientificcalculator',
    shortCategory: 'Productivity & Tools · Productivity',
    category: 'utility',
    platform: 'Android',
    processingMode: '100% Offline Math Engine',
    summary:
      'Precise 100% offline scientific, graphing, and equation calculator for math, science, fractions, and unit conversions.',
    fullDescription:
      'Scientific Calculator 991 delivers a 100% offline scientific, graphing, and equation-solving workspace for students, engineers, and everyday calculations. Switch effortlessly between exact fractions and decimals with Natural Textbook Display, solve linear and polynomial equations, plot functions interactively, and work in Base-N programmer mode with 40+ built-in scientific constants.',
    imagePath: '/src/assets/images/app_scientific_calc_991_1797337504520.jpg',
    imageAlt:
      'Scientific Calculator 991 on a dark-slate Android smartphone displaying a True Night OLED parabolic graph alongside an engineering ruler',
    highlights: [
      'Natural Textbook Display supporting fractions, roots, integrals, and symbolic expressions.',
      'Equation Solver, interactive 2D function graphing, and Base-N programmer mode.',
      'Unit converter with 40+ scientific constants and an eye-friendly dark mode.',
    ],
    privacyNote:
      'Calculation history and settings are stored strictly locally via Android SharedPreferences with no user account required. Uses Google AdMob banner ads with regional consent managed via Google UMP (Settings → Ad Privacy Settings).',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.kineticforgestudio.scientificcalculator',
    privacyPolicyUrl: '/privacy-calculator-991.html',
  },
  {
    id: 'gps-fields-area-measure',
    name: 'GPS Fields Area Measure',
    packageId: 'com.gpsfieldsareameasure.gpsareacalculator',
    shortCategory: 'Productivity & Tools · Tools',
    category: 'utility',
    platform: 'Android',
    processingMode: 'On-Device GPS & Satellite Maps',
    summary:
      'Measure land, plots, and fields accurately using GPS coordinates and satellite maps.',
    fullDescription:
      'GPS Fields Area Measure helps farmers, surveyors, real estate professionals, and landowners measure land plots, fields, and boundaries using GPS coordinates and high-resolution satellite maps. Track point-to-point perimeters on site, convert seamlessly between Acre, Hectare, Sq Ft, and Guntha, and export CAD-style or geotagged PDF reports.',
    imagePath: '/src/assets/images/app_gps_fields_area_1797727004457.jpg',
    imageAlt:
      'GPS Fields Area Measure on a dark-slate Android smartphone showing a satellite farmland boundary polygon with warm amber GPS corner pins beside a steel scale ruler',
    highlights: [
      'Multi-unit area conversion supporting Acre, Hectare, Sq Ft, Guntha, and more.',
      'CAD-style and geotagged PDF exports with saved plot records stored locally on-device.',
      'Accurate point-to-point perimeter tracking via GPS Walk Mode or manual boundary pins.',
    ],
    privacyNote:
      'Location access runs solely on-device to center the map, record GPS Walk Mode points, and optionally stamp coordinates onto exported PDF/PNG reports (toggleable anytime via "Include GPS Location / Geo-Tag"). Saved plots are stored locally and never uploaded to KineticForge Studio servers. Uses Google AdMob (banner, interstitial, optional rewarded ads). Estimates are for planning purposes and not a substitute for certified legal land surveys.',
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.gpsfieldsareameasure.gpsareacalculator',
    privacyPolicyUrl: '/privacy-gps-fields-area-measure.html',
  },
  {
    id: 'tug-dice',
    name: 'Tug Dice: 2 Player Board Game',
    packageId: 'com.tugdice.dicegame',
    shortCategory: 'Games · Board',
    category: 'game',
    platform: 'Android',
    processingMode: 'Real-Time Online Multiplayer',
    summary:
      'Fast-paced 2-player tug-of-war dice board game with real-time online multiplayer.',
    fullDescription:
      'Tug Dice: 2 Player Board Game turns every roll into a head-to-head tug-of-war across tactical dice lanes. Challenge friends instantly via invite links, choose between 5, 6, or 8-box board sizes, and compete in quick real-time online multiplayer matches built for crisp, responsive tabletop play.',
    imagePath: '/src/assets/images/app_tug_dice_1796556430859.jpg',
    imageAlt:
      'Tug Dice matte obsidian and electric indigo precision dice with warm amber pips on a dark slate tabletop board',
    highlights: [
      'Play with friends anytime via instant invite links in real-time online multiplayer.',
      'Multiple board sizes (5, 6, and 8 boxes) for varied match pacing and strategy.',
      'Quick, intuitive tug-of-war dice matches designed for fast two-player sessions.',
    ],
    privacyNote:
      'Match states and local preferences are maintained efficiently with no mandatory personal profile. Free releases may utilize Google AdMob and Google Play Services for ads and stability diagnostics.',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.tugdice.dicegame',
  },
  {
    id: 'photo-puzzle',
    name: 'Photo & Picture Jigsaw Puzzle',
    packageId: 'com.aistudio.photopuzzle',
    shortCategory: 'Games · Puzzle',
    category: 'game',
    platform: 'Android',
    processingMode: 'Offline Play Ready',
    summary:
      'Relaxing jigsaw and tile-merge puzzle game using built-in HD pictures or your own photos.',
    fullDescription:
      'Photo & Picture Jigsaw Puzzle combines classic jigsaw assembly with smooth tile-merge mechanics in a calm, distraction-free Android puzzle experience. Play offline using curated built-in HD picture packs or turn your own favorite gallery photos into custom puzzles across multiple difficulty levels.',
    imagePath: '/src/assets/images/app_photo_puzzle_1796556427889.jpg',
    imageAlt:
      'Photo & Picture Jigsaw Puzzle precision interlocking slate, indigo, and brass mosaic puzzle tiles',
    highlights: [
      'Smooth, tactile tile-merge mechanics with crisp snapping feedback.',
      'Multiple difficulty levels tailored for relaxing breaks or deeper concentration.',
      'Create custom photo puzzles from your own device gallery with full offline play ready.',
    ],
    privacyNote:
      'Custom photos, puzzle progress, and game states are processed and saved locally on your device. Ad-supported editions integrate Google AdMob and Google Play Services.',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.aistudio.photopuzzle',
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
