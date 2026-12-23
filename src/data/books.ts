import type { BibleBook, BibleVersionId, BibleVersionMeta, UiLanguage, VerseReference } from '../../shared/types';

export const BIBLE_VERSIONS: BibleVersionMeta[] = [
  {
    id: 'NKJV',
    name: 'New King James Version',
    nameKo: '새 킹제임스 역본 (NKJV)',
    shortName: 'NKJV',
    language: 'en',
    year: '1982',
    isPrimary: true,
    description: 'Classic literary precision preserving the heritage of the King James tradition in contemporary English.',
    descriptionKo: '킹제임스 전통의 품격을 현대 영어로 정교하게 계승한 대표 영문 스터디 역본',
  },
  {
    id: 'KJV',
    name: 'King James Version',
    nameKo: '킹제임스 역본 (KJV)',
    shortName: 'KJV',
    language: 'en',
    year: '1611',
    description: 'The historic Authorized Version of 1611, cherished for its cadence and liturgical beauty.',
    descriptionKo: '1611년 출간된 역사적 흠정역으로 장엄한 문체와 전통을 지닌 영문 성경',
  },
  {
    id: 'ESV',
    name: 'English Standard Version',
    nameKo: '영어 표준역 (ESV)',
    shortName: 'ESV',
    language: 'en',
    year: '2001',
    description: 'Essentially literal word-for-word translation emphasizing precision and literary clarity.',
    descriptionKo: '원문에 충실한 직역과 명료한 문학적 표현을 겸비한 현대 영문 역본',
  },
  {
    id: 'NIV',
    name: 'New International Version',
    nameKo: '새 국제역 (NIV)',
    shortName: 'NIV',
    language: 'en',
    year: '2011',
    description: 'Thought-for-thought clarity balancing accuracy with natural modern readability.',
    descriptionKo: '정확성과 현대적 가독성의 균형을 맞춘 세계적으로 널리 읽히는 영문 성경',
  },
  {
    id: 'NASB',
    name: 'New American Standard Bible',
    nameKo: '새 미국 표준역 (NASB)',
    shortName: 'NASB',
    language: 'en',
    year: '1995',
    description: 'Rigorous formal equivalence prized for close exegetical and lexical study.',
    descriptionKo: '엄밀한 원문 직역으로 깊이 있는 주해와 단어 연구에 탁월한 역본',
  },
  {
    id: 'WEB',
    name: 'World English Bible',
    nameKo: '월드 잉글리시 성경 (WEB)',
    shortName: 'WEB',
    language: 'en',
    year: '2000',
    description: 'Modern public-domain revision of the American Standard Version in clear English.',
    descriptionKo: 'ASV를 현대 영어로 개정한 퍼블릭 도메인 영문 성경',
  },
  {
    id: 'BSB',
    name: 'Berean Standard Bible',
    nameKo: '베뢰아 표준역 (BSB)',
    shortName: 'BSB',
    language: 'en',
    year: '2020',
    description: 'Transparent, readable open-license translation anchored directly to Hebrew and Greek texts.',
    descriptionKo: '히브리어·헬라어 원문에 충실하면서도 읽기 쉬운 개방형 현대 영문 역본',
  },
  {
    id: 'KRV',
    name: 'Korean Revised Version (개역한글)',
    nameKo: '개역한글판',
    shortName: '개역한글',
    language: 'ko',
    year: '1961',
    description: 'The beloved classic Korean Bible translation shaping generations of Korean worship and memorization.',
    descriptionKo: '한국 교회의 예배와 암송의 전통을 세워온 고전 한글 성경 (1961)',
  },
  {
    id: 'NKRV',
    name: 'New Korean Revised Version (개역개정)',
    nameKo: '개역개정판',
    shortName: '개역개정',
    language: 'ko',
    year: '1998',
    description: 'Updated Korean standard phrasing retaining the reverent cadence of the classic Korean Bible.',
    descriptionKo: '개역한글의 경건한 어조를 살리면서 현대 국어 어법에 맞게 다듬은 한국 교회 표준 성경',
  },
  {
    id: 'RNKSV',
    name: 'Revised New Korean Standard Version (새번역)',
    nameKo: '표준새번역',
    shortName: '새번역',
    language: 'ko',
    year: '2001',
    description: 'Clear, natural contemporary Korean translation ideal for devotional reading and study.',
    descriptionKo: '원문의 의미를 자연스럽고 명쾌한 현대 한국어로 옮긴 묵상·연구용 역본',
  },
];

export const BIBLE_BOOKS: BibleBook[] = [
  // Old Testament — Pentateuch (1–5)
  {
    id: 1, slug: 'genesis', abbr: 'Gen', abbrKo: '창', name: 'Genesis', nameKo: '창세기',
    testament: 'OT', chapters: 50, category: 'Pentateuch', categoryKo: '모세오경',
    author: 'Moses', authorKo: '모세', dateWritten: 'c. 1445–1405 BC',
    summary: 'The book of beginnings: creation, the fall, the flood, and God’s covenant promises to Abraham, Isaac, Jacob, and Joseph.',
    summaryKo: '만물의 창조와 인간의 타락, 노아의 홍수, 그리고 아브라함·이삭·야곱·요셉에게 이어지는 하나님의 언약을 기록한 시작의 책입니다.',
  },
  {
    id: 2, slug: 'exodus', abbr: 'Exod', abbrKo: '출', name: 'Exodus', nameKo: '출애굽기',
    testament: 'OT', chapters: 40, category: 'Pentateuch', categoryKo: '모세오경',
    author: 'Moses', authorKo: '모세', dateWritten: 'c. 1445–1405 BC',
    summary: 'Israel’s deliverance from Egyptian bondage, the Passover, the Ten Commandments at Mount Sinai, and the building of the Tabernacle.',
    summaryKo: '애굽의 종살이에서 이스라엘을 구원하신 출애굽 사건과 시내산 언약, 십계명 및 성막 건립을 기록합니다.',
  },
  {
    id: 3, slug: 'leviticus', abbr: 'Lev', abbrKo: '레', name: 'Leviticus', nameKo: '레위기',
    testament: 'OT', chapters: 27, category: 'Pentateuch', categoryKo: '모세오경',
    author: 'Moses', authorKo: '모세', dateWritten: 'c. 1445–1405 BC',
    summary: 'Laws of sacrifice, priesthood, atonement, and holy living teaching how a redeemed people draw near to a holy God.',
    summaryKo: '제사 제도와 제사장 규례, 속죄일과 거룩한 삶의 법도를 통해 거룩하신 하나님께 나아가는 길을 가르칩니다.',
  },
  {
    id: 4, slug: 'numbers', abbr: 'Num', abbrKo: '민', name: 'Numbers', nameKo: '민수기',
    testament: 'OT', chapters: 36, category: 'Pentateuch', categoryKo: '모세오경',
    author: 'Moses', authorKo: '모세', dateWritten: 'c. 1445–1405 BC',
    summary: 'Israel’s forty-year wilderness journey from Sinai to the plains of Moab, contrasting human unbelief with God’s faithful guidance.',
    summaryKo: '시내산에서 모압 평지까지 40년 광야 여정 속에서 인간의 불신앙과 대조되는 하나님의 신실한 인도하심을 보여줍니다.',
  },
  {
    id: 5, slug: 'deuteronomy', abbr: 'Deut', abbrKo: '신', name: 'Deuteronomy', nameKo: '신명기',
    testament: 'OT', chapters: 34, category: 'Pentateuch', categoryKo: '모세오경',
    author: 'Moses', authorKo: '모세', dateWritten: 'c. 1405 BC',
    summary: 'Moses’ farewell discourses renewing the covenant with the new generation before entering the Promised Land, centered on wholehearted love for God.',
    summaryKo: '가나안 입성을 앞둔 새 세대에게 언약을 갱신하며 마음을 다해 하나님을 사랑할 것을 권면하는 모세의 고별 설교입니다.',
  },
  // Old Testament — History (6–17)
  {
    id: 6, slug: 'joshua', abbr: 'Josh', abbrKo: '수', name: 'Joshua', nameKo: '여호수아',
    testament: 'OT', chapters: 24, category: 'History', categoryKo: '역사서',
    author: 'Joshua', authorKo: '여호수아', dateWritten: 'c. 1380 BC',
    summary: 'The crossing of the Jordan, conquest of Canaan, and allotment of the Promised Land as fulfillment of God’s covenant oath.',
    summaryKo: '요단강 도하와 가나안 정복, 지파별 땅 분배를 통해 약속을 이루시는 하나님의 신실하심을 증언합니다.',
  },
  {
    id: 7, slug: 'judges', abbr: 'Judg', abbrKo: '삿', name: 'Judges', nameKo: '사사기',
    testament: 'OT', chapters: 21, category: 'History', categoryKo: '역사서',
    author: 'Samuel (trad.)', authorKo: '사무엘 (전승)', dateWritten: 'c. 1050–1000 BC',
    summary: 'Recurring cycles of apostasy, oppression, repentance, and deliverance through charismatic judges in the era before Israel’s monarchy.',
    summaryKo: '왕이 없던 시대에 반복되는 배교와 압제, 회개와 사사들을 통한 구원의 순환을 기록합니다.',
  },
  {
    id: 8, slug: 'ruth', abbr: 'Ruth', abbrKo: '룻', name: 'Ruth', nameKo: '룻기',
    testament: 'OT', chapters: 4, category: 'History', categoryKo: '역사서',
    author: 'Samuel (trad.)', authorKo: '사무엘 (전승)', dateWritten: 'c. 1010 BC',
    summary: 'A tender story of loyal love (chesed) and kinsman-redemption uniting Ruth and Boaz in the royal lineage of David and Christ.',
    summaryKo: '모압 여인 룻의 변함없는 사랑과 기업 무를 자 보아스의 구속을 통해 다윗과 메시아의 계보를 잇는 은혜의 이야기입니다.',
  },
  {
    id: 9, slug: '1-samuel', abbr: '1Sam', abbrKo: '삼상', name: '1 Samuel', nameKo: '사무엘상',
    testament: 'OT', chapters: 31, category: 'History', categoryKo: '역사서',
    author: 'Samuel, Nathan, Gad', authorKo: '사무엘·나단·갓', dateWritten: 'c. 930 BC',
    summary: 'Israel’s transition from judges to monarchy through Samuel’s ministry, Saul’s rise and tragic fall, and David’s anointing.',
    summaryKo: '사사 시대에서 왕정 시대로 넘어가는 전환기 속 사무엘의 사역, 사울의 흥망, 그리고 다윗의 기름부음을 기록합니다.',
  },
  {
    id: 10, slug: '2-samuel', abbr: '2Sam', abbrKo: '삼하', name: '2 Samuel', nameKo: '사무엘하',
    testament: 'OT', chapters: 24, category: 'History', categoryKo: '역사서',
    author: 'Nathan, Gad', authorKo: '나단·갓', dateWritten: 'c. 930 BC',
    summary: 'King David’s reign over united Israel, the Davidic Covenant of an eternal kingdom, and the costly consequences of sin alongside God’s mercy.',
    summaryKo: '통일 이스라엘의 왕 다윗의 치세와 영원한 왕국 언약, 그리고 죄의 결과와 하나님의 긍휼을 기록합니다.',
  },
  {
    id: 11, slug: '1-kings', abbr: '1Kgs', abbrKo: '왕상', name: '1 Kings', nameKo: '열왕기상',
    testament: 'OT', chapters: 22, category: 'History', categoryKo: '역사서',
    author: 'Jeremiah (trad.)', authorKo: '예레미야 (전승)', dateWritten: 'c. 560 BC',
    summary: 'Solomon’s wisdom and Temple construction, the division into Israel and Judah, and Elijah’s bold stand against Baal worship.',
    summaryKo: '솔로몬의 지혜와 성전 건축, 남북 왕국의 분열, 그리고 갈멜산에서 바알과 맞선 엘리야의 사역을 기록합니다.',
  },
  {
    id: 12, slug: '2-kings', abbr: '2Kgs', abbrKo: '왕하', name: '2 Kings', nameKo: '열왕기하',
    testament: 'OT', chapters: 25, category: 'History', categoryKo: '역사서',
    author: 'Jeremiah (trad.)', authorKo: '예레미야 (전승)', dateWritten: 'c. 560 BC',
    summary: 'Elisha’s miracles, the fall of northern Israel to Assyria, godly reforms under Hezekiah and Josiah, and Judah’s exile to Babylon.',
    summaryKo: '엘리사의 사역, 북이스라엘의 멸망, 히스기야와 요시야의 개혁, 그리고 남유다의 바벨론 포로기를 기록합니다.',
  },
  {
    id: 13, slug: '1-chronicles', abbr: '1Chr', abbrKo: '대상', name: '1 Chronicles', nameKo: '역대상',
    testament: 'OT', chapters: 29, category: 'History', categoryKo: '역사서',
    author: 'Ezra (trad.)', authorKo: '에스라 (전승)', dateWritten: 'c. 450–425 BC',
    summary: 'Sacred genealogies from Adam to David and a priestly retelling of David’s devotion to worship and preparations for the Temple.',
    summaryKo: '아담부터 다윗까지의 족보와 함께 예배와 성전 건축을 준비한 다윗 왕의 신앙을 제사장적 시각으로 조명합니다.',
  },
  {
    id: 14, slug: '2-chronicles', abbr: '2Chr', abbrKo: '대하', name: '2 Chronicles', nameKo: '역대하',
    testament: 'OT', chapters: 36, category: 'History', categoryKo: '역사서',
    author: 'Ezra (trad.)', authorKo: '에스라 (전승)', dateWritten: 'c. 450–425 BC',
    summary: 'The dedication of Solomon’s Temple and the spiritual revivals and declines of Judah’s kings up to Cyrus’s decree of return.',
    summaryKo: '솔로몬 성전 봉헌과 유다 왕들의 영적 부흥과 쇠퇴, 그리고 고레스의 귀환 칙령까지를 기록합니다.',
  },
  {
    id: 15, slug: 'ezra', abbr: 'Ezra', abbrKo: '스', name: 'Ezra', nameKo: '에스라',
    testament: 'OT', chapters: 10, category: 'History', categoryKo: '역사서',
    author: 'Ezra', authorKo: '에스라', dateWritten: 'c. 440 BC',
    summary: 'The return of Jewish exiles from Babylon, rebuilding of the Second Temple, and Ezra’s renewal of Scripture-centered faithfulness.',
    summaryKo: '바벨론 포로 귀환과 제2성전 재건, 그리고 율법 말씀을 중심으로 공동체를 개혁한 에스라의 사역을 기록합니다.',
  },
  {
    id: 16, slug: 'nehemiah', abbr: 'Neh', abbrKo: '느', name: 'Nehemiah', nameKo: '느헤미야',
    testament: 'OT', chapters: 13, category: 'History', categoryKo: '역사서',
    author: 'Nehemiah', authorKo: '느헤미야', dateWritten: 'c. 430 BC',
    summary: 'Nehemiah’s prayerful leadership in rebuilding Jerusalem’s walls in fifty-two days and renewing covenant life in the restored city.',
    summaryKo: '기도와 헌신으로 52일 만에 예루살렘 성벽을 재건하고 언약 공동체를 새롭게 세운 느헤미야의 회고록입니다.',
  },
  {
    id: 17, slug: 'esther', abbr: 'Esth', abbrKo: '에', name: 'Esther', nameKo: '에스더',
    testament: 'OT', chapters: 10, category: 'History', categoryKo: '역사서',
    author: 'Mordecai (trad.)', authorKo: '모르드개 (전승)', dateWritten: 'c. 460 BC',
    summary: 'God’s unseen providence working through Queen Esther’s courage to rescue the Jewish people in Persia “for such a time as this.”',
    summaryKo: '바사 제국에서 유다 민족을 구원하시기 위해 “이때를 위함이 아닌지” 에스더를 통해 역사하신 하나님의 보이지 않는 섭리를 보여줍니다.',
  },
  // Old Testament — Poetry & Wisdom (18–22)
  {
    id: 18, slug: 'job', abbr: 'Job', abbrKo: '욥', name: 'Job', nameKo: '욥기',
    testament: 'OT', chapters: 42, category: 'Poetry', categoryKo: '시가서',
    author: 'Unknown', authorKo: '미상', dateWritten: 'Patriarchal era',
    summary: 'A profound poetic exploration of innocent suffering, divine sovereignty, and faithful endurance culminating in God’s voice from the whirlwind.',
    summaryKo: '의인의 고난과 하나님의 주권, 그리고 폭풍 가운데 말씀하시는 하나님 앞에서의 참된 믿음을 깊이 탐구하는 지혜시입니다.',
  },
  {
    id: 19, slug: 'psalms', abbr: 'Ps', abbrKo: '시', name: 'Psalms', nameKo: '시편',
    testament: 'OT', chapters: 150, category: 'Poetry', categoryKo: '시가서',
    author: 'David, Asaph, Sons of Korah & others', authorKo: '다윗·아삽·고라 자손 외', dateWritten: 'c. 1440–450 BC',
    summary: 'Israel’s inspired hymnal and prayerbook—150 songs of praise, lament, thanksgiving, wisdom, and messianic hope.',
    summaryKo: '찬양과 탄식, 감사와 회개, 지혜와 메시아 소망이 담긴 150편의 성경 찬송가이자 기도의 책입니다.',
  },
  {
    id: 20, slug: 'proverbs', abbr: 'Prov', abbrKo: '잠', name: 'Proverbs', nameKo: '잠언',
    testament: 'OT', chapters: 31, category: 'Poetry', categoryKo: '시가서',
    author: 'Solomon, Agur, Lemuel', authorKo: '솔로몬·아굴·르무엘', dateWritten: 'c. 950–700 BC',
    summary: 'Practical wisdom for daily life rooted in the fear of the Lord—guiding speech, work, integrity, and relationships.',
    summaryKo: '여호와를 경외함에서 비롯되는 참된 지혜로 언어, 일, 정직, 인간관계 등 일상의 삶을 인도하는 교훈서입니다.',
  },
  {
    id: 21, slug: 'ecclesiastes', abbr: 'Eccl', abbrKo: '전', name: 'Ecclesiastes', nameKo: '전도서',
    testament: 'OT', chapters: 12, category: 'Poetry', categoryKo: '시가서',
    author: 'Solomon (Qoheleth)', authorKo: '솔로몬 (전도자)', dateWritten: 'c. 935 BC',
    summary: 'A candid meditation on life “under the sun,” exposing the fleeting nature of earthly pursuits and concluding that meaning is found in fearing God.',
    summaryKo: '“해 아래” 모든 수고의 헛됨을 통찰하고, 하나님을 경외하며 그의 명령을 지키는 것이 사람의 본분임을 선포합니다.',
  },
  {
    id: 22, slug: 'song-of-solomon', abbr: 'Song', abbrKo: '아', name: 'Song of Solomon', nameKo: '아가',
    testament: 'OT', chapters: 8, category: 'Poetry', categoryKo: '시가서',
    author: 'Solomon', authorKo: '솔로몬', dateWritten: 'c. 965 BC',
    summary: 'Lyric poetry celebrating covenantal love and devotion in marriage, historically cherished also as an emblem of Christ’s love for His church.',
    summaryKo: '신랑과 신부의 순결한 사랑을 노래하며, 그리스도와 교회의 깊은 사랑의 상징으로도 애송되는 서정시입니다.',
  },
  // Old Testament — Major Prophets (23–27)
  {
    id: 23, slug: 'isaiah', abbr: 'Isa', abbrKo: '사', name: 'Isaiah', nameKo: '이사야',
    testament: 'OT', chapters: 66, category: 'Major Prophets', categoryKo: '대선지서',
    author: 'Isaiah', authorKo: '이사야', dateWritten: 'c. 740–680 BC',
    summary: 'Majestic prophecies of judgment, comfort, and the coming Suffering Servant and Prince of Peace who brings salvation to all nations.',
    summaryKo: '심판과 위로, 그리고 열방에 구원을 베푸실 고난받는 종과 평강의 왕 메시아를 장엄하게 예언한 복음적 선지서입니다.',
  },
  {
    id: 24, slug: 'jeremiah', abbr: 'Jer', abbrKo: '렘', name: 'Jeremiah', nameKo: '예레미야',
    testament: 'OT', chapters: 52, category: 'Major Prophets', categoryKo: '대선지서',
    author: 'Jeremiah', authorKo: '예레미야', dateWritten: 'c. 627–585 BC',
    summary: 'The weeping prophet’s urgent warnings to Judah before Babylon’s conquest, crowned by the promise of a New Covenant written on the heart.',
    summaryKo: '유다의 멸망 앞에서 눈물로 회개를 촉구하며, 마음에 새겨질 새 언약을 선포한 눈물의 선지자 예레미야의 기록입니다.',
  },
  {
    id: 25, slug: 'lamentations', abbr: 'Lam', abbrKo: '애', name: 'Lamentations', nameKo: '예레미야애가',
    testament: 'OT', chapters: 5, category: 'Major Prophets', categoryKo: '대선지서',
    author: 'Jeremiah', authorKo: '예레미야', dateWritten: 'c. 586 BC',
    summary: 'Five acrostic poems mourning the destruction of Jerusalem while clinging to God’s mercies that are “new every morning.”',
    summaryKo: '예루살렘의 멸망을 애통하는 다섯 편의 애가 가운데 “아침마다 새로운” 하나님의 성실하심을 붙드는 소망의 노래입니다.',
  },
  {
    id: 26, slug: 'ezekiel', abbr: 'Ezek', abbrKo: '겔', name: 'Ezekiel', nameKo: '에스겔',
    testament: 'OT', chapters: 48, category: 'Major Prophets', categoryKo: '대선지서',
    author: 'Ezekiel', authorKo: '에스겔', dateWritten: 'c. 593–571 BC',
    summary: 'Visions of God’s glory among the exiles, the valley of dry bones raised to life, and the promised renewal of heart, Spirit, and sanctuary.',
    summaryKo: '포로지 그발 강가에서 본 하나님의 영광, 마른 뼈 골짜기의 부활, 새 영과 새 성전의 회복을 선포합니다.',
  },
  {
    id: 27, slug: 'daniel', abbr: 'Dan', abbrKo: '단', name: 'Daniel', nameKo: '다니엘',
    testament: 'OT', chapters: 12, category: 'Major Prophets', categoryKo: '대선지서',
    author: 'Daniel', authorKo: '다니엘', dateWritten: 'c. 535 BC',
    summary: 'Courageous faithfulness in Babylon’s courts and apocalyptic visions revealing that God’s eternal kingdom outlasts every earthly empire.',
    summaryKo: '바벨론 제국 속에서도 뜻을 정해 지킨 신앙과 세상 나라들을 넘어 영원히 설 하나님 나라의 묵시를 기록합니다.',
  },
  // Old Testament — Minor Prophets (28–39)
  {
    id: 28, slug: 'hosea', abbr: 'Hos', abbrKo: '호', name: 'Hosea', nameKo: '호세아',
    testament: 'OT', chapters: 14, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Hosea', authorKo: '호세아', dateWritten: 'c. 755–715 BC',
    summary: 'A vivid portrait of God’s relentless, redeeming covenant love pursuing an unfaithful people.',
    summaryKo: '배신한 이스라엘을 끝까지 찾아 회복시키시는 하나님의 변함없는 언약적 사랑을 생생하게 증언합니다.',
  },
  {
    id: 29, slug: 'joel', abbr: 'Joel', abbrKo: '욜', name: 'Joel', nameKo: '요엘',
    testament: 'OT', chapters: 3, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Joel', authorKo: '요엘', dateWritten: 'c. 835 BC',
    summary: 'A locust plague becomes a call to rend the heart in repentance, leading to the promise of the outpouring of the Spirit on all flesh.',
    summaryKo: '메뚜기 재앙을 통해 마음을 찢는 회개를 촉구하며, 만민에게 부어주실 성령 강림을 예언합니다.',
  },
  {
    id: 30, slug: 'amos', abbr: 'Amos', abbrKo: '암', name: 'Amos', nameKo: '아모스',
    testament: 'OT', chapters: 9, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Amos', authorKo: '아모스', dateWritten: 'c. 760 BC',
    summary: 'A shepherd-prophet calls complacent Israel to let justice roll down like waters and righteousness like an ever-flowing stream.',
    summaryKo: '형식적 제사를 책망하며 정의를 물 같이, 공의를 마르지 않는 강 같이 흐르게 하라고 외친 선지서입니다.',
  },
  {
    id: 31, slug: 'obadiah', abbr: 'Obad', abbrKo: '옵', name: 'Obadiah', nameKo: '오바댜',
    testament: 'OT', chapters: 1, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Obadiah', authorKo: '오바댜', dateWritten: 'c. 586 BC',
    summary: 'The shortest Old Testament book, pronouncing judgment on proud Edom and declaring that the kingdom belongs to the Lord.',
    summaryKo: '구약에서 가장 짧은 책으로 교만한 에돔에 대한 심판과 여호와의 나라가 설 것을 선포합니다.',
  },
  {
    id: 32, slug: 'jonah', abbr: 'Jonah', abbrKo: '욘', name: 'Jonah', nameKo: '요나',
    testament: 'OT', chapters: 4, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Jonah', authorKo: '요나', dateWritten: 'c. 760 BC',
    summary: 'A reluctant prophet learns that God’s compassion extends even to Israel’s enemies in Nineveh when they repent.',
    summaryKo: '도망친 선지자 요나의 이야기를 통해 회개하는 이방 성읍 니느웨까지 품으시는 하나님의 넓은 긍휼을 보여줍니다.',
  },
  {
    id: 33, slug: 'micah', abbr: 'Mic', abbrKo: '미', name: 'Micah', nameKo: '미가',
    testament: 'OT', chapters: 7, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Micah', authorKo: '미가', dateWritten: 'c. 735–700 BC',
    summary: 'Foretells Messiah’s birth in Bethlehem and summarizes true devotion: to do justly, love mercy, and walk humbly with God.',
    summaryKo: '베들레헴에서 나실 메시아를 예언하고, 정의를 행하며 인자를 사랑하며 겸손히 하나님과 동행할 것을 가르칩니다.',
  },
  {
    id: 34, slug: 'nahum', abbr: 'Nah', abbrKo: '나', name: 'Nahum', nameKo: '나훔',
    testament: 'OT', chapters: 3, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Nahum', authorKo: '나훔', dateWritten: 'c. 660–612 BC',
    summary: 'Comforts oppressed Judah with the certainty that the Lord is a stronghold in the day of trouble and will overthrow cruel Nineveh.',
    summaryKo: '환난 날에 산성이 되시는 하나님께서 포학한 니느웨를 심판하시고 유다를 위로하실 것을 선포합니다.',
  },
  {
    id: 35, slug: 'habakkuk', abbr: 'Hab', abbrKo: '합', name: 'Habakkuk', nameKo: '하박국',
    testament: 'OT', chapters: 3, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Habakkuk', authorKo: '하박국', dateWritten: 'c. 607 BC',
    summary: 'From perplexed questioning to radiant trust: “The just shall live by his faith,” rejoicing in the Lord even when the fig tree does not blossom.',
    summaryKo: '고뇌의 질문에서 시작해 “의인은 그의 믿음으로 말미암아 살리라”는 응답과 비록 무화과나무가 무성하지 못해도 기뻐하는 찬양에 이릅니다.',
  },
  {
    id: 36, slug: 'zephaniah', abbr: 'Zeph', abbrKo: '습', name: 'Zephaniah', nameKo: '스바냐',
    testament: 'OT', chapters: 3, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Zephaniah', authorKo: '스바냐', dateWritten: 'c. 630 BC',
    summary: 'Warns of the coming Day of the Lord yet closes with the tender vision of God rejoicing over His redeemed people with singing.',
    summaryKo: '여호와의 날의 심판을 경고하면서도 구원받은 백성으로 말미암아 기쁨을 이기지 못하시는 하나님의 노래로 마무리합니다.',
  },
  {
    id: 37, slug: 'haggai', abbr: 'Hag', abbrKo: '학', name: 'Haggai', nameKo: '학개',
    testament: 'OT', chapters: 2, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Haggai', authorKo: '학개', dateWritten: '520 BC',
    summary: 'Urges returned exiles to put God’s house first, promising that the latter glory of the Temple will surpass the former.',
    summaryKo: '귀환 백성에게 하나님의 성전을 먼저 세울 것을 권면하며 나중 영광이 이전 영광보다 크리라고 약속합니다.',
  },
  {
    id: 38, slug: 'zechariah', abbr: 'Zech', abbrKo: '슥', name: 'Zechariah', nameKo: '스가랴',
    testament: 'OT', chapters: 14, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Zechariah', authorKo: '스가랴', dateWritten: '520–480 BC',
    summary: 'Rich night visions and messianic prophecies of the humble King riding on a donkey and a fountain opened for sin and cleansing.',
    summaryKo: '밤의 환상들과 더불어 나귀를 타고 오실 겸손한 왕과 죄를 씻는 샘을 예언하는 메시아 예언의 보고입니다.',
  },
  {
    id: 39, slug: 'malachi', abbr: 'Mal', abbrKo: '말', name: 'Malachi', nameKo: '말라기',
    testament: 'OT', chapters: 4, category: 'Minor Prophets', categoryKo: '소선지서',
    author: 'Malachi', authorKo: '말라기', dateWritten: 'c. 430 BC',
    summary: 'The final prophetic voice of the Old Testament calling Israel to wholehearted worship while foretelling the messenger who prepares the Lord’s way.',
    summaryKo: '구약의 마지막 선지서로 온전한 예배를 촉구하며 주의 길을 예비할 사자와 공의로운 해의 도래를 예고합니다.',
  },
  // New Testament — Gospels (40–43)
  {
    id: 40, slug: 'matthew', abbr: 'Matt', abbrKo: '마', name: 'Matthew', nameKo: '마태복음',
    testament: 'NT', chapters: 28, category: 'Gospels', categoryKo: '복음서',
    author: 'Matthew (Levi)', authorKo: '마태', dateWritten: 'c. AD 55–65',
    summary: 'Presents Jesus as the promised Messiah and King of the Kingdom of Heaven, featuring the Sermon on the Mount and the Great Commission.',
    summaryKo: '예수님을 구약 예언을 성취하신 메시아이자 천국의 왕으로 선포하며 산상수훈과 지상대명령을 담고 있습니다.',
  },
  {
    id: 41, slug: 'mark', abbr: 'Mark', abbrKo: '막', name: 'Mark', nameKo: '마가복음',
    testament: 'NT', chapters: 16, category: 'Gospels', categoryKo: '복음서',
    author: 'John Mark', authorKo: '마가', dateWritten: 'c. AD 55–65',
    summary: 'Fast-paced narrative portraying Jesus as the mighty Suffering Servant who came not to be served, but to give His life as a ransom for many.',
    summaryKo: '섬김을 받으려 함이 아니라 많은 사람의 대속물로 생명을 주러 오신 능력의 종 예수 그리스도를 생동감 있게 전합니다.',
  },
  {
    id: 42, slug: 'luke', abbr: 'Luke', abbrKo: '눅', name: 'Luke', nameKo: '누가복음',
    testament: 'NT', chapters: 24, category: 'Gospels', categoryKo: '복음서',
    author: 'Luke the Physician', authorKo: '의사 누가', dateWritten: 'c. AD 60–62',
    summary: 'An orderly historical account highlighting Jesus’ compassion for the poor, outsiders, and sinners—including the Prodigal Son and Good Samaritan.',
    summaryKo: '가난한 자와 소외된 자, 죄인을 찾으시는 인자하신 구주 예수님을 정교한 역사적 필치로 기록한 복음서입니다.',
  },
  {
    id: 43, slug: 'john', abbr: 'John', abbrKo: '요', name: 'John', nameKo: '요한복음',
    testament: 'NT', chapters: 21, category: 'Gospels', categoryKo: '복음서',
    author: 'John the Apostle', authorKo: '사도 요한', dateWritten: 'c. AD 85–90',
    summary: 'The theological Gospel revealing Jesus as the eternal Word (Logos) made flesh, through seven signs and seven “I AM” declarations so readers may believe and have life.',
    summaryKo: '태초부터 계신 말씀(로고스)이 육신이 되신 하나님의 아들 예수님을 일곱 표적과 “나는 ~이다” 선언으로 증언합니다.',
  },
  // New Testament — History (44)
  {
    id: 44, slug: 'acts', abbr: 'Acts', abbrKo: '행', name: 'Acts', nameKo: '사도행전',
    testament: 'NT', chapters: 28, category: 'Acts', categoryKo: '역사서(사도행전)',
    author: 'Luke the Physician', authorKo: '의사 누가', dateWritten: 'c. AD 62–64',
    summary: 'The Spirit-empowered birth and spread of the early Church from Jerusalem through Judea and Samaria to Rome through Peter and Paul.',
    summaryKo: '오순절 성령 강림으로 시작된 초대 교회가 베드로와 바울을 통해 예루살렘에서 땅 끝 로마까지 복음을 전한 역사입니다.',
  },
  // New Testament — Paul's Epistles (45–57)
  {
    id: 45, slug: 'romans', abbr: 'Rom', abbrKo: '롬', name: 'Romans', nameKo: '로마서',
    testament: 'NT', chapters: 16, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 57',
    summary: 'Paul’s masterwork on the gospel of righteousness by faith alone, life in the Spirit, God’s sovereign mercy, and transformed Christian living.',
    summaryKo: '오직 믿음으로 말미암는 의와 성령 안의 새 생명, 하나님의 구원 경륜과 산 제사의 삶을 체계적으로 밝힌 복음의 정수입니다.',
  },
  {
    id: 46, slug: '1-corinthians', abbr: '1Cor', abbrKo: '고전', name: '1 Corinthians', nameKo: '고린도전서',
    testament: 'NT', chapters: 16, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 55',
    summary: 'Pastoral wisdom addressing church unity, spiritual gifts, the supremacy of agape love (ch. 13), and the certainty of Christ’s resurrection (ch. 15).',
    summaryKo: '교회의 하나 됨과 성령의 은사, 사랑장(13장)과 부활장(15장)을 통해 그리스도 중심의 교회 공동체를 세우는 서신입니다.',
  },
  {
    id: 47, slug: '2-corinthians', abbr: '2Cor', abbrKo: '고후', name: '2 Corinthians', nameKo: '고린도후서',
    testament: 'NT', chapters: 13, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 55–56',
    summary: 'Paul’s deeply personal defense of gospel ministry, revealing that God’s power is perfected in human weakness and calling believers ambassadors of reconciliation.',
    summaryKo: '약한 데서 온전해지는 하나님의 능력과 화목하게 하는 직분을 감동적으로 고백하는 바울의 목회 서신입니다.',
  },
  {
    id: 48, slug: 'galatians', abbr: 'Gal', abbrKo: '갈', name: 'Galatians', nameKo: '갈라디아서',
    testament: 'NT', chapters: 6, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 49',
    summary: 'A passionate charter of Christian freedom declaring justification by faith in Christ apart from works of the law, bearing the fruit of the Spirit.',
    summaryKo: '율법의 행위가 아닌 오직 믿음으로 얻는 그리스도 안의 자유와 성령의 열매를 힘있게 선포하는 자유의 대헌장입니다.',
  },
  {
    id: 49, slug: 'ephesians', abbr: 'Eph', abbrKo: '엡', name: 'Ephesians', nameKo: '에베소서',
    testament: 'NT', chapters: 6, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 60–62',
    summary: 'Soaring exposition of salvation by grace through faith, the unity of Jew and Gentile in Christ’s Body, and standing firm in the full armor of God.',
    summaryKo: '은혜로 말미암은 구원과 그리스도의 몸 된 교회의 연합, 그리고 하나님의 전신 갑주를 입는 영적 삶을 선포합니다.',
  },
  {
    id: 50, slug: 'philippians', abbr: 'Phil', abbrKo: '빌', name: 'Philippians', nameKo: '빌립보서',
    testament: 'NT', chapters: 4, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 61–62',
    summary: 'Written from prison, overflowing with joy, humility modeled on Christ’s self-emptying hymn, and peace that surpasses all understanding.',
    summaryKo: '감옥에서 쓴 기쁨의 서신으로 그리스도의 겸손한 마음과 모든 지각에 뛰어난 하나님의 평강을 노래합니다.',
  },
  {
    id: 51, slug: 'colossians', abbr: 'Col', abbrKo: '골', name: 'Colossians', nameKo: '골로새서',
    testament: 'NT', chapters: 4, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 60–62',
    summary: 'Exalts the cosmic supremacy and complete sufficiency of Christ, in whom all the fullness of deity dwells bodily.',
    summaryKo: '만물의 창조주이자 교회의 머리 되시며 신성의 모든 충만이 거하시는 그리스도의 절대적 탁월함을 선포합니다.',
  },
  {
    id: 52, slug: '1-thessalonians', abbr: '1Thess', abbrKo: '살전', name: '1 Thessalonians', nameKo: '데살로니가전서',
    testament: 'NT', chapters: 5, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 51',
    summary: 'Encourages a young church enduring persecution to live holy lives in joyful anticipation of Christ’s return.',
    summaryKo: '환난 중에도 믿음을 지키는 성도들을 격려하며 주님의 재림을 소망 가운데 기다리는 거룩한 삶을 권면합니다.',
  },
  {
    id: 53, slug: '2-thessalonians', abbr: '2Thess', abbrKo: '살후', name: '2 Thessalonians', nameKo: '데살로니가후서',
    testament: 'NT', chapters: 3, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 51–52',
    summary: 'Clarifies teaching on the Day of the Lord and exhorts believers to steadfast perseverance and diligent daily work.',
    summaryKo: '주의 날에 관한 오해를 바로잡고 흔들리지 않는 인내와 성실한 일상을 당부하는 서신입니다.',
  },
  {
    id: 54, slug: '1-timothy', abbr: '1Tim', abbrKo: '딤전', name: '1 Timothy', nameKo: '디모데전서',
    testament: 'NT', chapters: 6, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 63–65',
    summary: 'Paul’s pastoral guidance to Timothy on sound doctrine, worship, church leadership qualifications, and godliness with contentment.',
    summaryKo: '바른 교훈을 지키고 교회 지도자를 세우며 자족하는 경건을 훈련하도록 디모데에게 전한 목회 지침서입니다.',
  },
  {
    id: 55, slug: '2-timothy', abbr: '2Tim', abbrKo: '딤후', name: '2 Timothy', nameKo: '디모데후서',
    testament: 'NT', chapters: 4, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 66–67',
    summary: 'Paul’s final testament urging Timothy to guard the gospel, endure suffering, and preach the God-breathed Scriptures.',
    summaryKo: '순교를 앞둔 바울이 복음을 지키고 하나님의 감동으로 된 성경을 전파하라고 당부한 마지막 유언적 서신입니다.',
  },
  {
    id: 56, slug: 'titus', abbr: 'Titus', abbrKo: '딛', name: 'Titus', nameKo: '디도서',
    testament: 'NT', chapters: 3, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 63–65',
    summary: 'Connects sound gospel grace directly to godly character and good works in the churches of Crete.',
    summaryKo: '그레데 교회에 바른 질서를 세우고 구원의 은혜가 선한 행실로 열매 맺어야 함을 가르칩니다.',
  },
  {
    id: 57, slug: 'philemon', abbr: 'Phlm', abbrKo: '몬', name: 'Philemon', nameKo: '빌레몬서',
    testament: 'NT', chapters: 1, category: "Paul's Epistles", categoryKo: '바울서신',
    author: 'Paul the Apostle', authorKo: '사도 바울', dateWritten: 'c. AD 60–62',
    summary: 'A brief, heartfelt appeal for Christian forgiveness and brotherhood, asking Philemon to welcome Onesimus back as a beloved brother.',
    summaryKo: '도망쳤던 종 오네시모를 사랑받는 형제로 용납해 달라고 호소하는 복음적 용서와 화해의 서신입니다.',
  },
  // New Testament — General Epistles (58–65)
  {
    id: 58, slug: 'hebrews', abbr: 'Heb', abbrKo: '히', name: 'Hebrews', nameKo: '히브리서',
    testament: 'NT', chapters: 13, category: 'General Epistles', categoryKo: '공동서신',
    author: 'Unknown (Apostolic circle)', authorKo: '미상 (사도 시대)', dateWritten: 'c. AD 64–68',
    summary: 'Demonstrates Christ’s supreme priesthood and better covenant over all Old Testament shadows, featuring the great Hall of Faith (ch. 11).',
    summaryKo: '구약의 모든 모형을 완성하신 대제사장 예수 그리스도의 우월함과 믿음의 선진들(11장)을 증언합니다.',
  },
  {
    id: 59, slug: 'james', abbr: 'Jas', abbrKo: '약', name: 'James', nameKo: '야고보서',
    testament: 'NT', chapters: 5, category: 'General Epistles', categoryKo: '공동서신',
    author: 'James, brother of Jesus', authorKo: '예수님의 동생 야고보', dateWritten: 'c. AD 45–49',
    summary: 'Practical New Testament wisdom teaching that living faith proves itself through perseverance in trials, tamed speech, mercy, and humble obedience.',
    summaryKo: '시험 중의 인내와 말의 절제, 행함이 있는 살아 있는 믿음을 강조하는 신약의 잠언입니다.',
  },
  {
    id: 60, slug: '1-peter', abbr: '1Pet', abbrKo: '벧전', name: '1 Peter', nameKo: '베드로전서',
    testament: 'NT', chapters: 5, category: 'General Epistles', categoryKo: '공동서신',
    author: 'Peter the Apostle', authorKo: '사도 베드로', dateWritten: 'c. AD 62–64',
    summary: 'Strengthens suffering believers with a living hope through Christ’s resurrection, reminding them they are a royal priesthood.',
    summaryKo: '고난받는 나그네 성도들에게 산 소망과 왕 같은 제사장의 정체성을 일깨워 위로하는 서신입니다.',
  },
  {
    id: 61, slug: '2-peter', abbr: '2Pet', abbrKo: '벧후', name: '2 Peter', nameKo: '베드로후서',
    testament: 'NT', chapters: 3, category: 'General Epistles', categoryKo: '공동서신',
    author: 'Peter the Apostle', authorKo: '사도 베드로', dateWritten: 'c. AD 65–67',
    summary: 'Calls believers to grow in grace and the knowledge of Christ, stand guard against false teachers, and await the new heavens and new earth.',
    summaryKo: '거짓 교사들을 경계하고 은혜와 지식 안에서 자라며 새 하늘과 새 땅을 바라보도록 권면합니다.',
  },
  {
    id: 62, slug: '1-john', abbr: '1John', abbrKo: '요일', name: '1 John', nameKo: '요한일서',
    testament: 'NT', chapters: 5, category: 'General Epistles', categoryKo: '공동서신',
    author: 'John the Apostle', authorKo: '사도 요한', dateWritten: 'c. AD 85–95',
    summary: 'Assures believers of eternal life through fellowship with the God who is Light and Love, evidenced by truth and love for one another.',
    summaryKo: '빛이시며 사랑이신 하나님과의 사귐, 서로 사랑함, 그리고 영생의 확신을 힘있게 증거합니다.',
  },
  {
    id: 63, slug: '2-john', abbr: '2John', abbrKo: '요이', name: '2 John', nameKo: '요한이서',
    testament: 'NT', chapters: 1, category: 'General Epistles', categoryKo: '공동서신',
    author: 'John the Apostle', authorKo: '사도 요한', dateWritten: 'c. AD 85–95',
    summary: 'Exhorts believers to walk together in truth and love while guarding the church against deceivers who deny Christ’s incarnation.',
    summaryKo: '진리와 사랑 안에서 행하며 그리스도의 성육신을 부인하는 미혹을 경계하라는 짧은 권면입니다.',
  },
  {
    id: 64, slug: '3-john', abbr: '3John', abbrKo: '요삼', name: '3 John', nameKo: '요한삼서',
    testament: 'NT', chapters: 1, category: 'General Epistles', categoryKo: '공동서신',
    author: 'John the Apostle', authorKo: '사도 요한', dateWritten: 'c. AD 85–95',
    summary: 'Commends Gaius for generous hospitality to traveling gospel workers and urges believers to imitate what is good.',
    summaryKo: '진리를 위해 수고하는 일꾼들을 신실하게 대접한 가이오를 칭찬하며 선한 것을 본받으라 권면합니다.',
  },
  {
    id: 65, slug: 'jude', abbr: 'Jude', abbrKo: '유', name: 'Jude', nameKo: '유다서',
    testament: 'NT', chapters: 1, category: 'General Epistles', categoryKo: '공동서신',
    author: 'Jude, brother of Jesus', authorKo: '예수님의 동생 유다', dateWritten: 'c. AD 65–80',
    summary: 'Urges believers to contend earnestly for the faith once delivered to the saints, closing with one of Scripture’s grandest doxologies.',
    summaryKo: '성도에게 단번에 주신 믿음의 도를 힘써 지키라 촉구하며 장엄한 송영으로 끝맺습니다.',
  },
  // New Testament — Prophecy (66)
  {
    id: 66, slug: 'revelation', abbr: 'Rev', abbrKo: '계', name: 'Revelation', nameKo: '요한계시록',
    testament: 'NT', chapters: 22, category: 'Prophecy', categoryKo: '예언서',
    author: 'John the Apostle', authorKo: '사도 요한', dateWritten: 'c. AD 95',
    summary: 'The unveiling of the risen Christ to the seven churches and the ultimate triumph of the Lamb, culminating in the New Jerusalem where God dwells with His people forever.',
    summaryKo: '부활하신 그리스도께서 일곱 교회와 온 역사 가운데 승리하시고 마침내 새 하늘과 새 땅, 새 예루살렘을 이루실 영광의 계시입니다.',
  },
];

export const BIBLE_BOOK_BY_ID: Record<number, BibleBook> = Object.fromEntries(
  BIBLE_BOOKS.map((b) => [b.id, b])
);

export const BIBLE_VERSION_BY_ID: Record<string, BibleVersionMeta> = Object.fromEntries(
  BIBLE_VERSIONS.map((v) => [v.id, v])
);

export function getBookById(bookId: number): BibleBook | undefined {
  return BIBLE_BOOK_BY_ID[bookId];
}

export function getBookBySlug(slug: string): BibleBook | undefined {
  const lower = slug.toLowerCase();
  return BIBLE_BOOKS.find((b) => b.slug === lower);
}

export function getVersionMeta(versionId: BibleVersionId | string): BibleVersionMeta | undefined {
  return BIBLE_VERSION_BY_ID[versionId];
}

export function formatReference(
  ref: Pick<VerseReference, 'bookId' | 'chapter' | 'verse' | 'endVerse'>,
  lang: UiLanguage = 'en',
  short = false
): string {
  const book = getBookById(ref.bookId);
  if (!book) return `${ref.bookId}:${ref.chapter}${ref.verse ? ':' + ref.verse : ''}`;
  const bookLabel = lang === 'ko' ? (short ? book.abbrKo : book.nameKo) : (short ? book.abbr : book.name);
  if (!ref.verse) {
    return lang === 'ko' ? `${bookLabel} ${ref.chapter}장` : `${bookLabel} ${ref.chapter}`;
  }
  const versePart = ref.endVerse && ref.endVerse > ref.verse ? `${ref.verse}-${ref.endVerse}` : `${ref.verse}`;
  return `${bookLabel} ${ref.chapter}:${versePart}`;
}

export function getPrevChapter(bookId: number, chapter: number): { bookId: number; chapter: number } | null {
  if (chapter > 1) return { bookId, chapter: chapter - 1 };
  const prevBook = getBookById(bookId - 1);
  if (!prevBook) return null;
  return { bookId: prevBook.id, chapter: prevBook.chapters };
}

export function getNextChapter(bookId: number, chapter: number): { bookId: number; chapter: number } | null {
  const curBook = getBookById(bookId);
  if (!curBook) return null;
  if (chapter < curBook.chapters) return { bookId, chapter: chapter + 1 };
  const nextBook = getBookById(bookId + 1);
  if (!nextBook) return null;
  return { bookId: nextBook.id, chapter: 1 };
}

// Common English & Korean book aliases for instant verse jumping
const EXTRA_ALIASES: Record<string, number> = {
  gn: 1, gen: 1, ex: 2, exo: 2, lv: 3, nm: 4, dt: 5, jsh: 6, jdg: 7, rt: 8,
  '1sm': 9, '1sa': 9, '2sm': 10, '2sa': 10, '1ki': 11, '1kg': 11, '2ki': 12, '2kg': 12,
  '1ch': 13, '2ch': 14, ezr: 15, ne: 16, est: 17, jb: 18, psa: 19, psalm: 19, psalms: 19,
  pr: 20, prv: 20, pro: 20, ec: 21, ecc: 21, sos: 22, sng: 22, is: 23, jr: 24,
  ez: 26, ezk: 26, dn: 27, ho: 28, jl: 29, am: 30, ob: 31, jon: 32, mi: 33,
  na: 34, hb: 35, zp: 36, hg: 37, zc: 38, ml: 39,
  mt: 40, mat: 40, mk: 41, mrk: 41, lk: 42, luk: 42, jn: 43, joh: 43, ac: 44, act: 44,
  rm: 45, ro: 45, '1co': 46, '2co': 47, ga: 48, ep: 49, php: 50, phl: 50,
  co: 51, '1th': 52, '2th': 53, '1ti': 54, '2ti': 55, ti: 56, phm: 57,
  he: 58, jm: 59, jam: 59, '1pe': 60, '1pt': 60, '2pe': 61, '2pt': 61,
  '1jn': 62, '1jo': 62, '2jn': 63, '2jo': 63, '3jn': 64, '3jo': 64, jd: 65, re: 66, rv: 66,
  // Korean shorthand
  창세: 1, 출애: 2, 레위: 3, 민수: 4, 신명: 5, 여호: 6, 사사: 7, 룻: 8,
  시편: 19, 잠언: 20, 전도: 21, 아가: 22, 이사야: 23, 예레미야: 24, 다니엘: 27,
  마태: 40, 마가: 41, 누가: 42, 요한: 43, 사도: 44, 로마: 45, 고전: 46, 고후: 47,
  갈라: 48, 에베: 49, 빌립: 50, 골로: 51, 히브: 58, 야고: 59, 계시: 66, 요계: 66,
};

export function findBookByQuery(query: string): BibleBook | undefined {
  const clean = query.trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ');
  if (!clean) return undefined;
  const compact = clean.replace(/\s+/g, '');

  if (EXTRA_ALIASES[compact]) {
    return BIBLE_BOOK_BY_ID[EXTRA_ALIASES[compact]];
  }

  // Exact match on name, abbr, nameKo, abbrKo
  for (const b of BIBLE_BOOKS) {
    if (
      b.name.toLowerCase() === clean ||
      b.abbr.toLowerCase() === clean ||
      b.abbr.toLowerCase() === compact ||
      b.name.toLowerCase().replace(/\s+/g, '') === compact ||
      b.nameKo === query.trim() ||
      b.abbrKo === query.trim()
    ) {
      return b;
    }
  }

  // Prefix match
  for (const b of BIBLE_BOOKS) {
    if (
      b.name.toLowerCase().startsWith(clean) ||
      b.name.toLowerCase().replace(/\s+/g, '').startsWith(compact) ||
      b.nameKo.startsWith(query.trim()) ||
      b.abbrKo.startsWith(query.trim())
    ) {
      return b;
    }
  }

  return undefined;
}

/**
 * Parses references like "John 3:16", "요 3:16", "Ps 23", "롬 8:28-30", "1 Cor 13:4", "창세기 1장 1절"
 */
export function parseVerseReference(input: string): VerseReference | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Match Korean format like "요한복음 3장 16절" or "창 1장"
  const koVerbose = trimmed.match(/^([가-힣0-9]+)\s*(\d+)\s*장(?:\s*(\d+)\s*절(?:\s*[-~]\s*(\d+)\s*절?)?)?$/);
  if (koVerbose) {
    const book = findBookByQuery(koVerbose[1]);
    if (!book) return null;
    const chapter = Math.min(Math.max(1, parseInt(koVerbose[2], 10)), book.chapters);
    const verse = koVerbose[3] ? parseInt(koVerbose[3], 10) : undefined;
    const endVerse = koVerbose[4] ? parseInt(koVerbose[4], 10) : undefined;
    return { bookId: book.id, chapter, verse, endVerse };
  }

  // Match general format: "<book> <chapter>[:<verse>[-<endVerse>]]"
  const match = trimmed.match(/^((?:[1-3]\s*)?[a-zA-Z가-힣.\s]+?)\s*(\d+)(?:[:.\s]+(\d+)(?:\s*[-~]\s*(\d+))?)?$/);
  if (!match) return null;

  const book = findBookByQuery(match[1]);
  if (!book) return null;
  const chapter = parseInt(match[2], 10);
  if (Number.isNaN(chapter) || chapter < 1 || chapter > book.chapters) return null;

  const verse = match[3] ? parseInt(match[3], 10) : undefined;
  const endVerse = match[4] ? parseInt(match[4], 10) : undefined;
  return { bookId: book.id, chapter, verse, endVerse };
}

export const BOOK_CATEGORIES = [
  { id: 'Pentateuch', name: 'Pentateuch', nameKo: '모세오경', testament: 'OT' as const },
  { id: 'History', name: 'History', nameKo: '역사서', testament: 'OT' as const },
  { id: 'Poetry', name: 'Poetry & Wisdom', nameKo: '시가서', testament: 'OT' as const },
  { id: 'Major Prophets', name: 'Major Prophets', nameKo: '대선지서', testament: 'OT' as const },
  { id: 'Minor Prophets', name: 'Minor Prophets', nameKo: '소선지서', testament: 'OT' as const },
  { id: 'Gospels', name: 'Gospels', nameKo: '복음서', testament: 'NT' as const },
  { id: 'Acts', name: 'Acts', nameKo: '역사서(사도행전)', testament: 'NT' as const },
  { id: "Paul's Epistles", name: "Paul's Epistles", nameKo: '바울서신', testament: 'NT' as const },
  { id: 'General Epistles', name: 'General Epistles', nameKo: '공동서신', testament: 'NT' as const },
  { id: 'Prophecy', name: 'Prophecy', nameKo: '예언서', testament: 'NT' as const },
];
