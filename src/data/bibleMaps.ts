import type {
  BibleMapEra,
  BibleMapEraId,
  MapLocation,
  MapRegion,
  MapRoute,
  VerseReference,
} from '../../shared/types';

// ============================================================================
// Extended Cartographic Types (100% compatible with shared/types.ts)
// ============================================================================

export interface AtlasLocation extends MapLocation {
  /** Per-era SVG coordinates (0..1000, 0..680) when a site appears on multiple maps */
  eraCoords?: Partial<Record<BibleMapEraId, [number, number]>>;
  /** Optional English text search / verse-scan aliases */
  aliasesEn?: string[];
  /** Optional Korean text search / verse-scan aliases */
  aliasesKo?: string[];
  /** Require case-sensitive word-boundary matching for short English names like Ur, Dan */
  caseSensitiveEn?: boolean;
  /** Optional label offset override [dx, dy] on specific eras to prevent overlaps */
  labelOffset?: Partial<Record<BibleMapEraId, [number, number]>>;
  /** Marker importance tier for visual hierarchy */
  tier?: 'major' | 'standard' | 'minor';
}

export interface CartographicWaterBody {
  id: string;
  path: string;
  labelEn?: string;
  labelKo?: string;
  labelX?: number;
  labelY?: number;
  labelRotate?: number;
  isLake?: boolean;
}

export interface CartographicRiver {
  id: string;
  path: string;
  labelEn?: string;
  labelKo?: string;
  labelX?: number;
  labelY?: number;
  labelRotate?: number;
  strokeWidth?: number;
}

export interface CartographicMountain {
  x: number;
  y: number;
  scale?: number;
}

export interface CartographicTerrainLabel {
  en: string;
  ko: string;
  x: number;
  y: number;
  size?: number;
  rotate?: number;
}

export interface CartographicArchitecture {
  id: string;
  kind: 'wall' | 'building' | 'valley' | 'pool' | 'road';
  path: string;
  labelEn?: string;
  labelKo?: string;
  labelX?: number;
  labelY?: number;
  labelRotate?: number;
}

export interface EraCartography {
  eraId: BibleMapEraId;
  /** Background base: 'sea' means sea fills canvas and landPaths sit atop; 'land' means parchment fills canvas and waterBodies sit atop */
  baseFill: 'sea' | 'land';
  landPaths: string[];
  reliefPaths?: string[];
  waterBodies: CartographicWaterBody[];
  rivers: CartographicRiver[];
  mountains: CartographicMountain[];
  terrainLabels: CartographicTerrainLabel[];
  architecture?: CartographicArchitecture[];
  compassPos: [number, number];
  scaleBar: {
    x: number;
    y: number;
    width: number;
    milesLabel: string;
    kmLabel: string;
  };
}

export interface ChapterMapMatch {
  era: BibleMapEra;
  locations: AtlasLocation[];
  matchedLocationIds: string[];
  detectedFromTextIds: string[];
  curatedIds: string[];
}

// Helper for concise verse reference creation
function ref(
  bookId: number,
  chapter: number,
  verse: number,
  labelEn: string,
  labelKo: string,
  endVerse?: number
): VerseReference {
  return { bookId, chapter, verse, endVerse, label: labelEn, labelEn, labelKo };
}

// ============================================================================
// 1. EIGHT BIBLICAL ERA MAPS (4 OT + 4 NT)
// ============================================================================

export const BIBLE_MAP_ERAS: BibleMapEra[] = [
  {
    id: 'patriarchs',
    name: 'World of the Patriarchs',
    nameKo: '족장 시대의 세계',
    subtitle: 'Abraham, Isaac & Jacob across the Fertile Crescent',
    subtitleKo: '비옥한 초승달 지대를 누빈 아브라함·이삭·야곱의 여정',
    period: 'c. 2100 – 1800 BC',
    periodKo: '약 BC 2100 – 1800년',
    testament: 'OT',
    description:
      'Trace the covenant call of Abraham from Ur of the Chaldeans through Haran into the Promised Land of Canaan, down to Egypt, and across the ancestral altars of Shechem, Bethel, Hebron, and Beersheba.',
    descriptionKo:
      '갈대아 우르에서 하란을 거쳐 약속의 땅 가나안과 애굽으로 이어진 아브라함의 부르심, 그리고 세겜·베델·헤브론·브엘세바에 세워진 언약의 제단을 따라갑니다.',
    viewBox: [0, 0, 1000, 680],
    bookIds: [1, 18],
  },
  {
    id: 'exodus',
    name: 'The Exodus & Wilderness Wanderings',
    nameKo: '출애굽과 광야 여정',
    subtitle: 'From Bondage in Egypt to Sinai and the Threshold of Canaan',
    subtitleKo: '애굽의 종살이에서 시내산과 가나안 문턱까지',
    period: 'c. 1446 – 1406 BC',
    periodKo: '약 BC 1446 – 1406년',
    testament: 'OT',
    description:
      'Follow Israel’s deliverance from Goshen through the waters of the Red Sea (Yam Suph), the giving of the Law at Mount Sinai, forty years around Kadesh Barnea, and Moses’ final vista from Mount Nebo.',
    descriptionKo:
      '고센 땅을 떠나 홍해를 건너고 시내산에서 율법을 받은 이스라엘 백성이 가데스 바네아 광야 40년을 지나 느보산에서 약속의 땅을 바라보기까지의 여정입니다.',
    viewBox: [0, 0, 1000, 680],
    bookIds: [2, 3, 4, 5],
  },
  {
    id: 'tribes-kingdom',
    name: 'Twelve Tribes & United Kingdom',
    nameKo: '이스라엘 열두 지파와 통일 왕국',
    subtitle: 'Conquest of Canaan, the Judges, and the Reigns of David & Solomon',
    subtitleKo: '가나안 정복, 사사 시대, 다윗과 솔로몬의 통일 왕국',
    period: 'c. 1406 – 930 BC',
    periodKo: '약 BC 1406 – 930년',
    testament: 'OT',
    description:
      'Explore the territorial allotments of the Twelve Tribes of Israel from Dan to Beersheba, the sanctuary at Shiloh, the decisive valleys of Megiddo and Jezreel, and David’s royal capital at Jerusalem.',
    descriptionKo:
      '단에서 브엘세바까지 분배된 열두 지파의 기업과 실로의 성막, 므깃도와 이스르엘 평야, 그리고 다윗과 솔로몬이 세운 예루살렘 도성을 한눈에 살펴봅니다.',
    viewBox: [0, 0, 1000, 680],
    bookIds: [6, 7, 8, 9, 10, 11, 13, 14, 19, 20, 21, 22],
  },
  {
    id: 'divided-exile',
    name: 'Divided Kingdom & Exile',
    nameKo: '분열 왕국과 포로 시대',
    subtitle: 'Israel, Judah, the Assyrian & Babylonian Captivities, and Return',
    subtitleKo: '북이스라엘과 남유다, 앗수르·바벨론 포로와 귀환',
    period: 'c. 930 – 430 BC',
    periodKo: '약 BC 930 – 430년',
    testament: 'OT',
    description:
      'Witness the geopolitical crossroads of Israel and Judah caught between Assyria, Babylon, and Persia—from Samaria’s fall to Nineveh, Judah’s exile by the rivers of Babylon, and the return from Susa.',
    descriptionKo:
      '앗수르·바벨론·바사 제국 사이에서 겪은 북이스라엘과 남유다의 분열, 니느웨와 바벨론 그발 강가의 포로 생활, 그리고 수산에서 예루살렘으로의 귀환을 조망합니다.',
    viewBox: [0, 0, 1000, 680],
    bookIds: [12, 15, 16, 17, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39],
  },
  {
    id: 'jesus-ministry',
    name: 'Life & Ministry of Jesus',
    nameKo: '예수님의 생애와 사역',
    subtitle: 'From Bethlehem & Nazareth through Galilee, Samaria, and Judea',
    subtitleKo: '베들레헴과 나사렛에서 갈릴리·사마리아·유다까지',
    period: 'c. 4 BC – AD 33',
    periodKo: '약 BC 4 – AD 33년',
    testament: 'NT',
    description:
      'Walk the hills of Galilee and the shores of Capernaum where Jesus called His disciples, preached the Sermon on the Mount, crossed Samaria at Sychar, and set His face toward Jerusalem.',
    descriptionKo:
      '베들레헴 탄생과 나사렛 성장, 갈릴리 바다와 가버나움 중심의 천국 복음과 이적, 사마리아 수가성 만남, 그리고 여리고와 베다니를 거쳐 예루살렘으로 향하신 발자취입니다.',
    viewBox: [0, 0, 1000, 680],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'jerusalem-nt',
    name: '1st-Century Jerusalem',
    nameKo: '1세기 예루살렘 도성',
    subtitle: 'Herod’s Temple, Passion Week Sites, Gates & Surrounding Valleys',
    subtitleKo: '헤롯 성전, 고난 주간 유적, 성문과 기드론·힌놈 골짜기',
    period: 'c. AD 30 – 70',
    periodKo: '약 AD 30 – 70년',
    testament: 'NT',
    description:
      'Step inside the walls of 1st-century Jerusalem: Herod’s gleaming Temple Mount, the Pools of Bethesda and Siloam, the Upper Room, Gethsemane on the Mount of Olives, the Antonia Fortress, and Golgotha.',
    descriptionKo:
      '예수님 당시 예루살렘의 성벽과 헤롯 성전, 베데스다와 실로암 못, 마가의 다락방, 감람산 겟세마네 동산, 안토니아 요새와 골고다 언덕을 세밀하게 탐험합니다.',
    viewBox: [0, 0, 1000, 680],
    bookIds: [40, 41, 42, 43, 44, 58],
  },
  {
    id: 'paul-journeys',
    name: 'Paul’s Missionary Journeys',
    nameKo: '사도 바울의 선교 여행',
    subtitle: 'Three Apostolic Expeditions & the Voyage to Rome across the Mediterranean',
    subtitleKo: '1·2·3차 전도 여행과 로마 압송 항해',
    period: 'c. AD 46 – 62',
    periodKo: '약 AD 46 – 62년',
    testament: 'NT',
    description:
      'Toggle each of the Apostle Paul’s four epic journeys from Antioch through Cyprus, Galatia, Ephesus, Philippi, Thessalonica, Athens, and Corinth—culminating in shipwreck at Malta and witness in Rome.',
    descriptionKo:
      '수리아 안디옥에서 출발해 구브로·갈라디아·에베소·빌립보·데살로니가·아덴·고린도를 거쳐 멜리데 난파와 로마에 이른 사도 바울의 네 차례 여정을 경로별로 살펴봅니다.',
    viewBox: [0, 0, 1000, 680],
    bookIds: [44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 59, 60, 61, 62, 63, 64, 65],
  },
  {
    id: 'seven-churches',
    name: 'Seven Churches of Revelation',
    nameKo: '요한계시록의 일곱 교회',
    subtitle: 'Patmos & the Roman Postal Circuit of Asia Minor',
    subtitleKo: '밧모 섬과 소아시아 로마 우편로를 따라 세워진 일곱 교회',
    period: 'c. AD 95',
    periodKo: '약 AD 95년',
    testament: 'NT',
    description:
      'From John’s exile on the rocky island of Patmos, trace the circular Roman postal road linking Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, and Laodicea in the province of Asia.',
    descriptionKo:
      '사도 요한이 유배된 밧모 섬에서 시작해 소아시아 로마 우편 순환로를 따라 에베소·서머나·버가모·두아디라·사데·빌라델비아·라오디게아 일곱 교회에 보낸 편지의 현장을 살핍니다.',
    viewBox: [0, 0, 1000, 680],
    bookIds: [66, 49, 51, 57],
  },
];

// ============================================================================
// 2. CARTOGRAPHIC BASE LAYERS FOR ALL 8 ERAS (1000 x 680 coordinate space)
// ============================================================================

export const ERA_CARTOGRAPHY: Record<BibleMapEraId, EraCartography> = {
  // --------------------------------------------------------------------------
  // 1. PATRIARCHS: Mediterranean (left) to Mesopotamia / Persian Gulf (right)
  // --------------------------------------------------------------------------
  patriarchs: {
    eraId: 'patriarchs',
    baseFill: 'land',
    landPaths: [
      // Outer subtle parchment margin framing
      'M 0,0 L 1000,0 L 1000,680 L 0,680 Z',
    ],
    reliefPaths: [
      // Fertile Crescent subtle verdant arc from Egypt through Canaan & Syria to Mesopotamia
      'M 120,545 Q 190,460 285,435 Q 340,360 390,260 Q 470,170 610,195 Q 740,255 835,410 Q 860,465 815,495 Q 725,445 640,320 Q 540,245 450,285 Q 385,375 330,480 Q 250,535 170,570 Z',
    ],
    waterBodies: [
      {
        id: 'med-pat',
        path: 'M 0,0 L 395,0 C 375,45 365,90 368,140 C 350,180 342,225 335,280 C 325,340 315,395 292,445 C 265,480 220,492 175,482 C 130,470 75,468 0,480 Z',
        labelEn: 'Mediterranean Sea',
        labelKo: '지중해 (대해)',
        labelX: 148,
        labelY: 255,
      },
      {
        id: 'cyprus-mask', // Cyprus rendered as landmass below — actually let's carve Cyprus via landPaths or draw sea first!
        path: 'M 0,0',
      },
      {
        id: 'redsea-pat',
        path: 'M 218,548 L 245,575 L 270,680 L 232,680 L 204,598 Z M 266,558 L 282,588 L 274,680 L 258,680 L 256,592 Z',
        labelEn: 'Red Sea',
        labelKo: '홍해',
        labelX: 222,
        labelY: 642,
        labelRotate: 64,
      },
      {
        id: 'deadsea-pat',
        path: 'M 353,420 C 359,422 361,445 358,465 C 354,472 346,470 345,455 C 344,438 347,422 353,420 Z',
        isLake: true,
      },
      {
        id: 'galilee-pat',
        path: 'M 356,348 C 362,350 362,362 356,367 C 351,364 351,352 356,348 Z',
        isLake: true,
      },
      {
        id: 'persian-gulf-pat',
        path: 'M 865,488 C 905,500 955,535 1000,565 L 1000,680 L 845,680 C 835,620 840,550 865,488 Z',
        labelEn: 'Persian Gulf',
        labelKo: '페르시아만',
        labelX: 922,
        labelY: 608,
      },
    ],
    rivers: [
      {
        id: 'nile-pat',
        path: 'M 145,680 C 148,630 155,585 158,540 C 155,515 135,495 118,476 M 158,540 C 165,515 178,495 190,485',
        labelEn: 'Nile R.',
        labelKo: '나일강',
        labelX: 118,
        labelY: 608,
        strokeWidth: 2.8,
      },
      {
        id: 'jordan-pat',
        path: 'M 358,325 C 357,338 356,346 356,356 C 355,378 354,398 353,422',
        strokeWidth: 2,
      },
      {
        id: 'euphrates-pat',
        path: 'M 475,85 C 460,130 468,175 505,212 C 555,258 635,305 705,365 C 765,412 825,455 872,495',
        labelEn: 'Euphrates River',
        labelKo: '유브라데 강',
        labelX: 605,
        labelY: 325,
        labelRotate: 32,
        strokeWidth: 2.6,
      },
      {
        id: 'tigris-pat',
        path: 'M 580,82 C 625,135 675,185 725,248 C 770,308 810,378 855,442 C 865,465 872,482 878,496',
        labelEn: 'Tigris River',
        labelKo: '티그리스 강',
        labelX: 765,
        labelY: 268,
        labelRotate: 48,
        strokeWidth: 2.5,
      },
    ],
    mountains: [
      { x: 425, y: 112, scale: 1.1 },
      { x: 465, y: 100, scale: 1.2 },
      { x: 515, y: 106, scale: 1.1 },
      { x: 560, y: 112, scale: 1.0 },
      { x: 645, y: 118, scale: 1.2 },
      { x: 705, y: 145, scale: 1.25 },
      { x: 765, y: 185, scale: 1.3 },
      { x: 825, y: 240, scale: 1.3 },
      { x: 880, y: 310, scale: 1.25 },
      { x: 925, y: 375, scale: 1.2 },
      { x: 375, y: 285, scale: 0.9 },
      { x: 382, y: 312, scale: 0.95 },
    ],
    terrainLabels: [
      { en: 'ANATOLIA', ko: '소아시아', x: 485, y: 62, size: 12 },
      { en: 'MESOPOTAMIA', ko: '메소포타미아', x: 668, y: 245, size: 13, rotate: 28 },
      { en: 'SYRIAN DESERT', ko: '시리아 사막', x: 525, y: 405, size: 12 },
      { en: 'CANAAN', ko: '가나안', x: 328, y: 392, size: 11, rotate: -78 },
      { en: 'EGYPT', ko: '애굽', x: 96, y: 552, size: 13 },
      { en: 'ARABIA', ko: '아라비아', x: 605, y: 585, size: 14 },
      { en: 'SHINAR', ko: '시날 평지', x: 745, y: 465, size: 11 },
    ],
    compassPos: [82, 112],
    scaleBar: { x: 52, y: 635, width: 130, milesLabel: '300 mi', kmLabel: '480 km' },
  },

  // --------------------------------------------------------------------------
  // 2. EXODUS: Nile Delta & Goshen (left) -> Sinai Peninsula -> Canaan / Moab (top-right)
  // --------------------------------------------------------------------------
  exodus: {
    eraId: 'exodus',
    baseFill: 'land',
    landPaths: ['M 0,0 L 1000,0 L 1000,680 L 0,680 Z'],
    reliefPaths: [
      // Sinai Peninsula desert highland triangle
      'M 345,250 L 665,245 L 555,585 L 365,375 Z',
      // Nile Delta green fan
      'M 135,175 L 275,180 L 210,315 L 155,315 Z',
    ],
    waterBodies: [
      {
        id: 'med-exodus',
        path: 'M 0,0 L 708,0 C 698,65 685,125 655,178 C 585,205 510,208 425,200 C 350,192 275,168 185,162 C 115,158 55,178 0,185 Z',
        labelEn: 'Mediterranean Sea',
        labelKo: '지중해',
        labelX: 330,
        labelY: 92,
      },
      {
        id: 'gulf-suez',
        path: 'M 332,272 C 344,295 368,342 405,405 C 445,472 490,545 545,625 L 515,680 L 455,680 C 425,605 385,515 352,435 C 325,365 314,312 318,282 Z',
        labelEn: 'Gulf of Suez',
        labelKo: '수에즈만 (홍해)',
        labelX: 378,
        labelY: 495,
        labelRotate: 60,
      },
      {
        id: 'gulf-aqaba',
        path: 'M 688,376 C 674,422 652,485 622,555 C 598,612 585,648 575,680 L 615,680 C 642,612 672,535 696,462 C 708,425 712,392 706,374 Z',
        labelEn: 'Gulf of Aqaba',
        labelKo: '아카바만',
        labelX: 668,
        labelY: 545,
        labelRotate: -67,
      },
      {
        id: 'bitter-lakes',
        path: 'M 318,215 C 328,225 332,248 326,266 C 318,266 312,244 318,215 Z',
        isLake: true,
      },
      {
        id: 'deadsea-exodus',
        path: 'M 754,132 C 765,134 768,175 762,216 C 756,225 744,222 742,200 C 740,170 744,136 754,132 Z',
        labelEn: 'Salt Sea',
        labelKo: '염해 (사해)',
        labelX: 722,
        labelY: 185,
        isLake: true,
      },
    ],
    rivers: [
      {
        id: 'nile-exodus',
        path: 'M 178,680 C 185,580 198,465 206,340 C 210,295 215,255 218,168 M 206,305 C 182,258 158,218 140,165 M 206,305 C 238,265 268,225 282,175',
        labelEn: 'Nile River',
        labelKo: '나일강',
        labelX: 155,
        labelY: 465,
        labelRotate: -85,
        strokeWidth: 3.2,
      },
      {
        id: 'jordan-exodus',
        path: 'M 758,0 C 757,45 756,90 755,135',
        labelEn: 'Jordan R.',
        labelKo: '요단강',
        labelX: 785,
        labelY: 62,
        strokeWidth: 2.3,
      },
      {
        id: 'arnon-exodus',
        path: 'M 762,174 C 795,176 828,184 865,178',
        strokeWidth: 1.6,
      },
    ],
    mountains: [
      { x: 510, y: 472, scale: 1.3 },
      { x: 542, y: 505, scale: 1.45 },
      { x: 575, y: 492, scale: 1.25 },
      { x: 530, y: 542, scale: 1.3 },
      { x: 562, y: 552, scale: 1.2 },
      { x: 792, y: 262, scale: 1.15 },
      { x: 778, y: 312, scale: 1.2 },
      { x: 765, y: 355, scale: 1.1 },
      { x: 842, y: 120, scale: 1.05 },
      { x: 792, y: 452, scale: 1.2 },
      { x: 832, y: 515, scale: 1.25 },
    ],
    terrainLabels: [
      { en: 'EGYPT', ko: '애굽', x: 95, y: 380, size: 15 },
      { en: 'LAND OF GOSHEN', ko: '고센 땅', x: 256, y: 222, size: 10 },
      { en: 'WILDERNESS OF SHUR', ko: '수르 광야', x: 432, y: 295, size: 10 },
      { en: 'WILDERNESS OF PARAN', ko: '바란 광야', x: 552, y: 365, size: 11 },
      { en: 'SINAI PENINSULA', ko: '시나이 반도', x: 486, y: 432, size: 11 },
      { en: 'NEGEV', ko: '네게브', x: 668, y: 235, size: 10 },
      { en: 'CANAAN', ko: '가나안', x: 702, y: 85, size: 12 },
      { en: 'MOAB', ko: '모압', x: 842, y: 192, size: 12 },
      { en: 'EDOM', ko: '에돔', x: 825, y: 305, size: 12 },
      { en: 'MIDIAN', ko: '미디안', x: 848, y: 492, size: 13 },
    ],
    compassPos: [905, 86],
    scaleBar: { x: 48, y: 635, width: 130, milesLabel: '100 mi', kmLabel: '160 km' },
  },

  // --------------------------------------------------------------------------
  // 3. TWELVE TRIBES & UNITED KINGDOM: Focused on Canaan / Israel (North-South)
  // --------------------------------------------------------------------------
  'tribes-kingdom': {
    eraId: 'tribes-kingdom',
    baseFill: 'land',
    landPaths: ['M 0,0 L 1000,0 L 1000,680 L 0,680 Z'],
    reliefPaths: [
      // Central hill country spine from Galilee to Hebron
      'M 485,80 C 495,180 480,310 475,450 C 470,515 445,565 405,595 C 435,540 438,440 442,320 C 446,210 458,130 485,80 Z',
    ],
    waterBodies: [
      {
        id: 'med-tribes',
        path: 'M 0,0 L 422,0 C 402,65 390,122 365,165 C 350,185 375,186 355,205 C 335,255 322,315 305,375 C 285,442 255,495 205,548 C 165,585 110,618 0,645 Z',
        labelEn: 'Great Sea (Mediterranean)',
        labelKo: '대해 (지중해)',
        labelX: 155,
        labelY: 285,
      },
      {
        id: 'galilee-tribes',
        path: 'M 555,142 C 574,142 582,164 576,188 C 569,205 554,208 546,192 C 540,174 543,146 555,142 Z',
        labelEn: 'Sea of Chinnereth',
        labelKo: '긴네렛 바다',
        labelX: 626,
        labelY: 175,
        isLake: true,
      },
      {
        id: 'deadsea-tribes',
        path: 'M 552,445 C 570,446 575,485 572,535 C 570,572 562,592 548,592 C 536,590 534,552 536,510 C 538,472 541,446 552,445 Z',
        labelEn: 'Salt Sea (Dead Sea)',
        labelKo: '염해 (사해)',
        labelX: 626,
        labelY: 525,
        isLake: true,
      },
    ],
    rivers: [
      {
        id: 'jordan-tribes',
        path: 'M 564,45 C 562,85 560,115 558,144 M 556,204 C 550,255 554,310 550,368 C 548,405 550,428 552,447',
        labelEn: 'Jordan River',
        labelKo: '요단강',
        labelX: 590,
        labelY: 325,
        labelRotate: -87,
        strokeWidth: 2.8,
      },
      {
        id: 'kishon-tribes',
        path: 'M 368,185 C 405,205 445,222 478,242',
        strokeWidth: 1.6,
      },
      {
        id: 'yarmuk-tribes',
        path: 'M 556,215 C 602,216 648,205 705,195',
        strokeWidth: 1.8,
      },
      {
        id: 'jabbok-tribes',
        path: 'M 552,338 C 600,335 642,344 685,328',
        labelEn: 'Jabbok R.',
        labelKo: '얍복강',
        labelX: 652,
        labelY: 324,
        strokeWidth: 1.8,
      },
      {
        id: 'arnon-tribes',
        path: 'M 571,528 C 625,532 678,542 738,530',
        labelEn: 'Arnon R.',
        labelKo: '아르논강',
        labelX: 678,
        labelY: 552,
        strokeWidth: 1.8,
      },
    ],
    mountains: [
      { x: 592, y: 42, scale: 1.35 },
      { x: 615, y: 62, scale: 1.2 },
      { x: 378, y: 198, scale: 1.05 },
      { x: 400, y: 215, scale: 0.95 },
      { x: 492, y: 205, scale: 1.0 },
      { x: 472, y: 318, scale: 0.95 },
      { x: 465, y: 352, scale: 1.0 },
      { x: 452, y: 448, scale: 1.0 },
      { x: 438, y: 505, scale: 1.05 },
      { x: 635, y: 268, scale: 1.1 },
      { x: 642, y: 392, scale: 1.05 },
    ],
    terrainLabels: [
      { en: 'PHOENICIA', ko: '베니게', x: 452, y: 45, size: 11 },
      { en: 'BASHAN', ko: '바산', x: 725, y: 138, size: 12 },
      { en: 'GILEAD', ko: '길르앗', x: 705, y: 295, size: 12 },
      { en: 'AMMON', ko: '암몬', x: 775, y: 398, size: 12 },
      { en: 'MOAB', ko: '모압', x: 725, y: 585, size: 12 },
      { en: 'PHILISTIA', ko: '블레셋', x: 262, y: 515, size: 11, rotate: -40 },
      { en: 'NEGEV', ko: '네게브', x: 382, y: 642, size: 12 },
      { en: 'JEZREEL VALLEY', ko: '이스르엘 골짜기', x: 446, y: 248, size: 9, rotate: 18 },
    ],
    compassPos: [905, 86],
    scaleBar: { x: 48, y: 635, width: 120, milesLabel: '30 mi', kmLabel: '50 km' },
  },

  // --------------------------------------------------------------------------
  // 4. DIVIDED KINGDOM & EXILE: Israel/Judah -> Assyria (Nineveh) -> Babylon -> Persia (Susa)
  // --------------------------------------------------------------------------
  'divided-exile': {
    eraId: 'divided-exile',
    baseFill: 'land',
    landPaths: ['M 0,0 L 1000,0 L 1000,680 L 0,680 Z'],
    reliefPaths: [
      'M 185,435 C 245,355 315,245 435,175 C 555,135 675,205 765,335 C 835,425 895,455 935,435 C 865,505 765,515 675,415 C 585,305 475,245 375,305 C 305,365 255,445 185,435 Z',
    ],
    waterBodies: [
      {
        id: 'med-exile',
        path: 'M 0,0 L 295,0 C 272,62 252,125 248,185 C 235,252 222,328 198,408 C 165,462 115,485 52,475 L 0,482 Z',
        labelEn: 'Mediterranean Sea',
        labelKo: '지중해',
        labelX: 110,
        labelY: 225,
      },
      {
        id: 'deadsea-exile',
        path: 'M 248,395 C 254,398 255,420 252,438 C 247,442 241,436 241,420 C 241,405 243,396 248,395 Z',
        isLake: true,
      },
      {
        id: 'galilee-exile',
        path: 'M 251,334 C 256,336 256,348 251,352 C 246,349 246,337 251,334 Z',
        isLake: true,
      },
      {
        id: 'persian-gulf-exile',
        path: 'M 792,502 C 845,522 925,565 1000,605 L 1000,680 L 765,680 C 758,615 765,552 792,502 Z',
        labelEn: 'Persian Gulf',
        labelKo: '페르시아만',
        labelX: 882,
        labelY: 625,
      },
      {
        id: 'redsea-exile',
        path: 'M 105,548 L 138,595 L 168,680 L 125,680 L 92,605 Z',
        isLake: false,
      },
    ],
    rivers: [
      {
        id: 'nile-exile',
        path: 'M 42,680 C 48,605 56,545 58,475',
        strokeWidth: 2.5,
      },
      {
        id: 'jordan-exile',
        path: 'M 252,315 C 251,335 250,365 248,396',
        strokeWidth: 1.9,
      },
      {
        id: 'euphrates-exile',
        path: 'M 375,88 C 358,142 385,188 438,232 C 508,288 578,342 645,402 C 705,452 752,482 802,512',
        labelEn: 'Euphrates River',
        labelKo: '유브라데 강',
        labelX: 525,
        labelY: 342,
        labelRotate: 35,
        strokeWidth: 2.6,
      },
      {
        id: 'tigris-exile',
        path: 'M 485,82 C 538,142 588,195 642,265 C 692,332 738,402 785,468 C 795,485 802,498 808,510',
        labelEn: 'Tigris River',
        labelKo: '티그리스 강',
        labelX: 678,
        labelY: 282,
        labelRotate: 48,
        strokeWidth: 2.6,
      },
      {
        id: 'chebar-exile',
        path: 'M 652,410 C 675,425 698,442 722,456',
        strokeWidth: 1.6,
      },
    ],
    mountains: [
      { x: 345, y: 102, scale: 1.15 },
      { x: 405, y: 95, scale: 1.2 },
      { x: 565, y: 112, scale: 1.25 },
      { x: 642, y: 145, scale: 1.3 },
      { x: 722, y: 192, scale: 1.35 },
      { x: 785, y: 255, scale: 1.35 },
      { x: 845, y: 318, scale: 1.3 },
      { x: 905, y: 382, scale: 1.3 },
      { x: 942, y: 445, scale: 1.2 },
    ],
    terrainLabels: [
      { en: 'ASSYRIAN EMPIRE', ko: '앗수르 제국', x: 565, y: 175, size: 12 },
      { en: 'BABYLONIA', ko: '바벨론 제국', x: 662, y: 482, size: 12 },
      { en: 'MEDIA & PERSIA', ko: '메대와 바사', x: 882, y: 252, size: 13 },
      { en: 'ARAM (SYRIA)', ko: '아람 (시리아)', x: 332, y: 298, size: 11 },
      { en: 'SYRIAN DESERT', ko: '시리아 사막', x: 442, y: 425, size: 12 },
      { en: 'ARABIAN DESERT', ko: '아라비아 사막', x: 492, y: 585, size: 13 },
      { en: 'EGYPT', ko: '애굽', x: 52, y: 590, size: 12 },
    ],
    compassPos: [76, 102],
    scaleBar: { x: 48, y: 635, width: 135, milesLabel: '300 mi', kmLabel: '480 km' },
  },

  // --------------------------------------------------------------------------
  // 5. LIFE & MINISTRY OF JESUS: Galilee, Samaria, Judea, Perea
  // --------------------------------------------------------------------------
  'jesus-ministry': {
    eraId: 'jesus-ministry',
    baseFill: 'land',
    landPaths: ['M 0,0 L 1000,0 L 1000,680 L 0,680 Z'],
    reliefPaths: [
      // Galilee hills & Judean hill spine
      'M 465,125 C 510,155 512,245 488,315 C 468,385 462,485 445,565 C 405,535 415,435 422,345 C 425,245 435,165 465,125 Z',
    ],
    waterBodies: [
      {
        id: 'med-jesus',
        path: 'M 0,0 L 420,0 C 402,55 385,112 362,158 C 344,176 372,182 350,202 C 325,265 305,332 285,402 C 262,472 225,538 168,605 L 112,680 L 0,680 Z',
        labelEn: 'Mediterranean Sea',
        labelKo: '지중해',
        labelX: 152,
        labelY: 315,
      },
      {
        id: 'galilee-jesus',
        path: 'M 552,148 C 578,148 592,175 584,212 C 576,236 556,242 545,222 C 536,198 538,155 552,148 Z',
        labelEn: 'Sea of Galilee',
        labelKo: '갈릴리 바다',
        labelX: 648,
        labelY: 192,
        isLake: true,
      },
      {
        id: 'deadsea-jesus',
        path: 'M 552,482 C 574,484 582,535 578,595 C 574,638 564,665 548,665 C 534,662 532,612 534,558 C 536,512 540,484 552,482 Z',
        labelEn: 'Dead Sea',
        labelKo: '사해',
        labelX: 626,
        labelY: 578,
        isLake: true,
      },
    ],
    rivers: [
      {
        id: 'jordan-jesus',
        path: 'M 578,42 C 570,82 565,115 562,150 M 558,236 C 550,295 556,355 550,415 C 548,448 550,468 552,484',
        labelEn: 'Jordan River',
        labelKo: '요단강',
        labelX: 590,
        labelY: 365,
        labelRotate: -87,
        strokeWidth: 3,
      },
      {
        id: 'yarmuk-jesus',
        path: 'M 558,252 C 605,255 660,245 725,232',
        strokeWidth: 1.8,
      },
      {
        id: 'jabbok-jesus',
        path: 'M 552,378 C 605,375 655,382 715,365',
        strokeWidth: 1.7,
      },
    ],
    mountains: [
      { x: 618, y: 45, scale: 1.45 },
      { x: 642, y: 65, scale: 1.25 },
      { x: 375, y: 195, scale: 1.0 },
      { x: 486, y: 235, scale: 1.05 },
      { x: 462, y: 348, scale: 1.0 },
      { x: 455, y: 378, scale: 0.95 },
      { x: 458, y: 472, scale: 1.05 },
      { x: 446, y: 525, scale: 1.0 },
      { x: 662, y: 138, scale: 1.05 },
    ],
    terrainLabels: [
      { en: 'PHOENICIA', ko: '베니게', x: 448, y: 58, size: 11 },
      { en: 'ITURAEA', ko: '이두래', x: 702, y: 92, size: 11 },
      { en: 'GALILEE', ko: '갈릴리', x: 458, y: 185, size: 13 },
      { en: 'DECAPOLIS', ko: '데가볼리', x: 705, y: 288, size: 12 },
      { en: 'SAMARIA', ko: '사마리아', x: 452, y: 332, size: 13 },
      { en: 'PEREA', ko: '베레아', x: 665, y: 445, size: 12 },
      { en: 'JUDEA', ko: '유다', x: 432, y: 552, size: 13 },
      { en: 'WILDERNESS OF JUDEA', ko: '유대 광야', x: 492, y: 575, size: 9, rotate: -65 },
    ],
    compassPos: [905, 86],
    scaleBar: { x: 48, y: 635, width: 120, milesLabel: '25 mi', kmLabel: '40 km' },
  },

  // --------------------------------------------------------------------------
  // 6. 1ST-CENTURY JERUSALEM: Detailed Architectural Plan
  // --------------------------------------------------------------------------
  'jerusalem-nt': {
    eraId: 'jerusalem-nt',
    baseFill: 'land',
    landPaths: ['M 0,0 L 1000,0 L 1000,680 L 0,680 Z'],
    reliefPaths: [
      // Western Hill (Upper City) elevation
      'M 215,310 C 265,285 385,295 435,345 C 455,405 445,515 395,548 C 315,565 235,515 215,435 Z',
      // Mount of Olives ridge on the East
      'M 755,145 C 835,125 915,185 925,315 C 930,435 875,525 805,535 C 755,505 745,385 750,265 Z',
    ],
    waterBodies: [],
    rivers: [
      {
        id: 'kidron-brook',
        path: 'M 695,35 C 698,135 696,255 688,375 C 678,485 655,585 628,670',
        labelEn: 'Kidron Brook',
        labelKo: '기드론 시내',
        labelX: 716,
        labelY: 465,
        labelRotate: -86,
        strokeWidth: 2.2,
      },
    ],
    mountains: [
      { x: 842, y: 205, scale: 1.15 },
      { x: 865, y: 278, scale: 1.25 },
      { x: 858, y: 362, scale: 1.15 },
      { x: 838, y: 442, scale: 1.1 },
    ],
    terrainLabels: [
      { en: 'UPPER CITY', ko: '상부 도시', x: 325, y: 425, size: 12 },
      { en: 'LOWER CITY', ko: '하부 도시', x: 525, y: 495, size: 11 },
      { en: 'BEZETHA (NEW QUARTER)', ko: '베제다 (신시가지)', x: 472, y: 122, size: 10 },
      { en: 'MOUNT OF OLIVES', ko: '감람산', x: 868, y: 315, size: 12, rotate: 82 },
      { en: 'TYROPOEON VALLEY', ko: '티로페온 골짜기', x: 468, y: 445, size: 9, rotate: -76 },
    ],
    architecture: [
      // Kidron Valley contour wash
      {
        id: 'kidron-valley-band',
        kind: 'valley',
        path: 'M 665,30 L 730,30 L 718,415 L 668,665 L 598,665 L 652,415 Z',
        labelEn: 'KIDRON VALLEY',
        labelKo: '기드론 골짜기',
        labelX: 688,
        labelY: 112,
        labelRotate: -88,
      },
      // Hinnom Valley contour wash (West & South)
      {
        id: 'hinnom-valley-band',
        kind: 'valley',
        path: 'M 145,280 C 145,425 162,555 245,608 C 355,652 505,642 622,638 L 622,672 C 485,676 335,680 215,638 C 125,585 108,445 112,280 Z',
        labelEn: 'HINNOM VALLEY',
        labelKo: '힌놈의 골짜기',
        labelX: 285,
        labelY: 642,
        labelRotate: 14,
      },
      // First (Old) City Wall — enclosing Upper City, Lower City & Temple Mount
      {
        id: 'first-wall',
        kind: 'wall',
        path: 'M 218,325 L 515,325 L 515,245 L 652,245 L 642,415 L 595,435 L 558,588 L 435,582 L 325,575 L 225,535 L 208,435 Z',
      },
      // Second Wall (Hezekiah / Hasmonean northern extension) — leaving Golgotha outside!
      {
        id: 'second-wall',
        kind: 'wall',
        path: 'M 332,325 L 335,275 L 395,255 L 432,195 L 535,192 L 542,245',
      },
      // Third Wall northern dotted trace (Agrippa's later wall)
      {
        id: 'third-wall-trace',
        kind: 'road',
        path: 'M 218,325 L 215,135 L 445,82 L 662,112 L 652,245',
      },
      // Temple Mount Esplanade (Herod's massive platform)
      {
        id: 'temple-platform',
        kind: 'building',
        path: 'M 518,242 L 648,242 L 640,408 L 518,408 Z',
      },
      // Inner Sanctuary & Holy of Holies
      {
        id: 'temple-sanctuary',
        kind: 'building',
        path: 'M 556,296 L 614,296 L 614,344 L 556,344 Z',
      },
      // Antonia Fortress
      {
        id: 'antonia-fort',
        kind: 'building',
        path: 'M 508,208 L 566,208 L 566,242 L 508,242 Z',
      },
      // Herod's Palace complex
      {
        id: 'herod-palace-box',
        kind: 'building',
        path: 'M 222,332 L 285,332 L 285,418 L 222,418 Z',
      },
      // Pool of Bethesda (Twin pools)
      {
        id: 'bethesda-pool',
        kind: 'pool',
        path: 'M 578,162 L 618,162 L 618,184 L 578,184 Z M 578,190 L 618,190 L 618,210 L 578,210 Z',
      },
      // Pool of Siloam
      {
        id: 'siloam-pool',
        kind: 'pool',
        path: 'M 512,542 L 546,542 L 546,568 L 512,568 Z',
      },
    ],
    compassPos: [84, 96],
    scaleBar: { x: 48, y: 635, width: 120, milesLabel: '0.3 mi', kmLabel: '500 m' },
  },

  // --------------------------------------------------------------------------
  // 7. PAUL'S MISSIONARY JOURNEYS: Italy (left) -> Greece -> Asia Minor -> Judea (right)
  // --------------------------------------------------------------------------
  'paul-journeys': {
    eraId: 'paul-journeys',
    baseFill: 'sea',
    landPaths: [
      // Italian Peninsula
      'M 0,0 L 185,0 C 175,45 145,88 128,125 C 165,165 208,215 248,272 C 268,295 288,308 282,326 C 268,332 252,315 235,315 C 228,342 222,368 205,382 C 192,382 188,358 195,332 C 162,285 112,235 65,175 C 32,145 12,132 0,138 Z',
      // Sicily
      'M 135,388 C 168,382 195,388 198,408 C 192,432 178,448 162,442 C 142,432 125,412 135,388 Z',
      // Malta
      'M 178,478 C 188,476 196,482 192,489 C 182,491 174,485 178,478 Z',
      // Balkans, Macedonia, Greece & Peloponnese
      'M 218,0 L 585,0 C 575,55 568,108 552,145 C 515,152 482,158 455,168 C 445,192 432,202 415,212 C 425,248 442,272 455,305 C 442,318 425,312 418,325 C 435,342 442,375 422,395 C 402,398 388,385 385,365 C 378,342 385,322 395,315 C 378,302 362,282 352,252 C 335,205 298,155 258,105 C 232,68 218,32 218,0 Z',
      // Asia Minor (Anatolia)
      'M 588,125 C 665,112 765,105 875,115 C 935,125 975,142 1000,152 L 1000,388 C 962,382 925,385 895,392 C 865,375 835,368 808,355 C 765,362 722,378 675,368 C 635,362 598,358 565,348 C 545,328 538,295 545,255 C 542,215 548,175 568,148 Z',
      // Levant / Syria / Judea / Egypt Coastline (East & South-East)
      'M 895,392 C 925,385 962,382 1000,388 L 1000,680 L 545,680 C 562,645 612,625 675,622 C 745,620 808,632 855,612 C 878,568 888,512 895,455 Z',
      // Cyprus
      'M 758,415 C 788,408 825,398 842,402 C 832,418 815,432 785,435 C 762,435 748,425 758,415 Z',
      // Crete
      'M 455,442 C 495,438 545,440 578,448 C 580,458 552,466 515,465 C 478,464 452,456 455,442 Z',
      // Rhodes
      'M 616,385 C 626,382 632,390 626,398 C 618,400 612,392 616,385 Z',
      // North Africa / Libya (bottom-left edge)
      'M 0,585 C 95,588 185,618 265,642 C 345,655 415,638 485,648 L 545,680 L 0,680 Z',
    ],
    waterBodies: [
      {
        id: 'med-paul-label',
        path: 'M 0,0',
        labelEn: 'MEDITERRANEAN SEA',
        labelKo: '지중해',
        labelX: 545,
        labelY: 535,
      },
      {
        id: 'aegean-label',
        path: 'M 0,0',
        labelEn: 'Aegean Sea',
        labelKo: '에게해',
        labelX: 495,
        labelY: 295,
        labelRotate: -78,
      },
      {
        id: 'adriatic-label',
        path: 'M 0,0',
        labelEn: 'Adriatic Sea',
        labelKo: '아드리아해',
        labelX: 252,
        labelY: 188,
        labelRotate: 45,
      },
      {
        id: 'ionian-label',
        path: 'M 0,0',
        labelEn: 'Ionian Sea',
        labelKo: '이오니아해',
        labelX: 305,
        labelY: 425,
      },
      {
        id: 'black-sea-paul',
        path: 'M 588,0 L 1000,0 L 1000,122 C 920,102 820,95 720,102 C 660,108 615,112 588,118 Z',
        labelEn: 'Black Sea',
        labelKo: '흑해',
        labelX: 785,
        labelY: 55,
      },
    ],
    rivers: [
      {
        id: 'jordan-paul',
        path: 'M 922,495 L 920,562',
        strokeWidth: 1.8,
      },
    ],
    mountains: [
      { x: 118, y: 155, scale: 1.0 },
      { x: 158, y: 215, scale: 1.0 },
      { x: 385, y: 205, scale: 1.0 },
      { x: 695, y: 315, scale: 1.15 },
      { x: 755, y: 312, scale: 1.2 },
      { x: 815, y: 305, scale: 1.15 },
      { x: 872, y: 288, scale: 1.1 },
    ],
    terrainLabels: [
      { en: 'ITALIA', ko: '이탈리아', x: 105, y: 120, size: 12 },
      { en: 'MACEDONIA', ko: '마게도냐', x: 405, y: 142, size: 11 },
      { en: 'ACHAIA', ko: '아가야', x: 375, y: 332, size: 10 },
      { en: 'ASIA', ko: '아시아', x: 615, y: 265, size: 12 },
      { en: 'GALATIA', ko: '갈라디아', x: 745, y: 225, size: 12 },
      { en: 'CILICIA', ko: '길리기아', x: 825, y: 335, size: 10 },
      { en: 'SYRIA', ko: '수리아', x: 945, y: 422, size: 11 },
      { en: 'JUDEA', ko: '유대', x: 942, y: 555, size: 11 },
      { en: 'CYPRUS', ko: '구브로', x: 795, y: 446, size: 9 },
      { en: 'CRETE', ko: '그레데', x: 515, y: 480, size: 9 },
    ],
    compassPos: [68, 495],
    scaleBar: { x: 48, y: 635, width: 135, milesLabel: '300 mi', kmLabel: '480 km' },
  },

  // --------------------------------------------------------------------------
  // 8. SEVEN CHURCHES OF REVELATION: Aegean Sea & Western Asia Minor
  // --------------------------------------------------------------------------
  'seven-churches': {
    eraId: 'seven-churches',
    baseFill: 'sea',
    landPaths: [
      // Western Asia Minor mainland (intricate Aegean bays & peninsulas)
      'M 412,0 L 1000,0 L 1000,680 L 495,680 C 475,645 452,618 425,605 C 405,595 432,575 422,555 C 395,542 368,538 358,522 C 378,505 405,498 415,482 C 392,468 372,452 382,432 C 405,425 428,415 418,395 C 385,388 345,385 335,365 C 358,348 392,345 412,328 C 395,305 362,295 352,272 C 372,258 408,262 425,245 C 412,218 395,185 405,152 C 412,118 378,92 382,62 C 392,35 405,18 412,0 Z',
      // Lesbos
      'M 292,158 C 325,148 358,155 368,175 C 358,198 332,208 308,195 C 292,185 282,172 292,158 Z',
      // Chios
      'M 292,282 C 308,278 318,295 316,322 C 312,345 296,352 288,335 C 282,315 284,292 292,282 Z',
      // Samos
      'M 318,425 C 345,418 368,422 372,434 C 362,445 335,448 316,438 Z',
      // Patmos (featured island!)
      'M 262,488 C 274,482 286,488 286,502 C 282,516 268,522 258,512 C 254,502 256,492 262,488 Z',
      // Cos
      'M 342,575 C 362,568 380,572 378,584 C 365,592 345,590 342,575 Z',
      // Rhodes (bottom tip)
      'M 428,635 C 455,622 478,635 472,665 C 462,680 438,680 422,668 Z',
    ],
    waterBodies: [
      {
        id: 'aegean-rev',
        path: 'M 0,0',
        labelEn: 'AEGEAN SEA',
        labelKo: '에게해',
        labelX: 145,
        labelY: 325,
        labelRotate: -12,
      },
      {
        id: 'icarian-rev',
        path: 'M 0,0',
        labelEn: 'Icarian Sea',
        labelKo: '이카리아해',
        labelX: 162,
        labelY: 505,
      },
    ],
    rivers: [
      {
        id: 'caicus-rev',
        path: 'M 412,185 C 458,178 515,170 578,158',
        labelEn: 'Caicus R.',
        labelKo: '카이쿠스강',
        labelX: 525,
        labelY: 152,
        strokeWidth: 1.8,
      },
      {
        id: 'hermus-rev',
        path: 'M 405,318 C 465,315 535,312 605,325 C 675,335 735,322 805,305',
        labelEn: 'Hermus River',
        labelKo: '헤르무스강',
        labelX: 545,
        labelY: 302,
        strokeWidth: 2.3,
      },
      {
        id: 'cayster-rev',
        path: 'M 418,415 C 478,410 542,402 608,408',
        labelEn: 'Cayster R.',
        labelKo: '카이스터강',
        labelX: 515,
        labelY: 398,
        strokeWidth: 1.9,
      },
      {
        id: 'maeander-rev',
        path: 'M 418,492 C 478,488 538,496 602,488 C 668,480 735,488 805,478 C 855,472 905,455 955,438',
        labelEn: 'Maeander River',
        labelKo: '메안데르강',
        labelX: 562,
        labelY: 512,
        strokeWidth: 2.5,
      },
    ],
    mountains: [
      { x: 565, y: 88, scale: 1.15 },
      { x: 645, y: 112, scale: 1.2 },
      { x: 562, y: 372, scale: 1.15 },
      { x: 625, y: 378, scale: 1.2 },
      { x: 685, y: 382, scale: 1.1 },
      { x: 765, y: 245, scale: 1.2 },
      { x: 845, y: 365, scale: 1.25 },
      { x: 865, y: 552, scale: 1.3 },
      { x: 755, y: 585, scale: 1.25 },
    ],
    terrainLabels: [
      { en: 'MYSIA', ko: '무시아', x: 548, y: 72, size: 12 },
      { en: 'LYDIA', ko: '루디아', x: 562, y: 262, size: 13 },
      { en: 'PHRYGIA', ko: '브루기아', x: 842, y: 278, size: 13 },
      { en: 'CARIA', ko: '가리아', x: 582, y: 585, size: 12 },
      { en: 'LYCUS VALLEY', ko: '리쿠스 골짜기', x: 798, y: 525, size: 10 },
      { en: 'ROMAN PROVINCE OF ASIA', ko: '로마 아시아 속주', x: 762, y: 132, size: 12 },
    ],
    compassPos: [84, 102],
    scaleBar: { x: 48, y: 635, width: 125, milesLabel: '50 mi', kmLabel: '80 km' },
  },
};

// ============================================================================
// 3. REGION POLYGONS (Twelve Tribes, Divided Kingdoms, NT Provinces)
// ============================================================================

export const BIBLE_MAP_REGIONS: MapRegion[] = [
  // Twelve Tribes of Israel (for 'tribes-kingdom')
  {
    id: 'tribe-asher',
    name: 'Asher',
    nameKo: '아셀 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 420,25 L 495,28 L 485,155 L 432,195 L 368,165 C 392,112 405,65 420,25 Z',
    labelX: 438,
    labelY: 112,
    fillColor: 'rgba(59, 130, 246, 0.16)',
    description: 'Coastal northern tribe blessed with fertile olive groves from Mount Carmel toward Tyre.',
    descriptionKo: '갈멜산에서 두로 방면의 비옥한 지중해 연안을 기업으로 받은 북부 지파입니다.',
  },
  {
    id: 'tribe-naphtali',
    name: 'Naphtali',
    nameKo: '납달리 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 495,28 L 564,32 L 558,144 L 546,192 L 502,198 L 485,155 Z',
    labelX: 522,
    labelY: 118,
    fillColor: 'rgba(16, 185, 129, 0.16)',
    description: 'Northern highlands west of the Upper Jordan and Sea of Chinnereth.',
    descriptionKo: '요단 상류와 긴네렛 바다 서쪽의 갈릴리 산지를 기업으로 받은 지파입니다.',
  },
  {
    id: 'tribe-zebulun',
    name: 'Zebulun',
    nameKo: '스불론 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 432,195 L 485,155 L 508,198 L 492,222 L 435,218 Z',
    labelX: 468,
    labelY: 196,
    fillColor: 'rgba(139, 92, 246, 0.16)',
    description: 'Lower Galilee hill country bordering the Jezreel Valley and trade routes.',
    descriptionKo: '갈릴리 남부 구릉지와 이스르엘 평야 접경 지역을 차지한 지파입니다.',
  },
  {
    id: 'tribe-issachar',
    name: 'Issachar',
    nameKo: '잇사갈 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 435,218 L 508,198 L 556,204 L 552,258 L 452,255 Z',
    labelX: 505,
    labelY: 236,
    fillColor: 'rgba(245, 158, 11, 0.18)',
    description: 'Fertile Jezreel Valley and Mount Tabor region between Galilee and Manasseh.',
    descriptionKo: '다볼산과 비옥한 이스르엘 평야 일대를 분배받은 지파입니다.',
  },
  {
    id: 'tribe-manasseh-west',
    name: 'West Manasseh',
    nameKo: '므낫세 서부',
    eraIds: ['tribes-kingdom'],
    path: 'M 355,205 L 435,218 L 452,255 L 552,258 L 550,338 L 320,335 Z',
    labelX: 432,
    labelY: 295,
    fillColor: 'rgba(217, 119, 6, 0.16)',
    description: 'Central heartland stretching from the Plain of Sharon and Megiddo to the Jordan.',
    descriptionKo: '므깃도와 샤론 평야에서 요단강까지 광활한 중부 지역을 차지했습니다.',
  },
  {
    id: 'tribe-manasseh-east',
    name: 'East Manasseh',
    nameKo: '므낫세 동부',
    eraIds: ['tribes-kingdom'],
    path: 'M 564,32 L 735,45 L 745,235 L 556,238 L 558,144 Z',
    labelX: 658,
    labelY: 135,
    fillColor: 'rgba(217, 119, 6, 0.14)',
    description: 'Half-tribe allotment across Bashan and northern Gilead east of the Sea of Galilee.',
    descriptionKo: '갈릴리 동쪽 바산과 북길르앗 초원 지대를 기업으로 받은 반 지파입니다.',
  },
  {
    id: 'tribe-ephraim',
    name: 'Ephraim',
    nameKo: '에브라임 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 320,335 L 550,338 L 550,405 L 348,408 L 305,375 Z',
    labelX: 432,
    labelY: 375,
    fillColor: 'rgba(234, 88, 12, 0.16)',
    description: 'Central hill country containing Shiloh and Shechem, leading tribe of the north.',
    descriptionKo: '실로와 세겜이 위치한 중부 산악 지대로 북부 지파의 중심 역할을 했습니다.',
  },
  {
    id: 'tribe-dan',
    name: 'Dan',
    nameKo: '단 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 295,382 L 382,392 L 385,442 L 285,438 Z',
    labelX: 335,
    labelY: 416,
    fillColor: 'rgba(14, 165, 233, 0.16)',
    description: 'Coastal plain near Joppa before part of the tribe migrated north to Laish (Dan).',
    descriptionKo: '욥바 인근 해안 평야를 분배받았으며 이후 일부가 북단 라이스(단)로 이주했습니다.',
  },
  {
    id: 'tribe-benjamin',
    name: 'Benjamin',
    nameKo: '베냐민 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 382,405 L 550,405 L 552,448 L 415,452 L 385,442 Z',
    labelX: 472,
    labelY: 428,
    fillColor: 'rgba(168, 85, 247, 0.17)',
    description: 'Strategic border territory encompassing Jericho, Bethel, Gibeah, and Jerusalem’s northern edge.',
    descriptionKo: '여리고·베델·기브아와 예루살렘 접경을 아우르는 전략적 요충지였습니다.',
  },
  {
    id: 'tribe-gad',
    name: 'Gad',
    nameKo: '갓 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 556,238 L 725,242 L 705,405 L 550,405 Z',
    labelX: 642,
    labelY: 332,
    fillColor: 'rgba(20, 184, 166, 0.16)',
    description: 'Transjordanian Gilead pasturelands bordering the Jabbok River.',
    descriptionKo: '요단 동편 길르앗과 얍복강 일대의 목초지를 기업으로 받은 지파입니다.',
  },
  {
    id: 'tribe-reuben',
    name: 'Reuben',
    nameKo: '르우벤 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 550,405 L 705,405 L 725,532 L 571,528 L 552,445 Z',
    labelX: 642,
    labelY: 472,
    fillColor: 'rgba(244, 63, 94, 0.15)',
    description: 'Tableland east of the Dead Sea between Heshbon, Mount Nebo, and the Arnon River.',
    descriptionKo: '사해 동편 헤스본과 느보산에서 아르논강에 이르는 고원 지대입니다.',
  },
  {
    id: 'tribe-judah',
    name: 'Judah',
    nameKo: '유다 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 285,438 L 415,452 L 552,448 L 538,592 L 385,612 L 245,542 Z',
    labelX: 432,
    labelY: 518,
    fillColor: 'rgba(124, 45, 54, 0.18)',
    description: 'Royal tribe of David spanning Bethlehem, Hebron, the Shephelah, and Judean wilderness.',
    descriptionKo: '베들레헴과 헤브론, 유대 광야를 아우르는 다윗 왕조의 본거지입니다.',
  },
  {
    id: 'tribe-simeon',
    name: 'Simeon',
    nameKo: '시므온 지파',
    eraIds: ['tribes-kingdom'],
    path: 'M 255,555 L 405,568 L 425,628 L 285,638 Z',
    labelX: 342,
    labelY: 602,
    fillColor: 'rgba(184, 134, 11, 0.18)',
    description: 'Southern Negev towns centered around Beersheba within Judah’s southern inheritance.',
    descriptionKo: '유다 지파 남부 브엘세바를 중심으로 네게브 성읍들을 함께 기업으로 받았습니다.',
  },

  // Divided Kingdom regions
  {
    id: 'kingdom-israel',
    name: 'Kingdom of Israel (North)',
    nameKo: '북이스라엘 왕국',
    eraIds: ['divided-exile'],
    path: 'M 218,312 L 272,308 L 274,382 L 210,382 Z',
    labelX: 244,
    labelY: 356,
    fillColor: 'rgba(29, 78, 216, 0.2)',
    description: 'Ten northern tribes with capital at Samaria until Assyria conquered it in 722 BC.',
    descriptionKo: '사마리아를 수도로 삼은 북쪽 열 지파 왕국(BC 930–722년)입니다.',
  },
  {
    id: 'kingdom-judah',
    name: 'Kingdom of Judah (South)',
    nameKo: '남유다 왕국',
    eraIds: ['divided-exile'],
    path: 'M 205,384 L 258,384 L 252,455 L 195,445 Z',
    labelX: 226,
    labelY: 422,
    fillColor: 'rgba(124, 45, 54, 0.22)',
    description: 'Davidic dynasty in Jerusalem enduring until the Babylonian exile in 586 BC.',
    descriptionKo: '예루살렘을 수도로 다윗 왕통을 이어간 남유다 왕국(BC 930–586년)입니다.',
  },

  // Jesus Ministry Provinces
  {
    id: 'prov-galilee',
    name: 'Galilee',
    nameKo: '갈릴리',
    eraIds: ['jesus-ministry'],
    path: 'M 385,112 L 568,112 L 555,248 L 415,262 L 368,195 Z',
    labelX: 465,
    labelY: 162,
    fillColor: 'rgba(16, 185, 129, 0.14)',
    description: 'Northern province governed by Herod Antipas — center of Jesus’ public teaching and miracles.',
    descriptionKo: '예수님의 주요 공생애 가르침과 기적의 중심 무대였던 북부 갈릴리 지방입니다.',
  },
  {
    id: 'prov-samaria',
    name: 'Samaria',
    nameKo: '사마리아',
    eraIds: ['jesus-ministry'],
    path: 'M 332,262 L 552,258 L 550,418 L 302,418 Z',
    labelX: 432,
    labelY: 312,
    fillColor: 'rgba(245, 158, 11, 0.14)',
    description: 'Central hill country between Galilee and Judea where Jesus spoke with the Samaritan woman.',
    descriptionKo: '갈릴리와 유대 사이의 중부 지방으로 예수님이 수가성 우물가 여인을 만나신 곳입니다.',
  },
  {
    id: 'prov-judea',
    name: 'Judea',
    nameKo: '유대',
    eraIds: ['jesus-ministry'],
    path: 'M 285,420 L 552,420 L 542,645 L 220,625 Z',
    labelX: 412,
    labelY: 572,
    fillColor: 'rgba(124, 45, 54, 0.15)',
    description: 'Southern Roman province containing Jerusalem, Bethlehem, Bethany, and Jericho.',
    descriptionKo: '예루살렘·베들레헴·베다니·여리고가 자리한 남부 유대 지방입니다.',
  },
];

// ============================================================================
// 4. BIBLICAL LOCATIONS DATASET (85+ Locations across all 8 Eras)
// ============================================================================

export const BIBLE_MAP_LOCATIONS: AtlasLocation[] = [
  // ===================== SHARED MULTI-ERA KEY CITIES =====================
  {
    id: 'jerusalem',
    name: 'Jerusalem',
    nameKo: '예루살렘',
    ancientName: 'Salem / Jebus / Zion',
    modernName: 'Jerusalem, Israel',
    type: 'city',
    x: 472,
    y: 454,
    eras: ['patriarchs', 'tribes-kingdom', 'divided-exile', 'jesus-ministry', 'paul-journeys'],
    eraCoords: {
      patriarchs: [338, 422],
      'tribes-kingdom': [472, 454],
      'divided-exile': [232, 404],
      'jesus-ministry': [468, 492],
      'paul-journeys': [904, 548],
    },
    tier: 'major',
    aliasesEn: ['Zion', 'Salem', 'Jebus', 'City of David', 'Mount Moriah'],
    aliasesKo: ['시온', '살렘', '여부스', '다윗성', '모리아산'],
    summary:
      'The holy city chosen by God—where Melchizedek blessed Abraham, David established his capital, Solomon built the Temple, Jesus was crucified and rose again, and the Church was born at Pentecost.',
    summaryKo:
      '멜기세덱이 아브라함을 축복하고 다윗이 수도를 세우며 솔로몬이 성전을 건축한 거룩한 도성입니다. 예수님의 십자가와 부활, 오순절 성령 강림이 일어난 구속사의 중심지입니다.',
    keyEvents: [
      { title: 'David captures Zion & brings the Ark', titleKo: '다윗의 시온성 정복과 언약궤 안치', ref: ref(10, 5, 7, '2 Sam 5:7', '삼하 5:7') },
      { title: 'Solomon dedicates the Temple', titleKo: '솔로몬 성전 봉헌', ref: ref(11, 8, 10, '1 Kgs 8:10–11', '왕상 8:10–11', 11) },
      { title: 'Crucifixion & Resurrection of Jesus', titleKo: '예수님의 십자가와 부활', ref: ref(42, 24, 6, 'Luke 24:6', '눅 24:6') },
      { title: 'Pentecost & Birth of the Church', titleKo: '오순절 성령 강림', ref: ref(44, 2, 1, 'Acts 2:1–4', '행 2:1–4', 4) },
    ],
    scriptureRefs: [
      ref(1, 14, 18, 'Gen 14:18', '창 14:18'),
      ref(10, 5, 7, '2 Sam 5:7', '삼하 5:7'),
      ref(19, 122, 1, 'Ps 122:1–6', '시 122:1–6', 6),
      ref(43, 3, 1, 'John 3:1', '요 3:1'),
      ref(44, 1, 8, 'Acts 1:8', '행 1:8'),
    ],
    bookIds: [1, 10, 11, 12, 13, 14, 15, 16, 19, 23, 24, 25, 40, 41, 42, 43, 44],
  },
  {
    id: 'bethlehem',
    name: 'Bethlehem',
    nameKo: '베들레헴',
    ancientName: 'Ephrathah',
    modernName: 'Bethlehem, West Bank',
    type: 'city',
    x: 465,
    y: 478,
    eras: ['tribes-kingdom', 'jesus-ministry'],
    eraCoords: {
      'tribes-kingdom': [465, 478],
      'jesus-ministry': [460, 524],
    },
    tier: 'major',
    aliasesEn: ['Ephrathah', 'City of David'],
    aliasesKo: ['에브랏', '베들레헴 에브라다'],
    summary:
      'Known as “House of Bread,” Bethlehem was the home of Ruth and Boaz, the birthplace and anointing place of King David, and the prophesied birthplace of Jesus the Messiah.',
    summaryKo:
      '‘떡집’이라는 뜻의 베들레헴은 룻과 보아스의 고향이자 다윗 왕이 기름 부음 받은 곳이며, 미가 선지자의 예언대로 메시아 예수 그리스도께서 탄생하신 성읍입니다.',
    keyEvents: [
      { title: 'Ruth gleans in Boaz’s fields', titleKo: '룻과 보아스의 만남', ref: ref(8, 2, 4, 'Ruth 2:4', '룻 2:4') },
      { title: 'Samuel anoints young David', titleKo: '사무엘이 다윗에게 기름 부음', ref: ref(9, 16, 13, '1 Sam 16:13', '삼상 16:13') },
      { title: 'Birth of Jesus Christ', titleKo: '예수 그리스도의 탄생', ref: ref(42, 2, 4, 'Luke 2:4–7', '눅 2:4–7', 7) },
    ],
    scriptureRefs: [
      ref(8, 1, 19, 'Ruth 1:19', '룻 1:19'),
      ref(33, 5, 2, 'Mic 5:2', '미 5:2'),
      ref(40, 2, 1, 'Matt 2:1', '마 2:1'),
      ref(42, 2, 11, 'Luke 2:11', '눅 2:11'),
    ],
    bookIds: [1, 8, 9, 33, 40, 42, 43],
  },
  {
    id: 'hebron',
    name: 'Hebron',
    nameKo: '헤브론',
    ancientName: 'Kiriath-arba / Mamre',
    modernName: 'Hebron (Al-Khalil)',
    type: 'city',
    x: 446,
    y: 525,
    eras: ['patriarchs', 'tribes-kingdom'],
    eraCoords: {
      patriarchs: [332, 444],
      'tribes-kingdom': [446, 525],
    },
    tier: 'major',
    aliasesEn: ['Mamre', 'Machpelah', 'Kiriath-arba'],
    aliasesKo: ['마므레', '막벨라', '기럇아르바'],
    summary:
      'Highland city where Abraham pitched his tent by the oaks of Mamre, purchased the Cave of Machpelah as the patriarchal burial site, and where David first reigned as king of Judah for seven years.',
    summaryKo:
      '아브라함이 마므레 상수리나무 곁에 장막을 치고 막벨라 굴을 사서 족장들의 묘지로 삼은 곳이며, 훗날 다윗이 유다의 왕으로 7년 6개월간 처음 통치한 성읍입니다.',
    keyEvents: [
      { title: 'Abraham settles by the oaks of Mamre', titleKo: '마므레 상수리 수풀에 거주한 아브라함', ref: ref(1, 13, 18, 'Gen 13:18', '창 13:18') },
      { title: 'Purchase of the Cave of Machpelah', titleKo: '막벨라 굴 매입과 사라의 장사', ref: ref(1, 23, 19, 'Gen 23:19', '창 23:19') },
      { title: 'David crowned king at Hebron', titleKo: '헤브론에서 왕으로 추대된 다윗', ref: ref(10, 2, 4, '2 Sam 2:4', '삼하 2:4') },
    ],
    scriptureRefs: [
      ref(1, 13, 18, 'Gen 13:18', '창 13:18'),
      ref(1, 23, 19, 'Gen 23:19', '창 23:19'),
      ref(6, 14, 13, 'Josh 14:13', '수 14:13'),
      ref(10, 5, 3, '2 Sam 5:3', '삼하 5:3'),
    ],
    bookIds: [1, 4, 6, 10],
  },
  {
    id: 'shechem',
    name: 'Shechem',
    nameKo: '세겜',
    ancientName: 'Shechem / Sychem',
    modernName: 'Tell Balata (Nablus)',
    type: 'city',
    x: 468,
    y: 342,
    eras: ['patriarchs', 'tribes-kingdom'],
    eraCoords: {
      patriarchs: [342, 384],
      'tribes-kingdom': [468, 342],
    },
    aliasesEn: ['Moreh', 'Mount Gerizim', 'Mount Ebal'],
    aliasesKo: ['모레', '그리심산', '에발산'],
    summary:
      'Nestled between Mount Ebal and Mount Gerizim, Shechem was where Abraham built his very first altar in Canaan, Joshua renewed the covenant, and the kingdom split under Rehoboam.',
    summaryKo:
      '에발산과 그리심산 사이에 자리한 세겜은 아브라함이 가나안에서 첫 제단을 쌓고 여호수아가 언약을 갱신했으며, 르호보암 때 왕국이 분열된 역사의 현장입니다.',
    keyEvents: [
      { title: 'Abraham’s first altar in Canaan', titleKo: '아브라함의 가나안 첫 제단', ref: ref(1, 12, 6, 'Gen 12:6–7', '창 12:6–7', 7) },
      { title: 'Joshua’s covenant renewal', titleKo: '여호수아의 세겜 언약 갱신', ref: ref(6, 24, 1, 'Josh 24:1–25', '수 24:1–25', 25) },
      { title: 'Rehoboam & the Kingdom divided', titleKo: '르호보암과 남북 왕국 분열', ref: ref(11, 12, 1, '1 Kgs 12:1', '왕상 12:1') },
    ],
    scriptureRefs: [
      ref(1, 12, 6, 'Gen 12:6–7', '창 12:6–7', 7),
      ref(6, 24, 1, 'Josh 24:1', '수 24:1'),
      ref(11, 12, 1, '1 Kgs 12:1', '왕상 12:1'),
    ],
    bookIds: [1, 6, 7, 11],
  },
  {
    id: 'beersheba',
    name: 'Beersheba',
    nameKo: '브엘세바',
    ancientName: 'Well of the Seven / Oath',
    modernName: 'Tel Be’er Sheva, Israel',
    type: 'city',
    x: 372,
    y: 598,
    eras: ['patriarchs', 'tribes-kingdom'],
    eraCoords: {
      patriarchs: [315, 468],
      'tribes-kingdom': [372, 598],
    },
    aliasesEn: ['Beer-sheba', 'Well of the Oath'],
    aliasesKo: ['브엘세바 우물'],
    summary:
      'Southernmost gateway of biblical Israel (“from Dan to Beersheba”), where Abraham planted a tamarisk tree, made a covenant with Abimelech, and Jacob departed for Egypt.',
    summaryKo:
      '‘단에서 브엘세바까지’로 불린 이스라엘의 최남단 성읍입니다. 아브라함이 에셀나무를 심고 영원하신 하나님을 불렀으며 이삭과 야곱이 언약의 확증을 받은 곳입니다.',
    keyEvents: [
      { title: 'Abraham’s covenant & tamarisk tree', titleKo: '아브라함의 언약과 에셀나무', ref: ref(1, 21, 31, 'Gen 21:31–33', '창 21:31–33', 33) },
      { title: 'God reassures Jacob before Egypt', titleKo: '애굽으로 가는 야곱에게 나타나신 하나님', ref: ref(1, 46, 1, 'Gen 46:1–4', '창 46:1–4', 4) },
    ],
    scriptureRefs: [
      ref(1, 21, 31, 'Gen 21:31', '창 21:31'),
      ref(1, 26, 23, 'Gen 26:23–25', '창 26:23–25', 25),
      ref(1, 46, 1, 'Gen 46:1', '창 46:1'),
      ref(7, 20, 1, 'Judg 20:1', '삿 20:1'),
    ],
    bookIds: [1, 7, 9, 10, 11],
  },
  {
    id: 'jericho',
    name: 'Jericho',
    nameKo: '여리고',
    ancientName: 'City of Palms',
    modernName: 'Tell es-Sultan (Jericho)',
    type: 'battle',
    x: 526,
    y: 444,
    eras: ['exodus', 'tribes-kingdom', 'jesus-ministry'],
    eraCoords: {
      exodus: [740, 112],
      'tribes-kingdom': [526, 444],
      'jesus-ministry': [528, 468],
    },
    tier: 'major',
    aliasesEn: ['City of Palms'],
    aliasesKo: ['종려나무 성읍'],
    summary:
      'One of the oldest fortified cities on earth in the Jordan Valley: its walls fell before Joshua’s march, and centuries later Jesus healed blind Bartimaeus and dined with Zacchaeus here.',
    summaryKo:
      '요단 계곡의 고대 성읍으로, 여호수아와 이스라엘의 행진 앞에 성벽이 무너졌으며 신약에서는 예수님께서 맹인 바디매오를 고치시고 삭개오의 집에 유하신 곳입니다.',
    keyEvents: [
      { title: 'The walls of Jericho collapse', titleKo: '여리고 성벽의 붕괴', ref: ref(6, 6, 20, 'Josh 6:20', '수 6:20') },
      { title: 'Elisha heals Jericho’s waters', titleKo: '엘리사가 여리고의 물을 고침', ref: ref(12, 2, 19, '2 Kgs 2:19–22', '왕하 2:19–22', 22) },
      { title: 'Jesus calls Zacchaeus', titleKo: '삭개오를 부르신 예수님', ref: ref(42, 19, 1, 'Luke 19:1–10', '눅 19:1–10', 10) },
    ],
    scriptureRefs: [
      ref(6, 6, 20, 'Josh 6:20', '수 6:20'),
      ref(41, 10, 46, 'Mark 10:46', '막 10:46'),
      ref(42, 19, 1, 'Luke 19:1–10', '눅 19:1–10', 10),
    ],
    bookIds: [4, 5, 6, 12, 40, 41, 42],
  },
  {
    id: 'damascus',
    name: 'Damascus',
    nameKo: '다메섹',
    ancientName: 'Damascus (Aram)',
    modernName: 'Damascus, Syria',
    type: 'city',
    x: 398,
    y: 318,
    eras: ['patriarchs', 'divided-exile'],
    eraCoords: {
      patriarchs: [398, 318],
      'divided-exile': [296, 306],
    },
    aliasesEn: ['Aram-Damascus'],
    aliasesKo: ['다마스쿠스', '아람 다메섹'],
    summary:
      'Ancient oasis capital of Aram-Syria, connected to Abraham’s steward Eliezer, the Aramean wars with Israel, Naaman’s healing, and later Paul’s dramatic conversion on the road to Damascus.',
    summaryKo:
      '아람의 고대 수도이자 아브라함의 종 엘리에셀의 고향이며, 나아만 장군의 이야기와 훗날 사울(바울)이 부활하신 주님을 만난 회심의 도시입니다.',
    keyEvents: [
      { title: 'Abraham pursues kings past Damascus', titleKo: '롯을 구하려 다메섹까지 추격한 아브라함', ref: ref(1, 14, 15, 'Gen 14:15', '창 14:15') },
      { title: 'Naaman of Aram healed by Elisha', titleKo: '아람 군대 장관 나아만의 치유', ref: ref(12, 5, 1, '2 Kgs 5:1–14', '왕하 5:1–14', 14) },
      { title: 'Conversion of Saul on the Damascus Road', titleKo: '다메섹 도상에서 회심한 사울', ref: ref(44, 9, 3, 'Acts 9:3–6', '행 9:3–6', 6) },
    ],
    scriptureRefs: [
      ref(1, 15, 2, 'Gen 15:2', '창 15:2'),
      ref(12, 5, 12, '2 Kgs 5:12', '왕하 5:12'),
      ref(44, 9, 3, 'Acts 9:3–6', '행 9:3–6', 6),
    ],
    bookIds: [1, 10, 11, 12, 23, 44],
  },
  {
    id: 'haran',
    name: 'Haran',
    nameKo: '하란',
    ancientName: 'Harran (Paddan-aram)',
    modernName: 'Harran, Turkey',
    type: 'city',
    x: 505,
    y: 162,
    eras: ['patriarchs', 'divided-exile'],
    eraCoords: {
      patriarchs: [505, 162],
      'divided-exile': [418, 166],
    },
    tier: 'major',
    aliasesEn: ['Paddan-aram', 'Padan-aram'],
    aliasesKo: ['밧단아람'],
    summary:
      'Major northern Mesopotamian caravan crossroads where Terah settled after leaving Ur, Abraham received his call to go to Canaan at age 75, and Jacob served Laban for twenty years.',
    summaryKo:
      '우르를 떠난 데라가 머물고 아브라함이 75세에 가나안으로의 부르심을 받아 출발한 메소포타미아 북부의 요충지이며, 야곱이 라반의 집에서 20년간 머문 곳입니다.',
    keyEvents: [
      { title: 'God calls Abram out of Haran', titleKo: '하란에서 아브람을 부르신 하나님', ref: ref(1, 12, 1, 'Gen 12:1–5', '창 12:1–5', 5) },
      { title: 'Rebekah chosen for Isaac', titleKo: '이삭의 아내 리브가를 맞이함', ref: ref(1, 24, 10, 'Gen 24:10–15', '창 24:10–15', 15) },
      { title: 'Jacob marries Leah & Rachel', titleKo: '야곱이 레아와 라헬을 얻음', ref: ref(1, 29, 4, 'Gen 29:4–28', '창 29:4–28', 28) },
    ],
    scriptureRefs: [
      ref(1, 11, 31, 'Gen 11:31', '창 11:31'),
      ref(1, 12, 4, 'Gen 12:4–5', '창 12:4–5', 5),
      ref(1, 29, 4, 'Gen 29:4', '창 29:4'),
    ],
    bookIds: [1, 12, 23],
  },
  {
    id: 'babylon',
    name: 'Babylon',
    nameKo: '바벨론',
    ancientName: 'Babel / Babilim',
    modernName: 'Hillah (Babil), Iraq',
    type: 'city',
    x: 682,
    y: 392,
    eras: ['patriarchs', 'divided-exile'],
    eraCoords: {
      patriarchs: [725, 392],
      'divided-exile': [672, 412],
    },
    tier: 'major',
    aliasesEn: ['Babel', 'Shinar', 'Chaldea'],
    aliasesKo: ['바벨', '바벨탑', '갈대아'],
    summary:
      'Site of the Tower of Babel on the plain of Shinar and later Nebuchadnezzar’s glittering imperial capital, where Daniel, Shadrach, Meshach, Abednego, and the Judean exiles wept by its rivers.',
    summaryKo:
      '시날 평지 바벨탑의 현장이자 훗날 느부갓네살의 바벨론 제국 수도입니다. 남유다 포로들이 강가에서 시온을 기억하며 울었고 다니엘과 세 친구가 신앙을 지킨 곳입니다.',
    keyEvents: [
      { title: 'The Tower of Babel', titleKo: '바벨탑과 언어의 혼잡', ref: ref(1, 11, 1, 'Gen 11:1–9', '창 11:1–9', 9) },
      { title: 'Daniel in Nebuchadnezzar’s court', titleKo: '바벨론 궁정의 다니엘', ref: ref(27, 1, 1, 'Dan 1:1–8', '단 1:1–8', 8) },
      { title: 'By the rivers of Babylon', titleKo: '바벨론의 여러 강변에서', ref: ref(19, 137, 1, 'Ps 137:1–4', '시 137:1–4', 4) },
    ],
    scriptureRefs: [
      ref(1, 11, 9, 'Gen 11:9', '창 11:9'),
      ref(12, 25, 11, '2 Kgs 25:11', '왕하 25:11'),
      ref(19, 137, 1, 'Ps 137:1', '시 137:1'),
      ref(27, 3, 1, 'Dan 3:1', '단 3:1'),
    ],
    bookIds: [1, 12, 19, 23, 24, 27],
  },
  {
    id: 'mt-carmel',
    name: 'Mount Carmel',
    nameKo: '갈멜산',
    ancientName: 'Karmel (Garden-land)',
    modernName: 'Mount Carmel, Haifa',
    type: 'mountain',
    x: 374,
    y: 192,
    eras: ['tribes-kingdom', 'divided-exile'],
    eraCoords: {
      'tribes-kingdom': [374, 192],
      'divided-exile': [225, 344],
    },
    aliasesEn: ['Carmel'],
    aliasesKo: ['갈멜'],
    summary:
      'Wooded coastal ridge overlooking the Mediterranean where the prophet Elijah challenged 450 prophets of Baal and fire fell from heaven to vindicate the LORD.',
    summaryKo:
      '지중해를 내려다보는 산맥으로, 선지자 엘리야가 바알 선지자 450명과 대결하여 하늘에서 불이 내려오는 승리를 거두고 가뭄 끝에 비를 기도한 장소입니다.',
    keyEvents: [
      { title: 'Elijah’s contest with the prophets of Baal', titleKo: '엘리야와 바알 선지자들의 대결', ref: ref(11, 18, 19, '1 Kgs 18:19–39', '왕상 18:19–39', 39) },
      { title: 'Elijah prays for rain', titleKo: '작은 구름을 바라본 엘리야의 기도', ref: ref(11, 18, 42, '1 Kgs 18:42–45', '왕상 18:42–45', 45) },
    ],
    scriptureRefs: [
      ref(11, 18, 19, '1 Kgs 18:19', '왕상 18:19'),
      ref(11, 18, 38, '1 Kgs 18:38', '왕상 18:38'),
      ref(22, 7, 5, 'Song 7:5', '아 7:5'),
    ],
    bookIds: [11, 12, 22, 23],
  },

  // ===================== ERA 1: WORLD OF THE PATRIARCHS =====================
  {
    id: 'ur',
    name: 'Ur of the Chaldeans',
    nameKo: '갈대아 우르',
    ancientName: 'Ur (Urim)',
    modernName: 'Tell el-Muqayyar, Iraq',
    type: 'city',
    x: 816,
    y: 472,
    eras: ['patriarchs'],
    tier: 'major',
    caseSensitiveEn: true,
    aliasesEn: ['Ur of the Chaldees', 'Ur'],
    aliasesKo: ['우르'],
    summary:
      'Thriving Sumerian metropolis near the mouth of the Euphrates with a towering ziggurat—the birthplace of Abram from which God called him to walk by faith into an unknown land.',
    summaryKo:
      '유브라데 강 하류에 번영했던 수메르 문명의 대도시로, 아브람이 태어나 하나님을 따라 믿음의 첫발을 내디딘 출발지입니다.',
    keyEvents: [
      { title: 'Terah & Abram depart Ur', titleKo: '갈대아 우르를 떠난 데라와 아브람', ref: ref(1, 11, 31, 'Gen 11:31', '창 11:31') },
      { title: 'Stephen recalls God’s glory in Ur', titleKo: '스데반이 회상한 메소포타미아의 부르심', ref: ref(44, 7, 2, 'Acts 7:2–4', '행 7:2–4', 4) },
    ],
    scriptureRefs: [
      ref(1, 11, 28, 'Gen 11:28', '창 11:28'),
      ref(1, 11, 31, 'Gen 11:31', '창 11:31'),
      ref(1, 15, 7, 'Gen 15:7', '창 15:7'),
      ref(16, 9, 7, 'Neh 9:7', '느 9:7'),
    ],
    bookIds: [1, 16, 44],
  },
  {
    id: 'bethel',
    name: 'Bethel',
    nameKo: '베델',
    ancientName: 'Luz',
    modernName: 'Beitin, West Bank',
    type: 'landmark',
    x: 344,
    y: 404,
    eras: ['patriarchs'],
    aliasesEn: ['Luz', 'House of God'],
    aliasesKo: ['루스', '하나님의 집'],
    summary:
      'Ridge town north of Jerusalem where Abram built an altar, and where fleeing Jacob dreamed of a stairway reaching to heaven with angels ascending and descending.',
    summaryKo:
      '아브람이 제단을 쌓았고 형 에서를 피해 도망하던 야곱이 하늘에 닿은 사닥다리 환상을 보고 ‘하나님의 집’이라 이름 붙인 언약의 장소입니다.',
    keyEvents: [
      { title: 'Abram pitches his tent at Bethel', titleKo: '베델 동쪽 산에 제단을 쌓은 아브람', ref: ref(1, 12, 8, 'Gen 12:8', '창 12:8') },
      { title: 'Jacob’s Ladder dream', titleKo: '야곱의 사닥다리 꿈과 돌기둥 서원', ref: ref(1, 28, 11, 'Gen 28:11–19', '창 28:11–19', 19) },
      { title: 'God renames Jacob “Israel”', titleKo: '베델에서 다시 복 주신 하나님', ref: ref(1, 35, 9, 'Gen 35:9–15', '창 35:9–15', 15) },
    ],
    scriptureRefs: [
      ref(1, 12, 8, 'Gen 12:8', '창 12:8'),
      ref(1, 28, 19, 'Gen 28:19', '창 28:19'),
      ref(1, 35, 1, 'Gen 35:1', '창 35:1'),
    ],
    bookIds: [1, 6, 7, 11],
  },
  {
    id: 'sodom',
    name: 'Sodom & Plain of Jordan',
    nameKo: '소돔과 요단 들',
    ancientName: 'Cities of the Plain',
    modernName: 'Southern Dead Sea Basin',
    type: 'landmark',
    x: 368,
    y: 462,
    eras: ['patriarchs'],
    aliasesEn: ['Sodom', 'Gomorrah', 'Zoar'],
    aliasesKo: ['소돔', '고모라', '소알'],
    summary:
      'Lush valley plain chosen by Lot for its well-watered pastures, later destroyed in judgment by fire and sulfur after Abraham’s bold intercession.',
    summaryKo:
      '물 넉넉한 땅을 보고 롯이 선택해 거주했으나 죄악이 관영하여 아브라함의 중보기도 후 불과 유황의 심판을 받은 사해 남단 평지입니다.',
    keyEvents: [
      { title: 'Lot chooses the Jordan Plain', titleKo: '소돔 성읍을 택한 롯', ref: ref(1, 13, 10, 'Gen 13:10–12', '창 13:10–12', 12) },
      { title: 'Abraham intercedes for Sodom', titleKo: '의인 열 명을 위한 아브라함의 중보', ref: ref(1, 18, 22, 'Gen 18:22–33', '창 18:22–33', 33) },
      { title: 'Judgment of Sodom & Gomorrah', titleKo: '소돔과 고모라의 멸망', ref: ref(1, 19, 24, 'Gen 19:24–28', '창 19:24–28', 28) },
    ],
    scriptureRefs: [
      ref(1, 13, 10, 'Gen 13:10', '창 13:10'),
      ref(1, 18, 23, 'Gen 18:23', '창 18:23'),
      ref(1, 19, 24, 'Gen 19:24', '창 19:24'),
    ],
    bookIds: [1, 5, 23, 61, 65],
  },
  {
    id: 'gerar',
    name: 'Gerar',
    nameKo: '그랄',
    ancientName: 'Gerar',
    modernName: 'Tel Haror, Israel',
    type: 'city',
    x: 288,
    y: 454,
    eras: ['patriarchs'],
    aliasesEn: ['Abimelech'],
    aliasesKo: ['아비멜렉'],
    summary:
      'Philistine border town in the western Negev where both Abraham and Isaac sojourned during famine and dug wells of living water.',
    summaryKo:
      '기근을 피해 아브라함과 이삭이 머물렀던 블레셋 접경 성읍으로, 이삭이 백 배의 결실을 거두고 르호봇 우물을 판 곳입니다.',
    keyEvents: [
      { title: 'Abraham & Abimelech at Gerar', titleKo: '그랄 왕 아비멜렉과 아브라함', ref: ref(1, 20, 1, 'Gen 20:1–18', '창 20:1–18', 18) },
      { title: 'Isaac reaps a hundredfold & digs Rehoboth', titleKo: '이삭의 백 배 결실과 르호봇 우물', ref: ref(1, 26, 12, 'Gen 26:12–22', '창 26:12–22', 22) },
    ],
    scriptureRefs: [
      ref(1, 20, 1, 'Gen 20:1', '창 20:1'),
      ref(1, 26, 1, 'Gen 26:1', '창 26:1'),
      ref(1, 26, 22, 'Gen 26:22', '창 26:22'),
    ],
    bookIds: [1],
  },
  {
    id: 'egypt-delta',
    name: 'Egypt (Nile Delta)',
    nameKo: '애굽 (나일 삼각주)',
    ancientName: 'Mizraim / Goshen',
    modernName: 'Lower Egypt (Cairo / Delta)',
    type: 'region-center',
    x: 158,
    y: 525,
    eras: ['patriarchs'],
    tier: 'major',
    aliasesEn: ['Egypt', 'Nile', 'Pharaoh', 'Goshen'],
    aliasesKo: ['애굽', '이집트', '나일강'],
    summary:
      'Breadbasket of the ancient Near East watered by the Nile—where Abram went in famine, Joseph rose from prison to prime minister, and Jacob’s seventy descendants settled in Goshen.',
    summaryKo:
      '나일강의 풍요로 고대 근동의 곡창지대였던 애굽은 기근 때 아브람이 내려갔고, 요셉이 총리가 되어 야곱의 가족을 고센 땅으로 인도해 큰 민족을 이룬 곳입니다.',
    keyEvents: [
      { title: 'Abram sojourns in Egypt during famine', titleKo: '기근을 피해 애굽에 내려간 아브람', ref: ref(1, 12, 10, 'Gen 12:10', '창 12:10') },
      { title: 'Joseph interprets Pharaoh’s dreams', titleKo: '바로의 꿈을 해석하고 총리가 된 요셉', ref: ref(1, 41, 39, 'Gen 41:39–44', '창 41:39–44', 44) },
      { title: 'Jacob’s family settles in Goshen', titleKo: '고센 땅에 정착한 야곱의 가족', ref: ref(1, 47, 11, 'Gen 47:11', '창 47:11') },
    ],
    scriptureRefs: [
      ref(1, 12, 10, 'Gen 12:10', '창 12:10'),
      ref(1, 41, 41, 'Gen 41:41', '창 41:41'),
      ref(1, 46, 28, 'Gen 46:28', '창 46:28'),
      ref(1, 50, 24, 'Gen 50:24', '창 50:24'),
    ],
    bookIds: [1, 2],
  },
  {
    id: 'peniel',
    name: 'Peniel (Jabbok)',
    nameKo: '브니엘 (얍복강)',
    ancientName: 'Penuel',
    modernName: 'Tulul edh-Dhahab, Jordan',
    type: 'landmark',
    x: 374,
    y: 382,
    eras: ['patriarchs'],
    aliasesEn: ['Penuel', 'Jabbok', 'Mahanaim'],
    aliasesKo: ['브누엘', '얍복', '마하나임'],
    summary:
      'Ford of the Jabbok River east of the Jordan where Jacob wrestled with God until daybreak, received the new name “Israel,” and reconciled with his brother Esau.',
    summaryKo:
      '요단 동편 얍복 나루터로, 야곱이 밤새 하나님과 씨름하여 ‘이스라엘’이라는 새 이름을 받고 형 에서와 화해한 은혜의 장소입니다.',
    keyEvents: [
      { title: 'Jacob wrestles with God & is named Israel', titleKo: '얍복강 씨름과 이스라엘 새 이름', ref: ref(1, 32, 24, 'Gen 32:24–30', '창 32:24–30', 30) },
      { title: 'Reconciliation of Jacob and Esau', titleKo: '야곱과 에서의 눈물의 화해', ref: ref(1, 33, 4, 'Gen 33:4', '창 33:4') },
    ],
    scriptureRefs: [
      ref(1, 32, 28, 'Gen 32:28', '창 32:28'),
      ref(1, 32, 30, 'Gen 32:30', '창 32:30'),
      ref(1, 33, 4, 'Gen 33:4', '창 33:4'),
    ],
    bookIds: [1],
  },

  // ===================== ERA 2: THE EXODUS & WILDERNESS =====================
  {
    id: 'rameses',
    name: 'Rameses (Goshen)',
    nameKo: '라암셋 (고센)',
    ancientName: 'Pi-Ramesses / Avaris',
    modernName: 'Qantir, Eastern Nile Delta',
    type: 'city',
    x: 245,
    y: 205,
    eras: ['exodus'],
    tier: 'major',
    aliasesEn: ['Goshen', 'Pithom', 'Raamses'],
    aliasesKo: ['고센', '비돔'],
    summary:
      'Store city in the eastern Nile Delta built by Hebrew labor—the staging point from which 600,000 Israelite men plus families marched out on the night of the first Passover.',
    summaryKo:
      '이스라엘 백성이 강제 노역으로 세운 애굽 동부 델타의 국고성이며, 첫 유월절 밤 해방되어 출애굽 대장정을 시작한 출발점입니다.',
    keyEvents: [
      { title: 'Israelites build Pithom & Rameses', titleKo: '국고성 비돔과 라암셋 건축', ref: ref(2, 1, 11, 'Exod 1:11', '출 1:11') },
      { title: 'First Passover & Departure from Rameses', titleKo: '첫 유월절과 라암셋 출발', ref: ref(2, 12, 37, 'Exod 12:37', '출 12:37') },
    ],
    scriptureRefs: [
      ref(2, 1, 11, 'Exod 1:11', '출 1:11'),
      ref(2, 12, 37, 'Exod 12:37', '출 12:37'),
      ref(4, 33, 3, 'Num 33:3', '민 33:3'),
    ],
    bookIds: [2, 4],
  },
  {
    id: 'succoth',
    name: 'Succoth & Etham',
    nameKo: '숙곳과 에담',
    ancientName: 'Tjeku',
    modernName: 'Tell el-Maskhuta, Egypt',
    type: 'wilderness',
    x: 295,
    y: 242,
    eras: ['exodus'],
    aliasesEn: ['Succoth', 'Etham'],
    aliasesKo: ['숙곳', '에담'],
    summary:
      'First encampment on the edge of the wilderness where the LORD began guiding Israel visibly in a pillar of cloud by day and a pillar of fire by night.',
    summaryKo:
      '라암셋을 떠나 처음 진을 친 광야 어귀로, 하나님께서 낮에는 구름 기둥, 밤에는 불 기둥으로 이스라엘을 인도하기 시작하신 곳입니다.',
    keyEvents: [
      { title: 'Pillar of cloud & pillar of fire', titleKo: '구름 기둥과 불 기둥의 인도', ref: ref(2, 13, 20, 'Exod 13:20–22', '출 13:20–22', 22) },
    ],
    scriptureRefs: [
      ref(2, 12, 37, 'Exod 12:37', '출 12:37'),
      ref(2, 13, 20, 'Exod 13:20–22', '출 13:20–22', 22),
    ],
    bookIds: [2, 4],
  },
  {
    id: 'red-sea',
    name: 'Red Sea Crossing (Yam Suph)',
    nameKo: '홍해 도하 지점',
    ancientName: 'Yam Suph / Pi-hahiroth',
    modernName: 'Northern Gulf of Suez / Bitter Lakes',
    type: 'water',
    x: 336,
    y: 288,
    eras: ['exodus'],
    tier: 'major',
    aliasesEn: ['Red Sea', 'Sea of Reeds', 'Pi-hahiroth'],
    aliasesKo: ['홍해', '갈대 바다', '비하히롯'],
    summary:
      'Site of Israel’s supreme deliverance: the LORD drove back the sea with a strong east wind so His people crossed on dry ground while Pharaoh’s chariots were swept away.',
    summaryKo:
      '하나님께서 큰 동풍으로 바닷물을 가르시어 이스라엘이 마른 땅처럼 건너고, 뒤쫓던 바로의 병거가 수장되어 구원의 노래를 부른 기적의 현장입니다.',
    keyEvents: [
      { title: 'Moses parts the Red Sea', titleKo: '홍해가 갈라지는 기적', ref: ref(2, 14, 21, 'Exod 14:21–29', '출 14:21–29', 29) },
      { title: 'Song of Moses & Miriam', titleKo: '모세와 미리암의 승리의 노래', ref: ref(2, 15, 1, 'Exod 15:1–21', '출 15:1–21', 21) },
    ],
    scriptureRefs: [
      ref(2, 14, 21, 'Exod 14:21', '출 14:21'),
      ref(2, 15, 1, 'Exod 15:1', '출 15:1'),
      ref(19, 106, 9, 'Ps 106:9', '시 106:9'),
      ref(58, 11, 29, 'Heb 11:29', '히 11:29'),
    ],
    bookIds: [2, 4, 6, 19, 58],
  },
  {
    id: 'marah',
    name: 'Marah',
    nameKo: '마라',
    ancientName: 'Marah (Bitterness)',
    modernName: 'Ain Hawarah, Sinai',
    type: 'wilderness',
    x: 382,
    y: 344,
    eras: ['exodus'],
    summary:
      'Three days into the Wilderness of Shur, God showed Moses a piece of wood to sweeten the bitter spring and revealed Himself as “the LORD who heals you” (Yahweh Rapha).',
    summaryKo:
      '수르 광야 사흘 길에서 만난 쓴물 샘으로, 하나님께서 한 나무를 지시하여 물을 달게 하시고 ‘치료하는 여호와(여호와 라파)’로 자신을 계시하신 곳입니다.',
    keyEvents: [
      { title: 'Bitter waters made sweet', titleKo: '마라의 쓴물이 단물로 변함', ref: ref(2, 15, 23, 'Exod 15:23–26', '출 15:23–26', 26) },
    ],
    scriptureRefs: [
      ref(2, 15, 23, 'Exod 15:23–26', '출 15:23–26', 26),
      ref(4, 33, 8, 'Num 33:8', '민 33:8'),
    ],
    bookIds: [2, 4],
  },
  {
    id: 'elim',
    name: 'Elim',
    nameKo: '엘림',
    ancientName: 'Elim',
    modernName: 'Wadi Gharandel, Sinai',
    type: 'wilderness',
    x: 416,
    y: 392,
    eras: ['exodus'],
    summary:
      'Desert oasis of refreshing grace featuring twelve springs of water and seventy palm trees where Israel camped after the testing at Marah.',
    summaryKo:
      '물샘 열둘과 종려나무 일흔 그루가 있던 광야의 오아시스로, 마라의 시험 이후 지친 이스라엘 백성이 쉼을 얻은 은혜의 처소입니다.',
    keyEvents: [
      { title: 'Encampment at 12 springs & 70 palms', titleKo: '물샘 열둘과 종려나무 일흔 그루의 쉼', ref: ref(2, 15, 27, 'Exod 15:27', '출 15:27') },
    ],
    scriptureRefs: [
      ref(2, 15, 27, 'Exod 15:27', '출 15:27'),
      ref(4, 33, 9, 'Num 33:9', '민 33:9'),
    ],
    bookIds: [2, 4],
  },
  {
    id: 'wilderness-sin',
    name: 'Wilderness of Sin',
    nameKo: '신 광야',
    ancientName: 'Wilderness of Sin',
    modernName: 'El-Markha Plain, Sinai',
    type: 'wilderness',
    x: 465,
    y: 446,
    eras: ['exodus'],
    aliasesEn: ['Manna', 'Quail'],
    aliasesKo: ['만나', '메추라기'],
    summary:
      'Arid plain between Elim and Sinai where the LORD rained daily bread from heaven—manna—and sent quail to sustain Israel throughout their forty-year journey.',
    summaryKo:
      '엘림과 시내산 사이의 광야로, 하나님께서 하늘에서 만나와 메추라기를 내려 주시며 안식일의 규례와 일용할 양식의 믿음을 가르치신 곳입니다.',
    keyEvents: [
      { title: 'Manna & Quail sent from heaven', titleKo: '하늘의 양식 만나와 메추라기', ref: ref(2, 16, 4, 'Exod 16:4–15', '출 16:4–15', 15) },
    ],
    scriptureRefs: [
      ref(2, 16, 1, 'Exod 16:1–4', '출 16:1–4', 4),
      ref(43, 6, 31, 'John 6:31–35', '요 6:31–35', 35),
    ],
    bookIds: [2, 4, 43],
  },
  {
    id: 'rephidim',
    name: 'Rephidim',
    nameKo: '르비딤',
    ancientName: 'Massah & Meribah',
    modernName: 'Wadi Feiran, Sinai',
    type: 'battle',
    x: 505,
    y: 492,
    eras: ['exodus'],
    aliasesEn: ['Massah', 'Meribah', 'Amalek'],
    aliasesKo: ['맛사', '므리바', '아말렉'],
    summary:
      'Valley approaching Sinai where Moses struck the rock for water, and where Joshua defeated Amalek as Aaron and Hur held up Moses’ hands in prayer (“Yahweh Nissi”).',
    summaryKo:
      '모세가 반석을 쳐서 생수를 낸 곳이자, 아론과 훌이 모세의 손을 들어 기도하는 가운데 여호수아가 아말렉을 물리치고 ‘여호와 닛시’ 제단을 쌓은 장소입니다.',
    keyEvents: [
      { title: 'Water from the rock at Horeb', titleKo: '반석에서 터져 나온 생수', ref: ref(2, 17, 6, 'Exod 17:6', '출 17:6') },
      { title: 'Victory over Amalek (Yahweh Nissi)', titleKo: '아말렉과의 전투와 여호와 닛시', ref: ref(2, 17, 11, 'Exod 17:11–15', '출 17:11–15', 15) },
    ],
    scriptureRefs: [
      ref(2, 17, 1, 'Exod 17:1–7', '출 17:1–7', 7),
      ref(2, 17, 15, 'Exod 17:15', '출 17:15'),
      ref(46, 10, 4, '1 Cor 10:4', '고전 10:4'),
    ],
    bookIds: [2, 4, 46],
  },
  {
    id: 'mt-sinai',
    name: 'Mount Sinai (Horeb)',
    nameKo: '시내산 (호렙산)',
    ancientName: 'Horeb / Mountain of God',
    modernName: 'Jebel Musa, South Sinai',
    type: 'mountain',
    x: 546,
    y: 526,
    eras: ['exodus'],
    tier: 'major',
    aliasesEn: ['Sinai', 'Horeb', 'Mount Horeb', 'Ten Commandments'],
    aliasesKo: ['시내산', '호렙산', '호렙', '십계명'],
    summary:
      'Sacred mountain of God’s covenant: here Moses saw the burning bush, received the Ten Commandments and Tabernacle blueprint amid thunder and fire, and centuries later Elijah heard God’s gentle whisper.',
    summaryKo:
      '모세가 떨기나무 불꽃 가운데 부르심을 받고, 출애굽 후 이스라엘과 언약을 맺으며 십계명과 성막의 식양을 받은 거룩한 산입니다. 훗날 엘리야가 세미한 음성을 들은 곳이기도 합니다.',
    keyEvents: [
      { title: 'Moses & the Burning Bush', titleKo: '타지 않는 떨기나무의 소명', ref: ref(2, 3, 1, 'Exod 3:1–14', '출 3:1–14', 14) },
      { title: 'The Ten Commandments given', titleKo: '십계명과 시내산 언약 수여', ref: ref(2, 20, 1, 'Exod 20:1–17', '출 20:1–17', 17) },
      { title: 'Tabernacle erected & filled with glory', titleKo: '성막 완공과 여호와의 영광 충만', ref: ref(2, 40, 34, 'Exod 40:34–38', '출 40:34–38', 38) },
    ],
    scriptureRefs: [
      ref(2, 3, 1, 'Exod 3:1', '출 3:1'),
      ref(2, 19, 18, 'Exod 19:18–20', '출 19:18–20', 20),
      ref(2, 20, 1, 'Exod 20:1–17', '출 20:1–17', 17),
      ref(11, 19, 8, '1 Kgs 19:8–12', '왕상 19:8–12', 12),
    ],
    bookIds: [2, 3, 4, 5, 11, 48, 58],
  },
  {
    id: 'kadesh-barnea',
    name: 'Kadesh Barnea',
    nameKo: '가데스 바네아',
    ancientName: 'En-mishpat / Kadesh',
    modernName: 'Ein el-Qudeirat, Sinai/Negev',
    type: 'wilderness',
    x: 642,
    y: 256,
    eras: ['exodus'],
    tier: 'major',
    aliasesEn: ['Kadesh', 'Paran'],
    aliasesKo: ['가데스', '바란 광야'],
    summary:
      'Strategic desert oasis on the southern frontier of Canaan from which Moses dispatched the twelve spies, and where Israel lingered during much of the forty years of wandering.',
    summaryKo:
      '가나안 남방 경계의 오아시스로, 모세가 열두 정탐꾼을 파송한 곳이며 불신앙의 보고 이후 이스라엘이 광야 40년 세월의 중심 거점으로 삼았던 곳입니다.',
    keyEvents: [
      { title: 'Twelve spies sent into Canaan', titleKo: '열두 정탐꾼 파송과 갈렙·여호수아의 믿음', ref: ref(4, 13, 26, 'Num 13:26–33', '민 13:26–33', 33) },
      { title: 'Death of Miriam & waters of Meribah', titleKo: '미리암의 별세와 므리바 반석 사건', ref: ref(4, 20, 1, 'Num 20:1–13', '민 20:1–13', 13) },
    ],
    scriptureRefs: [
      ref(4, 13, 26, 'Num 13:26', '민 13:26'),
      ref(4, 14, 34, 'Num 14:34', '민 14:34'),
      ref(4, 20, 1, 'Num 20:1', '민 20:1'),
      ref(5, 1, 19, 'Deut 1:19', '신 1:19'),
    ],
    bookIds: [4, 5],
  },
  {
    id: 'ezion-geber',
    name: 'Ezion-Geber',
    nameKo: '에시온게벨',
    ancientName: 'Elath / Ezion-geber',
    modernName: 'Aqaba / Eilat',
    type: 'port',
    x: 696,
    y: 374,
    eras: ['exodus'],
    aliasesEn: ['Elath', 'Ezion-geber'],
    aliasesKo: ['엘랏'],
    summary:
      'Head of the Gulf of Aqaba where Israel turned northward around Edom, and where King Solomon later constructed his merchant fleet.',
    summaryKo:
      '아카바만 최북단 항구로, 이스라엘이 에돔 땅을 우회하며 지나갔고 훗날 솔로몬 왕이 무역 선단을 건조한 곳입니다.',
    keyEvents: [
      { title: 'Israel bypasses Edom past Ezion-Geber', titleKo: '에시온게벨을 지나 에돔을 우회함', ref: ref(5, 2, 8, 'Deut 2:8', '신 2:8') },
      { title: 'Solomon’s fleet at Ezion-Geber', titleKo: '솔로몬의 무역 선단 건조', ref: ref(11, 9, 26, '1 Kgs 9:26', '왕상 9:26') },
    ],
    scriptureRefs: [
      ref(4, 33, 35, 'Num 33:35', '민 33:35'),
      ref(5, 2, 8, 'Deut 2:8', '신 2:8'),
      ref(11, 9, 26, '1 Kgs 9:26', '왕상 9:26'),
    ],
    bookIds: [4, 5, 11],
  },
  {
    id: 'mt-hor-edom',
    name: 'Mount Hor & Edom',
    nameKo: '호르산과 에돔',
    ancientName: 'Seir / Edom',
    modernName: 'Jebel Haroun / Petra Region, Jordan',
    type: 'mountain',
    x: 758,
    y: 288,
    eras: ['exodus'],
    aliasesEn: ['Mount Hor', 'Edom', 'Seir'],
    aliasesKo: ['호르산', '에돔', '세일산'],
    summary:
      'Rugged sandstone peaks on the border of Edom where Aaron the High Priest passed his priestly garments to Eleazar and died, and along whose bypass the bronze serpent was lifted up.',
    summaryKo:
      '에돔 접경의 험준한 산으로, 대제사장 아론이 아들 엘르아살에게 직분을 물려주고 세상을 떠났으며 백성이 놋뱀을 바라보고 살아난 길목입니다.',
    keyEvents: [
      { title: 'Death of Aaron on Mount Hor', titleKo: '호르산에서 아론의 별세', ref: ref(4, 20, 22, 'Num 20:22–29', '민 20:22–29', 29) },
      { title: 'The Bronze Serpent lifted up', titleKo: '광야의 놋뱀 사건', ref: ref(4, 21, 8, 'Num 21:8–9', '민 21:8–9', 9) },
    ],
    scriptureRefs: [
      ref(4, 20, 28, 'Num 20:28', '민 20:28'),
      ref(4, 21, 8, 'Num 21:8–9', '민 21:8–9', 9),
      ref(43, 3, 14, 'John 3:14', '요 3:14'),
    ],
    bookIds: [4, 5, 43],
  },
  {
    id: 'plains-moab',
    name: 'Plains of Moab',
    nameKo: '모압 평지',
    ancientName: 'Shittim / Plains of Moab',
    modernName: 'East Jordan Valley opposite Jericho',
    type: 'landmark',
    x: 785,
    y: 138,
    eras: ['exodus'],
    aliasesEn: ['Moab', 'Shittim'],
    aliasesKo: ['모압', '싯딤'],
    summary:
      'Final encampment east of the Jordan River where Balaam blessed Israel, Moses delivered the covenant sermons of Deuteronomy, and Joshua prepared to cross the Jordan.',
    summaryKo:
      '요단강 동편의 마지막 진영으로, 발람이 이스라엘을 축복하고 모세가 신명기의 고별 설교를 선포하며 요단 도하를 준비한 곳입니다.',
    keyEvents: [
      { title: 'Balaam’s oracles of blessing', titleKo: '발람의 축복 예언', ref: ref(4, 24, 17, 'Num 24:17', '민 24:17') },
      { title: 'Moses delivers Deuteronomy', titleKo: '모세의 신명기 언약 설교', ref: ref(5, 1, 5, 'Deut 1:5', '신 1:5') },
    ],
    scriptureRefs: [
      ref(4, 22, 1, 'Num 22:1', '민 22:1'),
      ref(5, 29, 1, 'Deut 29:1', '신 29:1'),
      ref(6, 3, 1, 'Josh 3:1', '수 3:1'),
    ],
    bookIds: [4, 5, 6],
  },
  {
    id: 'mt-nebo',
    name: 'Mount Nebo (Pisgah)',
    nameKo: '느보산 (비스가)',
    ancientName: 'Pisgah / Nebo',
    modernName: 'Mount Nebo, Jordan',
    type: 'mountain',
    x: 788,
    y: 108,
    eras: ['exodus'],
    tier: 'major',
    aliasesEn: ['Nebo', 'Pisgah'],
    aliasesKo: ['느보산', '비스가산'],
    summary:
      'Commanding ridge overlooking the Jordan Valley and Jericho where the LORD showed 120-year-old Moses the entire Promised Land before his death.',
    summaryKo:
      '요단 계곡과 여리고를 한눈에 내려다보는 산봉우리로, 120세의 모세가 약속의 땅 전역을 바라본 뒤 하나님 품에 안긴 곳입니다.',
    keyEvents: [
      { title: 'Moses views the Promised Land & dies', titleKo: '약속의 땅을 바라본 모세의 마지막', ref: ref(5, 34, 1, 'Deut 34:1–6', '신 34:1–6', 6) },
    ],
    scriptureRefs: [
      ref(5, 32, 49, 'Deut 32:49', '신 32:49'),
      ref(5, 34, 1, 'Deut 34:1–5', '신 34:1–5', 5),
    ],
    bookIds: [5],
  },

  // ===================== ERA 3: TWELVE TRIBES & UNITED KINGDOM =====================
  {
    id: 'dan',
    name: 'Dan',
    nameKo: '단',
    ancientName: 'Laish / Leshem',
    modernName: 'Tel Dan, Northern Israel',
    type: 'city',
    x: 562,
    y: 44,
    eras: ['tribes-kingdom'],
    caseSensitiveEn: true,
    aliasesEn: ['Laish', 'Tel Dan'],
    aliasesKo: ['라이스'],
    summary:
      'Lush spring-fed city at the foot of Mount Hermon marking Israel’s northern boundary (“from Dan to Beersheba”), where Jeroboam later erected a golden calf shrine.',
    summaryKo:
      '헐몬산 기슭의 풍부한 수원지에 자리한 이스라엘 최북단 성읍으로, 단 지파가 정착했고 훗날 여로보암이 금송아지 산당을 세운 곳입니다.',
    keyEvents: [
      { title: 'Tribe of Dan settles Laish', titleKo: '단 지파의 라이스 점령', ref: ref(7, 18, 29, 'Judg 18:29', '삿 18:29') },
      { title: 'Jeroboam’s golden calf at Dan', titleKo: '여로보암의 금송아지 우상 설치', ref: ref(11, 12, 29, '1 Kgs 12:29', '왕상 12:29') },
    ],
    scriptureRefs: [
      ref(7, 18, 29, 'Judg 18:29', '삿 18:29'),
      ref(10, 24, 2, '2 Sam 24:2', '삼하 24:2'),
      ref(11, 12, 29, '1 Kgs 12:29', '왕상 12:29'),
    ],
    bookIds: [7, 10, 11],
  },
  {
    id: 'hazor',
    name: 'Hazor',
    nameKo: '하솔',
    ancientName: 'Hazor',
    modernName: 'Tel Hazor, Upper Galilee',
    type: 'battle',
    x: 552,
    y: 96,
    eras: ['tribes-kingdom'],
    summary:
      '“Head of all those kingdoms” in northern Canaan—captured by Joshua, later defeated by Deborah and Barak against Sisera’s chariots, and fortified by King Solomon.',
    summaryKo:
      '가나안 북부 왕국들의 맹주였던 대성읍으로, 여호수아가 정복하고 사사 드보라와 바락이 시스라의 철병거를 격파했으며 솔로몬이 요새화했습니다.',
    keyEvents: [
      { title: 'Joshua conquers northern coalition at Hazor', titleKo: '여호수아의 하솔 정복', ref: ref(6, 11, 10, 'Josh 11:10–13', '수 11:10–13', 13) },
      { title: 'Solomon fortifies Hazor, Megiddo & Gezer', titleKo: '솔로몬의 하솔·므깃도·게셀 요새화', ref: ref(11, 9, 15, '1 Kgs 9:15', '왕상 9:15') },
    ],
    scriptureRefs: [
      ref(6, 11, 10, 'Josh 11:10', '수 11:10'),
      ref(7, 4, 2, 'Judg 4:2', '삿 4:2'),
      ref(11, 9, 15, '1 Kgs 9:15', '왕상 9:15'),
    ],
    bookIds: [6, 7, 11],
  },
  {
    id: 'megiddo',
    name: 'Megiddo',
    nameKo: '므깃도',
    ancientName: 'Har-Megiddo (Armageddon)',
    modernName: 'Tel Megiddo, Israel',
    type: 'battle',
    x: 422,
    y: 236,
    eras: ['tribes-kingdom'],
    tier: 'major',
    aliasesEn: ['Armageddon', 'Har-Megiddo'],
    aliasesKo: ['아마겟돈'],
    summary:
      'Commanding fortress guarding the mountain pass into the Jezreel Valley—fortified by Solomon for his chariot corps and the namesake of Revelation’s Armageddon.',
    summaryKo:
      '이스르엘 평야로 통하는 전략적 고개를 지키는 요새로, 솔로몬의 병거 성읍이었고 요한계시록 ‘아마겟돈’의 지명 유래가 된 격전지입니다.',
    keyEvents: [
      { title: 'Deborah & Barak’s victory by the waters of Megiddo', titleKo: '므깃도 물가에서 드보라와 바락의 승리', ref: ref(7, 5, 19, 'Judg 5:19', '삿 5:19') },
      { title: 'Solomon’s chariot city', titleKo: '솔로몬의 병거 요새 건축', ref: ref(11, 9, 15, '1 Kgs 9:15', '왕상 9:15') },
      { title: 'King Josiah falls at Megiddo', titleKo: '요시야 왕의 므깃도 전사', ref: ref(12, 23, 29, '2 Kgs 23:29', '왕하 23:29') },
    ],
    scriptureRefs: [
      ref(7, 5, 19, 'Judg 5:19', '삿 5:19'),
      ref(11, 9, 15, '1 Kgs 9:15', '왕상 9:15'),
      ref(12, 23, 29, '2 Kgs 23:29', '왕하 23:29'),
      ref(66, 16, 16, 'Rev 16:16', '계 16:16'),
    ],
    bookIds: [6, 7, 11, 12, 66],
  },
  {
    id: 'mt-tabor',
    name: 'Mount Tabor',
    nameKo: '다볼산',
    ancientName: 'Tabor',
    modernName: 'Mount Tabor, Lower Galilee',
    type: 'mountain',
    x: 492,
    y: 204,
    eras: ['tribes-kingdom', 'jesus-ministry'],
    eraCoords: {
      'tribes-kingdom': [492, 204],
      'jesus-ministry': [496, 240],
    },
    aliasesEn: ['Tabor', 'Transfiguration'],
    aliasesKo: ['다볼', '변화산'],
    summary:
      'Distinctive dome-shaped peak rising over the Jezreel Valley where Barak rallied 10,000 troops for Deborah, and honored in early Christian tradition as a site of Jesus’ Transfiguration.',
    summaryKo:
      '이스르엘 평야 위에 우뚝 솟은 둥근 산으로, 바락이 1만 용사를 집결시켜 시스라를 무찔렀으며 초대교회 전승에서는 예수님의 변화산 후보지로도 기억됩니다.',
    keyEvents: [
      { title: 'Barak assembles Israel on Mt. Tabor', titleKo: '다볼산에 집결한 바락의 군대', ref: ref(7, 4, 12, 'Judg 4:12–14', '삿 4:12–14', 14) },
      { title: 'Tabor & Hermon sing for joy', titleKo: '다볼과 헐몬이 주의 이름으로 기뻐함', ref: ref(19, 89, 12, 'Ps 89:12', '시 89:12') },
    ],
    scriptureRefs: [
      ref(7, 4, 14, 'Judg 4:14', '삿 4:14'),
      ref(19, 89, 12, 'Ps 89:12', '시 89:12'),
    ],
    bookIds: [7, 19, 40, 41],
  },
  {
    id: 'jezreel',
    name: 'Jezreel & Harod Spring',
    nameKo: '이스르엘과 하롯 샘',
    ancientName: 'Jezreel / En-Harod',
    modernName: 'Tel Jezreel, Israel',
    type: 'battle',
    x: 478,
    y: 256,
    eras: ['tribes-kingdom'],
    aliasesEn: ['Jezreel', 'Harod', 'Gilboa'],
    aliasesKo: ['이스르엘', '하롯 샘', '길보아산'],
    summary:
      'Broad agricultural valley where Gideon’s 300 men routed the Midianites by Harod Spring, King Saul fell on nearby Mount Gilboa, and Ahab coveted Naboth’s vineyard.',
    summaryKo:
      '기드온의 300 용사가 하롯 샘가에서 미디안을 격파하고, 인근 길보아산에서 사울 왕이 전사했으며 아합 왕의 별궁이 자리했던 비옥한 골짜기입니다.',
    keyEvents: [
      { title: 'Gideon’s 300 selected at Harod Spring', titleKo: '하롯 샘에서 뽑힌 기드온의 300 용사', ref: ref(7, 7, 1, 'Judg 7:1–7', '삿 7:1–7', 7) },
      { title: 'Naboth’s vineyard in Jezreel', titleKo: '나봇의 포도원 사건', ref: ref(11, 21, 1, '1 Kgs 21:1–19', '왕상 21:1–19', 19) },
    ],
    scriptureRefs: [
      ref(7, 7, 1, 'Judg 7:1', '삿 7:1'),
      ref(9, 31, 1, '1 Sam 31:1', '삼상 31:1'),
      ref(11, 21, 1, '1 Kgs 21:1', '왕상 21:1'),
    ],
    bookIds: [7, 9, 11, 12],
  },
  {
    id: 'shiloh',
    name: 'Shiloh',
    nameKo: '실로',
    ancientName: 'Shiloh',
    modernName: 'Khirbet Seilun, West Bank',
    type: 'temple',
    x: 474,
    y: 382,
    eras: ['tribes-kingdom'],
    tier: 'major',
    summary:
      'Central worship sanctuary of Israel for over three centuries during Joshua and the Judges, where the Tabernacle and Ark stood, Hannah prayed for a son, and young Samuel heard God’s call.',
    summaryKo:
      '여호수아와 사사 시대 300여 년간 성막과 언약궤가 머문 이스라엘의 예배 중심지로, 한나가 눈물로 기도하고 어린 사무엘이 하나님의 음성을 들은 곳입니다.',
    keyEvents: [
      { title: 'Tabernacle erected at Shiloh', titleKo: '실로에 회막을 세움', ref: ref(6, 18, 1, 'Josh 18:1', '수 18:1') },
      { title: 'Hannah’s prayer & Samuel’s calling', titleKo: '한나의 기도와 어린 사무엘의 소명', ref: ref(9, 3, 1, '1 Sam 3:1–10', '삼상 3:1–10', 10) },
    ],
    scriptureRefs: [
      ref(6, 18, 1, 'Josh 18:1', '수 18:1'),
      ref(9, 1, 9, '1 Sam 1:9–11', '삼상 1:9–11', 11),
      ref(9, 3, 10, '1 Sam 3:10', '삼상 3:10'),
    ],
    bookIds: [6, 7, 9, 24],
  },
  {
    id: 'gilgal',
    name: 'Gilgal',
    nameKo: '길갈',
    ancientName: 'Gilgal (Circle of Stones)',
    modernName: 'Near Jericho, Jordan Valley',
    type: 'landmark',
    x: 540,
    y: 432,
    eras: ['tribes-kingdom'],
    summary:
      'Israel’s first camp west of the Jordan where twelve memorial stones were erected, the reproach of Egypt was rolled away, and Saul was confirmed as Israel’s first king.',
    summaryKo:
      '요단강을 건넌 이스라엘이 열두 기념돌을 세우고 애굽의 수치가 굴러갔다는 뜻을 붙인 첫 진영이자, 사울이 왕으로 확정된 곳입니다.',
    keyEvents: [
      { title: 'Twelve memorial stones from the Jordan', titleKo: '요단강 열두 기념돌을 세움', ref: ref(6, 4, 19, 'Josh 4:19–24', '수 4:19–24', 24) },
      { title: 'Saul’s kingship renewed at Gilgal', titleKo: '길갈에서 사울의 왕위 갱신', ref: ref(9, 11, 14, '1 Sam 11:14–15', '삼상 11:14–15', 15) },
    ],
    scriptureRefs: [
      ref(6, 4, 20, 'Josh 4:20', '수 4:20'),
      ref(6, 5, 9, 'Josh 5:9', '수 5:9'),
      ref(9, 11, 14, '1 Sam 11:14', '삼상 11:14'),
    ],
    bookIds: [6, 9, 10],
  },
  {
    id: 'gaza',
    name: 'Gaza & Philistia',
    nameKo: '가사 (블레셋)',
    ancientName: 'Gaza',
    modernName: 'Gaza',
    type: 'city',
    x: 245,
    y: 525,
    eras: ['tribes-kingdom'],
    aliasesEn: ['Gaza', 'Philistia', 'Ashdod', 'Gath'],
    aliasesKo: ['가사', '블레셋', '가드', '아스돗'],
    summary:
      'Southernmost of the five Philistine city-states on the Via Maris trade highway—scene of Samson’s final triumph and later Philip’s meeting with the Ethiopian official on the Gaza road.',
    summaryKo:
      '해변길(Via Maris)을 끼고 있던 블레셋 다섯 방백 성읍 중 최남단으로, 삼손의 최후가 일어났고 신약에서는 빌립이 에디오피아 내시에게 복음을 전한 길목입니다.',
    keyEvents: [
      { title: 'Samson carries off Gaza’s city gates', titleKo: '가사 성문을 뽑아 메고 간 삼손', ref: ref(7, 16, 3, 'Judg 16:3', '삿 16:3') },
      { title: 'Samson’s final prayer in the temple of Dagon', titleKo: '다곤 신전에서 삼손의 마지막 기도', ref: ref(7, 16, 28, 'Judg 16:28–30', '삿 16:28–30', 30) },
      { title: 'Philip baptizes the Ethiopian eunuch', titleKo: '가사로 내려가는 길에서 에디오피아 내시 세례', ref: ref(44, 8, 26, 'Acts 8:26–38', '행 8:26–38', 38) },
    ],
    scriptureRefs: [
      ref(7, 16, 21, 'Judg 16:21', '삿 16:21'),
      ref(7, 16, 28, 'Judg 16:28', '삿 16:28'),
      ref(44, 8, 26, 'Acts 8:26', '행 8:26'),
    ],
    bookIds: [6, 7, 9, 44],
  },

  // ===================== ERA 4: DIVIDED KINGDOM & EXILE =====================
  {
    id: 'samaria-city',
    name: 'Samaria',
    nameKo: '사마리아',
    ancientName: 'Shomron / Sebaste',
    modernName: 'Sebastia, West Bank',
    type: 'city',
    x: 234,
    y: 368,
    eras: ['divided-exile'],
    tier: 'major',
    aliasesEn: ['Samaria', 'Shomron'],
    aliasesKo: ['사마리아성'],
    summary:
      'Hilltop capital of the Northern Kingdom of Israel founded by King Omri, site of Ahab’s ivory palace, Elisha’s deliverance during siege, and its tragic fall to Assyria in 722 BC.',
    summaryKo:
      '오므리 왕이 세운 북이스라엘의 수도로, 아합의 상아궁과 엘리사의 사역이 펼쳐졌으나 우상 숭배로 인해 BC 722년 앗수르에 함락되었습니다.',
    keyEvents: [
      { title: 'Omri builds the capital of Samaria', titleKo: '오므리의 사마리아 수도 건설', ref: ref(11, 16, 24, '1 Kgs 16:24', '왕상 16:24') },
      { title: 'Fall of Samaria to Assyria (722 BC)', titleKo: '앗수르에 의한 사마리아 함락', ref: ref(12, 17, 5, '2 Kgs 17:5–6', '왕하 17:5–6', 6) },
    ],
    scriptureRefs: [
      ref(11, 16, 24, '1 Kgs 16:24', '왕상 16:24'),
      ref(12, 6, 24, '2 Kgs 6:24', '왕하 6:24'),
      ref(12, 17, 6, '2 Kgs 17:6', '왕하 17:6'),
      ref(30, 3, 9, 'Amos 3:9', '암 3:9'),
    ],
    bookIds: [11, 12, 28, 30, 33],
  },
  {
    id: 'tyre-exile',
    name: 'Tyre',
    nameKo: '두로',
    ancientName: 'Tyre (Phoenicia)',
    modernName: 'Tyre (Sur), Lebanon',
    type: 'port',
    x: 236,
    y: 312,
    eras: ['divided-exile'],
    aliasesEn: ['Sidon', 'Phoenicia'],
    aliasesKo: ['시돈', '베니게'],
    summary:
      'Wealthy Phoenician island port whose King Hiram supplied cedars of Lebanon for Solomon’s Temple, and whose maritime pride was addressed by Isaiah and Ezekiel.',
    summaryKo:
      '솔로몬 성전 건축에 백향목을 공급한 베니게의 해상 무역 대국으로, 이사야와 에스겔 선지자가 그 교만에 대한 심판을 선포한 항구 도시입니다.',
    keyEvents: [
      { title: 'Hiram of Tyre supplies Temple cedar', titleKo: '두로 왕 히람의 성전 백향목 공급', ref: ref(11, 5, 1, '1 Kgs 5:1–10', '왕상 5:1–10', 10) },
      { title: 'Ezekiel’s lament over Tyre', titleKo: '두로를 향한 에스겔의 애가', ref: ref(26, 27, 2, 'Ezek 27:2–4', '겔 27:2–4', 4) },
    ],
    scriptureRefs: [
      ref(11, 5, 1, '1 Kgs 5:1', '왕상 5:1'),
      ref(23, 23, 1, 'Isa 23:1', '사 23:1'),
      ref(26, 27, 2, 'Ezek 27:2', '겔 27:2'),
    ],
    bookIds: [11, 23, 26],
  },
  {
    id: 'carchemish',
    name: 'Carchemish',
    nameKo: '갈그미스',
    ancientName: 'Karkemish',
    modernName: 'Karkamış, Turkey/Syria Border',
    type: 'battle',
    x: 368,
    y: 174,
    eras: ['divided-exile'],
    summary:
      'Key Euphrates fortress where Nebuchadnezzar crushed Egypt and Assyria in 605 BC, reshaping the ancient Near East and inaugurating Babylonian dominance over Judah.',
    summaryKo:
      'BC 605년 바벨론의 느부갓네살이 애굽과 앗수르 연합군을 대파하여 근동의 패권을 장악하고 남유다 포로 시대의 서막을 연 유브라데 강변 요새입니다.',
    keyEvents: [
      { title: 'Battle of Carchemish (605 BC)', titleKo: '갈그미스 대첩과 바벨론의 패권', ref: ref(24, 46, 2, 'Jer 46:2', '렘 46:2') },
      { title: 'Pharaoh Neco marches toward Carchemish', titleKo: '갈그미스로 출정한 바로 느고', ref: ref(14, 35, 20, '2 Chr 35:20', '대하 35:20') },
    ],
    scriptureRefs: [
      ref(14, 35, 20, '2 Chr 35:20', '대하 35:20'),
      ref(23, 10, 9, 'Isa 10:9', '사 10:9'),
      ref(24, 46, 2, 'Jer 46:2', '렘 46:2'),
    ],
    bookIds: [14, 23, 24],
  },
  {
    id: 'nineveh',
    name: 'Nineveh',
    nameKo: '니느웨',
    ancientName: 'Ninua',
    modernName: 'Mosul, Iraq',
    type: 'city',
    x: 562,
    y: 205,
    eras: ['divided-exile'],
    tier: 'major',
    aliasesEn: ['Assyria', 'Asshur'],
    aliasesKo: ['앗수르'],
    summary:
      'Mighty capital of the Assyrian Empire on the Tigris River—repentant at the reluctant preaching of Jonah, yet later judged as prophesied by Nahum and Zephaniah (612 BC).',
    summaryKo:
      '티그리스 강변의 앗수르 제국 수도로, 요나의 외침을 듣고 왕부터 백성까지 회개하여 구원받았으나 훗날 나훔의 예언대로 BC 612년 멸망했습니다.',
    keyEvents: [
      { title: 'Nineveh repents at Jonah’s preaching', titleKo: '요나의 전도에 회개한 니느웨 성', ref: ref(32, 3, 4, 'Jonah 3:4–10', '욘 3:4–10', 10) },
      { title: 'Nahum’s oracle against Nineveh', titleKo: '니느웨 심판에 대한 나훔의 묵시', ref: ref(34, 1, 1, 'Nah 1:1', '나 1:1') },
    ],
    scriptureRefs: [
      ref(12, 19, 36, '2 Kgs 19:36', '왕하 19:36'),
      ref(32, 1, 2, 'Jonah 1:2', '욘 1:2'),
      ref(32, 3, 5, 'Jonah 3:5', '욘 3:5'),
      ref(34, 3, 7, 'Nah 3:7', '나 3:7'),
    ],
    bookIds: [12, 32, 34, 36],
  },
  {
    id: 'chebar',
    name: 'Chebar Canal (Tel-Abib)',
    nameKo: '그발 강가 (델아빕)',
    ancientName: 'Kebar / Nippur',
    modernName: 'Nippur Region, Iraq',
    type: 'water',
    x: 716,
    y: 446,
    eras: ['divided-exile'],
    aliasesEn: ['Chebar', 'Kebar', 'Tel-Abib'],
    aliasesKo: ['그발', '델아빕'],
    summary:
      'Irrigation canal branching from the Euphrates near Nippur where Judean exiles settled and the prophet Ezekiel beheld the awesome throne-chariot vision of God’s glory.',
    summaryKo:
      '유다 포로민들이 정착한 유브라데 지류 운하로, 선지자 에스겔이 하늘이 열리며 하나님의 영광과 마른 뼈 환상을 본 계시의 현장입니다.',
    keyEvents: [
      { title: 'Ezekiel’s vision by the Chebar Canal', titleKo: '그발 강가에서 에스겔이 본 하나님의 영광', ref: ref(26, 1, 1, 'Ezek 1:1–4', '겔 1:1–4', 4) },
      { title: 'Valley of Dry Bones promise of restoration', titleKo: '마른 뼈 환상과 회복의 약속', ref: ref(26, 37, 1, 'Ezek 37:1–14', '겔 37:1–14', 14) },
    ],
    scriptureRefs: [
      ref(26, 1, 1, 'Ezek 1:1–3', '겔 1:1–3', 3),
      ref(26, 3, 15, 'Ezek 3:15', '겔 3:15'),
      ref(26, 10, 15, 'Ezek 10:15', '겔 10:15'),
    ],
    bookIds: [26],
  },
  {
    id: 'susa',
    name: 'Susa (Shushan)',
    nameKo: '수산 성',
    ancientName: 'Shushan / Elam',
    modernName: 'Shush, Southwestern Iran',
    type: 'city',
    x: 862,
    y: 442,
    eras: ['divided-exile'],
    tier: 'major',
    aliasesEn: ['Shushan', 'Persia', 'Elam'],
    aliasesKo: ['수산', '바사', '엘람'],
    summary:
      'Winter royal palace of the Persian Empire—stage of Queen Esther’s courageous intercession for her people, Daniel’s vision of the ram and goat, and Nehemiah’s prayer before rebuilding Jerusalem.',
    summaryKo:
      '바사 제국의 겨울 궁전이 있던 성으로, 에스더 왕후가 “죽으면 죽으리이다”며 민족을 구했고, 느헤미야가 예루살렘 성벽 재건의 사명을 품은 곳입니다.',
    keyEvents: [
      { title: 'Esther saves the Jewish people', titleKo: '민족을 구원한 에스더의 결단', ref: ref(17, 4, 14, 'Esth 4:14–16', '에 4:14–16', 16) },
      { title: 'Nehemiah cupbearer to Artaxerxes', titleKo: '아닥사스다 왕의 술 관원 느헤미야', ref: ref(16, 1, 1, 'Neh 1:1–4', '느 1:1–4', 4) },
      { title: 'Daniel’s vision at Susa', titleKo: '수산 성에서 본 다니엘의 환상', ref: ref(27, 8, 2, 'Dan 8:2', '단 8:2') },
    ],
    scriptureRefs: [
      ref(16, 1, 1, 'Neh 1:1', '느 1:1'),
      ref(17, 1, 2, 'Esth 1:2', '에 1:2'),
      ref(17, 4, 16, 'Esth 4:16', '에 4:16'),
      ref(27, 8, 2, 'Dan 8:2', '단 8:2'),
    ],
    bookIds: [15, 16, 17, 27],
  },
  {
    id: 'ecbatana',
    name: 'Ecbatana',
    nameKo: '악메다',
    ancientName: 'Achmetha (Media)',
    modernName: 'Hamadan, Iran',
    type: 'city',
    x: 842,
    y: 306,
    eras: ['divided-exile'],
    aliasesEn: ['Achmetha', 'Media'],
    aliasesKo: ['메대'],
    summary:
      'Summer fortress of the Persian kings in the province of Media, where King Darius’ archivists discovered Cyrus’ original decree authorizing the rebuilding of the Jerusalem Temple.',
    summaryKo:
      '메대 지방의 바사 왕궁으로, 다리오 왕의 서고 조사 중 예루살렘 성전 재건을 허락한 고레스 왕의 칙령 두루마리가 발견된 곳입니다.',
    keyEvents: [
      { title: 'Cyrus’ Temple decree found in Ecbatana', titleKo: '악메다 궁성에서 발견된 고레스 칙령', ref: ref(15, 6, 2, 'Ezra 6:2–5', '스 6:2–5', 5) },
    ],
    scriptureRefs: [
      ref(15, 6, 2, 'Ezra 6:2', '스 6:2'),
      ref(15, 6, 14, 'Ezra 6:14', '스 6:14'),
    ],
    bookIds: [15],
  },

  // ===================== ERA 5: LIFE & MINISTRY OF JESUS =====================
  {
    id: 'caesarea-philippi',
    name: 'Caesarea Philippi',
    nameKo: '가이사랴 빌립보',
    ancientName: 'Paneas (Banias)',
    modernName: 'Banias, Golan Heights',
    type: 'landmark',
    x: 598,
    y: 52,
    eras: ['jesus-ministry'],
    tier: 'major',
    aliasesEn: ['Banias', 'Paneas'],
    aliasesKo: ['바니아스'],
    summary:
      'Northern pagan shrine at the rocky base of Mount Hermon where Peter declared, “You are the Christ, the Son of the living God,” and Jesus promised to build His Church.',
    summaryKo:
      '헐몬산 기슭의 이방 신전 지대로, 베드로가 “주는 그리스도시요 살아 계신 하나님의 아들이시니이다”라고 고백하고 예수님께서 교회 설립을 약속하신 곳입니다.',
    keyEvents: [
      { title: 'Peter’s Great Confession of Christ', titleKo: '베드로의 신앙 고백과 교회의 약속', ref: ref(40, 16, 13, 'Matt 16:13–18', '마 16:13–18', 18) },
      { title: 'Jesus foretells His death & resurrection', titleKo: '수난과 부활을 처음 예고하심', ref: ref(41, 8, 27, 'Mark 8:27–31', '막 8:27–31', 31) },
    ],
    scriptureRefs: [
      ref(40, 16, 13, 'Matt 16:13–18', '마 16:13–18', 18),
      ref(41, 8, 27, 'Mark 8:27–29', '막 8:27–29', 29),
    ],
    bookIds: [40, 41],
  },
  {
    id: 'tyre-sidon',
    name: 'Tyre & Sidon',
    nameKo: '두로와 시돈',
    ancientName: 'Syrophoenicia',
    modernName: 'Tyre & Sidon, Lebanon',
    type: 'port',
    x: 416,
    y: 44,
    eras: ['jesus-ministry'],
    aliasesEn: ['Tyre', 'Sidon', 'Syrophoenician'],
    aliasesKo: ['두로', '시돈', '수로보니게'],
    summary:
      'Gentile coastal district north of Galilee where Jesus commended the great faith of the Syrophoenician woman and healed her daughter.',
    summaryKo:
      '갈릴리 북쪽 이방인 해안 지역으로, 예수님께서 수로보니게(가나안) 여인의 큰 믿음을 칭찬하시고 그녀의 딸을 고쳐 주신 곳입니다.',
    keyEvents: [
      { title: 'Faith of the Syrophoenician woman', titleKo: '가나안 여인의 큰 믿음', ref: ref(40, 15, 21, 'Matt 15:21–28', '마 15:21–28', 28) },
    ],
    scriptureRefs: [
      ref(40, 15, 21, 'Matt 15:21–28', '마 15:21–28', 28),
      ref(41, 7, 24, 'Mark 7:24–30', '막 7:24–30', 30),
    ],
    bookIds: [40, 41, 42],
  },
  {
    id: 'capernaum',
    name: 'Capernaum',
    nameKo: '가버나움',
    ancientName: 'Kefar Nahum',
    modernName: 'Kfar Nahum, Sea of Galilee',
    type: 'city',
    x: 562,
    y: 146,
    eras: ['jesus-ministry'],
    tier: 'major',
    summary:
      'Fishing town on the north shore of Galilee called Jesus’ “own city”—home of Peter, Andrew, and Matthew, site of the synagogue where Jesus taught as the Bread of Life, and scene of numerous healings.',
    summaryKo:
      '예수님께서 갈릴리 사역의 본거지(‘본 동네’)로 삼으신 호숫가 어촌으로, 베드로의 장모와 중풍병자·백부장의 종을 고치시고 생명의 떡을 가르치신 곳입니다.',
    keyEvents: [
      { title: 'Jesus calls Peter, Andrew & Matthew', titleKo: '제자들을 부르심', ref: ref(40, 4, 13, 'Matt 4:13–22', '마 4:13–22', 22) },
      { title: 'Healing of the paralyzed man through the roof', titleKo: '지붕을 뚫고 내린 중풍병자 치유', ref: ref(41, 2, 1, 'Mark 2:1–12', '막 2:1–12', 12) },
      { title: 'Bread of Life discourse in the synagogue', titleKo: '가버나움 회당의 생명의 떡 설교', ref: ref(43, 6, 35, 'John 6:35–59', '요 6:35–59', 59) },
    ],
    scriptureRefs: [
      ref(40, 4, 13, 'Matt 4:13', '마 4:13'),
      ref(40, 8, 5, 'Matt 8:5–13', '마 8:5–13', 13),
      ref(41, 2, 1, 'Mark 2:1', '막 2:1'),
      ref(43, 6, 59, 'John 6:59', '요 6:59'),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'bethsaida',
    name: 'Bethsaida',
    nameKo: '벳새다',
    ancientName: 'Bethsaida-Julias',
    modernName: 'et-Tell / el-Araj, Galilee',
    type: 'miracle',
    x: 590,
    y: 142,
    eras: ['jesus-ministry'],
    summary:
      '“House of Fishing” northeast of the Sea of Galilee—hometown of Peter, Andrew, and Philip, near where Jesus fed the 5,000 with five loaves and two fish and restored a blind man’s sight.',
    summaryKo:
      '베드로·안드레·빌립의 고향으로, 인근 들판에서 오병이어로 오천 명을 먹이시고 맹인의 눈을 뜨게 하신 기적의 현장입니다.',
    keyEvents: [
      { title: 'Feeding of the Five Thousand', titleKo: '오병이어의 기적', ref: ref(42, 9, 10, 'Luke 9:10–17', '눅 9:10–17', 17) },
      { title: 'Jesus heals a blind man at Bethsaida', titleKo: '벳새다 맹인 치유', ref: ref(41, 8, 22, 'Mark 8:22–26', '막 8:22–26', 26) },
    ],
    scriptureRefs: [
      ref(41, 8, 22, 'Mark 8:22', '막 8:22'),
      ref(42, 9, 10, 'Luke 9:10', '눅 9:10'),
      ref(43, 1, 44, 'John 1:44', '요 1:44'),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'sea-of-galilee',
    name: 'Sea of Galilee',
    nameKo: '갈릴리 바다',
    ancientName: 'Lake Gennesaret / Sea of Tiberias',
    modernName: 'Lake Kinneret, Israel',
    type: 'water',
    x: 564,
    y: 194,
    eras: ['jesus-ministry'],
    tier: 'major',
    aliasesEn: ['Galilee', 'Gennesaret', 'Tiberias', 'Mount of Beatitudes'],
    aliasesKo: ['갈릴리', '게네사렛', '디베랴', '팔복산'],
    summary:
      'Freshwater harp-shaped lake surrounded by hills where Jesus calmed the storm, walked on the water, taught parables from a boat, and restored Peter after the Resurrection.',
    summaryKo:
      '예수님께서 배 위에서 천국 비유를 가르치시고, 거친 풍랑을 잠잠케 하시며 물 위를 걸으시고, 부활 후 베드로에게 “네가 나를 사랑하느냐” 물으신 은혜의 호수입니다.',
    keyEvents: [
      { title: 'Jesus calms the storm', titleKo: '갈릴리 풍랑을 잠잠케 하심', ref: ref(41, 4, 35, 'Mark 4:35–41', '막 4:35–41', 41) },
      { title: 'Jesus walks on the water', titleKo: '물 위를 걸으신 예수님', ref: ref(40, 14, 25, 'Matt 14:25–33', '마 14:25–33', 33) },
      { title: 'Risen Christ restores Peter', titleKo: '디베랴 호숫가에서 베드로 회복', ref: ref(43, 21, 15, 'John 21:15–17', '요 21:15–17', 17) },
    ],
    scriptureRefs: [
      ref(40, 5, 1, 'Matt 5:1–12', '마 5:1–12', 12),
      ref(40, 14, 25, 'Matt 14:25', '마 14:25'),
      ref(41, 4, 39, 'Mark 4:39', '막 4:39'),
      ref(43, 21, 1, 'John 21:1', '요 21:1'),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'magdala',
    name: 'Magdala',
    nameKo: '막달라',
    ancientName: 'Migdal / Taricheae',
    modernName: 'Migdal, Israel',
    type: 'city',
    x: 536,
    y: 184,
    eras: ['jesus-ministry'],
    aliasesEn: ['Mary Magdalene', 'Dalmanutha'],
    aliasesKo: ['막달라 마리아'],
    summary:
      'Prosperous fish-salting town on the western shore of Galilee, home of Mary Magdalene, the first witness to the risen Lord, with an excavated 1st-century synagogue.',
    summaryKo:
      '갈릴리 서안의 어업 도시로, 부활하신 주님을 가장 먼저 만난 막달라 마리아의 고향이며 1세기 회당 유적이 발굴된 곳입니다.',
    keyEvents: [
      { title: 'Mary Magdalene follows Jesus', titleKo: '예수님을 섬긴 막달라 마리아', ref: ref(42, 8, 2, 'Luke 8:2', '눅 8:2') },
      { title: 'First witness of the Resurrection', titleKo: '부활의 첫 증인', ref: ref(43, 20, 16, 'John 20:16–18', '요 20:16–18', 18) },
    ],
    scriptureRefs: [
      ref(40, 15, 39, 'Matt 15:39', '마 15:39'),
      ref(42, 8, 2, 'Luke 8:2', '눅 8:2'),
      ref(43, 20, 18, 'John 20:18', '요 20:18'),
    ],
    bookIds: [40, 42, 43],
  },
  {
    id: 'cana',
    name: 'Cana of Galilee',
    nameKo: '갈릴리 가나',
    ancientName: 'Cana',
    modernName: 'Khirbet Qana / Kafr Kanna',
    type: 'miracle',
    x: 478,
    y: 196,
    eras: ['jesus-ministry'],
    aliasesEn: ['Cana'],
    aliasesKo: ['가나'],
    summary:
      'Galilean village north of Nazareth where Jesus performed His first sign—turning water into fine wine at a wedding—and healed a royal official’s son from afar.',
    summaryKo:
      '나사렛 북쪽의 마을로, 예수님께서 혼인 잔치에서 물을 포도주로 바꾸신 첫 번째 표적을 행하시고 왕의 신하의 아들을 고치신 곳입니다.',
    keyEvents: [
      { title: 'Water turned into wine (First Sign)', titleKo: '물이 포도주로 변한 첫 표적', ref: ref(43, 2, 1, 'John 2:1–11', '요 2:1–11', 11) },
      { title: 'Healing of the royal official’s son', titleKo: '왕의 신하의 아들을 고치심', ref: ref(43, 4, 46, 'John 4:46–54', '요 4:46–54', 54) },
    ],
    scriptureRefs: [
      ref(43, 2, 1, 'John 2:1–11', '요 2:1–11', 11),
      ref(43, 4, 46, 'John 4:46', '요 4:46'),
      ref(43, 21, 2, 'John 21:2', '요 21:2'),
    ],
    bookIds: [43],
  },
  {
    id: 'nazareth',
    name: 'Nazareth',
    nameKo: '나사렛',
    ancientName: 'Nazareth',
    modernName: 'Nazareth, Israel',
    type: 'city',
    x: 462,
    y: 224,
    eras: ['jesus-ministry'],
    tier: 'major',
    summary:
      'Humble hillside village in Lower Galilee where the angel Gabriel announced Jesus’ birth to Mary, Jesus grew in wisdom and stature, and He read Isaiah 61 in the synagogue.',
    summaryKo:
      '천사 가브리엘이 마리아에게 수태를 고지하고, 예수님께서 어린 시절과 청년기를 보내시며 회당에서 이사야 61장의 희년 복음을 선포하신 고향 마을입니다.',
    keyEvents: [
      { title: 'The Annunciation to Mary', titleKo: '마리아에게 임한 수태고지', ref: ref(42, 1, 26, 'Luke 1:26–38', '눅 1:26–38', 38) },
      { title: 'Jesus reads Isaiah 61 in the synagogue', titleKo: '나사렛 회당에서 이사야 61장을 낭독하심', ref: ref(42, 4, 16, 'Luke 4:16–21', '눅 4:16–21', 21) },
    ],
    scriptureRefs: [
      ref(40, 2, 23, 'Matt 2:23', '마 2:23'),
      ref(42, 1, 26, 'Luke 1:26', '눅 1:26'),
      ref(42, 2, 52, 'Luke 2:52', '눅 2:52'),
      ref(42, 4, 16, 'Luke 4:16', '눅 4:16'),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'nain',
    name: 'Nain',
    nameKo: '나인 성',
    ancientName: 'Nain',
    modernName: 'Nein, Israel',
    type: 'miracle',
    x: 478,
    y: 264,
    eras: ['jesus-ministry'],
    summary:
      'Village on the slope of the Hill of Moreh where Jesus, moved with deep compassion, stopped a funeral procession and raised a widow’s only son back to life.',
    summaryKo:
      '모레 산기슭의 작은 성읍으로, 예수님께서 과부의 외아들을 잃은 장례 행렬을 불쌍히 여기사 죽은 청년을 다시 살려 주신 곳입니다.',
    keyEvents: [
      { title: 'Jesus raises the widow’s son at Nain', titleKo: '나인 성 과부의 아들을 살리심', ref: ref(42, 7, 11, 'Luke 7:11–17', '눅 7:11–17', 17) },
    ],
    scriptureRefs: [ref(42, 7, 11, 'Luke 7:11–17', '눅 7:11–17', 17)],
    bookIds: [42],
  },
  {
    id: 'sychar',
    name: 'Sychar (Jacob’s Well)',
    nameKo: '수가성 (야곱의 우물)',
    ancientName: 'Sychar / Samaria',
    modernName: 'Askar / Nablus, West Bank',
    type: 'landmark',
    x: 468,
    y: 356,
    eras: ['jesus-ministry'],
    tier: 'major',
    aliasesEn: ['Sychar', 'Jacob’s Well', 'Samaria', 'Samaritan'],
    aliasesKo: ['수가', '수가성', '야곱의 우물', '사마리아'],
    summary:
      'Samaritan town beside Mount Gerizim where weary Jesus sat by Jacob’s Well at noon, offered “living water” to the Samaritan woman, and revealed true worship in spirit and truth.',
    summaryKo:
      '그리심산 곁 사마리아 마을로, 피곤하신 예수님께서 야곱의 우물가에서 사마리아 여인에게 영원히 목마르지 않는 생수와 영과 진리의 예배를 가르치신 곳입니다.',
    keyEvents: [
      { title: 'Jesus & the Samaritan woman at the well', titleKo: '수가성 우물가의 생수 대화', ref: ref(43, 4, 5, 'John 4:5–26', '요 4:5–26', 26) },
      { title: 'Many Samaritans believe in the Savior of the world', titleKo: '세상의 구주로 믿은 사마리아 사람들', ref: ref(43, 4, 39, 'John 4:39–42', '요 4:39–42', 42) },
    ],
    scriptureRefs: [
      ref(43, 4, 5, 'John 4:5–14', '요 4:5–14', 14),
      ref(43, 4, 24, 'John 4:24', '요 4:24'),
      ref(43, 4, 42, 'John 4:42', '요 4:42'),
    ],
    bookIds: [43],
  },
  {
    id: 'jordan-baptism',
    name: 'Jordan River (Bethany Beyond Jordan)',
    nameKo: '요단강 (베다니 세례터)',
    ancientName: 'Bethabara / Al-Maghtas',
    modernName: 'Qasr el-Yahud / Al-Maghtas',
    type: 'water',
    x: 554,
    y: 458,
    eras: ['jesus-ministry'],
    aliasesEn: ['Jordan', 'John the Baptist', 'Bethabara'],
    aliasesKo: ['요단강', '세례 요한', '베다바라'],
    summary:
      'Lower Jordan crossing where John the Baptist proclaimed “Behold, the Lamb of God!” and baptized Jesus as the heavens opened and the Spirit descended like a dove.',
    summaryKo:
      '세례 요한이 “보라 세상 죄를 지고 가는 하나님의 어린 양이로다” 외치며 예수님께 세례를 베풀고 하늘이 열리며 성령이 비둘기같이 임하신 곳입니다.',
    keyEvents: [
      { title: 'Baptism of Jesus in the Jordan', titleKo: '예수님의 요단강 세례', ref: ref(40, 3, 13, 'Matt 3:13–17', '마 3:13–17', 17) },
      { title: '“Behold, the Lamb of God!”', titleKo: '세례 요한의 증언', ref: ref(43, 1, 28, 'John 1:28–34', '요 1:28–34', 34) },
    ],
    scriptureRefs: [
      ref(40, 3, 13, 'Matt 3:13–17', '마 3:13–17', 17),
      ref(41, 1, 9, 'Mark 1:9–11', '막 1:9–11', 11),
      ref(43, 1, 28, 'John 1:28–29', '요 1:28–29', 29),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'bethany',
    name: 'Bethany',
    nameKo: '베다니',
    ancientName: 'Bethany',
    modernName: 'Al-Eizariya (East of Mt. of Olives)',
    type: 'miracle',
    x: 492,
    y: 496,
    eras: ['jesus-ministry'],
    summary:
      'Village on the eastern slope of the Mount of Olives—beloved home of Mary, Martha, and Lazarus, where Jesus raised Lazarus from the dead, was anointed with precious nard, and later ascended.',
    summaryKo:
      '감람산 동쪽 기슭의 마르다·마리아·나사로 남매의 마을로, 예수님께서 죽은 나사로를 살리시고 마리아의 향유 부음을 받으시며 승천하신 곳입니다.',
    keyEvents: [
      { title: 'Raising of Lazarus (“I am the resurrection”)', titleKo: '죽은 나사로를 살리심', ref: ref(43, 11, 25, 'John 11:25–44', '요 11:25–44', 44) },
      { title: 'Mary anoints Jesus’ feet with nard', titleKo: '마리아가 나드 향유를 부음', ref: ref(43, 12, 1, 'John 12:1–8', '요 12:1–8', 8) },
      { title: 'Ascension near Bethany', titleKo: '베다니 앞에서의 승천', ref: ref(42, 24, 50, 'Luke 24:50–51', '눅 24:50–51', 51) },
    ],
    scriptureRefs: [
      ref(42, 24, 50, 'Luke 24:50', '눅 24:50'),
      ref(43, 11, 1, 'John 11:1', '요 11:1'),
      ref(43, 12, 1, 'John 12:1–3', '요 12:1–3', 3),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'emmaus',
    name: 'Emmaus',
    nameKo: '엠마오',
    ancientName: 'Emmaus',
    modernName: 'Emmaus Nicopolis / Motza',
    type: 'landmark',
    x: 412,
    y: 478,
    eras: ['jesus-ministry'],
    summary:
      'Village seven miles west of Jerusalem where the risen Jesus walked unrecognized with two downcast disciples, opened the Scriptures to them, and made Himself known in the breaking of bread.',
    summaryKo:
      '예루살렘에서 25리 떨어진 마을로, 부활하신 예수님께서 낙심한 두 제자와 동행하며 성경을 풀어 주시고 떡을 떼실 때 눈이 밝아져 주님을 알아본 곳입니다.',
    keyEvents: [
      { title: 'Walk to Emmaus & Breaking of Bread', titleKo: '엠마오 도상의 부활 주님', ref: ref(42, 24, 13, 'Luke 24:13–35', '눅 24:13–35', 35) },
    ],
    scriptureRefs: [ref(42, 24, 13, 'Luke 24:13–32', '눅 24:13–32', 32)],
    bookIds: [42],
  },

  // ===================== ERA 6: 1ST-CENTURY JERUSALEM =====================
  {
    id: 'temple-mount',
    name: 'Temple Mount (Herod’s Temple)',
    nameKo: '성전 산 (헤롯 성전)',
    ancientName: 'Mount Moriah / Second Temple',
    modernName: 'Temple Mount, Old City Jerusalem',
    type: 'temple',
    x: 584,
    y: 320,
    eras: ['jerusalem-nt'],
    tier: 'major',
    aliasesEn: ['Temple', 'Sanctuary', 'Solomon’s Porch', 'Court of Gentiles'],
    aliasesKo: ['성전', '헤롯 성전', '솔로몬 행각', '지성소'],
    summary:
      'Magnificent white-limestone and gold complex expanded by Herod the Great—where boy Jesus sat among the teachers, cleansed the courts, taught daily during Passion Week, and whose veil tore in two at His death.',
    summaryKo:
      '헤롯 대왕이 웅장하게 증축한 예루살렘 성전으로, 소년 예수님이 교사들과 문답하시고 성전을 정결케 하셨으며 십자가의 순간 휘장이 위로부터 아래까지 찢어진 곳입니다.',
    keyEvents: [
      { title: 'Boy Jesus in His Father’s house', titleKo: '열두 살 예수님의 성전 문답', ref: ref(42, 2, 46, 'Luke 2:46–49', '눅 2:46–49', 49) },
      { title: 'Cleansing of the Temple', titleKo: '성전 정결 사건', ref: ref(40, 21, 12, 'Matt 21:12–13', '마 21:12–13', 13) },
      { title: 'Temple veil torn in two', titleKo: '성소 휘장이 둘로 찢어짐', ref: ref(40, 27, 51, 'Matt 27:51', '마 27:51') },
    ],
    scriptureRefs: [
      ref(40, 21, 12, 'Matt 21:12', '마 21:12'),
      ref(42, 2, 46, 'Luke 2:46', '눅 2:46'),
      ref(43, 2, 14, 'John 2:14–19', '요 2:14–19', 19),
      ref(44, 3, 1, 'Acts 3:1–11', '행 3:1–11', 11),
    ],
    bookIds: [40, 41, 42, 43, 44, 58],
  },
  {
    id: 'antonia-fortress',
    name: 'Antonia Fortress',
    nameKo: '안토니아 요새',
    ancientName: 'Fortress of Antonia / Pavement',
    modernName: 'North-West corner of Temple Mount',
    type: 'landmark',
    x: 536,
    y: 225,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Antonia', 'Barracks', 'Gabbatha', 'Stone Pavement'],
    aliasesKo: ['영내', '가바다', '박석'],
    summary:
      'Roman garrison fortress overlooking the Temple courts—traditional site of Pontius Pilate’s trial (Gabbatha) and where Roman soldiers later rescued Paul from the mob in Acts 21.',
    summaryKo:
      '성전 뜰을 내려다보던 로마 주둔군 요새로, 빌라도의 재판정(가바다) 후보지이자 사도행전 21장에서 로마 천부장이 바울을 폭도로부터 구출해 심문한 영내입니다.',
    keyEvents: [
      { title: 'Pilate’s judgment seat (Gabbatha)', titleKo: '빌라도의 재판석 (가바다)', ref: ref(43, 19, 13, 'John 19:13–16', '요 19:13–16', 16) },
      { title: 'Paul addresses Jerusalem from the barracks steps', titleKo: '영내 층대에서 변증한 사도 바울', ref: ref(44, 21, 37, 'Acts 21:37–40', '행 21:37–40', 40) },
    ],
    scriptureRefs: [
      ref(43, 19, 13, 'John 19:13', '요 19:13'),
      ref(44, 21, 34, 'Acts 21:34–40', '행 21:34–40', 40),
    ],
    bookIds: [43, 44],
  },
  {
    id: 'pool-bethesda',
    name: 'Pool of Bethesda',
    nameKo: '베데스다 못',
    ancientName: 'Bethzatha / Sheep Gate Pool',
    modernName: 'St. Anne’s Church Grounds, Jerusalem',
    type: 'water',
    x: 598,
    y: 186,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Bethesda', 'Sheep Gate'],
    aliasesKo: ['베데스다', '양문'],
    summary:
      'Twin water reservoirs with five covered colonnades near the Sheep Gate where Jesus healed a man who had been paralyzed for thirty-eight years.',
    summaryKo:
      '양문 곁에 행각 다섯이 있던 두 개의 못으로, 예수님께서 38년 된 병자에게 “일어나 네 자리를 들고 걸어가라” 말씀하시며 치유하신 자비의 집입니다.',
    keyEvents: [
      { title: 'Healing of the man invalid 38 years', titleKo: '38년 된 병자의 치유', ref: ref(43, 5, 2, 'John 5:2–9', '요 5:2–9', 9) },
    ],
    scriptureRefs: [ref(43, 5, 2, 'John 5:2–9', '요 5:2–9', 9)],
    bookIds: [43],
  },
  {
    id: 'gethsemane',
    name: 'Garden of Gethsemane',
    nameKo: '겟세마네 동산',
    ancientName: 'Gethsemane (Olive Press)',
    modernName: 'Foot of Mount of Olives, Jerusalem',
    type: 'landmark',
    x: 742,
    y: 325,
    eras: ['jerusalem-nt'],
    tier: 'major',
    aliasesEn: ['Gethsemane'],
    aliasesKo: ['겟세마네'],
    summary:
      'Ancient olive grove across the Kidron Brook where Jesus agonized in prayer—“Not My will, but Yours be done”—before Judas’ betrayal and arrest.',
    summaryKo:
      '기드론 시내 건너 감람산 기슭의 기름 짜는 틀 동산으로, 예수님께서 땀이 핏방울같이 되도록 “내 원대로 마시옵고 아버지의 원대로 하옵소서” 기도하시고 체포되신 곳입니다.',
    keyEvents: [
      { title: 'Jesus’ agony in prayer', titleKo: '겟세마네의 피땀 어린 기도', ref: ref(42, 22, 39, 'Luke 22:39–44', '눅 22:39–44', 44) },
      { title: 'Betrayal by Judas & Arrest', titleKo: '유다의 배신과 예수님의 체포', ref: ref(40, 26, 36, 'Matt 26:36–50', '마 26:36–50', 50) },
    ],
    scriptureRefs: [
      ref(40, 26, 36, 'Matt 26:36–46', '마 26:36–46', 46),
      ref(41, 14, 32, 'Mark 14:32', '막 14:32'),
      ref(42, 22, 42, 'Luke 22:42', '눅 22:42'),
      ref(43, 18, 1, 'John 18:1–3', '요 18:1–3', 3),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'mount-of-olives',
    name: 'Mount of Olives',
    nameKo: '감람산',
    ancientName: 'Olivet',
    modernName: 'Mount of Olives, Jerusalem',
    type: 'mountain',
    x: 828,
    y: 268,
    eras: ['jerusalem-nt'],
    tier: 'major',
    aliasesEn: ['Olivet', 'Bethphage'],
    aliasesKo: ['감람원', '벳바게'],
    summary:
      'Eastern ridge overlooking the Temple where Jesus began His Triumphal Entry, wept over Jerusalem, delivered the Olivet Discourse, and ascended into heaven before His disciples.',
    summaryKo:
      '예루살렘 성전을 마주보는 동쪽 산으로, 종려주일 입성의 출발지이자 예루살렘을 보며 우신 곳, 종말의 가르침(감람산 설교)과 승천이 일어난 성지입니다.',
    keyEvents: [
      { title: 'Triumphal Entry & Weeping over Jerusalem', titleKo: '예루살렘 입성과 성을 보며 우심', ref: ref(42, 19, 37, 'Luke 19:37–44', '눅 19:37–44', 44) },
      { title: 'The Olivet Discourse', titleKo: '감람산 종말 설교', ref: ref(40, 24, 3, 'Matt 24:3–14', '마 24:3–14', 14) },
      { title: 'Ascension of Jesus into heaven', titleKo: '예수님의 승천과 재림의 약속', ref: ref(44, 1, 9, 'Acts 1:9–12', '행 1:9–12', 12) },
    ],
    scriptureRefs: [
      ref(40, 24, 3, 'Matt 24:3', '마 24:3'),
      ref(42, 19, 37, 'Luke 19:37', '눅 19:37'),
      ref(44, 1, 12, 'Acts 1:12', '행 1:12'),
      ref(38, 14, 4, 'Zech 14:4', '슥 14:4'),
    ],
    bookIds: [38, 40, 41, 42, 44],
  },
  {
    id: 'golden-gate',
    name: 'Eastern / Beautiful Gate',
    nameKo: '미문 / 동문',
    ancientName: 'Shushan Gate / Beautiful Gate',
    modernName: 'Golden Gate, Eastern Wall',
    type: 'landmark',
    x: 646,
    y: 316,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Beautiful Gate', 'Golden Gate'],
    aliasesKo: ['미문', '성전 미문'],
    summary:
      'Ornate eastern entry facing the Mount of Olives; at the Temple’s Beautiful Gate Peter and John healed a man lame from birth in the name of Jesus Christ of Nazareth.',
    summaryKo:
      '감람산을 마주보는 성전 동편 문으로, 베드로와 요한이 나면서 못 걷게 된 이에게 “나사렛 예수 그리스도의 이름으로 일어나 걸으라” 명해 치유한 곳입니다.',
    keyEvents: [
      { title: 'Lame beggar healed at the Beautiful Gate', titleKo: '성전 미문의 앉은뱅이 치유', ref: ref(44, 3, 2, 'Acts 3:2–8', '행 3:2–8', 8) },
    ],
    scriptureRefs: [ref(44, 3, 2, 'Acts 3:2–8', '행 3:2–8', 8)],
    bookIds: [44],
  },
  {
    id: 'upper-room',
    name: 'The Upper Room',
    nameKo: '마가의 다락방',
    ancientName: 'Cenacle (Mount Zion)',
    modernName: 'Mount Zion, Southwest Jerusalem',
    type: 'landmark',
    x: 298,
    y: 525,
    eras: ['jerusalem-nt'],
    tier: 'major',
    aliasesEn: ['Upper Room', 'Last Supper', 'Cenacle'],
    aliasesKo: ['다락방', '최후의 만찬'],
    summary:
      'Large furnished upper room on the Western Hill where Jesus washed His disciples’ feet, instituted the Lord’s Supper, delivered His Farewell Discourse, and where 120 believers awaited Pentecost.',
    summaryKo:
      '예수님께서 제자들의 발을 씻기시고 성찬을 제정하시며 고별 설교를 나누신 곳이자, 승천 후 120명의 성도가 모여 기도하다 오순절 성령을 받은 교회의 산실입니다.',
    keyEvents: [
      { title: 'The Last Supper & New Covenant', titleKo: '최후의 만찬과 새 언약 제정', ref: ref(42, 22, 12, 'Luke 22:12–20', '눅 22:12–20', 20) },
      { title: 'Washing of the disciples’ feet', titleKo: '제자들의 발을 씻기신 예수님', ref: ref(43, 13, 4, 'John 13:4–15', '요 13:4–15', 15) },
      { title: '120 believers united in prayer', titleKo: '120 문도의 합심 기도와 오순절', ref: ref(44, 1, 13, 'Acts 1:13–14', '행 1:13–14', 14) },
    ],
    scriptureRefs: [
      ref(42, 22, 12, 'Luke 22:12–20', '눅 22:12–20', 20),
      ref(43, 13, 14, 'John 13:14', '요 13:14'),
      ref(43, 14, 1, 'John 14:1–6', '요 14:1–6', 6),
      ref(44, 1, 13, 'Acts 1:13', '행 1:13'),
    ],
    bookIds: [40, 41, 42, 43, 44],
  },
  {
    id: 'palace-caiaphas',
    name: 'Palace of Caiaphas',
    nameKo: '가야바의 관저',
    ancientName: 'House of the High Priest',
    modernName: 'St. Peter in Gallicantu, Mount Zion',
    type: 'landmark',
    x: 392,
    y: 536,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Caiaphas', 'High Priest', 'Sanhedrin'],
    aliasesKo: ['가야바', '대제사장의 뜰', '산헤드린'],
    summary:
      'Residence of High Priest Caiaphas on the eastern slope of the Upper City where Jesus faced the midnight Sanhedrin trial and Peter denied knowing Him three times before the rooster crowed.',
    summaryKo:
      '상부 도시 동쪽 경사면의 대제사장 가야바 관저로, 예수님께서 밤새 공회 심문을 받으시고 베드로가 닭 울기 전 세 번 주님을 부인하며 통곡한 곳입니다.',
    keyEvents: [
      { title: 'Jesus tried before Caiaphas', titleKo: '가야바 앞에서의 심문', ref: ref(40, 26, 57, 'Matt 26:57–66', '마 26:57–66', 66) },
      { title: 'Peter’s three denials & bitter weeping', titleKo: '베드로의 세 번 부인과 통곡', ref: ref(42, 22, 54, 'Luke 22:54–62', '눅 22:54–62', 62) },
    ],
    scriptureRefs: [
      ref(40, 26, 57, 'Matt 26:57', '마 26:57'),
      ref(42, 22, 61, 'Luke 22:61–62', '눅 22:61–62', 62),
      ref(43, 18, 24, 'John 18:24', '요 18:24'),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'herod-palace',
    name: 'Herod’s Palace (Praetorium)',
    nameKo: '헤롯 궁전 (총독 관저)',
    ancientName: 'Praetorium',
    modernName: 'Tower of David / Jaffa Gate Area',
    type: 'landmark',
    x: 254,
    y: 374,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Praetorium', 'Pilate', 'Herod'],
    aliasesKo: ['빌라도 관저', '총독 관저'],
    summary:
      'Fortified western citadel with three grand towers where Roman prefect Pontius Pilate stayed during Passover and where many historians place Jesus’ Roman trial.',
    summaryKo:
      '유월절 기간 로마 총독 본디오 빌라도가 머물렀던 서쪽 성채 궁전으로, 많은 학자들이 예수님의 로마 재판이 열린 총독 관저로 보는 곳입니다.',
    keyEvents: [
      { title: 'Jesus stands before Pontius Pilate', titleKo: '빌라도 앞에 서신 예수님', ref: ref(43, 18, 28, 'John 18:28–38', '요 18:28–38', 38) },
      { title: '“Behold the Man!”', titleKo: '“보라 이 사람이로다”', ref: ref(43, 19, 5, 'John 19:5', '요 19:5') },
    ],
    scriptureRefs: [
      ref(40, 27, 27, 'Matt 27:27', '마 27:27'),
      ref(43, 18, 36, 'John 18:36', '요 18:36'),
      ref(43, 19, 5, 'John 19:5', '요 19:5'),
    ],
    bookIds: [40, 41, 42, 43],
  },
  {
    id: 'pool-siloam',
    name: 'Pool of Siloam',
    nameKo: '실로암 못',
    ancientName: 'Shiloah (Sent)',
    modernName: 'Southern Tip of City of David',
    type: 'water',
    x: 528,
    y: 556,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Siloam', 'Hezekiah’s Tunnel'],
    aliasesKo: ['실로암', '히스기야 터널'],
    summary:
      'Stepped reservoir fed by Gihon Spring through Hezekiah’s Tunnel—where Jesus sent the man born blind to wash his eyes, declaring “I am the light of the world.”',
    summaryKo:
      '히스기야 터널을 통해 기혼 샘물이 흘러드는 연못으로, 예수님께서 나면서 맹인 된 이의 눈에 진흙을 바르시고 가서 씻게 하여 시력을 회복시키신 곳입니다.',
    keyEvents: [
      { title: 'Healing of the man born blind', titleKo: '나면서 맹인 된 자의 눈을 뜨게 하심', ref: ref(43, 9, 1, 'John 9:1–11', '요 9:1–11', 11) },
      { title: 'Feast of Tabernacles water-drawing ceremony', titleKo: '초막절 생수의 강 선포 배경', ref: ref(43, 7, 37, 'John 7:37–38', '요 7:37–38', 38) },
    ],
    scriptureRefs: [
      ref(43, 9, 7, 'John 9:7', '요 9:7'),
      ref(43, 9, 11, 'John 9:11', '요 9:11'),
      ref(42, 13, 4, 'Luke 13:4', '눅 13:4'),
    ],
    bookIds: [42, 43],
  },
  {
    id: 'city-of-david',
    name: 'City of David & Gihon Spring',
    nameKo: '다윗 성과 기혼 샘',
    ancientName: 'Ophel / Jebus',
    modernName: 'Silwan Ridge, Jerusalem',
    type: 'landmark',
    x: 572,
    y: 472,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Gihon', 'Ophel'],
    aliasesKo: ['기혼 샘', '오벨'],
    summary:
      'Original Jebusite ridge conquered by David and watered by the Gihon Spring, where Solomon was anointed king and Hezekiah carved his famous 533-meter water tunnel.',
    summaryKo:
      '다윗이 정복한 본래의 예루살렘 성터이자 솔로몬이 기름 부음 받은 기혼 샘과 히스기야 수로가 자리한 역사적 언덕입니다.',
    keyEvents: [
      { title: 'Solomon anointed at Gihon Spring', titleKo: '기혼 샘에서 솔로몬의 즉위', ref: ref(11, 1, 38, '1 Kgs 1:38–39', '왕상 1:38–39', 39) },
      { title: 'Hezekiah’s water tunnel', titleKo: '히스기야의 기혼 수로 공사', ref: ref(12, 20, 20, '2 Kgs 20:20', '왕하 20:20') },
    ],
    scriptureRefs: [
      ref(10, 5, 7, '2 Sam 5:7', '삼하 5:7'),
      ref(11, 1, 38, '1 Kgs 1:38', '왕상 1:38'),
      ref(14, 32, 30, '2 Chr 32:30', '대하 32:30'),
    ],
    bookIds: [10, 11, 12, 14],
  },
  {
    id: 'golgotha',
    name: 'Golgotha & Empty Tomb',
    nameKo: '골고다 (갈보리)와 빈 무덤',
    ancientName: 'Calvary / Place of the Skull',
    modernName: 'Church of the Holy Sepulchre / Garden Tomb',
    type: 'landmark',
    x: 342,
    y: 236,
    eras: ['jerusalem-nt'],
    tier: 'major',
    aliasesEn: ['Golgotha', 'Calvary', 'Skull', 'Crucifixion', 'Garden Tomb', 'Empty Tomb'],
    aliasesKo: ['골고다', '갈보리', '해골의 곳', '십자가', '빈 무덤'],
    summary:
      'Quarry hill just outside Jerusalem’s Second Wall where Jesus Christ bore the cross for the sins of the world, cried “It is finished!”, and rose victoriously from Joseph of Arimathea’s nearby garden tomb.',
    summaryKo:
      '제2성벽 바로 바깥의 ‘해골의 곳’으로, 예수 그리스도께서 세상 죄를 지고 십자가에서 “다 이루었다” 선언하시고 인근 아리마대 요셉의 새 무덤에서 부활하신 구속의 정점입니다.',
    keyEvents: [
      { title: 'Crucifixion of Jesus Christ', titleKo: '예수 그리스도의 십자가 대속', ref: ref(43, 19, 17, 'John 19:17–30', '요 19:17–30', 30) },
      { title: 'The Resurrection & Empty Tomb', titleKo: '빈 무덤과 영광스러운 부활', ref: ref(40, 28, 5, 'Matt 28:5–7', '마 28:5–7', 7) },
    ],
    scriptureRefs: [
      ref(40, 27, 33, 'Matt 27:33', '마 27:33'),
      ref(42, 23, 33, 'Luke 23:33', '눅 23:33'),
      ref(43, 19, 17, 'John 19:17–18', '요 19:17–18', 18),
      ref(43, 19, 41, 'John 19:41', '요 19:41'),
      ref(58, 13, 12, 'Heb 13:12', '히 13:12'),
    ],
    bookIds: [40, 41, 42, 43, 58],
  },
  {
    id: 'kidron-valley',
    name: 'Kidron Valley',
    nameKo: '기드론 골짜기',
    ancientName: 'Valley of Jehoshaphat',
    modernName: 'Kidron Valley, East Jerusalem',
    type: 'landmark',
    x: 694,
    y: 412,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Kidron', 'Cedron'],
    aliasesKo: ['기드론'],
    summary:
      'Deep ravine separating the Temple Mount from the Mount of Olives—crossed by weeping King David during Absalom’s revolt and by Jesus on the night of His betrayal.',
    summaryKo:
      '성전 산과 감람산 사이를 흐르는 깊은 골짜기로, 압살롬의 반역 때 다윗이 울며 건넜고 잡히시던 밤 예수님께서 제자들과 함께 건너신 곳입니다.',
    keyEvents: [
      { title: 'David crosses Kidron in sorrow', titleKo: '다윗이 울며 기드론 시내를 건넘', ref: ref(10, 15, 23, '2 Sam 15:23', '삼하 15:23') },
      { title: 'Jesus crosses Kidron to Gethsemane', titleKo: '예수님께서 기드론 시내 건너편으로 가심', ref: ref(43, 18, 1, 'John 18:1', '요 18:1') },
    ],
    scriptureRefs: [
      ref(10, 15, 23, '2 Sam 15:23', '삼하 15:23'),
      ref(43, 18, 1, 'John 18:1', '요 18:1'),
    ],
    bookIds: [10, 12, 43],
  },
  {
    id: 'hinnom-valley',
    name: 'Valley of Hinnom (Gehenna)',
    nameKo: '힌놈의 골짜기 (게헨나)',
    ancientName: 'Ben-Hinnom / Gehenna',
    modernName: 'Wadi er-Rababi, South Jerusalem',
    type: 'landmark',
    x: 245,
    y: 615,
    eras: ['jerusalem-nt'],
    aliasesEn: ['Hinnom', 'Gehenna', 'Akeldama'],
    aliasesKo: ['힌놈', '게헨나', '아겔다마'],
    summary:
      'Steep southern ravine once scarred by pagan child-sacrifice under apostate kings, reformed by Josiah, and used by Jesus (“Gehenna”) as a sobering image of final judgment.',
    summaryKo:
      '성 남쪽의 가파른 골짜기로, 구약 시대 우상 제사가 행해졌던 아픈 역사를 지니며 신약에서는 예수님께서 최후 심판의 상징(게헨나)으로 언급하신 곳입니다.',
    keyEvents: [
      { title: 'Josiah purges the Valley of Hinnom', titleKo: '요시야 왕의 힌놈 골짜기 우상 척결', ref: ref(12, 23, 10, '2 Kgs 23:10', '왕하 23:10') },
      { title: 'Jesus warns of Gehenna', titleKo: '예수님의 게헨나 경고 말씀', ref: ref(41, 9, 43, 'Mark 9:43–48', '막 9:43–48', 48) },
    ],
    scriptureRefs: [
      ref(12, 23, 10, '2 Kgs 23:10', '왕하 23:10'),
      ref(24, 7, 31, 'Jer 7:31', '렘 7:31'),
      ref(40, 5, 22, 'Matt 5:22', '마 5:22'),
    ],
    bookIds: [12, 24, 40, 41],
  },

  // ===================== ERA 7: PAUL'S MISSIONARY JOURNEYS =====================
  {
    id: 'caesarea-maritima',
    name: 'Caesarea Maritima',
    nameKo: '가이사랴',
    ancientName: 'Caesarea by the Sea',
    modernName: 'Caesarea National Park, Israel',
    type: 'port',
    x: 892,
    y: 518,
    eras: ['paul-journeys'],
    aliasesEn: ['Caesarea', 'Cornelius'],
    aliasesKo: ['가이사랴 항구', '고넬료'],
    summary:
      'Roman provincial capital and artificial deep-water port built by Herod—where Peter baptized Roman centurion Cornelius and Paul testified before Felix, Festus, and King Agrippa before sailing to Rome.',
    summaryKo:
      '유대 총독부가 있던 로마의 항구 도시로, 베드로가 백부장 고넬료에게 복음을 전하고 바울이 2년간 구금되며 벨릭스·베스도·아그립바 왕 앞에서 변증한 곳입니다.',
    keyEvents: [
      { title: 'Gentile Pentecost at Cornelius’ house', titleKo: '고넬료 가정에 임한 성령', ref: ref(44, 10, 44, 'Acts 10:44–48', '행 10:44–48', 48) },
      { title: 'Paul testifies before King Agrippa', titleKo: '아그립바 왕 앞에서의 바울 변증', ref: ref(44, 26, 1, 'Acts 26:1–29', '행 26:1–29', 29) },
    ],
    scriptureRefs: [
      ref(44, 10, 1, 'Acts 10:1', '행 10:1'),
      ref(44, 23, 33, 'Acts 23:33', '행 23:33'),
      ref(44, 26, 28, 'Acts 26:28', '행 26:28'),
    ],
    bookIds: [44],
  },
  {
    id: 'antioch-syria',
    name: 'Antioch of Syria',
    nameKo: '수리아 안디옥',
    ancientName: 'Antioch on the Orontes',
    modernName: 'Antakya, Turkey',
    type: 'church',
    x: 892,
    y: 386,
    eras: ['paul-journeys'],
    tier: 'major',
    aliasesEn: ['Antioch', 'Christians'],
    aliasesKo: ['안디옥', '그리스도인'],
    summary:
      'Third-largest city of the Roman Empire, where believers were first called “Christians” and the vibrant multi-ethnic church commissioned Paul and Barnabas on all three missionary journeys.',
    summaryKo:
      '제자들이 비로소 ‘그리스도인’이라 불렸고, 성령의 지시로 바나바와 바울을 세 차례의 이방 선교 여행으로 파송한 초대교회 선교의 전진 기지입니다.',
    keyEvents: [
      { title: 'Disciples first called “Christians”', titleKo: '처음 ‘그리스도인’이라 일컬음 받음', ref: ref(44, 11, 26, 'Acts 11:26', '행 11:26') },
      { title: 'Church commissions Barnabas & Saul', titleKo: '바나바와 사울을 선교사로 파송', ref: ref(44, 13, 1, 'Acts 13:1–3', '행 13:1–3', 3) },
    ],
    scriptureRefs: [
      ref(44, 11, 26, 'Acts 11:26', '행 11:26'),
      ref(44, 13, 2, 'Acts 13:2–3', '행 13:2–3', 3),
      ref(44, 14, 26, 'Acts 14:26', '행 14:26'),
      ref(48, 2, 11, 'Gal 2:11', '갈 2:11'),
    ],
    bookIds: [44, 48],
  },
  {
    id: 'tarsus',
    name: 'Tarsus',
    nameKo: '다소',
    ancientName: 'Tarsus of Cilicia',
    modernName: 'Tarsus, Mersin, Turkey',
    type: 'city',
    x: 842,
    y: 356,
    eras: ['paul-journeys'],
    summary:
      'Renowned Cilician university city and Roman center of tentmaking—birthplace of the Apostle Paul (“a citizen of no obscure city”), from which Barnabas fetched him to teach in Antioch.',
    summaryKo:
      '길리기아의 학문과 천막 산업의 중심지이자 사도 바울의 고향으로, 바나바가 바울을 찾아 안디옥 교회 사역으로 초청한 곳입니다.',
    keyEvents: [
      { title: 'Barnabas brings Saul from Tarsus', titleKo: '바나바가 다소에서 사울을 찾아 데려옴', ref: ref(44, 11, 25, 'Acts 11:25', '행 11:25') },
      { title: 'Paul identifies himself as Saul of Tarsus', titleKo: '길리기아 다소 시민임을 밝힌 바울', ref: ref(44, 21, 39, 'Acts 21:39', '행 21:39') },
    ],
    scriptureRefs: [
      ref(44, 9, 11, 'Acts 9:11', '행 9:11'),
      ref(44, 11, 25, 'Acts 11:25', '행 11:25'),
      ref(44, 21, 39, 'Acts 21:39', '행 21:39'),
    ],
    bookIds: [44],
  },
  {
    id: 'cyprus-salamis',
    name: 'Salamis & Paphos (Cyprus)',
    nameKo: '구브로 (살라미·바보)',
    ancientName: 'Cyprus',
    modernName: 'Famagusta & Paphos, Cyprus',
    type: 'port',
    x: 792,
    y: 418,
    eras: ['paul-journeys'],
    aliasesEn: ['Cyprus', 'Salamis', 'Paphos'],
    aliasesKo: ['구브로', '살라미', '바보', '키프로스'],
    summary:
      'Barnabas’ home island and first stop of the 1st Missionary Journey; in Paphos proconsul Sergius Paulus believed the gospel and Saul began going by his Roman name, Paul.',
    summaryKo:
      '바나바의 고향이자 1차 전도 여행의 첫 기착지입니다. 바보에서 총독 서기오 바울이 복음을 믿었고 사울이 이때부터 ‘바울’이라는 이름으로 활동하기 시작합니다.',
    keyEvents: [
      { title: 'Preaching in Salamis synagogues', titleKo: '살라미 유대인 회당에서 복음 전파', ref: ref(44, 13, 4, 'Acts 13:4–5', '행 13:4–5', 5) },
      { title: 'Proconsul Sergius Paulus believes in Paphos', titleKo: '바보에서 서기오 바울 총독이 회심함', ref: ref(44, 13, 6, 'Acts 13:6–12', '행 13:6–12', 12) },
    ],
    scriptureRefs: [
      ref(44, 13, 4, 'Acts 13:4–12', '행 13:4–12', 12),
      ref(44, 15, 39, 'Acts 15:39', '행 15:39'),
    ],
    bookIds: [44],
  },
  {
    id: 'perga',
    name: 'Perga (Pamphylia)',
    nameKo: '버가 (밤빌리아)',
    ancientName: 'Perga',
    modernName: 'Perge (Antalya), Turkey',
    type: 'city',
    x: 702,
    y: 356,
    eras: ['paul-journeys'],
    aliasesEn: ['Pamphylia', 'Attalia'],
    aliasesKo: ['밤빌리아', '앗달리아'],
    summary:
      'Coastal gateway to Asia Minor where John Mark returned to Jerusalem during the First Journey before Paul climbed the rugged Taurus Mountains into Galatia.',
    summaryKo:
      '소아시아 남부 관문으로, 1차 선교 여행 중 마가 요한이 예루살렘으로 돌아가고 바울과 바나바가 험준한 타우루스 산맥을 넘어 내륙으로 향한 곳입니다.',
    keyEvents: [
      { title: 'John Mark departs from Perga', titleKo: '버가에서 마가가 예루살렘으로 돌아감', ref: ref(44, 13, 13, 'Acts 13:13', '행 13:13') },
    ],
    scriptureRefs: [
      ref(44, 13, 13, 'Acts 13:13', '행 13:13'),
      ref(44, 14, 25, 'Acts 14:25', '행 14:25'),
    ],
    bookIds: [44],
  },
  {
    id: 'pisidian-antioch',
    name: 'Pisidian Antioch',
    nameKo: '비시디아 안디옥',
    ancientName: 'Antioch in Pisidia',
    modernName: 'Yalvaç, Turkey',
    type: 'church',
    x: 704,
    y: 266,
    eras: ['paul-journeys'],
    aliasesEn: ['Galatia'],
    aliasesKo: ['갈라디아'],
    summary:
      'Highland Roman colony where Paul preached his first recorded sermon on justification by faith and boldly declared: “We are turning to the Gentiles.”',
    summaryKo:
      '바울의 첫 기록 설교가 선포된 갈라디아 고원 도시로, 이신칭의의 복음을 전하며 “우리가 이방인에게로 향하노라” 선언한 선교의 전환점입니다.',
    keyEvents: [
      { title: 'Paul’s synagogue sermon on justification', titleKo: '회당에서 이신칭의 복음을 설교함', ref: ref(44, 13, 14, 'Acts 13:14–41', '행 13:14–41', 41) },
      { title: '“A light for the Gentiles”', titleKo: '이방의 빛으로 복음이 확산됨', ref: ref(44, 13, 46, 'Acts 13:46–48', '행 13:46–48', 48) },
    ],
    scriptureRefs: [
      ref(44, 13, 14, 'Acts 13:14', '행 13:14'),
      ref(44, 13, 38, 'Acts 13:38–39', '행 13:38–39', 39),
      ref(44, 13, 47, 'Acts 13:47', '행 13:47'),
    ],
    bookIds: [44, 48],
  },
  {
    id: 'iconium',
    name: 'Iconium',
    nameKo: '이고니온',
    ancientName: 'Iconium',
    modernName: 'Konya, Turkey',
    type: 'church',
    x: 752,
    y: 274,
    eras: ['paul-journeys'],
    summary:
      'Fertile plateau city of South Galatia where great numbers of Jews and Greeks believed through Paul and Barnabas’ bold preaching and confirming signs.',
    summaryKo:
      '바울과 바나바가 오랫동안 머물며 표적과 기사로 복음을 전해 유대인과 헬라인의 허다한 무리가 믿게 된 남부 갈라디아의 핵심 도시입니다.',
    keyEvents: [
      { title: 'Bold witness & signs in Iconium', titleKo: '이고니온에서의 담대한 전도와 표적', ref: ref(44, 14, 1, 'Acts 14:1–6', '행 14:1–6', 6) },
    ],
    scriptureRefs: [
      ref(44, 14, 1, 'Acts 14:1–3', '행 14:1–3', 3),
      ref(55, 3, 11, '2 Tim 3:11', '딤후 3:11'),
    ],
    bookIds: [44, 48, 55],
  },
  {
    id: 'lystra',
    name: 'Lystra & Derbe',
    nameKo: '루스드라와 더베',
    ancientName: 'Lystra / Derbe',
    modernName: 'Hatunsaray / Kerti Höyük, Turkey',
    type: 'church',
    x: 766,
    y: 306,
    eras: ['paul-journeys'],
    aliasesEn: ['Lystra', 'Derbe', 'Timothy'],
    aliasesKo: ['루스드라', '더베', '디모데'],
    summary:
      'Lycaonian towns where Paul healed a lame man, survived stoning outside the city, and later recruited young Timothy as his devoted gospel co-worker.',
    summaryKo:
      '나면서 걷지 못하던 이를 고쳤다가 돌에 맞아 죽을 고비를 넘긴 곳이자, 2차 여행 때 믿음의 아들 디모데를 제자로 얻은 곳입니다.',
    keyEvents: [
      { title: 'Paul healed a cripple & survived stoning', titleKo: '앉은뱅이 치유와 돌에 맞은 고난', ref: ref(44, 14, 8, 'Acts 14:8–20', '행 14:8–20', 20) },
      { title: 'Timothy joins Paul at Lystra', titleKo: '루스드라에서 디모데를 동역자로 삼음', ref: ref(44, 16, 1, 'Acts 16:1–3', '행 16:1–3', 3) },
    ],
    scriptureRefs: [
      ref(44, 14, 8, 'Acts 14:8–21', '행 14:8–21', 21),
      ref(44, 16, 1, 'Acts 16:1–3', '행 16:1–3', 3),
      ref(55, 3, 11, '2 Tim 3:11', '딤후 3:11'),
    ],
    bookIds: [44, 48, 54, 55],
  },
  {
    id: 'troas',
    name: 'Troas',
    nameKo: '드로아',
    ancientName: 'Alexandria Troas',
    modernName: 'Dalyan (near Troy), Turkey',
    type: 'port',
    x: 548,
    y: 205,
    eras: ['paul-journeys'],
    summary:
      'Aegean harbor near ancient Troy where Paul saw the “Macedonian Call” vision launching the gospel into Europe, Luke joined the team, and Eutychus was raised after falling during Paul’s midnight sermon.',
    summaryKo:
      '“마게도냐로 건너와서 우리를 도우라”는 환상을 보고 복음이 유럽으로 건너간 항구이자, 누가가 합류하고 밤샘 설교 중 유두고가 살아난 곳입니다.',
    keyEvents: [
      { title: 'The Macedonian Call vision', titleKo: '마게도냐 사람의 환상과 유럽 선교 개시', ref: ref(44, 16, 8, 'Acts 16:8–10', '행 16:8–10', 10) },
      { title: 'Paul raises Eutychus at Troas', titleKo: '밤중 설교 중 떨어진 유두고를 살림', ref: ref(44, 20, 6, 'Acts 20:6–12', '행 20:6–12', 12) },
    ],
    scriptureRefs: [
      ref(44, 16, 8, 'Acts 16:8–10', '행 16:8–10', 10),
      ref(44, 20, 6, 'Acts 20:6–12', '행 20:6–12', 12),
      ref(55, 4, 13, '2 Tim 4:13', '딤후 4:13'),
    ],
    bookIds: [44, 47, 55],
  },
  {
    id: 'philippi',
    name: 'Philippi',
    nameKo: '빌립보',
    ancientName: 'Colonia Augusta Julia Philippensis',
    modernName: 'Filippoi, Northern Greece',
    type: 'church',
    x: 472,
    y: 158,
    eras: ['paul-journeys'],
    tier: 'major',
    aliasesEn: ['Lydia', 'Philippians'],
    aliasesKo: ['루디아', '빌립보서'],
    summary:
      'First church planted on European soil: Lydia’s heart was opened by the river, Paul and Silas sang hymns at midnight in prison until an earthquake freed them, and the jailer’s household believed.',
    summaryKo:
      '유럽 대륙에 세워진 첫 교회입니다. 강가에서 자주 옷감 장수 루디아가 회심했고, 옥중 한밤의 찬송과 지진으로 간수와 온 가족이 구원받았으며 바울의 기쁨의 서신(빌립보서)을 받았습니다.',
    keyEvents: [
      { title: 'Conversion of Lydia by the river', titleKo: '강가에서 루디아의 회심', ref: ref(44, 16, 13, 'Acts 16:13–15', '행 16:13–15', 15) },
      { title: 'Midnight hymns & Philippian jailer saved', titleKo: '옥중 찬송과 간수 가정의 구원', ref: ref(44, 16, 25, 'Acts 16:25–34', '행 16:25–34', 34) },
    ],
    scriptureRefs: [
      ref(44, 16, 12, 'Acts 16:12–15', '행 16:12–15', 15),
      ref(44, 16, 31, 'Acts 16:31', '행 16:31'),
      ref(50, 1, 1, 'Phil 1:1–6', '빌 1:1–6', 6),
      ref(50, 4, 4, 'Phil 4:4–7', '빌 4:4–7', 7),
    ],
    bookIds: [44, 50],
  },
  {
    id: 'thessalonica',
    name: 'Thessalonica',
    nameKo: '데살로니가',
    ancientName: 'Thessalonike',
    modernName: 'Thessaloniki, Greece',
    type: 'church',
    x: 422,
    y: 175,
    eras: ['paul-journeys'],
    aliasesEn: ['Thessalonians'],
    aliasesKo: ['데살로니가전서', '데살로니가후서'],
    summary:
      'Capital of Macedonia along the Via Egnatia where Paul reasoned from the Scriptures for three Sabbaths, sparking a model church known across Greece for its faith, love, and hope in Christ’s return.',
    summaryKo:
      '에그나티아 가도의 마게도냐 수도로, 바울이 세 안식일간 성경을 강론해 믿음과 사랑, 재림의 소망으로 온 헬라의 본이 된 교회를 세운 곳입니다.',
    keyEvents: [
      { title: '“These who have turned the world upside down”', titleKo: '천하를 어지럽게 하던 사람들', ref: ref(44, 17, 1, 'Acts 17:1–9', '행 17:1–9', 9) },
    ],
    scriptureRefs: [
      ref(44, 17, 1, 'Acts 17:1–6', '행 17:1–6', 6),
      ref(52, 1, 1, '1 Thess 1:1–8', '살전 1:1–8', 8),
      ref(52, 4, 16, '1 Thess 4:16–18', '살전 4:16–18', 18),
    ],
    bookIds: [44, 52, 53],
  },
  {
    id: 'berea',
    name: 'Berea',
    nameKo: '베뢰아',
    ancientName: 'Beroea',
    modernName: 'Veria, Greece',
    type: 'church',
    x: 394,
    y: 194,
    eras: ['paul-journeys'],
    aliasesEn: ['Beroea', 'Bereans'],
    aliasesKo: ['베뢰아 사람'],
    summary:
      'Macedonian town praised forever in Scripture for its noble-minded believers who received the word with eagerness and examined the Scriptures daily to verify Paul’s teaching.',
    summaryKo:
      '간절한 마음으로 말씀을 받고 이것이 그러한가 하여 날마다 성경을 상고함으로 ‘더 너그러운 신자’라는 칭찬을 받은 마게도냐의 성읍입니다.',
    keyEvents: [
      { title: 'Noble Bereans search the Scriptures daily', titleKo: '날마다 성경을 상고한 베뢰아 성도들', ref: ref(44, 17, 10, 'Acts 17:10–12', '행 17:10–12', 12) },
    ],
    scriptureRefs: [ref(44, 17, 10, 'Acts 17:10–12', '행 17:10–12', 12)],
    bookIds: [44],
  },
  {
    id: 'athens',
    name: 'Athens',
    nameKo: '아덴 (아테네)',
    ancientName: 'Athenae / Areopagus',
    modernName: 'Athens, Greece',
    type: 'landmark',
    x: 432,
    y: 318,
    eras: ['paul-journeys'],
    tier: 'major',
    aliasesEn: ['Areopagus', 'Mars Hill'],
    aliasesKo: ['아테네', '아레오바고'],
    summary:
      'Intellectual crown of classical Greece where Paul addressed Stoic and Epicurean philosophers on Mars Hill (Areopagus), proclaiming the Creator behind their altar “To the Unknown God.”',
    summaryKo:
      '그리스 철학의 중심지로, 바울이 ‘알지 못하는 신에게’라 새긴 제단을 인용하며 아레오바고 법정에서 창조주 하나님과 부활을 변증한 곳입니다.',
    keyEvents: [
      { title: 'Paul’s Areopagus speech (“Unknown God”)', titleKo: '아레오바고에서의 ‘알지 못하는 신’ 설교', ref: ref(44, 17, 22, 'Acts 17:22–34', '행 17:22–34', 34) },
    ],
    scriptureRefs: [
      ref(44, 17, 16, 'Acts 17:16', '행 17:16'),
      ref(44, 17, 22, 'Acts 17:22–28', '행 17:22–28', 28),
      ref(52, 3, 1, '1 Thess 3:1', '살전 3:1'),
    ],
    bookIds: [44, 52],
  },
  {
    id: 'corinth',
    name: 'Corinth',
    nameKo: '고린도',
    ancientName: 'Corinthus / Cenchreae',
    modernName: 'Ancient Corinth, Greece',
    type: 'church',
    x: 396,
    y: 325,
    eras: ['paul-journeys'],
    tier: 'major',
    aliasesEn: ['Corinthians', 'Cenchreae', 'Achaia', 'Aquila', 'Priscilla'],
    aliasesKo: ['고린도전서', '고린도후서', '겐그레아', '아가야'],
    summary:
      'Bustling maritime crossroads linking the Aegean and Ionian Seas where Paul labored eighteen months alongside Aquila and Priscilla, wrote 1–2 Thessalonians and later Romans, and addressed 1–2 Corinthians.',
    summaryKo:
      '두 바다를 잇는 상업 대도시로, 바울이 브리스길라·아굴라와 천막을 지으며 1년 6개월간 사역하고 로마서와 데살로니가서를 기록했으며 훗날 고린도전후서를 보낸 곳입니다.',
    keyEvents: [
      { title: 'Paul stays 18 months with Aquila & Priscilla', titleKo: '아굴라·브리스길라와 1년 6개월 사역', ref: ref(44, 18, 1, 'Acts 18:1–11', '행 18:1–11', 11) },
      { title: 'Hymn of Love (1 Corinthians 13)', titleKo: '고린도 교회에 보낸 사랑장', ref: ref(46, 13, 1, '1 Cor 13:1–13', '고전 13:1–13', 13) },
    ],
    scriptureRefs: [
      ref(44, 18, 1, 'Acts 18:1–11', '행 18:1–11', 11),
      ref(46, 1, 2, '1 Cor 1:2', '고전 1:2'),
      ref(46, 13, 4, '1 Cor 13:4–7', '고전 13:4–7', 7),
      ref(47, 5, 17, '2 Cor 5:17', '고후 5:17'),
    ],
    bookIds: [44, 45, 46, 47],
  },
  {
    id: 'crete-fair-havens',
    name: 'Crete (Fair Havens)',
    nameKo: '그레데 (미항)',
    ancientName: 'Creta / Kaloi Limenes',
    modernName: 'Kali Limenes, Crete, Greece',
    type: 'port',
    x: 525,
    y: 458,
    eras: ['paul-journeys'],
    aliasesEn: ['Crete', 'Fair Havens', 'Titus'],
    aliasesKo: ['그레데', '미항', '디도서'],
    summary:
      'Sheltered southern harbor of Crete where Paul warned the Roman centurion against sailing into winter storms, and where Paul later left Titus to appoint elders in every town.',
    summaryKo:
      '바울이 로마 압송 항해 중 겨울 폭풍의 위험을 경고했던 그레데 섬 남단 항구이며, 훗날 디도를 남겨 각 성에 장로들을 세우게 한 곳입니다.',
    keyEvents: [
      { title: 'Paul warns of storm at Fair Havens', titleKo: '미항에서 항해의 위험을 경고한 바울', ref: ref(44, 27, 8, 'Acts 27:8–12', '행 27:8–12', 12) },
      { title: 'Titus left in Crete to strengthen churches', titleKo: '그레데 교회를 세우기 위해 디도를 남김', ref: ref(56, 1, 5, 'Titus 1:5', '딛 1:5') },
    ],
    scriptureRefs: [
      ref(44, 27, 8, 'Acts 27:8–10', '행 27:8–10', 10),
      ref(56, 1, 5, 'Titus 1:5', '딛 1:5'),
    ],
    bookIds: [44, 56],
  },
  {
    id: 'malta',
    name: 'Malta (Melita)',
    nameKo: '멜리데 (몰타)',
    ancientName: 'Melita',
    modernName: 'Malta (St. Paul’s Bay)',
    type: 'miracle',
    x: 186,
    y: 484,
    eras: ['paul-journeys'],
    aliasesEn: ['Melita', 'Shipwreck'],
    aliasesKo: ['몰타', '난파'],
    summary:
      'Island refuge where all 276 aboard Paul’s storm-battered ship reached shore safely as promised by God; Paul shook a venomous viper into the fire unharmed and healed the chief official’s father.',
    summaryKo:
      '유라굴로 광풍 끝에 배에 탄 276명 전원이 하나님의 약속대로 구조된 섬으로, 바울이 독사에 물리고도 해를 입지 않고 보블리오의 부친을 치유한 곳입니다.',
    keyEvents: [
      { title: 'Shipwreck survival of all 276 souls', titleKo: '276명 전원이 멜리데 섬에 무사 상륙', ref: ref(44, 27, 44, 'Acts 27:44–28:2', '행 27:44–28:2') },
      { title: 'Viper shaken off & healings on Malta', titleKo: '독사 이적과 섬 병자들의 치유', ref: ref(44, 28, 3, 'Acts 28:3–9', '행 28:3–9', 9) },
    ],
    scriptureRefs: [
      ref(44, 28, 1, 'Acts 28:1–6', '행 28:1–6', 6),
      ref(44, 28, 8, 'Acts 28:8–9', '행 28:8–9', 9),
    ],
    bookIds: [44],
  },
  {
    id: 'rome',
    name: 'Rome',
    nameKo: '로마',
    ancientName: 'Roma (Imperial Capital)',
    modernName: 'Rome, Italy',
    type: 'city',
    x: 112,
    y: 215,
    eras: ['paul-journeys'],
    tier: 'major',
    aliasesEn: ['Romans', 'Caesar', 'Appian Way'],
    aliasesKo: ['로마서', '가이사'],
    summary:
      'Heart of the Roman Empire where Paul longed to preach, spent two years under house arrest proclaiming Christ “without hindrance,” penned Ephesians, Philippians, Colossians, and Philemon, and finished his race.',
    summaryKo:
      '로마 제국의 심장부로, 바울이 2년간 셋집에 머물며 담대히 하나님 나라를 전파하고 옥중서신(에베소서·빌립보서·골로새서·빌레몬서)을 기록하며 순교로 사명을 마친 곳입니다.',
    keyEvents: [
      { title: 'Paul’s letter to the Romans', titleKo: '복음의 진수 로마서 기록', ref: ref(45, 1, 15, 'Rom 1:15–17', '롬 1:15–17', 17) },
      { title: 'Two years preaching unhindered in Rome', titleKo: '로마에서 2년간 담대히 복음을 전파함', ref: ref(44, 28, 30, 'Acts 28:30–31', '행 28:30–31', 31) },
      { title: '“I have fought the good fight”', titleKo: '선한 싸움을 싸우고 달려갈 길을 마침', ref: ref(55, 4, 7, '2 Tim 4:7–8', '딤후 4:7–8', 8) },
    ],
    scriptureRefs: [
      ref(44, 28, 16, 'Acts 28:16', '행 28:16'),
      ref(44, 28, 30, 'Acts 28:30–31', '행 28:30–31', 31),
      ref(45, 1, 16, 'Rom 1:16', '롬 1:16'),
      ref(45, 8, 28, 'Rom 8:28', '롬 8:28'),
    ],
    bookIds: [44, 45, 49, 50, 51, 55, 57],
  },

  // ===================== ERA 8: SEVEN CHURCHES OF REVELATION (+ Shared Ephesus) =====================
  {
    id: 'ephesus',
    name: 'Ephesus',
    nameKo: '에베소',
    ancientName: 'Ephesos (Province of Asia)',
    modernName: 'Selçuk (Izmir), Turkey',
    type: 'church',
    x: 446,
    y: 416,
    eras: ['paul-journeys', 'seven-churches'],
    eraCoords: {
      'paul-journeys': [564, 294],
      'seven-churches': [446, 416],
    },
    tier: 'major',
    aliasesEn: ['Ephesians', 'Artemis', 'Diana'],
    aliasesKo: ['에베소서', '에베소 교회', '아데미'],
    summary:
      'Jewel of Roman Asia home to the Temple of Artemis—where Paul taught daily for three years so all Asia heard the word, and the first of the Seven Churches commended for doctrinal endurance yet urged to return to its “first love.”',
    summaryKo:
      '바울이 두란노 서원에서 3년간 말씀을 가르쳐 온 아시아에 복음이 퍼진 중심지이자, 요한계시록 첫 번째 교회로 바른 교리와 인내는 칭찬받았으나 ‘처음 사랑’을 회복하라는 권면을 받은 곳입니다.',
    keyEvents: [
      { title: 'Three years of ministry & Hall of Tyrannus', titleKo: '두란노 서원의 3년 말씀 사역', ref: ref(44, 19, 8, 'Acts 19:8–10', '행 19:8–10', 10) },
      { title: 'Letter to the Church in Ephesus (“First Love”)', titleKo: '에베소 교회에 보낸 편지 (처음 사랑)', ref: ref(66, 2, 1, 'Rev 2:1–7', '계 2:1–7', 7) },
    ],
    scriptureRefs: [
      ref(44, 19, 10, 'Acts 19:10', '행 19:10'),
      ref(49, 2, 8, 'Eph 2:8–9', '엡 2:8–9', 9),
      ref(66, 2, 1, 'Rev 2:1–7', '계 2:1–7', 7),
    ],
    bookIds: [44, 49, 54, 55, 66],
  },
  {
    id: 'patmos',
    name: 'Island of Patmos',
    nameKo: '밧모 섬',
    ancientName: 'Patmos',
    modernName: 'Patmos, Dodecanese, Greece',
    type: 'landmark',
    x: 272,
    y: 500,
    eras: ['seven-churches'],
    tier: 'major',
    aliasesEn: ['Patmos', 'Revelation'],
    aliasesKo: ['밧모', '요한계시록'],
    summary:
      'Rocky Aegean island of Roman banishment where the aged Apostle John was “in the Spirit on the Lord’s Day,” beheld the glorified Christ walking among seven golden lampstands, and wrote the Book of Revelation.',
    summaryKo:
      '사도 요한이 말씀과 예수의 증언으로 말미암아 유배된 에게해의 바위섬으로, 주의 날에 성령에 감동되어 일곱 금 촛대 사이를 거니시는 영광의 주님을 뵙고 요한계시록을 기록한 곳입니다.',
    keyEvents: [
      { title: 'John’s vision of the Glorified Christ', titleKo: '일곱 금 촛대 사이의 영광의 그리스도 환상', ref: ref(66, 1, 9, 'Rev 1:9–20', '계 1:9–20', 20) },
      { title: 'Vision of the New Jerusalem', titleKo: '새 하늘과 새 땅, 새 예루살렘 계시', ref: ref(66, 21, 1, 'Rev 21:1–5', '계 21:1–5', 5) },
    ],
    scriptureRefs: [
      ref(66, 1, 9, 'Rev 1:9–11', '계 1:9–11', 11),
      ref(66, 1, 17, 'Rev 1:17–19', '계 1:17–19', 19),
      ref(66, 21, 1, 'Rev 21:1–4', '계 21:1–4', 4),
    ],
    bookIds: [66],
  },
  {
    id: 'smyrna',
    name: 'Smyrna',
    nameKo: '서머나',
    ancientName: 'Smyrna',
    modernName: 'Izmir, Turkey',
    type: 'church',
    x: 424,
    y: 326,
    eras: ['seven-churches'],
    tier: 'major',
    aliasesEn: ['Polycarp'],
    aliasesKo: ['서머나 교회', '폴리갑'],
    summary:
      'One of only two churches receiving pure commendation with zero rebuke—materially poor and facing persecution, yet called spiritually rich by Christ and promised the “Crown of Life.”',
    summaryKo:
      '책망 없이 오직 칭찬과 위로만 받은 두 교회 중 하나로, 극심한 환난과 궁핍 속에서도 영적 부요함을 지켜 “죽도록 충성하라 그리하면 생명의 관을 네게 주리라” 약속받은 교회입니다.',
    keyEvents: [
      { title: '“Be faithful unto death — Crown of Life”', titleKo: '죽도록 충성하라, 생명의 면류관 약속', ref: ref(66, 2, 8, 'Rev 2:8–11', '계 2:8–11', 11) },
    ],
    scriptureRefs: [ref(66, 2, 8, 'Rev 2:8–11', '계 2:8–11', 11)],
    bookIds: [66],
  },
  {
    id: 'pergamum',
    name: 'Pergamum',
    nameKo: '버가모',
    ancientName: 'Pergamon',
    modernName: 'Bergama, Turkey',
    type: 'church',
    x: 468,
    y: 175,
    eras: ['seven-churches'],
    tier: 'major',
    aliasesEn: ['Pergamos'],
    aliasesKo: ['버가모 교회'],
    summary:
      'Acropolis capital of Roman Asia famed for its great library and Altar of Zeus (“where Satan’s throne is”)—home to faithful martyr Antipas, warned against compromise yet promised hidden manna and a white stone.',
    summaryKo:
      '황제 숭배 신전과 제우스 대제단이 있던 아시아의 행정 수도(‘사탄의 권좌가 있는 곳’)로, 충성된 증인 안디바의 순교를 기억하며 감추었던 만나와 흰 돌을 약속받은 교회입니다.',
    keyEvents: [
      { title: 'Letter to Pergamum (Hidden Manna & White Stone)', titleKo: '버가모 교회에 보낸 편지 (감추었던 만나와 흰 돌)', ref: ref(66, 2, 12, 'Rev 2:12–17', '계 2:12–17', 17) },
    ],
    scriptureRefs: [ref(66, 2, 12, 'Rev 2:12–17', '계 2:12–17', 17)],
    bookIds: [66],
  },
  {
    id: 'thyatira',
    name: 'Thyatira',
    nameKo: '두아디라',
    ancientName: 'Thyatira',
    modernName: 'Akhisar, Turkey',
    type: 'church',
    x: 562,
    y: 238,
    eras: ['seven-churches'],
    aliasesKo: ['두아디라 교회'],
    summary:
      'Trade-guild town famous for purple dye (hometown of Lydia in Acts 16)—commended for growing love, faith, and service while warned against tolerating false teaching, and promised the “Morning Star.”',
    summaryKo:
      '자주 옷감과 상인 조합으로 유명했던(루디아의 고향) 도시로, 사랑과 믿음과 섬김이 처음보다 많아졌다는 칭찬과 함께 끝까지 지키는 자에게 ‘새벽 별’을 약속받은 교회입니다.',
    keyEvents: [
      { title: 'Letter to Thyatira (The Morning Star)', titleKo: '두아디라 교회에 보낸 편지 (새벽 별의 약속)', ref: ref(66, 2, 18, 'Rev 2:18–29', '계 2:18–29', 29) },
    ],
    scriptureRefs: [
      ref(44, 16, 14, 'Acts 16:14', '행 16:14'),
      ref(66, 2, 18, 'Rev 2:18–29', '계 2:18–29', 29),
    ],
    bookIds: [44, 66],
  },
  {
    id: 'sardis',
    name: 'Sardis',
    nameKo: '사데',
    ancientName: 'Sardis (Lydian Capital)',
    modernName: 'Sart, Manisa, Turkey',
    type: 'church',
    x: 615,
    y: 332,
    eras: ['seven-churches'],
    aliasesKo: ['사데 교회'],
    summary:
      'Once-impregnable Lydian fortress twice conquered when watchmen slept—called to “wake up” from a reputation of being alive while spiritually dead, with white garments promised to the faithful remnant.',
    summaryKo:
      '난공불락의 요새였으나 경계를 게을리해 두 차례 함락되었던 옛 루디아 수도로, “살았다 하는 이름은 가졌으나 죽은 자”라는 경고와 함께 깨어 흰 옷을 입으라는 권면을 받은 교회입니다.',
    keyEvents: [
      { title: 'Letter to Sardis (“Wake up & strengthen”)', titleKo: '사데 교회에 보낸 편지 (일깨어 흰 옷을 입으라)', ref: ref(66, 3, 1, 'Rev 3:1–6', '계 3:1–6', 6) },
    ],
    scriptureRefs: [ref(66, 3, 1, 'Rev 3:1–6', '계 3:1–6', 6)],
    bookIds: [66],
  },
  {
    id: 'philadelphia',
    name: 'Philadelphia',
    nameKo: '빌라델비아',
    ancientName: 'Philadelphia (Brotherly Love)',
    modernName: 'Alaşehir, Turkey',
    type: 'church',
    x: 718,
    y: 378,
    eras: ['seven-churches'],
    tier: 'major',
    aliasesKo: ['빌라델비아 교회'],
    summary:
      'Earthquake-prone frontier city praised without rebuke for keeping Christ’s word with “little strength”—granted an “open door that no one can shut” and promised to be made a pillar in God’s temple.',
    summaryKo:
      '작은 능력을 가지고도 주님의 말씀을 지키고 이름을 배반하지 않아 책망 없이 칭찬받았으며, “아무도 닫을 수 없는 열린 문”과 성전의 기둥이 될 축복을 약속받은 교회입니다.',
    keyEvents: [
      { title: 'Letter to Philadelphia (The Open Door)', titleKo: '빌라델비아 교회에 보낸 편지 (열린 문의 약속)', ref: ref(66, 3, 7, 'Rev 3:7–13', '계 3:7–13', 13) },
    ],
    scriptureRefs: [ref(66, 3, 7, 'Rev 3:7–13', '계 3:7–13', 13)],
    bookIds: [66],
  },
  {
    id: 'laodicea',
    name: 'Laodicea',
    nameKo: '라오디게아',
    ancientName: 'Laodicea on the Lycus',
    modernName: 'Denizli, Turkey',
    type: 'church',
    x: 786,
    y: 472,
    eras: ['seven-churches'],
    tier: 'major',
    aliasesKo: ['라오디게아 교회'],
    summary:
      'Wealthy banking, black-wool, and eye-salve center whose piped water arrived lukewarm—counseled to buy refined gold, white garments, and eye salve from Christ, who stands knocking warmly at the door.',
    summaryKo:
      '금융·검은 양모·안약으로 부유했으나 수도관의 미지근한 물처럼 영적 자만에 빠졌던 교회로, 문 밖에 서서 두드리시는 주님의 음성을 듣고 문을 열도록 초청받은 곳입니다.',
    keyEvents: [
      { title: '“Behold, I stand at the door and knock”', titleKo: '볼지어다 내가 문 밖에 서서 두드리노니', ref: ref(66, 3, 14, 'Rev 3:14–22', '계 3:14–22', 22) },
    ],
    scriptureRefs: [
      ref(51, 4, 16, 'Col 4:16', '골 4:16'),
      ref(66, 3, 14, 'Rev 3:14–22', '계 3:14–22', 22),
    ],
    bookIds: [51, 66],
  },
  {
    id: 'colossae',
    name: 'Colossae',
    nameKo: '골로새',
    ancientName: 'Colossae (Lycus Valley)',
    modernName: 'Honaz, Denizli, Turkey',
    type: 'church',
    x: 846,
    y: 486,
    eras: ['seven-churches'],
    aliasesEn: ['Colossians', 'Philemon', 'Epaphras'],
    aliasesKo: ['골로새서', '빌레몬서'],
    summary:
      'Neighboring Lycus Valley town eleven miles east of Laodicea, home of Epaphras, Philemon, and Onesimus—recipient of Paul’s majestic epistle exalting the supremacy of Christ.',
    summaryKo:
      '라오디게아 동쪽 리쿠스 골짜기의 성읍으로, 에바브라·빌레몬·오네시모의 고향이자 그리스도의 만유 위 탁월하심을 선포한 골로새서와 빌레몬서의 수신지입니다.',
    keyEvents: [
      { title: 'Epistle to the Colossians (Supremacy of Christ)', titleKo: '그리스도의 탁월함을 노래한 골로새서', ref: ref(51, 1, 15, 'Col 1:15–20', '골 1:15–20', 20) },
    ],
    scriptureRefs: [
      ref(51, 1, 2, 'Col 1:2', '골 1:2'),
      ref(51, 1, 15, 'Col 1:15–18', '골 1:15–18', 18),
      ref(57, 1, 1, 'Phlm 1:1–2', '몬 1:1–2', 2),
    ],
    bookIds: [51, 57],
  },
  {
    id: 'hierapolis',
    name: 'Hierapolis',
    nameKo: '히에라볼리',
    ancientName: 'Hierapolis (Hot Springs)',
    modernName: 'Pamukkale, Turkey',
    type: 'city',
    x: 794,
    y: 440,
    eras: ['seven-churches'],
    summary:
      'White-terraced hot-springs city facing Laodicea across the Lycus River (famed for steaming medicinal waters contrasting with Colossae’s cold springs), home to an early church served by Epaphras.',
    summaryKo:
      '라오디게아 맞은편의 뜨거운 온천 도시(오늘날 파묵칼레)로, 골로새의 찬 물과 대비되어 계시록 3장의 비유 배경이 되었으며 에바브라가 섬긴 초대교회가 있던 곳입니다.',
    keyEvents: [
      { title: 'Epaphras labors for Laodicea & Hierapolis', titleKo: '히에라볼리 교회를 위한 에바브라의 수고', ref: ref(51, 4, 13, 'Col 4:13', '골 4:13') },
    ],
    scriptureRefs: [ref(51, 4, 13, 'Col 4:13', '골 4:13')],
    bookIds: [51],
  },
  {
    id: 'miletus',
    name: 'Miletus',
    nameKo: '밀레도',
    ancientName: 'Miletos',
    modernName: 'Balat, Aydın, Turkey',
    type: 'port',
    x: 432,
    y: 488,
    eras: ['seven-churches'],
    summary:
      'Ionian harbor south of Ephesus where Paul summoned the Ephesian elders on his final voyage to Jerusalem, wept and prayed on the beach, and charged them to shepherd the flock of God.',
    summaryKo:
      '에베소 남쪽의 항구 도시로, 바울이 예루살렘으로 향하는 길에 에베소 장로들을 청하여 바닷가에 무릎 꿇고 눈물로 고별 설교와 기도를 나눈 곳입니다.',
    keyEvents: [
      { title: 'Paul’s tearful farewell to Ephesian elders', titleKo: '에베소 장로들과의 눈물의 고별 기도', ref: ref(44, 20, 17, 'Acts 20:17–38', '행 20:17–38', 38) },
    ],
    scriptureRefs: [
      ref(44, 20, 17, 'Acts 20:17', '행 20:17'),
      ref(44, 20, 28, 'Acts 20:28', '행 20:28'),
      ref(55, 4, 20, '2 Tim 4:20', '딤후 4:20'),
    ],
    bookIds: [44, 55],
  },
];

// ============================================================================
// 5. HISTORICAL ROUTES & JOURNEYS (Toggleable SVG paths with arrows)
// ============================================================================

export const BIBLE_MAP_ROUTES: MapRoute[] = [
  // Era 1: Patriarchs
  {
    id: 'route-abraham',
    name: 'Abraham’s Covenant Migration',
    nameKo: '아브라함의 언약 이주 경로',
    eraId: 'patriarchs',
    color: '#9f2330',
    dashed: false,
    points: [
      [816, 472],
      [725, 392],
      [625, 290],
      [505, 162],
      [428, 250],
      [398, 318],
      [342, 384],
      [344, 404],
      [332, 444],
      [315, 468],
      [230, 495],
      [158, 525],
    ],
    stops: ['ur', 'babylon', 'haran', 'damascus', 'shechem', 'bethel', 'hebron', 'beersheba', 'egypt-delta'],
    description: 'From Ur of the Chaldeans along the Euphrates to Haran, south into Canaan, and briefly into Egypt during famine.',
    descriptionKo: '갈대아 우르에서 유브라데 강을 따라 하란으로, 다시 가나안 세겜·베델·헤브론·브엘세바와 애굽으로 이어진 믿음의 여정입니다.',
    scriptureRefs: [
      ref(1, 11, 31, 'Gen 11:31', '창 11:31'),
      ref(1, 12, 1, 'Gen 12:1–10', '창 12:1–10', 10),
    ],
  },
  {
    id: 'route-jacob',
    name: 'Jacob’s Flight & Return from Haran',
    nameKo: '야곱의 하란 피신과 귀환',
    eraId: 'patriarchs',
    color: '#1d4ed8',
    dashed: true,
    points: [
      [315, 468],
      [344, 404],
      [412, 336],
      [505, 162],
      [435, 290],
      [374, 382],
      [342, 384],
      [332, 444],
    ],
    stops: ['beersheba', 'bethel', 'haran', 'peniel', 'shechem', 'hebron'],
    description: 'Jacob flees Esau via Bethel to Laban in Haran and returns twenty years later via Peniel.',
    descriptionKo: '브엘세바에서 베델을 거쳐 하란으로 피신했다가 20년 후 얍복강 브니엘을 지나 가나안으로 돌아온 경로입니다.',
    scriptureRefs: [
      ref(1, 28, 10, 'Gen 28:10–19', '창 28:10–19', 19),
      ref(1, 32, 24, 'Gen 32:24–30', '창 32:24–30', 30),
    ],
  },

  // Era 2: Exodus
  {
    id: 'route-exodus-sinai',
    name: 'Exodus from Egypt to Mt. Sinai',
    nameKo: '출애굽 — 애굽에서 시내산까지',
    eraId: 'exodus',
    color: '#9f2330',
    dashed: false,
    points: [
      [245, 205],
      [295, 242],
      [336, 288],
      [382, 344],
      [416, 392],
      [465, 446],
      [505, 492],
      [546, 526],
    ],
    stops: ['rameses', 'succoth', 'red-sea', 'marah', 'elim', 'wilderness-sin', 'rephidim', 'mt-sinai'],
    description: 'Deliverance from Rameses through the parted Red Sea, Marah, Elim, and Rephidim to the covenant mountain of Sinai.',
    descriptionKo: '라암셋을 떠나 홍해를 건너고 마라·엘림·신 광야·르비딤을 지나 시내산 언약에 이른 구원의 길입니다.',
    scriptureRefs: [
      ref(2, 12, 37, 'Exod 12:37', '출 12:37'),
      ref(2, 14, 21, 'Exod 14:21', '출 14:21'),
      ref(2, 19, 1, 'Exod 19:1–2', '출 19:1–2', 2),
    ],
  },
  {
    id: 'route-wilderness-canaan',
    name: '40 Years Wilderness to Promised Land',
    nameKo: '광야 40년 — 시내산에서 느보산·여리고까지',
    eraId: 'exodus',
    color: '#b45309',
    dashed: true,
    points: [
      [546, 526],
      [588, 412],
      [642, 256],
      [665, 325],
      [696, 374],
      [758, 288],
      [818, 218],
      [785, 138],
      [788, 108],
      [740, 112],
    ],
    stops: ['mt-sinai', 'kadesh-barnea', 'ezion-geber', 'mt-hor-edom', 'plains-moab', 'mt-nebo', 'jericho'],
    description: 'Journey from Sinai to Kadesh Barnea, southward bypass via Ezion-Geber around Edom and Moab, up to Mt. Nebo and across into Jericho.',
    descriptionKo: '시내산에서 가데스 바네아, 에시온게벨과 에돔 우회로를 거쳐 모압 평지·느보산과 여리고로 이어진 40년 여정입니다.',
    scriptureRefs: [
      ref(4, 13, 26, 'Num 13:26', '민 13:26'),
      ref(4, 21, 4, 'Num 21:4', '민 21:4'),
      ref(5, 34, 1, 'Deut 34:1', '신 34:1'),
    ],
  },

  // Era 3: Tribes & United Kingdom
  {
    id: 'route-conquest',
    name: 'Joshua’s Campaigns in Canaan',
    nameKo: '여호수아의 가나안 정복 경로',
    eraId: 'tribes-kingdom',
    color: '#9f2330',
    dashed: false,
    points: [
      [540, 432],
      [526, 444],
      [486, 422],
      [468, 342],
      [474, 382],
      [446, 525],
      [552, 96],
    ],
    stops: ['gilgal', 'jericho', 'shechem', 'shiloh', 'hebron', 'hazor'],
    description: 'Central, southern, and northern conquest campaigns radiating from Gilgal across the Promised Land.',
    descriptionKo: '길갈을 거점으로 여리고·중부 세겜·남부 헤브론·북부 하솔로 이어진 가나안 정복 경로입니다.',
    scriptureRefs: [
      ref(6, 6, 20, 'Josh 6:20', '수 6:20'),
      ref(6, 11, 10, 'Josh 11:10', '수 11:10'),
    ],
  },
  {
    id: 'route-david-kingdom',
    name: 'Rise of David’s United Kingdom',
    nameKo: '다윗의 통일 왕국 여정',
    eraId: 'tribes-kingdom',
    color: '#b8860b',
    dashed: true,
    points: [
      [465, 478],
      [372, 598],
      [446, 525],
      [472, 454],
    ],
    stops: ['bethlehem', 'beersheba', 'hebron', 'jerusalem'],
    description: 'From shepherd in Bethlehem and wilderness refuge to coronation at Hebron and establishing Jerusalem as capital.',
    descriptionKo: '베들레헴 목동에서 남방 광야 피신, 헤브론 즉위를 거쳐 예루살렘 수도를 세운 다윗의 발자취입니다.',
    scriptureRefs: [
      ref(9, 16, 13, '1 Sam 16:13', '삼상 16:13'),
      ref(10, 5, 3, '2 Sam 5:3–7', '삼하 5:3–7', 7),
    ],
  },

  // Era 4: Divided Kingdom & Exile
  {
    id: 'route-assyrian-exile',
    name: 'Assyrian Exile of Israel (722 BC)',
    nameKo: '북이스라엘의 앗수르 포로 경로 (BC 722)',
    eraId: 'divided-exile',
    color: '#1d4ed8',
    dashed: true,
    points: [
      [234, 368],
      [296, 306],
      [368, 174],
      [418, 166],
      [562, 205],
    ],
    stops: ['samaria-city', 'damascus', 'carchemish', 'haran', 'nineveh'],
    description: 'Deportation of the ten northern tribes from Samaria across Aram and Haran into Assyria and Nineveh.',
    descriptionKo: '사마리아 함락 후 북이스라엘 백성이 다메섹과 하란을 거쳐 앗수르 니느웨 방면으로 끌려간 경로입니다.',
    scriptureRefs: [ref(12, 17, 6, '2 Kgs 17:6', '왕하 17:6')],
  },
  {
    id: 'route-babylonian-exile',
    name: 'Babylonian Exile of Judah (586 BC)',
    nameKo: '남유다의 바벨론 포로 경로 (BC 586)',
    eraId: 'divided-exile',
    color: '#9f2330',
    dashed: false,
    points: [
      [232, 404],
      [296, 306],
      [368, 174],
      [488, 255],
      [585, 338],
      [672, 412],
      [716, 446],
    ],
    stops: ['jerusalem', 'damascus', 'carchemish', 'babylon', 'chebar'],
    description: 'Captives of Judah marched northward along the Fertile Crescent to Babylon and the Chebar Canal.',
    descriptionKo: '예루살렘에서 북상해 갈그미스와 유브라데 강을 따라 바벨론과 그발 강가로 압송된 포로 경로입니다.',
    scriptureRefs: [
      ref(12, 25, 11, '2 Kgs 25:11', '왕하 25:11'),
      ref(19, 137, 1, 'Ps 137:1', '시 137:1'),
    ],
  },
  {
    id: 'route-return-exile',
    name: 'Return from Exile (538–445 BC)',
    nameKo: '포로 귀환 경로 (스룹바벨·에스라·느헤미야)',
    eraId: 'divided-exile',
    color: '#047857',
    dashed: false,
    points: [
      [862, 442],
      [672, 412],
      [548, 288],
      [418, 166],
      [368, 174],
      [285, 290],
      [232, 404],
    ],
    stops: ['susa', 'babylon', 'haran', 'carchemish', 'jerusalem'],
    description: 'Waves of joyful return under Zerubbabel, Ezra, and Nehemiah following Cyrus’ decree to rebuild Temple and walls.',
    descriptionKo: '고레스 칙령 이후 수산과 바벨론에서 출발해 예루살렘 성전과 성벽을 재건하러 돌아온 귀환 경로입니다.',
    scriptureRefs: [
      ref(15, 1, 1, 'Ezra 1:1–5', '스 1:1–5', 5),
      ref(16, 2, 11, 'Neh 2:11', '느 2:11'),
    ],
  },

  // Era 5: Life & Ministry of Jesus
  {
    id: 'route-galilee-ministry',
    name: 'Galilean Ministry & Northern Circuit',
    nameKo: '갈릴리 공생애 및 북부 사역 경로',
    eraId: 'jesus-ministry',
    color: '#047857',
    dashed: false,
    points: [
      [460, 524],
      [462, 224],
      [554, 458],
      [478, 196],
      [562, 146],
      [590, 142],
      [416, 44],
      [598, 52],
      [562, 146],
    ],
    stops: ['bethlehem', 'nazareth', 'jordan-baptism', 'cana', 'capernaum', 'bethsaida', 'tyre-sidon', 'caesarea-philippi'],
    description: 'From Bethlehem and Nazareth to baptism at the Jordan, Cana’s first sign, Capernaum headquarters, Tyre & Sidon, and Caesarea Philippi.',
    descriptionKo: '요단강 세례 후 가나와 가버나움을 중심으로 갈릴리 전역, 두로·시돈, 가이사랴 빌립보까지 이어진 사역 경로입니다.',
    scriptureRefs: [
      ref(40, 4, 23, 'Matt 4:23', '마 4:23'),
      ref(40, 16, 13, 'Matt 16:13', '마 16:13'),
    ],
  },
  {
    id: 'route-final-jerusalem',
    name: 'Final Journey to Jerusalem',
    nameKo: '예루살렘을 향한 마지막 여정',
    eraId: 'jesus-ministry',
    color: '#9f2330',
    dashed: true,
    points: [
      [562, 146],
      [462, 224],
      [478, 264],
      [468, 356],
      [528, 468],
      [492, 496],
      [468, 492],
    ],
    stops: ['capernaum', 'nazareth', 'nain', 'sychar', 'jericho', 'bethany', 'jerusalem'],
    description: 'Jesus resolutely sets His face toward Jerusalem—passing Samaria, Jericho, and Bethany to fulfill the cross.',
    descriptionKo: '갈릴리에서 사마리아·여리고·베다니를 거쳐 십자가의 사명을 이루러 예루살렘으로 올라가신 길입니다.',
    scriptureRefs: [
      ref(42, 9, 51, 'Luke 9:51', '눅 9:51'),
      ref(42, 19, 28, 'Luke 19:28', '눅 19:28'),
    ],
  },

  // Era 6: 1st-Century Jerusalem
  {
    id: 'route-passion-week',
    name: 'Passion Week & Via Dolorosa',
    nameKo: '고난 주간과 십자가의 길',
    eraId: 'jerusalem-nt',
    color: '#9f2330',
    dashed: true,
    points: [
      [828, 268],
      [646, 316],
      [584, 320],
      [298, 525],
      [694, 412],
      [742, 325],
      [392, 536],
      [254, 374],
      [536, 225],
      [342, 236],
    ],
    stops: [
      'mount-of-olives',
      'golden-gate',
      'temple-mount',
      'upper-room',
      'kidron-valley',
      'gethsemane',
      'palace-caiaphas',
      'herod-palace',
      'antonia-fortress',
      'golgotha',
    ],
    description: 'From Triumphal Entry on the Mount of Olives to the Last Supper, Gethsemane, Caiaphas’ courtyard, Pilate’s trial, and Golgotha.',
    descriptionKo: '감람산 입성에서 마가의 다락방, 겟세마네 동산, 가야바 관저, 빌라도 재판을 거쳐 골고다 언덕에 이른 고난의 발자취입니다.',
    scriptureRefs: [
      ref(42, 22, 39, 'Luke 22:39', '눅 22:39'),
      ref(43, 19, 17, 'John 19:17', '요 19:17'),
    ],
  },

  // Era 7: Paul's Missionary Journeys (4 Individually Toggleable Color-Coded Routes!)
  {
    id: 'paul-journey-1',
    name: '1st Missionary Journey (AD 46–48)',
    nameKo: '제1차 선교 여행 (AD 46–48)',
    eraId: 'paul-journeys',
    color: '#b91c1c', // Crimson
    dashed: false,
    points: [
      [892, 386],
      [792, 418],
      [702, 356],
      [704, 266],
      [752, 274],
      [766, 306],
      [702, 356],
      [892, 386],
    ],
    stops: ['antioch-syria', 'cyprus-salamis', 'perga', 'pisidian-antioch', 'iconium', 'lystra'],
    description: 'Paul & Barnabas sail to Cyprus, preach across South Galatia (Pisidian Antioch, Iconium, Lystra, Derbe), and return to Syrian Antioch.',
    descriptionKo: '바울과 바나바가 안디옥을 떠나 구브로와 버가, 비시디아 안디옥·이고니온·루스드라·더베에 교회를 세우고 돌아온 첫 여정입니다.',
    scriptureRefs: [
      ref(44, 13, 2, 'Acts 13:2–14:28', '행 13:2–14:28'),
    ],
  },
  {
    id: 'paul-journey-2',
    name: '2nd Missionary Journey (AD 49–52)',
    nameKo: '제2차 선교 여행 (AD 49–52)',
    eraId: 'paul-journeys',
    color: '#1d4ed8', // Royal Blue
    dashed: false,
    points: [
      [892, 386],
      [842, 356],
      [766, 306],
      [752, 274],
      [645, 222],
      [548, 205],
      [472, 158],
      [422, 175],
      [394, 194],
      [432, 318],
      [396, 325],
      [564, 294],
      [892, 518],
      [904, 548],
      [892, 386],
    ],
    stops: [
      'antioch-syria',
      'tarsus',
      'lystra',
      'troas',
      'philippi',
      'thessalonica',
      'berea',
      'athens',
      'corinth',
      'ephesus',
      'caesarea-maritima',
      'jerusalem',
    ],
    description: 'Paul, Silas & Timothy cross into Europe at Philippi, plant churches in Thessalonica, Berea & Corinth, speak in Athens, and sail home via Ephesus.',
    descriptionKo: '실라·디모데와 함께 드로아에서 마게도냐로 건너가 빌립보·데살로니가·베뢰아·아덴·고린도에 복음을 전한 유럽 개척 여정입니다.',
    scriptureRefs: [
      ref(44, 15, 40, 'Acts 15:40–18:22', '행 15:40–18:22'),
    ],
  },
  {
    id: 'paul-journey-3',
    name: '3rd Missionary Journey (AD 53–57)',
    nameKo: '제3차 선교 여행 (AD 53–57)',
    eraId: 'paul-journeys',
    color: '#047857', // Emerald
    dashed: true,
    points: [
      [892, 386],
      [842, 356],
      [752, 274],
      [704, 266],
      [564, 294],
      [548, 205],
      [472, 158],
      [422, 175],
      [396, 325],
      [472, 158],
      [548, 205],
      [575, 345],
      [718, 442],
      [892, 518],
      [904, 548],
    ],
    stops: ['antioch-syria', 'tarsus', 'ephesus', 'troas', 'philippi', 'corinth', 'caesarea-maritima', 'jerusalem'],
    description: 'Centered on three transformative years in Ephesus, strengthening Macedonia and Achaia, before carrying the collection back to Jerusalem.',
    descriptionKo: '에베소 두란노 서원 3년 사역을 중심으로 마게도냐와 고린도를 돌아보고 예루살렘으로 연보를 전달한 여정입니다.',
    scriptureRefs: [
      ref(44, 18, 23, 'Acts 18:23–21:17', '행 18:23–21:17'),
    ],
  },
  {
    id: 'paul-voyage-rome',
    name: 'Voyage to Rome (AD 59–60)',
    nameKo: '로마 압송 항해 (AD 59–60)',
    eraId: 'paul-journeys',
    color: '#b45309', // Burnished Amber-Gold
    dashed: true,
    points: [
      [904, 548],
      [892, 518],
      [845, 435],
      [675, 378],
      [525, 458],
      [355, 472],
      [186, 484],
      [182, 412],
      [152, 315],
      [112, 215],
    ],
    stops: ['jerusalem', 'caesarea-maritima', 'crete-fair-havens', 'malta', 'rome'],
    description: 'Appealing to Caesar from Caesarea, Paul endures the Euroclydon hurricane off Crete, survives shipwreck on Malta, and arrives in Rome.',
    descriptionKo: '가이사랴에서 로마로 압송되던 중 그레데 남쪽에서 유라굴로 광풍을 만나 멜리데에 난파한 뒤 마침내 로마에 입성한 항해입니다.',
    scriptureRefs: [
      ref(44, 27, 1, 'Acts 27:1–28:31', '행 27:1–28:31'),
    ],
  },

  // Era 8: Seven Churches of Revelation
  {
    id: 'route-seven-churches',
    name: 'Imperial Postal Route of the Seven Churches',
    nameKo: '일곱 교회 로마 우편 순환로',
    eraId: 'seven-churches',
    color: '#9f2330',
    dashed: false,
    points: [
      [272, 500],
      [446, 416],
      [424, 326],
      [468, 175],
      [562, 238],
      [615, 332],
      [718, 378],
      [786, 472],
      [585, 478],
      [446, 416],
    ],
    stops: ['patmos', 'ephesus', 'smyrna', 'pergamum', 'thyatira', 'sardis', 'philadelphia', 'laodicea'],
    description: 'From Patmos across the sea to Ephesus, then clockwise along the Roman imperial mail circuit through all seven churches in exact Revelation 2–3 order.',
    descriptionKo: '밧모 섬에서 에베소로 건너가 계시록 2–3장의 정확한 순서대로 서머나·버가모·두아디라·사데·빌라델비아·라오디게아를 순환하는 로마 우편로입니다.',
    scriptureRefs: [
      ref(66, 1, 11, 'Rev 1:11', '계 1:11'),
      ref(66, 2, 1, 'Rev 2:1–3:22', '계 2:1–3:22'),
    ],
  },
];

// ============================================================================
// 6. HELPER ACCESSORS
// ============================================================================

export function getEraById(eraId: string): BibleMapEra {
  return BIBLE_MAP_ERAS.find((e) => e.id === eraId) ?? BIBLE_MAP_ERAS[0];
}

export function getLocationById(locationId: string): AtlasLocation | undefined {
  return BIBLE_MAP_LOCATIONS.find((l) => l.id === locationId);
}

export function getLocationsForEra(eraId: BibleMapEraId): AtlasLocation[] {
  return BIBLE_MAP_LOCATIONS.filter((loc) => loc.eras.includes(eraId));
}

export function getLocationCoordsForEra(
  loc: AtlasLocation,
  eraId: BibleMapEraId
): [number, number] {
  const override = loc.eraCoords?.[eraId];
  if (override) return override;
  return [loc.x, loc.y];
}

export function getRoutesForEra(eraId: BibleMapEraId): MapRoute[] {
  return BIBLE_MAP_ROUTES.filter((r) => r.eraId === eraId);
}

export function getRegionsForEra(eraId: BibleMapEraId): MapRegion[] {
  return BIBLE_MAP_REGIONS.filter((r) => r.eraIds.includes(eraId));
}

export function searchAtlasLocations(query: string): AtlasLocation[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return BIBLE_MAP_LOCATIONS.filter((loc) => {
    if (loc.name.toLowerCase().includes(q)) return true;
    if (loc.nameKo.toLowerCase().includes(q)) return true;
    if (loc.ancientName?.toLowerCase().includes(q)) return true;
    if (loc.modernName?.toLowerCase().includes(q)) return true;
    if (loc.aliasesEn?.some((a) => a.toLowerCase().includes(q))) return true;
    if (loc.aliasesKo?.some((a) => a.toLowerCase().includes(q))) return true;
    return false;
  });
}

// ============================================================================
// 7. SMART CHAPTER-TO-LOCATION INDEX ENGINE
// ============================================================================

interface CuratedChapterMapping {
  eraId: BibleMapEraId;
  locationIds: string[];
}

// Curated high-precision chapter mappings for iconic chapters across OT & NT
const CURATED_CHAPTER_MAP: Record<string, CuratedChapterMapping> = {
  // Genesis
  '1:11': { eraId: 'patriarchs', locationIds: ['babylon', 'ur', 'haran'] },
  '1:12': { eraId: 'patriarchs', locationIds: ['haran', 'shechem', 'bethel', 'egypt-delta'] },
  '1:13': { eraId: 'patriarchs', locationIds: ['bethel', 'sodom', 'hebron'] },
  '1:14': { eraId: 'patriarchs', locationIds: ['sodom', 'damascus', 'jerusalem', 'hebron'] },
  '1:15': { eraId: 'patriarchs', locationIds: ['hebron', 'damascus', 'ur'] },
  '1:18': { eraId: 'patriarchs', locationIds: ['hebron', 'sodom'] },
  '1:19': { eraId: 'patriarchs', locationIds: ['sodom', 'hebron'] },
  '1:20': { eraId: 'patriarchs', locationIds: ['gerar'] },
  '1:21': { eraId: 'patriarchs', locationIds: ['beersheba', 'gerar'] },
  '1:22': { eraId: 'patriarchs', locationIds: ['beersheba', 'jerusalem'] },
  '1:23': { eraId: 'patriarchs', locationIds: ['hebron'] },
  '1:24': { eraId: 'patriarchs', locationIds: ['haran', 'beersheba'] },
  '1:26': { eraId: 'patriarchs', locationIds: ['gerar', 'beersheba'] },
  '1:28': { eraId: 'patriarchs', locationIds: ['beersheba', 'bethel', 'haran'] },
  '1:29': { eraId: 'patriarchs', locationIds: ['haran'] },
  '1:32': { eraId: 'patriarchs', locationIds: ['peniel'] },
  '1:35': { eraId: 'patriarchs', locationIds: ['bethel', 'hebron'] },
  '1:37': { eraId: 'patriarchs', locationIds: ['hebron', 'shechem', 'egypt-delta'] },
  '1:41': { eraId: 'patriarchs', locationIds: ['egypt-delta'] },
  '1:46': { eraId: 'patriarchs', locationIds: ['beersheba', 'egypt-delta'] },

  // Exodus / Numbers / Deuteronomy
  '2:1': { eraId: 'exodus', locationIds: ['rameses'] },
  '2:3': { eraId: 'exodus', locationIds: ['mt-sinai'] },
  '2:12': { eraId: 'exodus', locationIds: ['rameses', 'succoth'] },
  '2:13': { eraId: 'exodus', locationIds: ['succoth', 'red-sea'] },
  '2:14': { eraId: 'exodus', locationIds: ['red-sea'] },
  '2:15': { eraId: 'exodus', locationIds: ['red-sea', 'marah', 'elim'] },
  '2:16': { eraId: 'exodus', locationIds: ['wilderness-sin'] },
  '2:17': { eraId: 'exodus', locationIds: ['rephidim', 'mt-sinai'] },
  '2:19': { eraId: 'exodus', locationIds: ['mt-sinai'] },
  '2:20': { eraId: 'exodus', locationIds: ['mt-sinai'] },
  '4:13': { eraId: 'exodus', locationIds: ['kadesh-barnea', 'jericho'] },
  '4:20': { eraId: 'exodus', locationIds: ['kadesh-barnea', 'mt-hor-edom'] },
  '4:21': { eraId: 'exodus', locationIds: ['mt-hor-edom', 'ezion-geber', 'plains-moab'] },
  '5:34': { eraId: 'exodus', locationIds: ['mt-nebo', 'plains-moab', 'jericho'] },

  // Joshua, Judges, Ruth, Samuel, Kings
  '6:1': { eraId: 'tribes-kingdom', locationIds: ['gilgal', 'jericho'] },
  '6:4': { eraId: 'tribes-kingdom', locationIds: ['gilgal', 'jericho'] },
  '6:6': { eraId: 'tribes-kingdom', locationIds: ['jericho', 'gilgal'] },
  '6:11': { eraId: 'tribes-kingdom', locationIds: ['hazor'] },
  '6:18': { eraId: 'tribes-kingdom', locationIds: ['shiloh'] },
  '6:24': { eraId: 'tribes-kingdom', locationIds: ['shechem'] },
  '7:4': { eraId: 'tribes-kingdom', locationIds: ['mt-tabor', 'hazor', 'megiddo'] },
  '7:7': { eraId: 'tribes-kingdom', locationIds: ['jezreel'] },
  '7:16': { eraId: 'tribes-kingdom', locationIds: ['gaza'] },
  '8:1': { eraId: 'tribes-kingdom', locationIds: ['bethlehem'] },
  '8:2': { eraId: 'tribes-kingdom', locationIds: ['bethlehem'] },
  '9:1': { eraId: 'tribes-kingdom', locationIds: ['shiloh'] },
  '9:3': { eraId: 'tribes-kingdom', locationIds: ['shiloh'] },
  '9:16': { eraId: 'tribes-kingdom', locationIds: ['bethlehem'] },
  '10:5': { eraId: 'tribes-kingdom', locationIds: ['hebron', 'jerusalem'] },
  '11:8': { eraId: 'tribes-kingdom', locationIds: ['jerusalem'] },
  '11:12': { eraId: 'tribes-kingdom', locationIds: ['shechem', 'dan', 'jerusalem'] },
  '11:18': { eraId: 'divided-exile', locationIds: ['mt-carmel', 'samaria-city'] },
  '12:5': { eraId: 'divided-exile', locationIds: ['damascus', 'samaria-city'] },
  '12:17': { eraId: 'divided-exile', locationIds: ['samaria-city', 'nineveh'] },
  '12:25': { eraId: 'divided-exile', locationIds: ['jerusalem', 'babylon'] },

  // Post-Exilic & Prophets
  '15:1': { eraId: 'divided-exile', locationIds: ['babylon', 'jerusalem'] },
  '15:6': { eraId: 'divided-exile', locationIds: ['ecbatana', 'jerusalem'] },
  '16:1': { eraId: 'divided-exile', locationIds: ['susa', 'jerusalem'] },
  '16:2': { eraId: 'divided-exile', locationIds: ['susa', 'jerusalem'] },
  '17:1': { eraId: 'divided-exile', locationIds: ['susa'] },
  '17:4': { eraId: 'divided-exile', locationIds: ['susa'] },
  '19:23': { eraId: 'tribes-kingdom', locationIds: ['bethlehem', 'jerusalem'] },
  '19:122': { eraId: 'tribes-kingdom', locationIds: ['jerusalem'] },
  '19:137': { eraId: 'divided-exile', locationIds: ['babylon', 'jerusalem'] },
  '26:1': { eraId: 'divided-exile', locationIds: ['chebar', 'babylon'] },
  '27:1': { eraId: 'divided-exile', locationIds: ['jerusalem', 'babylon'] },
  '27:3': { eraId: 'divided-exile', locationIds: ['babylon'] },
  '27:6': { eraId: 'divided-exile', locationIds: ['babylon'] },
  '32:1': { eraId: 'divided-exile', locationIds: ['nineveh'] },
  '32:3': { eraId: 'divided-exile', locationIds: ['nineveh'] },

  // Gospels (Jesus Ministry vs 1st-Century Jerusalem)
  '40:2': { eraId: 'jesus-ministry', locationIds: ['bethlehem', 'jerusalem', 'nazareth'] },
  '40:3': { eraId: 'jesus-ministry', locationIds: ['jordan-baptism'] },
  '40:4': { eraId: 'jesus-ministry', locationIds: ['capernaum', 'sea-of-galilee', 'nazareth'] },
  '40:5': { eraId: 'jesus-ministry', locationIds: ['sea-of-galilee', 'capernaum'] },
  '40:6': { eraId: 'jesus-ministry', locationIds: ['sea-of-galilee', 'capernaum'] },
  '40:7': { eraId: 'jesus-ministry', locationIds: ['sea-of-galilee', 'capernaum'] },
  '40:14': { eraId: 'jesus-ministry', locationIds: ['sea-of-galilee', 'bethsaida'] },
  '40:16': { eraId: 'jesus-ministry', locationIds: ['caesarea-philippi'] },
  '40:17': { eraId: 'jesus-ministry', locationIds: ['mt-tabor', 'capernaum'] },
  '40:21': { eraId: 'jerusalem-nt', locationIds: ['mount-of-olives', 'temple-mount', 'golden-gate'] },
  '40:24': { eraId: 'jerusalem-nt', locationIds: ['mount-of-olives', 'temple-mount'] },
  '40:26': { eraId: 'jerusalem-nt', locationIds: ['upper-room', 'gethsemane', 'palace-caiaphas'] },
  '40:27': { eraId: 'jerusalem-nt', locationIds: ['herod-palace', 'antonia-fortress', 'golgotha', 'temple-mount'] },
  '40:28': { eraId: 'jerusalem-nt', locationIds: ['golgotha'] },

  '41:1': { eraId: 'jesus-ministry', locationIds: ['jordan-baptism', 'capernaum', 'sea-of-galilee'] },
  '41:2': { eraId: 'jesus-ministry', locationIds: ['capernaum'] },
  '41:4': { eraId: 'jesus-ministry', locationIds: ['sea-of-galilee'] },
  '41:8': { eraId: 'jesus-ministry', locationIds: ['bethsaida', 'caesarea-philippi'] },
  '41:14': { eraId: 'jerusalem-nt', locationIds: ['upper-room', 'gethsemane', 'palace-caiaphas'] },
  '41:15': { eraId: 'jerusalem-nt', locationIds: ['herod-palace', 'golgotha', 'temple-mount'] },

  '42:1': { eraId: 'jesus-ministry', locationIds: ['nazareth', 'jerusalem'] },
  '42:2': { eraId: 'jesus-ministry', locationIds: ['bethlehem', 'nazareth', 'jerusalem'] },
  '42:4': { eraId: 'jesus-ministry', locationIds: ['nazareth', 'capernaum'] },
  '42:7': { eraId: 'jesus-ministry', locationIds: ['capernaum', 'nain'] },
  '42:19': { eraId: 'jesus-ministry', locationIds: ['jericho', 'bethany', 'jerusalem'] },
  '42:22': { eraId: 'jerusalem-nt', locationIds: ['upper-room', 'gethsemane', 'palace-caiaphas'] },
  '42:23': { eraId: 'jerusalem-nt', locationIds: ['herod-palace', 'golgotha'] },
  '42:24': { eraId: 'jesus-ministry', locationIds: ['jerusalem', 'emmaus', 'bethany'] },

  '43:1': { eraId: 'jesus-ministry', locationIds: ['jordan-baptism', 'bethsaida', 'nazareth'] },
  '43:2': { eraId: 'jesus-ministry', locationIds: ['cana', 'capernaum', 'jerusalem'] },
  '43:3': { eraId: 'jesus-ministry', locationIds: ['jerusalem', 'jordan-baptism'] },
  '43:4': { eraId: 'jesus-ministry', locationIds: ['sychar', 'cana', 'capernaum'] },
  '43:5': { eraId: 'jerusalem-nt', locationIds: ['pool-bethesda', 'temple-mount'] },
  '43:6': { eraId: 'jesus-ministry', locationIds: ['sea-of-galilee', 'bethsaida', 'capernaum'] },
  '43:9': { eraId: 'jerusalem-nt', locationIds: ['pool-siloam', 'temple-mount'] },
  '43:11': { eraId: 'jesus-ministry', locationIds: ['bethany', 'jerusalem'] },
  '43:12': { eraId: 'jesus-ministry', locationIds: ['bethany', 'jerusalem'] },
  '43:13': { eraId: 'jerusalem-nt', locationIds: ['upper-room'] },
  '43:14': { eraId: 'jerusalem-nt', locationIds: ['upper-room'] },
  '43:15': { eraId: 'jerusalem-nt', locationIds: ['upper-room', 'kidron-valley'] },
  '43:17': { eraId: 'jerusalem-nt', locationIds: ['upper-room', 'kidron-valley'] },
  '43:18': { eraId: 'jerusalem-nt', locationIds: ['kidron-valley', 'gethsemane', 'palace-caiaphas', 'herod-palace'] },
  '43:19': { eraId: 'jerusalem-nt', locationIds: ['antonia-fortress', 'golgotha'] },
  '43:20': { eraId: 'jerusalem-nt', locationIds: ['golgotha', 'upper-room'] },
  '43:21': { eraId: 'jesus-ministry', locationIds: ['sea-of-galilee', 'cana'] },

  // Acts
  '44:1': { eraId: 'jerusalem-nt', locationIds: ['mount-of-olives', 'upper-room'] },
  '44:2': { eraId: 'jerusalem-nt', locationIds: ['upper-room', 'temple-mount'] },
  '44:3': { eraId: 'jerusalem-nt', locationIds: ['golden-gate', 'temple-mount'] },
  '44:9': { eraId: 'divided-exile', locationIds: ['jerusalem', 'damascus'] },
  '44:10': { eraId: 'paul-journeys', locationIds: ['caesarea-maritima', 'jerusalem'] },
  '44:11': { eraId: 'paul-journeys', locationIds: ['antioch-syria', 'tarsus'] },
  '44:13': { eraId: 'paul-journeys', locationIds: ['antioch-syria', 'cyprus-salamis', 'perga', 'pisidian-antioch'] },
  '44:14': { eraId: 'paul-journeys', locationIds: ['iconium', 'lystra', 'perga', 'antioch-syria'] },
  '44:16': { eraId: 'paul-journeys', locationIds: ['lystra', 'troas', 'philippi'] },
  '44:17': { eraId: 'paul-journeys', locationIds: ['thessalonica', 'berea', 'athens'] },
  '44:18': { eraId: 'paul-journeys', locationIds: ['corinth', 'ephesus', 'antioch-syria'] },
  '44:19': { eraId: 'paul-journeys', locationIds: ['ephesus'] },
  '44:20': { eraId: 'paul-journeys', locationIds: ['troas', 'ephesus'] },
  '44:21': { eraId: 'jerusalem-nt', locationIds: ['temple-mount', 'antonia-fortress'] },
  '44:26': { eraId: 'paul-journeys', locationIds: ['caesarea-maritima'] },
  '44:27': { eraId: 'paul-journeys', locationIds: ['caesarea-maritima', 'crete-fair-havens', 'malta'] },
  '44:28': { eraId: 'paul-journeys', locationIds: ['malta', 'rome'] },

  // Revelation
  '66:1': { eraId: 'seven-churches', locationIds: ['patmos', 'ephesus', 'smyrna', 'pergamum', 'thyatira', 'sardis', 'philadelphia', 'laodicea'] },
  '66:2': { eraId: 'seven-churches', locationIds: ['ephesus', 'smyrna', 'pergamum', 'thyatira'] },
  '66:3': { eraId: 'seven-churches', locationIds: ['sardis', 'philadelphia', 'laodicea'] },
};

// Book-level fallback era & representative locations when a chapter has no curated entry or explicit place names
const BOOK_DEFAULT_MAP: Record<number, CuratedChapterMapping> = {
  1: { eraId: 'patriarchs', locationIds: ['ur', 'haran', 'shechem', 'hebron', 'beersheba'] },
  2: { eraId: 'exodus', locationIds: ['rameses', 'red-sea', 'mt-sinai'] },
  3: { eraId: 'exodus', locationIds: ['mt-sinai'] },
  4: { eraId: 'exodus', locationIds: ['mt-sinai', 'kadesh-barnea', 'plains-moab'] },
  5: { eraId: 'exodus', locationIds: ['plains-moab', 'mt-nebo'] },
  6: { eraId: 'tribes-kingdom', locationIds: ['gilgal', 'jericho', 'shechem', 'shiloh'] },
  7: { eraId: 'tribes-kingdom', locationIds: ['shiloh', 'jezreel', 'mt-tabor', 'gaza'] },
  8: { eraId: 'tribes-kingdom', locationIds: ['bethlehem'] },
  9: { eraId: 'tribes-kingdom', locationIds: ['shiloh', 'bethlehem', 'hebron'] },
  10: { eraId: 'tribes-kingdom', locationIds: ['hebron', 'jerusalem'] },
  11: { eraId: 'tribes-kingdom', locationIds: ['jerusalem', 'megiddo', 'mt-carmel'] },
  12: { eraId: 'divided-exile', locationIds: ['samaria-city', 'jerusalem', 'damascus', 'babylon'] },
  13: { eraId: 'tribes-kingdom', locationIds: ['jerusalem', 'hebron'] },
  14: { eraId: 'tribes-kingdom', locationIds: ['jerusalem'] },
  15: { eraId: 'divided-exile', locationIds: ['babylon', 'ecbatana', 'jerusalem'] },
  16: { eraId: 'divided-exile', locationIds: ['susa', 'jerusalem'] },
  17: { eraId: 'divided-exile', locationIds: ['susa'] },
  18: { eraId: 'patriarchs', locationIds: ['haran', 'damascus'] },
  19: { eraId: 'tribes-kingdom', locationIds: ['jerusalem', 'bethlehem', 'hebron'] },
  20: { eraId: 'tribes-kingdom', locationIds: ['jerusalem'] },
  21: { eraId: 'tribes-kingdom', locationIds: ['jerusalem'] },
  22: { eraId: 'tribes-kingdom', locationIds: ['jerusalem', 'mt-carmel'] },
  23: { eraId: 'divided-exile', locationIds: ['jerusalem', 'babylon', 'nineveh'] },
  24: { eraId: 'divided-exile', locationIds: ['jerusalem', 'carchemish', 'babylon'] },
  25: { eraId: 'divided-exile', locationIds: ['jerusalem', 'babylon'] },
  26: { eraId: 'divided-exile', locationIds: ['chebar', 'babylon', 'jerusalem'] },
  27: { eraId: 'divided-exile', locationIds: ['babylon', 'susa'] },
  28: { eraId: 'divided-exile', locationIds: ['samaria-city'] },
  29: { eraId: 'divided-exile', locationIds: ['jerusalem'] },
  30: { eraId: 'divided-exile', locationIds: ['samaria-city', 'jerusalem'] },
  31: { eraId: 'exodus', locationIds: ['mt-hor-edom'] },
  32: { eraId: 'divided-exile', locationIds: ['nineveh'] },
  33: { eraId: 'tribes-kingdom', locationIds: ['bethlehem', 'jerusalem'] },
  34: { eraId: 'divided-exile', locationIds: ['nineveh'] },
  35: { eraId: 'divided-exile', locationIds: ['jerusalem', 'babylon'] },
  36: { eraId: 'divided-exile', locationIds: ['jerusalem', 'nineveh'] },
  37: { eraId: 'divided-exile', locationIds: ['jerusalem'] },
  38: { eraId: 'divided-exile', locationIds: ['jerusalem'] },
  39: { eraId: 'divided-exile', locationIds: ['jerusalem'] },
  40: { eraId: 'jesus-ministry', locationIds: ['capernaum', 'sea-of-galilee', 'jerusalem'] },
  41: { eraId: 'jesus-ministry', locationIds: ['capernaum', 'sea-of-galilee', 'jerusalem'] },
  42: { eraId: 'jesus-ministry', locationIds: ['nazareth', 'bethlehem', 'jerusalem'] },
  43: { eraId: 'jesus-ministry', locationIds: ['jerusalem', 'cana', 'capernaum', 'bethany'] },
  44: { eraId: 'paul-journeys', locationIds: ['jerusalem', 'antioch-syria', 'ephesus', 'rome'] },
  45: { eraId: 'paul-journeys', locationIds: ['rome', 'corinth'] },
  46: { eraId: 'paul-journeys', locationIds: ['corinth', 'ephesus'] },
  47: { eraId: 'paul-journeys', locationIds: ['corinth', 'troas', 'philippi'] },
  48: { eraId: 'paul-journeys', locationIds: ['pisidian-antioch', 'iconium', 'lystra', 'antioch-syria'] },
  49: { eraId: 'paul-journeys', locationIds: ['ephesus', 'rome'] },
  50: { eraId: 'paul-journeys', locationIds: ['philippi', 'rome'] },
  51: { eraId: 'seven-churches', locationIds: ['colossae', 'laodicea', 'hierapolis'] },
  52: { eraId: 'paul-journeys', locationIds: ['thessalonica', 'athens', 'corinth'] },
  53: { eraId: 'paul-journeys', locationIds: ['thessalonica', 'corinth'] },
  54: { eraId: 'paul-journeys', locationIds: ['ephesus', 'lystra'] },
  55: { eraId: 'paul-journeys', locationIds: ['rome', 'ephesus', 'troas'] },
  56: { eraId: 'paul-journeys', locationIds: ['crete-fair-havens'] },
  57: { eraId: 'seven-churches', locationIds: ['colossae'] },
  58: { eraId: 'jerusalem-nt', locationIds: ['temple-mount', 'golgotha'] },
  59: { eraId: 'jerusalem-nt', locationIds: ['temple-mount'] },
  60: { eraId: 'paul-journeys', locationIds: ['rome', 'pisidian-antioch'] },
  61: { eraId: 'paul-journeys', locationIds: ['rome'] },
  62: { eraId: 'seven-churches', locationIds: ['ephesus'] },
  63: { eraId: 'seven-churches', locationIds: ['ephesus'] },
  64: { eraId: 'seven-churches', locationIds: ['ephesus'] },
  65: { eraId: 'jerusalem-nt', locationIds: ['temple-mount'] },
  66: { eraId: 'seven-churches', locationIds: ['patmos', 'ephesus', 'smyrna', 'pergamum', 'thyatira', 'sardis', 'philadelphia', 'laodicea'] },
};

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function scanTextForLocations(verseTexts: string[]): string[] {
  if (!verseTexts || verseTexts.length === 0) return [];
  const joined = verseTexts.join(' ');
  if (!joined.trim()) return [];
  const lower = joined.toLowerCase();
  const matched: string[] = [];

  for (const loc of BIBLE_MAP_LOCATIONS) {
    let found = false;

    // 1. Check Korean name & aliases (Korean doesn't need word boundaries, min length 2)
    const koTerms = [loc.nameKo.split('(')[0].trim(), ...(loc.aliasesKo ?? [])].filter(
      (term) => term.length >= 2
    );
    for (const term of koTerms) {
      if (joined.includes(term)) {
        found = true;
        break;
      }
    }

    // 2. Check English name & aliases with safe word boundaries
    if (!found) {
      const primaryEn = loc.name.split('(')[0].trim();
      const enTerms = [primaryEn, ...(loc.aliasesEn ?? [])].filter((term) => term.length >= 2);
      for (const term of enTerms) {
        if (term.length <= 3 || loc.caseSensitiveEn) {
          // Case-sensitive word boundary to avoid matching "burn" for "Ur" or "dance" for "Dan"
          const rx = new RegExp(`\\b${escapeRegex(term)}\\b`);
          if (rx.test(joined)) {
            found = true;
            break;
          }
        } else {
          const rx = new RegExp(`\\b${escapeRegex(term.toLowerCase())}\\b`);
          if (rx.test(lower)) {
            found = true;
            break;
          }
        }
      }
    }

    if (found) matched.push(loc.id);
  }

  return matched;
}

/**
 * Smart Chapter-to-Location Index
 * Maps any Bible book + chapter (and optional verse text array in EN or KO)
 * to the best-fitting historical era map and highlighted biblical locations!
 */
export function getLocationsForChapter(
  bookId: number,
  chapter: number,
  verseTexts?: string[]
): ChapterMapMatch {
  const key = `${bookId}:${chapter}`;
  const curated = CURATED_CHAPTER_MAP[key];
  const bookFallback = BOOK_DEFAULT_MAP[bookId] ?? {
    eraId: bookId >= 40 ? 'jesus-ministry' : 'tribes-kingdom',
    locationIds: ['jerusalem'],
  };

  const detectedFromTextIds = verseTexts ? scanTextForLocations(verseTexts) : [];
  const curatedIds = curated?.locationIds ?? [];

  // Combine text-detected + curated (prioritizing curated + text matches)
  const combinedIdSet = new Set<string>([...curatedIds, ...detectedFromTextIds]);

  // Choose the best-fitting era:
  // If curated specifies an era, strongly favor it; otherwise score eras by book affinity & matched pins
  let bestEraId: BibleMapEraId = curated?.eraId ?? bookFallback.eraId;

  if (!curated && detectedFromTextIds.length > 0) {
    const eraScores = new Map<BibleMapEraId, number>();
    for (const era of BIBLE_MAP_ERAS) {
      let score = 0;
      if (era.id === bookFallback.eraId) score += 2.5;
      if (era.bookIds.includes(bookId)) score += 1.5;
      for (const locId of detectedFromTextIds) {
        const loc = getLocationById(locId);
        if (loc && loc.eras.includes(era.id)) score += 2;
      }
      eraScores.set(era.id, score);
    }
    let topScore = -1;
    for (const [eid, sc] of eraScores.entries()) {
      if (sc > topScore) {
        topScore = sc;
        bestEraId = eid;
      }
    }
  }

  const era = getEraById(bestEraId);
  const eraLocationIds = new Set(getLocationsForEra(bestEraId).map((l) => l.id));

  // Filter matched IDs to those visible on the chosen era map
  let visibleMatchedIds = Array.from(combinedIdSet).filter((id) => eraLocationIds.has(id));

  // If none of the combined IDs appear on this era map, use book fallback IDs on this era
  if (visibleMatchedIds.length === 0) {
    visibleMatchedIds = bookFallback.locationIds.filter((id) => eraLocationIds.has(id));
  }
  if (visibleMatchedIds.length === 0) {
    visibleMatchedIds = getLocationsForEra(bestEraId)
      .slice(0, 3)
      .map((l) => l.id);
  }

  const locations = visibleMatchedIds
    .map((id) => getLocationById(id))
    .filter((l): l is AtlasLocation => Boolean(l));

  return {
    era,
    locations,
    matchedLocationIds: visibleMatchedIds,
    detectedFromTextIds,
    curatedIds,
  };
}
