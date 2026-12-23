import type { CrossRefEntry, TopicCategory, TopicEntry } from '../../shared/types';

// ============================================================================
// Nave's / Torrey's Topical Index — 9 Categories, 45 Rich Topics
// ============================================================================

export const TOPIC_CATEGORIES: TopicCategory[] = [
  {
    id: 'god-attributes',
    name: 'God & His Attributes',
    nameKo: '하나님과 하나님의 속성',
    description: 'Creation, holiness, sovereignty, faithfulness, omniscience, and covenant love.',
    descriptionKo: '창조, 거룩하심, 주권, 신실하심, 전지하심, 그리고 변함없는 사랑',
    icon: 'Crown',
  },
  {
    id: 'salvation-grace',
    name: 'Salvation & Grace',
    nameKo: '구원과 은혜',
    description: 'The Gospel, atonement, justification by faith, new birth, and eternal security.',
    descriptionKo: '복음, 대속, 이신칭의, 거듭남, 그리고 영원한 구원의 확신',
    icon: 'Cross',
  },
  {
    id: 'christian-living',
    name: 'Christian Living',
    nameKo: '그리스도인의 삶',
    description: 'Love, humility, forgiveness, obedience, service, and spiritual warfare.',
    descriptionKo: '사랑, 겸손, 용서, 순종, 섬김, 그리고 영적 전신 갑주',
    icon: 'Feather',
  },
  {
    id: 'prayer-worship',
    name: 'Prayer & Worship',
    nameKo: '기도와 예배',
    description: 'Communion with God, praise, thanksgiving, fasting, and repentance.',
    descriptionKo: '하나님과의 교제, 찬양, 감사, 그리고 참된 회개',
    icon: 'Music',
  },
  {
    id: 'comfort-trials',
    name: 'Comfort & Trials',
    nameKo: '위로와 시련',
    description: 'God’s presence in suffering, overcoming anxiety, courage, and peace.',
    descriptionKo: '고난 중의 임재, 염려를 이기는 평강, 담대함, 그리고 소망',
    icon: 'Shield',
  },
  {
    id: 'family-relationships',
    name: 'Family & Relationships',
    nameKo: '가정과 관계',
    description: 'Marriage, parenting, friendship, hospitality, and unity in the church.',
    descriptionKo: '결혼, 자녀 양육, 우정, 환대, 그리고 교회 공동체의 하나 됨',
    icon: 'Users',
  },
  {
    id: 'prophecy-endtimes',
    name: 'Prophecy & Eternity',
    nameKo: '예언과 영원한 나라',
    description: 'Messianic promises, the Second Coming, resurrection, and New Jerusalem.',
    descriptionKo: '메시아 예언, 주님의 재림, 부활, 그리고 새 하늘과 새 땅',
    icon: 'Sparkles',
  },
  {
    id: 'holy-spirit',
    name: 'The Holy Spirit',
    nameKo: '성령님',
    description: 'Pentecost, the Comforter, fruit of the Spirit, guidance, and empowerment.',
    descriptionKo: '오순절 강림, 보혜사 성령, 성령의 열매, 인도하심과 능력',
    icon: 'Flame',
  },
  {
    id: 'wisdom-guidance',
    name: 'Wisdom & Guidance',
    nameKo: '지혜와 인도하심',
    description: 'Seeking God’s will, the light of Scripture, discernment, and stewardship.',
    descriptionKo: '하나님의 뜻 분별, 말씀의 등불, 지혜의 길, 그리고 청지기 삶',
    icon: 'Compass',
  },
];

export const TOPICS: TopicEntry[] = [
  // 1. God & His Attributes (5)
  {
    id: 'creation-sovereignty',
    categoryId: 'god-attributes',
    title: 'God the Creator & Sovereign',
    titleKo: '창조주이자 만유의 주권자 하나님',
    summary: 'God spoke the universe into being out of nothing and upholds all creation by His mighty Word.',
    summaryKo: '하나님은 말씀으로 무에서 온 우주를 창조하셨으며 지금도 전능하신 능력으로 만물을 붙드십니다.',
    references: [
      { bookId: 1, chapter: 1, verse: 1 },
      { bookId: 1, chapter: 1, verse: 27 },
      { bookId: 19, chapter: 121, verse: 2 },
      { bookId: 23, chapter: 40, verse: 28 },
      { bookId: 43, chapter: 1, verse: 3 },
      { bookId: 58, chapter: 11, verse: 3 },
    ],
  },
  {
    id: 'god-love',
    categoryId: 'god-attributes',
    title: 'The Love of God',
    titleKo: '하나님의 사랑',
    summary: 'God’s very nature is love—proved supremely in sending His Son to die for sinners and inseparably holding His people.',
    summaryKo: '하나님의 본질은 사랑이시며, 죄인 된 우리를 위해 독생자를 내어주심으로 그 영원하고 끊을 수 없는 사랑을 확증하셨습니다.',
    references: [
      { bookId: 43, chapter: 3, verse: 16 },
      { bookId: 45, chapter: 5, verse: 8 },
      { bookId: 45, chapter: 8, verse: 38, endVerse: 39 },
      { bookId: 49, chapter: 2, verse: 4, endVerse: 5 },
      { bookId: 62, chapter: 4, verse: 8 },
      { bookId: 62, chapter: 4, verse: 10 },
    ],
  },
  {
    id: 'god-shepherd-care',
    categoryId: 'god-attributes',
    title: 'The Lord Our Shepherd & Provider',
    titleKo: '목자 되시고 예비하시는 하나님',
    summary: 'Like a devoted shepherd, the Lord guides, restores, protects, and provides for His flock in green pastures and dark valleys alike.',
    summaryKo: '선한 목자이신 주님은 푸른 풀밭과 사망의 음침한 골짜기 어디서나 주의 양 떼를 인도하고 보호하며 친히 예비하십니다.',
    references: [
      { bookId: 1, chapter: 22, verse: 14 },
      { bookId: 19, chapter: 23, verse: 1, endVerse: 4 },
      { bookId: 23, chapter: 40, verse: 11 },
      { bookId: 40, chapter: 6, verse: 26 },
      { bookId: 50, chapter: 4, verse: 19 },
    ],
  },
  {
    id: 'god-omniscience',
    categoryId: 'god-attributes',
    title: 'God’s Omniscience & Omnipresence',
    titleKo: '전지하시고 무소부재하신 하나님',
    summary: 'There is no place beyond God’s loving presence and no hidden thought outside His compassionate knowledge.',
    summaryKo: '하나님의 임재가 미치지 않는 곳은 없으며, 우리의 앉고 일어섬과 마음의 생각까지 모두 아시고 살피십니다.',
    references: [
      { bookId: 19, chapter: 139, verse: 1, endVerse: 4 },
      { bookId: 19, chapter: 139, verse: 7, endVerse: 10 },
      { bookId: 19, chapter: 139, verse: 13, endVerse: 16 },
      { bookId: 40, chapter: 6, verse: 8 },
      { bookId: 40, chapter: 28, verse: 20 },
    ],
  },
  {
    id: 'god-faithfulness',
    categoryId: 'god-attributes',
    title: 'God’s Faithfulness & Immutability',
    titleKo: '변함없으신 하나님의 신실하심',
    summary: 'Every promise of God stands firm from generation to generation; His Word endures forever when all earthly things fade.',
    summaryKo: '세상의 모든 것은 시들어도 하나님의 말씀과 언약은 대대로 변함없이 서며 반드시 성취됩니다.',
    references: [
      { bookId: 1, chapter: 12, verse: 2, endVerse: 3 },
      { bookId: 19, chapter: 23, verse: 6 },
      { bookId: 19, chapter: 91, verse: 4 },
      { bookId: 23, chapter: 40, verse: 8 },
      { bookId: 59, chapter: 1, verse: 17 },
      { bookId: 58, chapter: 11, verse: 11 },
    ],
  },

  // 2. Salvation & Grace (6)
  {
    id: 'grace-by-faith',
    categoryId: 'salvation-grace',
    title: 'Saved by Grace Through Faith',
    titleKo: '은혜와 믿음으로 말미암은 구원',
    summary: 'Salvation is God’s unearned gift received through faith in Christ alone, not achieved by human merit or works.',
    summaryKo: '구원은 인간의 행위나 공로가 아닌, 오직 하나님의 값없는 은혜를 그리스도를 믿는 믿음으로 받아들이는 선물입니다.',
    references: [
      { bookId: 43, chapter: 1, verse: 12 },
      { bookId: 45, chapter: 3, verse: 23, endVerse: 24 },
      { bookId: 45, chapter: 5, verse: 1, endVerse: 2 },
      { bookId: 49, chapter: 2, verse: 8, endVerse: 9 },
      { bookId: 44, chapter: 16, verse: 31 },
    ],
  },
  {
    id: 'atonement-cross',
    categoryId: 'salvation-grace',
    title: 'The Atonement & Cross of Christ',
    titleKo: '그리스도의 십자가와 대속',
    summary: 'Jesus bore our transgressions as the spotless Lamb of God, purchasing peace, forgiveness, and healing at Calvary.',
    summaryKo: '세상 죄를 지고 가는 하나님의 어린 양 예수께서 우리의 허물과 죄악을 대신 지시고 십자가에서 화목과 치유를 이루셨습니다.',
    references: [
      { bookId: 23, chapter: 53, verse: 4, endVerse: 6 },
      { bookId: 23, chapter: 53, verse: 10, endVerse: 11 },
      { bookId: 43, chapter: 1, verse: 29 },
      { bookId: 45, chapter: 3, verse: 25 },
      { bookId: 45, chapter: 5, verse: 8, endVerse: 9 },
      { bookId: 49, chapter: 2, verse: 13 },
    ],
  },
  {
    id: 'new-birth',
    categoryId: 'salvation-grace',
    title: 'Regeneration & Being Born Again',
    titleKo: '거듭남과 새 생명',
    summary: 'Entrance into God’s Kingdom requires spiritual birth from above—a new heart and Spirit granted by God.',
    summaryKo: '하나님 나라를 보고 들어가기 위해서는 물과 성령으로 위로부터 거듭나는 새 생명의 역사가 필요합니다.',
    references: [
      { bookId: 43, chapter: 1, verse: 12, endVerse: 13 },
      { bookId: 43, chapter: 3, verse: 3 },
      { bookId: 43, chapter: 3, verse: 5, endVerse: 7 },
      { bookId: 49, chapter: 2, verse: 5 },
      { bookId: 59, chapter: 1, verse: 18 },
    ],
  },
  {
    id: 'assurance-security',
    categoryId: 'salvation-grace',
    title: 'Assurance & No Condemnation',
    titleKo: '구원의 확신과 정죄 없음',
    summary: 'Those in Christ Jesus stand free from condemnation, adopted as God’s children and kept secure in His unbreakable love.',
    summaryKo: '그리스도 예수 안에 있는 자에게는 결코 정죄함이 없으며, 하나님의 자녀로서 영원한 사랑 안에 안전히 보호받습니다.',
    references: [
      { bookId: 43, chapter: 3, verse: 16 },
      { bookId: 43, chapter: 14, verse: 2, endVerse: 3 },
      { bookId: 45, chapter: 8, verse: 1 },
      { bookId: 45, chapter: 8, verse: 15, endVerse: 17 },
      { bookId: 45, chapter: 8, verse: 35, endVerse: 39 },
    ],
  },
  {
    id: 'christ-only-way',
    categoryId: 'salvation-grace',
    title: 'Christ the Way, Truth & Life',
    titleKo: '유일한 길과 진리와 생명 되신 그리스도',
    summary: 'Jesus alone reveals the Father and opens direct, living access to eternal salvation.',
    summaryKo: '예수 그리스도만이 아버지께로 나아가는 유일한 길이요 진리요 생명이십니다.',
    references: [
      { bookId: 43, chapter: 1, verse: 14 },
      { bookId: 43, chapter: 4, verse: 14 },
      { bookId: 43, chapter: 14, verse: 6 },
      { bookId: 44, chapter: 2, verse: 21 },
      { bookId: 49, chapter: 2, verse: 18 },
    ],
  },
  {
    id: 'repentance-forgiveness',
    categoryId: 'salvation-grace',
    title: 'Repentance & Forgiveness of Sins',
    titleKo: '회개와 죄 사함',
    summary: 'God delights to welcome the contrite heart, washing away guilt completely and rejoicing over every returning sinner.',
    summaryKo: '하나님은 상하고 통회하는 마음을 멸시하지 않으시며, 돌아오는 죄인을 기쁨으로 맞아 모든 죄를 깨끗이 씻어 주십니다.',
    references: [
      { bookId: 19, chapter: 51, verse: 1, endVerse: 2 },
      { bookId: 19, chapter: 51, verse: 10 },
      { bookId: 41, chapter: 1, verse: 15 },
      { bookId: 42, chapter: 15, verse: 7 },
      { bookId: 42, chapter: 15, verse: 20, endVerse: 24 },
      { bookId: 44, chapter: 2, verse: 38 },
    ],
  },

  // 3. Christian Living (6)
  {
    id: 'agape-love',
    categoryId: 'christian-living',
    title: 'Agape Love in Action',
    titleKo: '실천하는 아가페 사랑',
    summary: 'True Christian love is patient, kind, self-giving, and enduring—the unmistakable hallmark of Christ’s disciples.',
    summaryKo: '오래 참고 온유하며 자기의 유익을 구하지 않는 아가페 사랑은 그리스도 제자들의 가장 분명한 표지입니다.',
    references: [
      { bookId: 40, chapter: 5, verse: 44 },
      { bookId: 43, chapter: 15, verse: 12, endVerse: 13 },
      { bookId: 45, chapter: 12, verse: 9, endVerse: 10 },
      { bookId: 46, chapter: 13, verse: 4, endVerse: 7 },
      { bookId: 46, chapter: 13, verse: 13 },
      { bookId: 62, chapter: 4, verse: 7 },
    ],
  },
  {
    id: 'abiding-fruitfulness',
    categoryId: 'christian-living',
    title: 'Abiding in Christ & Fruitfulness',
    titleKo: '그리스도 안에 거함과 열매 맺는 삶',
    summary: 'Lasting spiritual fruit flows not from self-effort but from staying vitally connected to Jesus, the True Vine.',
    summaryKo: '참된 영적 열매는 인간의 애씀이 아니라 참 포도나무 되신 예수님께 붙어 친밀히 거할 때 자연스럽게 맺힙니다.',
    references: [
      { bookId: 19, chapter: 1, verse: 3 },
      { bookId: 43, chapter: 15, verse: 4, endVerse: 5 },
      { bookId: 43, chapter: 15, verse: 8 },
      { bookId: 48, chapter: 5, verse: 22, endVerse: 23 },
      { bookId: 49, chapter: 2, verse: 10 },
    ],
  },
  {
    id: 'spiritual-warfare',
    categoryId: 'christian-living',
    title: 'Spiritual Warfare & the Armor of God',
    titleKo: '영적 전쟁과 하나님의 전신 갑주',
    summary: 'Believers stand firm against unseen darkness clothed in truth, righteousness, gospel peace, faith, salvation, and the Word.',
    summaryKo: '진리의 허리띠, 의의 호심경, 복음의 신, 믿음의 방패, 구원의 투구, 성령의 검으로 무장하여 악한 날에 능히 대적합니다.',
    references: [
      { bookId: 49, chapter: 6, verse: 10, endVerse: 13 },
      { bookId: 49, chapter: 6, verse: 14, endVerse: 18 },
      { bookId: 19, chapter: 91, verse: 4 },
      { bookId: 45, chapter: 12, verse: 21 },
      { bookId: 62, chapter: 4, verse: 4 },
    ],
  },
  {
    id: 'living-sacrifice',
    categoryId: 'christian-living',
    title: 'Consecration & Renewed Mind',
    titleKo: '거룩한 산 제사와 마음의 새로워짐',
    summary: 'In view of God’s mercies, believers offer their entire lives as living sacrifices, resisting worldly conformity.',
    summaryKo: '하나님의 모든 자비하심에 응답하여 우리의 몸을 거룩한 산 제물로 드리고, 마음을 새롭게 하여 하나님의 뜻을 분별합니다.',
    references: [
      { bookId: 45, chapter: 12, verse: 1, endVerse: 2 },
      { bookId: 40, chapter: 5, verse: 13, endVerse: 16 },
      { bookId: 40, chapter: 6, verse: 33 },
      { bookId: 59, chapter: 1, verse: 22 },
      { bookId: 50, chapter: 4, verse: 8 },
    ],
  },
  {
    id: 'humility-meekness',
    categoryId: 'christian-living',
    title: 'Humility & Beatitude Character',
    titleKo: '겸손과 팔복의 성품',
    summary: 'God’s Kingdom belongs to the poor in spirit, the meek, the merciful, the pure in heart, and the peacemakers.',
    summaryKo: '하나님의 나라는 심령이 가난한 자, 온유한 자, 긍휼히 여기는 자, 마음이 청결한 자, 화평하게 하는 자의 것입니다.',
    references: [
      { bookId: 40, chapter: 5, verse: 3, endVerse: 9 },
      { bookId: 45, chapter: 12, verse: 3 },
      { bookId: 45, chapter: 12, verse: 16 },
      { bookId: 20, chapter: 3, verse: 34 },
      { bookId: 59, chapter: 1, verse: 19, endVerse: 20 },
    ],
  },
  {
    id: 'faith-obedience',
    categoryId: 'christian-living',
    title: 'Living Faith & Obedience',
    titleKo: '순종으로 증명되는 살아 있는 믿음',
    summary: 'Genuine faith trusts God’s unseen promises enough to step forward in obedience like Abraham, Noah, and Moses.',
    summaryKo: '참된 믿음은 보이지 않는 하나님의 약속을 붙들고 아브라함처럼 갈 바를 알지 못하면서도 말씀에 순종해 나아갑니다.',
    references: [
      { bookId: 1, chapter: 12, verse: 1, endVerse: 4 },
      { bookId: 1, chapter: 22, verse: 2, endVerse: 12 },
      { bookId: 40, chapter: 7, verse: 24, endVerse: 25 },
      { bookId: 58, chapter: 11, verse: 1 },
      { bookId: 58, chapter: 11, verse: 6 },
      { bookId: 58, chapter: 11, verse: 8 },
      { bookId: 59, chapter: 1, verse: 22, endVerse: 25 },
    ],
  },

  // 4. Prayer & Worship (5)
  {
    id: 'lords-prayer',
    categoryId: 'prayer-worship',
    title: 'Prayer & Seeking the Father',
    titleKo: '기도와 아버지께 구함',
    summary: 'Jesus invites His followers to approach God confidently as Father—asking, seeking, knocking, and praying without ceasing.',
    summaryKo: '예수님은 제자들에게 하나님을 아버지로 부르며 구하고 찾고 두드리라고 가르치시며 응답을 약속하셨습니다.',
    references: [
      { bookId: 40, chapter: 6, verse: 6 },
      { bookId: 40, chapter: 6, verse: 9, endVerse: 13 },
      { bookId: 40, chapter: 7, verse: 7, endVerse: 11 },
      { bookId: 43, chapter: 14, verse: 13, endVerse: 14 },
      { bookId: 49, chapter: 6, verse: 18 },
      { bookId: 50, chapter: 4, verse: 6 },
    ],
  },
  {
    id: 'worship-spirit-truth',
    categoryId: 'prayer-worship',
    title: 'Worship in Spirit and Truth',
    titleKo: '영과 진리의 예배',
    summary: 'True worship is not bound to a single mountain or temple, but rises from hearts awakened by the Spirit and anchored in truth.',
    summaryKo: '참된 예배는 특정 장소에 매이지 않고 성령의 감동과 진리의 말씀 안에서 하나님께 올려드리는 마음의 경배입니다.',
    references: [
      { bookId: 2, chapter: 20, verse: 3 },
      { bookId: 19, chapter: 27, verse: 4 },
      { bookId: 43, chapter: 4, verse: 23, endVerse: 24 },
      { bookId: 45, chapter: 12, verse: 1 },
      { bookId: 66, chapter: 1, verse: 5, endVerse: 6 },
    ],
  },
  {
    id: 'praise-thanksgiving',
    categoryId: 'prayer-worship',
    title: 'Praise, Joy & Thanksgiving',
    titleKo: '찬양과 기쁨, 감사',
    summary: 'Gratitude and joyful praise lift the soul above circumstances—even in a midnight prison cell.',
    summaryKo: '감사와 기쁨의 찬양은 환경의 어둠을 뚫고 하나님을 높이며, 한밤중 감옥에서도 옥터를 흔드는 능력을 드러냅니다.',
    references: [
      { bookId: 19, chapter: 27, verse: 6 },
      { bookId: 42, chapter: 2, verse: 13, endVerse: 14 },
      { bookId: 44, chapter: 16, verse: 25 },
      { bookId: 50, chapter: 4, verse: 4 },
      { bookId: 50, chapter: 4, verse: 6 },
    ],
  },
  {
    id: 'meditation-scripture',
    categoryId: 'prayer-worship',
    title: 'Delighting in God’s Word',
    titleKo: '말씀 묵상과 즐거워함',
    summary: 'Day-and-night meditation on Scripture roots the believer like a flourishing tree beside streams of water.',
    summaryKo: '주의 말씀을 주야로 묵상하는 자는 시냇가에 심은 나무처럼 철을 따라 열매를 맺고 발걸음에 빛을 얻습니다.',
    references: [
      { bookId: 19, chapter: 1, verse: 2, endVerse: 3 },
      { bookId: 19, chapter: 119, verse: 105 },
      { bookId: 19, chapter: 119, verse: 111, endVerse: 112 },
      { bookId: 23, chapter: 40, verse: 8 },
      { bookId: 49, chapter: 6, verse: 17 },
    ],
  },
  {
    id: 'sabbath-rest',
    categoryId: 'prayer-worship',
    title: 'Sabbath, Stillness & Rest',
    titleKo: '안식일과 고요한 쉼',
    summary: 'God patterned creation with sacred rest and invites weary hearts to be still and know that He is God.',
    summaryKo: '창조의 질서 속에 거룩한 안식을 세우신 하나님은 분주하고 지친 영혼을 잠잠한 쉼과 회복으로 부르십니다.',
    references: [
      { bookId: 1, chapter: 2, verse: 2, endVerse: 3 },
      { bookId: 2, chapter: 20, verse: 8, endVerse: 11 },
      { bookId: 19, chapter: 23, verse: 2 },
      { bookId: 19, chapter: 46, verse: 10 },
    ],
  },

  // 5. Comfort & Trials (6)
  {
    id: 'peace-over-anxiety',
    categoryId: 'comfort-trials',
    title: 'Overcoming Worry & Finding Peace',
    titleKo: '염려를 이기는 하나님의 평강',
    summary: 'Casting every anxiety onto our Heavenly Father through thankful prayer unlocks peace that surpasses human understanding.',
    summaryKo: '아무 것도 염려하지 말고 감사함으로 하나님께 아뢸 때, 모든 지각에 뛰어난 하나님의 평강이 마음과 생각을 지켜줍니다.',
    references: [
      { bookId: 40, chapter: 6, verse: 25, endVerse: 27 },
      { bookId: 40, chapter: 6, verse: 33, endVerse: 34 },
      { bookId: 43, chapter: 14, verse: 1 },
      { bookId: 43, chapter: 14, verse: 27 },
      { bookId: 50, chapter: 4, verse: 6, endVerse: 7 },
    ],
  },
  {
    id: 'courage-fear-not',
    categoryId: 'comfort-trials',
    title: 'Courage & Freedom from Fear',
    titleKo: '두려움을 이기는 담대함',
    summary: 'Because the Lord is our Light, Refuge, and ever-present Keeper, believers need not tremble before any foe.',
    summaryKo: '여호와께서 나의 빛이요 피난처요 지키시는 자가 되시므로, 어떤 환난과 어둠 앞에서도 두려워하지 않을 수 있습니다.',
    references: [
      { bookId: 2, chapter: 14, verse: 13, endVerse: 14 },
      { bookId: 19, chapter: 23, verse: 4 },
      { bookId: 19, chapter: 27, verse: 1 },
      { bookId: 19, chapter: 46, verse: 1, endVerse: 2 },
      { bookId: 19, chapter: 91, verse: 5 },
      { bookId: 62, chapter: 4, verse: 18 },
    ],
  },
  {
    id: 'strength-weakness',
    categoryId: 'comfort-trials',
    title: 'Renewed Strength for the Weary',
    titleKo: '피곤한 자에게 주시는 새 힘',
    summary: 'God gives power to the faint; those who wait on the Lord mount up with wings like eagles and find strength in Christ.',
    summaryKo: '피곤한 자에게 능력을 주시는 여호와를 앙망하는 자는 독수리가 날개 치며 올라감 같은 새 힘을 얻습니다.',
    references: [
      { bookId: 23, chapter: 40, verse: 29, endVerse: 31 },
      { bookId: 19, chapter: 46, verse: 1 },
      { bookId: 19, chapter: 121, verse: 1, endVerse: 2 },
      { bookId: 50, chapter: 4, verse: 13 },
    ],
  },
  {
    id: 'purpose-in-suffering',
    categoryId: 'comfort-trials',
    title: 'Perseverance & God’s Purpose in Trials',
    titleKo: '시련 속의 인내와 합력하여 이루시는 선',
    summary: 'Trials refine character and deepen hope, for God weaves all things together for the good of those who love Him.',
    summaryKo: '환난은 인내와 연단을 거쳐 소망을 이루며, 하나님을 사랑하는 자에게는 모든 것이 합력하여 선을 이룹니다.',
    references: [
      { bookId: 45, chapter: 5, verse: 3, endVerse: 5 },
      { bookId: 45, chapter: 8, verse: 18 },
      { bookId: 45, chapter: 8, verse: 28 },
      { bookId: 59, chapter: 1, verse: 2, endVerse: 4 },
      { bookId: 59, chapter: 1, verse: 12 },
    ],
  },
  {
    id: 'divine-protection',
    categoryId: 'comfort-trials',
    title: 'Divine Protection & Refuge',
    titleKo: '전능자의 그늘과 보호하심',
    summary: 'Under the wings of the Almighty, the Lord watches over our going out and coming in both now and forevermore.',
    summaryKo: '전능자의 그늘 아래 거하는 자를 하나님께서 날개로 덮으시며, 지금부터 영원까지 출입을 지키십니다.',
    references: [
      { bookId: 19, chapter: 91, verse: 1, endVerse: 4 },
      { bookId: 19, chapter: 91, verse: 11, endVerse: 12 },
      { bookId: 19, chapter: 121, verse: 3, endVerse: 8 },
      { bookId: 19, chapter: 46, verse: 7 },
    ],
  },
  {
    id: 'contentment',
    categoryId: 'comfort-trials',
    title: 'Contentment in Every Season',
    titleKo: '어떤 형편에도 자족하는 비결',
    summary: 'True contentment does not hinge on abundance or scarcity, but rests in the sufficiency of Christ who dwells within.',
    summaryKo: '참된 자족은 풍족함이나 비천함에 있지 않고, 내게 능력 주시는 그리스도 한 분으로 만족하는 데 있습니다.',
    references: [
      { bookId: 19, chapter: 23, verse: 1 },
      { bookId: 40, chapter: 6, verse: 19, endVerse: 21 },
      { bookId: 50, chapter: 4, verse: 11, endVerse: 13 },
      { bookId: 50, chapter: 4, verse: 19 },
    ],
  },

  // 6. Family & Relationships (4)
  {
    id: 'marriage-family',
    categoryId: 'family-relationships',
    title: 'Marriage & God’s Design for Family',
    titleKo: '하나님이 세우신 결혼과 가정',
    summary: 'Instituted by God at creation, marriage reflects covenantal faithfulness and honors parents and children in the Lord.',
    summaryKo: '창조 때 하나님이 친히 제정하신 결혼은 한 몸의 언약이며, 부모 공경과 사랑의 양육으로 복된 가정을 세웁니다.',
    references: [
      { bookId: 1, chapter: 2, verse: 18 },
      { bookId: 1, chapter: 2, verse: 24 },
      { bookId: 2, chapter: 20, verse: 12 },
      { bookId: 49, chapter: 6, verse: 1, endVerse: 4 },
    ],
  },
  {
    id: 'forgiveness-reconciliation',
    categoryId: 'family-relationships',
    title: 'Mercy, Peacemaking & Reconciliation',
    titleKo: '용서와 화평을 이루는 관계',
    summary: 'Because God has reconciled us to Himself, believers pursue peace, bless enemies, and welcome the repentant like the prodigal’s father.',
    summaryKo: '하나님과 화목하게 된 성도는 원수를 축복하고 악을 선으로 이기며 돌아오는 형제를 기쁨으로 품습니다.',
    references: [
      { bookId: 40, chapter: 5, verse: 9 },
      { bookId: 40, chapter: 5, verse: 23, endVerse: 24 },
      { bookId: 42, chapter: 15, verse: 20 },
      { bookId: 45, chapter: 12, verse: 17, endVerse: 21 },
      { bookId: 49, chapter: 2, verse: 14, endVerse: 16 },
    ],
  },
  {
    id: 'church-fellowship',
    categoryId: 'family-relationships',
    title: 'Fellowship & Unity in the Church',
    titleKo: '초대 교회의 교제와 하나 됨',
    summary: 'One Body in Christ sharing apostles’ teaching, breaking bread, prayer, mutual honor, and generous care for the needy.',
    summaryKo: '사도의 가르침과 교제, 떡을 떼며 기도하기를 힘쓰고 서로 지체가 되어 기쁨과 슬픔을 함께 나누는 공동체입니다.',
    references: [
      { bookId: 44, chapter: 2, verse: 42, endVerse: 47 },
      { bookId: 45, chapter: 12, verse: 4, endVerse: 5 },
      { bookId: 45, chapter: 12, verse: 15 },
      { bookId: 49, chapter: 2, verse: 19, endVerse: 22 },
      { bookId: 48, chapter: 5, verse: 13, endVerse: 14 },
    ],
  },
  {
    id: 'compassion-neighbor',
    categoryId: 'family-relationships',
    title: 'Compassion, Hospitality & Golden Rule',
    titleKo: '이웃 사랑과 황금률, 환대',
    summary: 'Loving our neighbor in tangible mercy fulfills the Law and Prophets and manifests Christ’s heart to the world.',
    summaryKo: '남에게 대접받고자 하는 대로 대접하고 고아와 과부를 돌보는 실질적 긍휼이 참된 경건과 율법의 완성입니다.',
    references: [
      { bookId: 20, chapter: 3, verse: 27, endVerse: 28 },
      { bookId: 40, chapter: 7, verse: 12 },
      { bookId: 45, chapter: 12, verse: 13 },
      { bookId: 59, chapter: 1, verse: 27 },
      { bookId: 62, chapter: 4, verse: 20, endVerse: 21 },
    ],
  },

  // 7. Prophecy & Eternity (5)
  {
    id: 'messianic-prophecy',
    categoryId: 'prophecy-endtimes',
    title: 'Messianic Prophecies Fulfilled',
    titleKo: '성취된 메시아 예언',
    summary: 'From the first promise in Eden to Isaiah’s Suffering Servant and Bethlehem’s manger, all Scripture testifies to Christ.',
    summaryKo: '에덴의 원시 복음(창 3:15)부터 아브라함의 씨, 이사야의 고난받는 종과 베들레헴 탄생까지 모든 예언이 예수님께 성취되었습니다.',
    references: [
      { bookId: 1, chapter: 3, verse: 15 },
      { bookId: 1, chapter: 12, verse: 3 },
      { bookId: 23, chapter: 40, verse: 3 },
      { bookId: 23, chapter: 53, verse: 3, endVerse: 7 },
      { bookId: 42, chapter: 2, verse: 11 },
      { bookId: 41, chapter: 1, verse: 2, endVerse: 3 },
    ],
  },
  {
    id: 'new-heaven-earth',
    categoryId: 'prophecy-endtimes',
    title: 'New Heaven, New Earth & New Jerusalem',
    titleKo: '새 하늘과 새 땅, 새 예루살렘',
    summary: 'History culminates not in escape, but in God’s renewed cosmos where He wipes away every tear and dwells with His people forever.',
    summaryKo: '역사의 절정은 하나님께서 모든 눈물을 닦아 주시고 백성과 영원히 함께 거하시는 새 하늘과 새 땅, 새 예루살렘의 완성입니다.',
    references: [
      { bookId: 66, chapter: 21, verse: 1, endVerse: 5 },
      { bookId: 66, chapter: 21, verse: 22, endVerse: 23 },
      { bookId: 66, chapter: 22, verse: 1, endVerse: 5 },
      { bookId: 43, chapter: 14, verse: 2, endVerse: 3 },
      { bookId: 58, chapter: 11, verse: 10 },
    ],
  },
  {
    id: 'second-coming',
    categoryId: 'prophecy-endtimes',
    title: 'The Second Coming of Christ',
    titleKo: '예수 그리스도의 재림',
    summary: 'The Alpha and Omega is coming quickly with glory and reward; the church prays in eager longing, “Come, Lord Jesus!”',
    summaryKo: '알파와 오메가 되신 주님께서 구름을 타고 영광 중에 속히 오시리니, 교회는 “아멘 주 예수여 오시옵소서”라고 화답합니다.',
    references: [
      { bookId: 43, chapter: 14, verse: 3 },
      { bookId: 66, chapter: 1, verse: 7, endVerse: 8 },
      { bookId: 66, chapter: 3, verse: 11 },
      { bookId: 66, chapter: 22, verse: 12, endVerse: 13 },
      { bookId: 66, chapter: 22, verse: 20 },
    ],
  },
  {
    id: 'seven-churches',
    categoryId: 'prophecy-endtimes',
    title: 'Christ’s Letters to the Seven Churches',
    titleKo: '일곱 교회에 주신 주님의 메시지',
    summary: 'The risen Christ walks among the golden lampstands, commending endurance, calling back to first love, and promising crowns to overcomers.',
    summaryKo: '일곱 금 촛대 사이를 거니시는 부활하신 주님은 첫사랑을 회복하고 끝까지 이기는 자에게 생명의 면류관을 약속하십니다.',
    references: [
      { bookId: 66, chapter: 1, verse: 12, endVerse: 18 },
      { bookId: 66, chapter: 2, verse: 4, endVerse: 7 },
      { bookId: 66, chapter: 2, verse: 10 },
      { bookId: 66, chapter: 3, verse: 8 },
      { bookId: 66, chapter: 3, verse: 20 },
    ],
  },
  {
    id: 'resurrection-hope',
    categoryId: 'prophecy-endtimes',
    title: 'Resurrection & Eternal Hope',
    titleKo: '부활과 영원한 소망',
    summary: 'Because Christ rose triumphant from the tomb, death has lost its sting and all creation awaits glorious redemption.',
    summaryKo: '그리스도께서 무덤을 이기고 부활하셨기에 죽음의 권세는 깨어졌으며 성도와 온 피조물은 영광스러운 회복을 기다립니다.',
    references: [
      { bookId: 40, chapter: 28, verse: 5, endVerse: 6 },
      { bookId: 45, chapter: 8, verse: 11 },
      { bookId: 45, chapter: 8, verse: 18, endVerse: 23 },
      { bookId: 66, chapter: 1, verse: 18 },
      { bookId: 66, chapter: 21, verse: 4 },
    ],
  },

  // 8. The Holy Spirit (4)
  {
    id: 'pentecost-power',
    categoryId: 'holy-spirit',
    title: 'Pentecost & Spirit Empowerment',
    titleKo: '오순절 성령 강림과 증인의 능력',
    summary: 'Fulfilling Joel’s prophecy, the risen Christ poured out the Spirit at Pentecost to unite and empower the church for global witness.',
    summaryKo: '요엘의 예언을 성취하여 부활하신 주님께서 오순절에 성령을 부어 주심으로 교회를 세우고 땅 끝까지 증인이 되게 하셨습니다.',
    references: [
      { bookId: 44, chapter: 2, verse: 1, endVerse: 4 },
      { bookId: 44, chapter: 2, verse: 17, endVerse: 18 },
      { bookId: 44, chapter: 2, verse: 38, endVerse: 39 },
      { bookId: 40, chapter: 28, verse: 19, endVerse: 20 },
      { bookId: 41, chapter: 1, verse: 8 },
    ],
  },
  {
    id: 'helper-comforter',
    categoryId: 'holy-spirit',
    title: 'The Comforter & Spirit of Truth',
    titleKo: '보혜사 성령과 진리의 영',
    summary: 'Jesus promised another Helper (Paraklētos) who dwells within believers forever, teaching and recalling His words.',
    summaryKo: '예수님은 제자들을 고아처럼 버려두지 않으시고 영원토록 함께하며 진리를 가르치실 또 다른 보혜사 성령을 보내주셨습니다.',
    references: [
      { bookId: 43, chapter: 14, verse: 16, endVerse: 18 },
      { bookId: 43, chapter: 14, verse: 26 },
      { bookId: 43, chapter: 15, verse: 26 },
      { bookId: 45, chapter: 8, verse: 26, endVerse: 27 },
      { bookId: 62, chapter: 4, verse: 13 },
    ],
  },
  {
    id: 'fruit-of-spirit',
    categoryId: 'holy-spirit',
    title: 'Walking by & Fruit of the Spirit',
    titleKo: '성령을 따라 행함과 성령의 열매',
    summary: 'Walking in step with the Spirit produces Christlike character: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control.',
    summaryKo: '성령을 따라 행할 때 사랑·희락·화평·오래 참음·자비·양선·충성·온유·절제의 아름다운 성령의 열매가 맺힙니다.',
    references: [
      { bookId: 48, chapter: 5, verse: 16 },
      { bookId: 48, chapter: 5, verse: 22, endVerse: 25 },
      { bookId: 45, chapter: 8, verse: 5, endVerse: 6 },
      { bookId: 45, chapter: 8, verse: 14 },
    ],
  },
  {
    id: 'spirit-creation-renewal',
    categoryId: 'holy-spirit',
    title: 'The Spirit in Creation & Heart Renewal',
    titleKo: '창조와 마음을 새롭게 하시는 성령',
    summary: 'The same Spirit who hovered over creation’s waters now breathes new life into human hearts and leads God’s people.',
    summaryKo: '태초에 수면 위를 운행하시던 하나님의 영이 오늘도 성도의 마음을 정결하게 새롭게 창조하십니다.',
    references: [
      { bookId: 1, chapter: 1, verse: 2 },
      { bookId: 19, chapter: 51, verse: 10, endVerse: 12 },
      { bookId: 19, chapter: 139, verse: 7 },
      { bookId: 43, chapter: 3, verse: 5, endVerse: 8 },
      { bookId: 45, chapter: 8, verse: 2 },
    ],
  },

  // 9. Wisdom & Guidance (4)
  {
    id: 'trusting-gods-guidance',
    categoryId: 'wisdom-guidance',
    title: 'Trusting God’s Guidance',
    titleKo: '하나님의 인도하심을 신뢰함',
    summary: 'When we trust the Lord wholeheartedly and acknowledge Him in every path, He makes our crooked ways straight.',
    summaryKo: '자기 명철을 의지하지 않고 범사에 여호와를 인정할 때, 주님께서 우리의 모든 길을 곧게 지도하십니다.',
    references: [
      { bookId: 20, chapter: 3, verse: 5, endVerse: 6 },
      { bookId: 19, chapter: 23, verse: 3 },
      { bookId: 19, chapter: 119, verse: 105 },
      { bookId: 19, chapter: 139, verse: 23, endVerse: 24 },
      { bookId: 44, chapter: 16, verse: 6, endVerse: 10 },
    ],
  },
  {
    id: 'seeking-wisdom',
    categoryId: 'wisdom-guidance',
    title: 'Asking God for Wisdom',
    titleKo: '하나님께 구하는 참된 지혜',
    summary: 'True wisdom begins in reverence for God and is given generously without reproach to anyone who asks in faith.',
    summaryKo: '참된 지혜는 여호와를 경외함에서 시작되며, 부족함을 느끼고 믿음으로 구하는 모든 이에게 하나님이 후히 주십니다.',
    references: [
      { bookId: 20, chapter: 3, verse: 7 },
      { bookId: 20, chapter: 3, verse: 13, endVerse: 18 },
      { bookId: 59, chapter: 1, verse: 5, endVerse: 6 },
      { bookId: 40, chapter: 7, verse: 24 },
    ],
  },
  {
    id: 'wise-foundations',
    categoryId: 'wisdom-guidance',
    title: 'Building Life on the Rock',
    titleKo: '반석 위에 세우는 지혜로운 삶',
    summary: 'Two paths, two gates, two foundations: hearing and obeying Christ’s words anchors life against every storm.',
    summaryKo: '좁은 문과 넓은 길, 모래와 반석의 대조 속에서 주님의 말씀을 듣고 행하는 자는 어떤 폭풍에도 무너지지 않습니다.',
    references: [
      { bookId: 19, chapter: 1, verse: 1, endVerse: 6 },
      { bookId: 40, chapter: 7, verse: 13, endVerse: 14 },
      { bookId: 40, chapter: 7, verse: 24, endVerse: 27 },
      { bookId: 59, chapter: 1, verse: 22, endVerse: 25 },
    ],
  },
  {
    id: 'great-commission-calling',
    categoryId: 'wisdom-guidance',
    title: 'Vocation, Calling & the Great Commission',
    titleKo: '소명과 지상대명령',
    summary: 'Sent with all authority in heaven and earth, believers make disciples of all nations in the promise of Christ’s abiding presence.',
    summaryKo: '하늘과 땅의 모든 권세를 가지신 주님께서 세상 끝날까지 함께하시겠다는 약속과 함께 모든 민족을 제자 삼는 소명을 맡기셨습니다.',
    references: [
      { bookId: 1, chapter: 12, verse: 1, endVerse: 3 },
      { bookId: 40, chapter: 28, verse: 18, endVerse: 20 },
      { bookId: 41, chapter: 1, verse: 17 },
      { bookId: 44, chapter: 16, verse: 9, endVerse: 10 },
      { bookId: 49, chapter: 2, verse: 10 },
    ],
  },
];

// ============================================================================
// Treasury of Scripture Knowledge (TSK) Cross-References
// ============================================================================

export const CROSS_REFERENCES: CrossRefEntry[] = [
  // Genesis 1
  { fromBookId: 1, fromChapter: 1, fromVerse: 1, toBookId: 43, toChapter: 1, toVerse: 1, toEndVerse: 3, relevance: 99, category: 'parallel', note: 'The eternal Word present at creation', noteKo: '태초에 창조와 함께 계신 말씀(로고스)' },
  { fromBookId: 1, fromChapter: 1, fromVerse: 1, toBookId: 58, toChapter: 11, toVerse: 3, relevance: 95, category: 'thematic', note: 'Worlds framed by the word of God', noteKo: '하나님의 말씀으로 지어진 세계' },
  { fromBookId: 1, fromChapter: 1, fromVerse: 1, toBookId: 23, toChapter: 40, toVerse: 28, relevance: 90, category: 'thematic', note: 'The everlasting God, Creator of the ends of the earth', noteKo: '땅 끝까지 창조하신 영원하신 하나님' },
  { fromBookId: 1, fromChapter: 1, fromVerse: 2, toBookId: 19, toChapter: 139, toVerse: 7, relevance: 85, category: 'thematic', note: 'The omnipresent Spirit of God', noteKo: '만유 가운데 운행하시는 하나님의 영' },
  { fromBookId: 1, fromChapter: 1, fromVerse: 3, toBookId: 43, toChapter: 1, toVerse: 4, toEndVerse: 5, relevance: 94, category: 'allusion', note: 'The Light shines in the darkness', noteKo: '어둠에 비치는 생명의 빛' },
  { fromBookId: 1, fromChapter: 1, fromVerse: 26, toBookId: 49, toChapter: 2, toVerse: 10, relevance: 88, category: 'thematic', note: 'Created anew in Christ Jesus', noteKo: '그리스도 안에서 새롭게 지으심을 받은 성도' },
  { fromBookId: 1, fromChapter: 1, fromVerse: 27, toBookId: 1, toChapter: 2, toVerse: 7, relevance: 96, category: 'parallel', note: 'God forms humanity and breathes life', noteKo: '흙으로 사람을 지으시고 생기를 불어넣으심' },

  // Genesis 2-3
  { fromBookId: 1, fromChapter: 2, fromVerse: 2, toBookId: 2, toChapter: 20, toVerse: 11, relevance: 97, category: 'quotation', note: 'Creation Sabbath grounding the Fourth Commandment', noteKo: '제4계명 안식일의 창조적 근거' },
  { fromBookId: 1, fromChapter: 2, fromVerse: 9, toBookId: 66, toChapter: 22, toVerse: 2, relevance: 96, category: 'parallel', note: 'Tree of life restored in the New Jerusalem', noteKo: '새 예루살렘에서 회복된 생명나무' },
  { fromBookId: 1, fromChapter: 3, fromVerse: 15, toBookId: 45, toChapter: 8, toVerse: 37, relevance: 92, category: 'prophecy', note: 'Protoevangelium: triumph over the serpent fulfilled in Christ', noteKo: '원시 복음: 뱀의 머리를 상하게 하실 그리스도의 승리' },
  { fromBookId: 1, fromChapter: 3, fromVerse: 15, toBookId: 23, toChapter: 53, toVerse: 5, relevance: 94, category: 'prophecy', note: 'The promised Seed bruised for our redemption', noteKo: '구속을 위해 상하심을 입은 약속의 후손' },

  // Genesis 12 & 22
  { fromBookId: 1, fromChapter: 12, fromVerse: 1, toBookId: 58, toChapter: 11, toVerse: 8, relevance: 99, category: 'quotation', note: 'Abraham obeyed by faith not knowing where he was going', noteKo: '갈 바를 알지 못하고 믿음으로 순종한 아브라함' },
  { fromBookId: 1, fromChapter: 12, fromVerse: 3, toBookId: 40, toChapter: 28, toVerse: 19, relevance: 92, category: 'prophecy', note: 'All nations blessed through the gospel of Christ', noteKo: '모든 민족이 복을 받는 지상대명령의 성취' },
  { fromBookId: 1, fromChapter: 22, fromVerse: 2, toBookId: 43, toChapter: 3, toVerse: 16, relevance: 98, category: 'allusion', note: 'Offering the beloved only son foreshadows Calvary', noteKo: '사랑하는 독자를 드림으로 예표된 갈보리 사랑' },
  { fromBookId: 1, fromChapter: 22, fromVerse: 8, toBookId: 43, toChapter: 1, toVerse: 29, relevance: 97, category: 'prophecy', note: 'God provides Himself the Lamb', noteKo: '하나님이 친히 준비하신 어린 양' },
  { fromBookId: 1, fromChapter: 22, fromVerse: 12, toBookId: 58, toChapter: 11, toVerse: 17, toEndVerse: 19, relevance: 96, category: 'quotation', note: 'Abraham reasoned God could raise Isaac from the dead', noteKo: '죽은 자 가운데서도 다시 살리실 줄 믿은 아브라함' },

  // Exodus 14 & 20
  { fromBookId: 2, fromChapter: 14, fromVerse: 13, toBookId: 19, toChapter: 46, toVerse: 10, relevance: 92, category: 'thematic', note: 'Stand still and behold the Lord’s deliverance', noteKo: '가만히 서서 여호와의 구원을 보라' },
  { fromBookId: 2, fromChapter: 14, fromVerse: 21, toBookId: 58, toChapter: 11, toVerse: 29, relevance: 96, category: 'quotation', note: 'Passing through the Red Sea by faith', noteKo: '믿음으로 홍해를 육지 같이 건넘' },
  { fromBookId: 2, fromChapter: 20, fromVerse: 3, toBookId: 40, toChapter: 6, toVerse: 24, relevance: 90, category: 'thematic', note: 'Wholehearted loyalty to one Master', noteKo: '오직 한 주인 하나님만을 섬김' },
  { fromBookId: 2, fromChapter: 20, fromVerse: 12, toBookId: 49, toChapter: 6, toVerse: 1, toEndVerse: 3, relevance: 98, category: 'quotation', note: 'The first commandment with a promise', noteKo: '약속 있는 첫 계명 (부모 공경)' },
  { fromBookId: 2, fromChapter: 20, fromVerse: 13, toBookId: 40, toChapter: 5, toVerse: 21, toEndVerse: 22, relevance: 97, category: 'quotation', note: 'Jesus deepens the command to the heart', noteKo: '살인 계명의 내면적 의미를 밝히신 예수님' },

  // Psalms
  { fromBookId: 19, fromChapter: 1, fromVerse: 2, toBookId: 19, toChapter: 119, toVerse: 105, relevance: 94, category: 'thematic', note: 'Delighting in God’s illuminating Word', noteKo: '발의 등불이 되는 말씀을 즐거워함' },
  { fromBookId: 19, fromChapter: 1, fromVerse: 3, toBookId: 43, toChapter: 15, toVerse: 5, relevance: 91, category: 'thematic', note: 'Bearing lasting fruit through vital rootedness', noteKo: '생명의 근원에 뿌리내려 맺는 풍성한 열매' },
  { fromBookId: 19, fromChapter: 23, fromVerse: 1, toBookId: 23, toChapter: 40, toVerse: 11, relevance: 96, category: 'parallel', note: 'The Lord tends His flock like a shepherd', noteKo: '목자 같이 양 떼를 먹이시는 주 여호와' },
  { fromBookId: 19, fromChapter: 23, fromVerse: 1, toBookId: 50, toChapter: 4, toVerse: 19, relevance: 90, category: 'thematic', note: 'God supplies every need according to His riches', noteKo: '풍성한 대로 모든 쓸 것을 채우시는 하나님' },
  { fromBookId: 19, fromChapter: 23, fromVerse: 4, toBookId: 19, toChapter: 27, toVerse: 1, relevance: 94, category: 'thematic', note: 'Fearless confidence in God’s presence', noteKo: '주님의 임재로 말미암은 담대함' },
  { fromBookId: 19, fromChapter: 23, fromVerse: 4, toBookId: 45, toChapter: 8, toVerse: 38, toEndVerse: 39, relevance: 92, category: 'thematic', note: 'Neither death nor darkness separates us from Him', noteKo: '사망도 우리를 주님의 사랑에서 끊을 수 없음' },
  { fromBookId: 19, fromChapter: 23, fromVerse: 6, toBookId: 66, toChapter: 21, toVerse: 3, relevance: 91, category: 'allusion', note: 'Dwelling in the house of the Lord forever', noteKo: '여호와의 집에 영원히 거하는 소망' },
  { fromBookId: 19, fromChapter: 27, fromVerse: 1, toBookId: 43, toChapter: 1, toVerse: 4, toEndVerse: 9, relevance: 93, category: 'thematic', note: 'Christ the true Light banishing fear', noteKo: '참 빛으로 오신 주님' },
  { fromBookId: 19, fromChapter: 27, fromVerse: 14, toBookId: 23, toChapter: 40, toVerse: 31, relevance: 96, category: 'parallel', note: 'Waiting on the Lord renews strength', noteKo: '여호와를 기다리고 앙망할 때 얻는 새 힘' },
  { fromBookId: 19, fromChapter: 46, fromVerse: 1, toBookId: 19, toChapter: 91, toVerse: 2, relevance: 95, category: 'parallel', note: 'God our ever-present refuge and fortress', noteKo: '환난 중에 만날 큰 도움과 피난처' },
  { fromBookId: 19, fromChapter: 46, fromVerse: 4, toBookId: 66, toChapter: 22, toVerse: 1, relevance: 92, category: 'allusion', note: 'The river making glad the city of God', noteKo: '하나님의 성을 기쁘게 하는 생명수의 강' },
  { fromBookId: 19, fromChapter: 51, fromVerse: 10, toBookId: 43, toChapter: 3, toVerse: 5, relevance: 93, category: 'thematic', note: 'Spiritual renewal by the Spirit of God', noteKo: '성령으로 말미암은 새 마음과 거듭남' },
  { fromBookId: 19, fromChapter: 91, fromVerse: 1, toBookId: 19, toChapter: 121, toVerse: 5, relevance: 95, category: 'parallel', note: 'The Lord is your shade and shelter', noteKo: '전능자의 그늘 아래 보호하시는 주님' },
  { fromBookId: 19, fromChapter: 119, fromVerse: 105, toBookId: 20, toChapter: 3, toVerse: 5, toEndVerse: 6, relevance: 93, category: 'thematic', note: 'Guided safely by God’s Word', noteKo: '말씀의 빛으로 인도받는 바른 길' },
  { fromBookId: 19, fromChapter: 121, fromVerse: 2, toBookId: 1, toChapter: 1, toVerse: 1, relevance: 94, category: 'allusion', note: 'Help comes from the Maker of heaven and earth', noteKo: '천지를 지으신 여호와께로부터 오는 도움' },
  { fromBookId: 19, fromChapter: 139, fromVerse: 7, toBookId: 40, toChapter: 28, toVerse: 20, relevance: 90, category: 'thematic', note: 'I am with you always, to the end of the age', noteKo: '어디를 가든지 항상 함께하시는 주님' },
  { fromBookId: 19, fromChapter: 139, fromVerse: 14, toBookId: 49, toChapter: 2, toVerse: 10, relevance: 92, category: 'thematic', note: 'Fearfully made and crafted as God’s masterpiece', noteKo: '신묘막측하게 지으신 하나님의 걸작품' },

  // Proverbs 3 & Isaiah 40, 53
  { fromBookId: 20, fromChapter: 3, fromVerse: 5, toBookId: 40, toChapter: 6, toVerse: 33, relevance: 92, category: 'thematic', note: 'Wholehearted reliance on the Father’s guidance', noteKo: '마음을 다해 하나님을 신뢰하고 그 나라를 구함' },
  { fromBookId: 20, fromChapter: 3, fromVerse: 13, toBookId: 59, toChapter: 1, toVerse: 5, relevance: 94, category: 'thematic', note: 'Prizing and asking God for heavenly wisdom', noteKo: '은금보다 귀한 지혜를 하나님께 구함' },
  { fromBookId: 23, fromChapter: 40, fromVerse: 3, toBookId: 41, toChapter: 1, toVerse: 3, relevance: 99, category: 'quotation', note: 'Voice crying in the wilderness fulfilled by John the Baptist', noteKo: '세례 요한을 통해 성취된 광야의 외치는 소리' },
  { fromBookId: 23, fromChapter: 40, fromVerse: 3, toBookId: 43, toChapter: 1, toVerse: 23, relevance: 98, category: 'quotation', note: 'John identifies himself as Isaiah’s herald', noteKo: '이사야의 예언을 인용한 세례 요한의 증언' },
  { fromBookId: 23, fromChapter: 40, fromVerse: 31, toBookId: 50, toChapter: 4, toVerse: 13, relevance: 93, category: 'thematic', note: 'Strength renewed through Christ', noteKo: '주 안에서 날마다 새롭게 공급받는 능력' },
  { fromBookId: 23, fromChapter: 53, fromVerse: 5, toBookId: 45, toChapter: 3, toVerse: 25, relevance: 98, category: 'prophecy', note: 'Christ set forth as our atoning sacrifice', noteKo: '우리의 화목제물로 드려지신 그리스도' },
  { fromBookId: 23, fromChapter: 53, fromVerse: 6, toBookId: 45, toChapter: 5, toVerse: 8, relevance: 97, category: 'prophecy', note: 'Christ died for us while we were yet sinners', noteKo: '길 잃은 죄인들을 대신하여 죽으신 주님' },
  { fromBookId: 23, fromChapter: 53, fromVerse: 7, toBookId: 43, toChapter: 1, toVerse: 29, relevance: 99, category: 'prophecy', note: 'Behold the Lamb of God who takes away the sin of the world', noteKo: '세상 죄를 지고 가는 하나님의 어린 양' },

  // Matthew 5-7, 28
  { fromBookId: 40, fromChapter: 5, fromVerse: 3, toBookId: 59, toChapter: 1, toVerse: 9, relevance: 88, category: 'thematic', note: 'The humble exalted in God’s Kingdom', noteKo: '겸손한 자에게 주어지는 하나님 나라의 복' },
  { fromBookId: 40, fromChapter: 5, fromVerse: 14, toBookId: 43, toChapter: 1, toVerse: 9, relevance: 94, category: 'thematic', note: 'Reflecting Christ, the true Light of the world', noteKo: '세상의 참 빛이신 그리스도를 비추는 제자들' },
  { fromBookId: 40, fromChapter: 5, fromVerse: 44, toBookId: 45, toChapter: 12, toVerse: 14, relevance: 95, category: 'parallel', note: 'Bless those who persecute you', noteKo: '박해하는 자를 축복하라' },
  { fromBookId: 40, fromChapter: 6, fromVerse: 25, toBookId: 50, toChapter: 4, toVerse: 6, toEndVerse: 7, relevance: 97, category: 'parallel', note: 'Be anxious for nothing; trust the Father', noteKo: '염려 대신 감사와 기도로 누리는 평강' },
  { fromBookId: 40, fromChapter: 7, fromVerse: 7, toBookId: 43, toChapter: 14, toVerse: 13, relevance: 93, category: 'thematic', note: 'Asking confidently in Christ’s name', noteKo: '주님의 이름으로 구할 때 주시는 응답' },
  { fromBookId: 40, fromChapter: 7, fromVerse: 24, toBookId: 59, toChapter: 1, toVerse: 22, relevance: 97, category: 'parallel', note: 'Be doers of the word, not hearers only', noteKo: '말씀을 듣기만 하지 말고 행하는 지혜' },
  { fromBookId: 40, fromChapter: 28, fromVerse: 19, toBookId: 44, toChapter: 2, toVerse: 38, relevance: 94, category: 'thematic', note: 'Discipleship and baptism beginning at Pentecost', noteKo: '오순절부터 시작된 제자 삼음과 세례의 사역' },

  // John 1, 3, 4, 14, 15
  { fromBookId: 43, fromChapter: 1, fromVerse: 1, toBookId: 1, toChapter: 1, toVerse: 1, relevance: 99, category: 'allusion', note: 'Intentional echo of Genesis 1:1', noteKo: '창세기 1장 1절 "태초에"의 신약적 완성' },
  { fromBookId: 43, fromChapter: 1, fromVerse: 1, toBookId: 66, toChapter: 1, toVerse: 8, relevance: 93, category: 'thematic', note: 'The eternal Alpha and Omega', noteKo: '영원 전부터 계신 알파와 오메가' },
  { fromBookId: 43, fromChapter: 1, fromVerse: 12, toBookId: 45, toChapter: 8, toVerse: 15, toEndVerse: 16, relevance: 96, category: 'thematic', note: 'Adopted as children of God through faith', noteKo: '믿음으로 얻는 하나님의 자녀 되는 권세' },
  { fromBookId: 43, fromChapter: 1, fromVerse: 14, toBookId: 66, toChapter: 21, toVerse: 3, relevance: 94, category: 'allusion', note: 'God tabernacling with humanity now and forever', noteKo: '우리 가운데 장막을 치시고 영원히 함께 거하시는 하나님' },
  { fromBookId: 43, fromChapter: 1, fromVerse: 29, toBookId: 23, toChapter: 53, toVerse: 7, relevance: 98, category: 'prophecy', note: 'The Passover & Isaianic Lamb of God', noteKo: '이사야 53장이 예언한 속죄의 어린 양' },
  { fromBookId: 43, fromChapter: 3, fromVerse: 3, toBookId: 49, toChapter: 2, toVerse: 5, relevance: 94, category: 'thematic', note: 'Made alive together with Christ by grace', noteKo: '허물로 죽었던 우리를 살리신 거듭남의 은혜' },
  { fromBookId: 43, fromChapter: 3, fromVerse: 16, toBookId: 45, toChapter: 5, toVerse: 8, relevance: 99, category: 'parallel', note: 'God demonstrates His own love toward us', noteKo: '우리를 향한 자기의 사랑을 확증하신 하나님' },
  { fromBookId: 43, fromChapter: 3, fromVerse: 16, toBookId: 62, toChapter: 4, toVerse: 9, toEndVerse: 10, relevance: 99, category: 'parallel', note: 'God sent His only begotten Son that we might live', noteKo: '독생자를 세상에 보내사 우리를 살리신 사랑' },
  { fromBookId: 43, fromChapter: 3, fromVerse: 16, toBookId: 1, toChapter: 22, toVerse: 2, relevance: 95, category: 'allusion', note: 'Echoes Abraham offering his beloved son on Moriah', noteKo: '모리아산 독자 제사를 완성한 하나님의 사랑' },
  { fromBookId: 43, fromChapter: 4, fromVerse: 14, toBookId: 66, toChapter: 22, toVerse: 17, relevance: 96, category: 'parallel', note: 'Whoever thirsts, take the water of life freely', noteKo: '목마른 자에게 값없이 주시는 영원한 생명수' },
  { fromBookId: 43, fromChapter: 14, fromVerse: 1, toBookId: 50, toChapter: 4, toVerse: 7, relevance: 92, category: 'thematic', note: 'Untroubled heart guarded by divine peace', noteKo: '근심 대신 하나님의 평강으로 지켜지는 마음' },
  { fromBookId: 43, fromChapter: 14, fromVerse: 6, toBookId: 49, toChapter: 2, toVerse: 18, relevance: 95, category: 'thematic', note: 'Through Christ we have access by one Spirit to the Father', noteKo: '그리스도를 통해 아버지께 나아가는 유일한 길' },
  { fromBookId: 43, fromChapter: 14, fromVerse: 16, toBookId: 44, toChapter: 2, toVerse: 4, relevance: 96, category: 'prophecy', note: 'Promise of the Helper fulfilled at Pentecost', noteKo: '오순절에 성취된 보혜사 성령의 약속' },
  { fromBookId: 43, fromChapter: 14, fromVerse: 27, toBookId: 45, toChapter: 5, toVerse: 1, relevance: 94, category: 'thematic', note: 'Peace with God and peace of Christ', noteKo: '세상이 줄 수 없는 그리스도의 참 평안' },
  { fromBookId: 43, fromChapter: 15, fromVerse: 5, toBookId: 48, toChapter: 5, toVerse: 22, toEndVerse: 23, relevance: 96, category: 'thematic', note: 'Abiding produces the fruit of the Spirit', noteKo: '포도나무에 거할 때 맺히는 성령의 열매' },
  { fromBookId: 43, fromChapter: 15, fromVerse: 12, toBookId: 62, toChapter: 4, toVerse: 11, relevance: 97, category: 'parallel', note: 'If God so loved us, we ought to love one another', noteKo: '주님의 사랑을 본받아 서로 사랑하는 계명' },

  // Acts 2 & 16
  { fromBookId: 44, fromChapter: 2, fromVerse: 4, toBookId: 43, toChapter: 14, toVerse: 26, relevance: 95, category: 'thematic', note: 'The Spirit sent by the Father in Jesus’ name', noteKo: '약속대로 임하신 성령의 충만함' },
  { fromBookId: 44, fromChapter: 16, fromVerse: 31, toBookId: 45, toChapter: 3, toVerse: 28, relevance: 96, category: 'parallel', note: 'Saved by faith in the Lord Jesus Christ', noteKo: '주 예수를 믿음으로 얻는 구원' },

  // Romans 3, 5, 8, 12
  { fromBookId: 45, fromChapter: 3, fromVerse: 23, toBookId: 49, toChapter: 2, toVerse: 8, toEndVerse: 9, relevance: 97, category: 'parallel', note: 'All have sinned; justified freely by grace', noteKo: '모든 사람이 죄를 범했으나 은혜로 값없이 의롭다 하심' },
  { fromBookId: 45, fromChapter: 5, fromVerse: 1, toBookId: 43, toChapter: 14, toVerse: 27, relevance: 93, category: 'thematic', note: 'Peace with God through our Lord Jesus Christ', noteKo: '예수 그리스도로 말미암아 누리는 하나님과의 화평' },
  { fromBookId: 45, fromChapter: 5, fromVerse: 8, toBookId: 43, toChapter: 3, toVerse: 16, relevance: 99, category: 'parallel', note: 'Supreme demonstration of divine love', noteKo: '십자가로 확증된 하나님의 사랑' },
  { fromBookId: 45, fromChapter: 8, fromVerse: 1, toBookId: 43, toChapter: 3, toVerse: 18, relevance: 97, category: 'parallel', note: 'He who believes in Him is not condemned', noteKo: '믿는 자에게 결코 정죄함이 없음' },
  { fromBookId: 45, fromChapter: 8, fromVerse: 28, toBookId: 1, toChapter: 22, toVerse: 14, relevance: 91, category: 'thematic', note: 'God’s sovereign providence working good', noteKo: '모든 것을 합력하여 선을 이루시는 하나님의 섭리' },
  { fromBookId: 45, fromChapter: 8, fromVerse: 38, toBookId: 46, toChapter: 13, toVerse: 8, relevance: 95, category: 'thematic', note: 'Love never fails and cannot be severed', noteKo: '결코 떨어지지 않고 끊을 수 없는 그리스도의 사랑' },
  { fromBookId: 45, fromChapter: 12, fromVerse: 1, toBookId: 49, toChapter: 2, toVerse: 10, relevance: 91, category: 'thematic', note: 'Grace-motivated life of devoted service', noteKo: '은혜에 감격하여 드리는 헌신된 삶' },

  // 1 Cor 13, Gal 5, Eph 2 & 6, Phil 4, Heb 11, Jas 1, 1 Jn 4, Rev 21-22
  { fromBookId: 46, fromChapter: 13, fromVerse: 4, toBookId: 48, toChapter: 5, toVerse: 22, relevance: 96, category: 'parallel', note: 'Love heading the virtues of the Spirit', noteKo: '성령의 열매의 첫머리가 되는 사랑의 성품' },
  { fromBookId: 46, fromChapter: 13, fromVerse: 13, toBookId: 62, toChapter: 4, toVerse: 8, relevance: 98, category: 'thematic', note: 'Love is greatest because God Himself is love', noteKo: '하나님이 사랑이시기에 가장 위대한 사랑' },
  { fromBookId: 48, fromChapter: 5, fromVerse: 22, toBookId: 43, toChapter: 15, toVerse: 5, relevance: 95, category: 'thematic', note: 'Spiritual fruit borne by abiding in Christ', noteKo: '주님 안에 거할 때 맺는 성령의 열매' },
  { fromBookId: 49, fromChapter: 2, fromVerse: 8, toBookId: 45, toChapter: 3, toVerse: 24, relevance: 99, category: 'parallel', note: 'Justified freely by His grace as a gift', noteKo: '값없이 주시는 구원의 은혜' },
  { fromBookId: 49, fromChapter: 6, fromVerse: 11, toBookId: 19, toChapter: 91, toVerse: 4, relevance: 92, category: 'allusion', note: 'God’s truth as shield and buckler', noteKo: '방패와 손방패 되시는 하나님의 진리' },
  { fromBookId: 50, fromChapter: 4, fromVerse: 6, toBookId: 40, toChapter: 6, toVerse: 25, relevance: 97, category: 'parallel', note: 'Freedom from anxiety through trust in the Father', noteKo: '염려 대신 기도로 맡기는 믿음' },
  { fromBookId: 50, fromChapter: 4, fromVerse: 13, toBookId: 23, toChapter: 40, toVerse: 29, toEndVerse: 31, relevance: 94, category: 'thematic', note: 'Empowered by divine strength in every circumstance', noteKo: '연약함 가운데 공급하시는 하나님의 능력' },
  { fromBookId: 58, fromChapter: 11, fromVerse: 1, toBookId: 45, toChapter: 8, toVerse: 24, toEndVerse: 25, relevance: 94, category: 'thematic', note: 'Confident hope in what is not yet seen', noteKo: '보이지 않는 소망을 붙드는 확신의 믿음' },
  { fromBookId: 58, fromChapter: 11, fromVerse: 8, toBookId: 1, toChapter: 12, toVerse: 1, toEndVerse: 4, relevance: 99, category: 'quotation', note: 'Abraham’s pilgrimage of faith', noteKo: '약속을 믿고 본토를 떠난 아브라함의 믿음' },
  { fromBookId: 59, fromChapter: 1, fromVerse: 2, toBookId: 45, toChapter: 5, toVerse: 3, toEndVerse: 4, relevance: 97, category: 'parallel', note: 'Trials produce steadfast perseverance', noteKo: '시험과 환난이 빚어내는 인내의 열매' },
  { fromBookId: 59, fromChapter: 1, fromVerse: 5, toBookId: 20, toChapter: 3, toVerse: 13, relevance: 95, category: 'thematic', note: 'Heavenly wisdom freely granted by God', noteKo: '하나님이 후히 주시는 위로부터 난 지혜' },
  { fromBookId: 62, fromChapter: 4, fromVerse: 8, toBookId: 43, toChapter: 3, toVerse: 16, relevance: 99, category: 'parallel', note: 'God’s essence of love revealed in the Son', noteKo: '독생자를 통해 드러난 하나님의 사랑' },
  { fromBookId: 66, fromChapter: 1, fromVerse: 8, toBookId: 66, toChapter: 21, toVerse: 6, relevance: 98, category: 'parallel', note: 'Alpha and Omega framing the whole apocalypse', noteKo: '요한계시록 전체를 감싸는 알파와 오메가 선언' },
  { fromBookId: 66, fromChapter: 21, fromVerse: 1, toBookId: 1, toChapter: 1, toVerse: 1, relevance: 99, category: 'parallel', note: 'New Creation answering the first creation of Genesis 1', noteKo: '창세기 1장의 첫 창조를 완성하는 새 하늘과 새 땅' },
  { fromBookId: 66, fromChapter: 21, fromVerse: 4, toBookId: 23, toChapter: 53, toVerse: 4, relevance: 93, category: 'thematic', note: 'Every sorrow borne by Christ wiped away forever', noteKo: '모든 눈물과 슬픔이 영원히 사라지는 날' },
  { fromBookId: 66, fromChapter: 22, fromVerse: 2, toBookId: 1, toChapter: 2, toVerse: 9, relevance: 99, category: 'parallel', note: 'Paradise and the Tree of Life fully restored', noteKo: '에덴의 생명나무가 만국을 치유하며 회복됨' },
];

export function getCrossReferencesForChapter(bookId: number, chapter: number): CrossRefEntry[] {
  const direct = CROSS_REFERENCES.filter((c) => c.fromBookId === bookId && c.fromChapter === chapter);
  // Also include reverse links where this chapter is the target, so even more chapters have rich cross-refs!
  const reverse: CrossRefEntry[] = CROSS_REFERENCES.filter(
    (c) => c.toBookId === bookId && c.toChapter === chapter
  ).map((c) => ({
    fromBookId: c.toBookId,
    fromChapter: c.toChapter,
    fromVerse: c.toVerse,
    toBookId: c.fromBookId,
    toChapter: c.fromChapter,
    toVerse: c.fromVerse,
    relevance: Math.max(70, (c.relevance ?? 85) - 4),
    category: c.category,
    note: c.note,
    noteKo: c.noteKo,
  }));

  const seen = new Set<string>();
  const combined: CrossRefEntry[] = [];
  for (const item of [...direct, ...reverse]) {
    const key = `${item.fromVerse}->${item.toBookId}:${item.toChapter}:${item.toVerse}`;
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(item);
    }
  }
  return combined.sort((a, b) => a.fromVerse - b.fromVerse || (b.relevance ?? 0) - (a.relevance ?? 0));
}

export function getCrossReferencesForVerse(bookId: number, chapter: number, verse: number): CrossRefEntry[] {
  return getCrossReferencesForChapter(bookId, chapter).filter((c) => c.fromVerse === verse);
}

export function searchTopics(query: string, categoryId?: string): TopicEntry[] {
  const q = query.trim().toLowerCase();
  return TOPICS.filter((topic) => {
    if (categoryId && categoryId !== 'all' && topic.categoryId !== categoryId) return false;
    if (!q) return true;
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.titleKo.toLowerCase().includes(q) ||
      topic.summary.toLowerCase().includes(q) ||
      topic.summaryKo.toLowerCase().includes(q)
    );
  });
}
