import type { UiLanguage } from '../../shared/types';

export const UI_DICTIONARY = {
  // Brand & Header
  'app.title': { en: 'Logos Study Bible', ko: '로고스 스터디 성경' },
  'app.subtitle': { en: 'Heritage Edition', ko: '헤리티지 에디션' },
  'search.placeholder': { en: 'Search Scripture, Strong’s, topics, or hymns... (Ctrl+K)', ko: '성경 구절, 스트롱 코드, 주제, 찬송가 검색... (Ctrl+K)' },
  'search.short': { en: 'Search...', ko: '검색...' },
  'search.button': { en: 'Search', ko: '검색' },
  'search.noResults': { en: 'No matching results found.', ko: '검색 결과가 없습니다.' },
  'search.resultsCount': { en: 'results', ko: '건의 결과' },

  // Navigation Rail
  'nav.reader': { en: 'Bible Reader', ko: '성경 읽기' },
  'nav.parallel': { en: 'Parallel Study', ko: '역본 대조' },
  'nav.topics': { en: 'Topics & Index', ko: '주제별 색인' },
  'nav.hymns': { en: 'Korean Hymns', ko: '찬송가' },
  'nav.maps': { en: 'Bible Maps', ko: '성경 지도' },
  'nav.notes': { en: 'Study Suite', ko: '개인 묵상 노트' },
  'nav.plans': { en: 'Reading Plans', ko: '성경 통독표' },
  'nav.settings': { en: 'Settings', ko: '설정' },

  // Themes & Language
  'theme.ivory': { en: 'Ivory', ko: '상아빛' },
  'theme.sepia': { en: 'Sepia', ko: '세피아' },
  'theme.dark': { en: 'Dark', ko: '다크' },
  'lang.en': { en: 'EN', ko: 'EN' },
  'lang.ko': { en: '한', ko: '한' },

  // Auth & Profile
  'auth.signIn': { en: 'Sign In', ko: '로그인' },
  'auth.signUp': { en: 'Create Account', ko: '회원가입' },
  'auth.signOut': { en: 'Sign Out', ko: '로그아웃' },
  'auth.guest': { en: 'Guest Mode', ko: '게스트 모드' },
  'auth.continueGuest': { en: 'Continue as Guest (Local Browser)', ko: '게스트로 계속하기 (브라우저 저장)' },
  'auth.username': { en: 'Username', ko: '아이디' },
  'auth.displayName': { en: 'Display Name', ko: '표시 이름' },
  'auth.password': { en: 'Password', ko: '비밀번호' },
  'auth.email': { en: 'Email (Optional)', ko: '이메일 (선택)' },
  'auth.welcome': { en: 'Local Study Account', ko: '로컬 스터디 계정' },
  'auth.subtitle': { en: 'Persist highlights, bookmarks, verse notes, sermons, and reading plans on disk.', ko: '하이라이트, 책갈피, 묵상 노트, 설교 노트 및 통독 기록을 안전하게 저장합니다.' },
  'auth.switchToSignUp': { en: 'New here? Create a local account', ko: '계정이 없으신가요? 새 계정 만들기' },
  'auth.switchToSignIn': { en: 'Already have an account? Sign in', ko: '이미 계정이 있으신가요? 로그인' },

  // Reader & Parallel
  'reader.books': { en: 'Books', ko: '성경 권별' },
  'reader.oldTestament': { en: 'Old Testament', ko: '구약성경' },
  'reader.newTestament': { en: 'New Testament', ko: '신약성경' },
  'reader.chapter': { en: 'Chapter', ko: '장' },
  'reader.verse': { en: 'Verse', ko: '절' },
  'reader.prevChapter': { en: 'Previous Chapter', ko: '이전 장' },
  'reader.nextChapter': { en: 'Next Chapter', ko: '다음 장' },
  'reader.version': { en: 'Version', ko: '역본' },
  'reader.source.live': { en: 'Live API', ko: '실시간 API' },
  'reader.source.cache': { en: 'Cached', ko: '캐시됨' },
  'reader.source.custom': { en: 'Custom Import', ko: '사용자 역본' },
  'reader.source.fallback': { en: 'Offline Study Edition', ko: '오프라인 스터디 본문' },
  'reader.studyDrawer': { en: 'Study Panel', ko: '스터디 패널' },
  'reader.addParallel': { en: 'Add Column', ko: '역본 추가' },
  'reader.enKoPreset': { en: 'EN / KO Parallel (영한 대조)', ko: '영한 대조 성경 (NKJV + 개역한글)' },
  'reader.multiEnPreset': { en: 'NKJV + KJV + ESV', ko: 'NKJV + KJV + ESV 비교' },
  'reader.copyVerse': { en: 'Copy Verse', ko: '구절 복사' },
  'reader.copied': { en: 'Copied!', ko: '복사됨!' },
  'reader.highlight': { en: 'Highlight', ko: '형광펜' },
  'reader.bookmark': { en: 'Bookmark', ko: '책갈피' },
  'reader.addNote': { en: 'Add Note', ko: '노트 작성' },
  'reader.wordStudy': { en: 'Word Study', ko: '원어 연구' },
  'reader.crossRefs': { en: 'Cross-Refs', ko: '관주' },
  'reader.commentary': { en: 'Commentary', ko: '주석' },
  'reader.chapterMap': { en: 'Chapter Map', ko: '본문 지도' },

  // Scholars & Study Tabs
  'study.commentary': { en: 'Commentaries', ko: '클래식 주석' },
  'study.crossRefs': { en: 'Cross-References', ko: '관주 (TSK)' },
  'study.wordStudy': { en: 'Strong’s Word Study', ko: '스트롱 원어 연구' },
  'study.myNotes': { en: 'My Notes', ko: '내 묵상 노트' },
  'study.selectScholar': { en: 'Scholar', ko: '주석가 선택' },
  'study.hebrew': { en: 'Hebrew (OT)', ko: '히브리어 (구약)' },
  'study.greek': { en: 'Greek (NT)', ko: '헬라어 (신약)' },
  'study.strongsLookup': { en: 'Search Strong’s (e.g. G3056, H7225, agape)', ko: '스트롱 번호 또는 원어 검색 (예: G3056, H7225)' },

  // Topics
  'topics.title': { en: 'Nave’s Topical Bible Index', ko: '네이브 주제별 성경 색인' },
  'topics.subtitle': { en: 'Explore Scripture by doctrine, character, promise, and Christian life.', ko: '교리, 인물, 약속, 신앙생활 등 주제별로 성경 구절을 탐구하세요.' },
  'topics.allCategories': { en: 'All Categories', ko: '전체 주제' },
  'topics.openInReader': { en: 'Open in Reader', ko: '본문에서 보기' },

  // Hymns
  'hymns.title': { en: 'Korean Hymn Book', ko: '새찬송가' },
  'hymns.subtitle': { en: 'Search lyrics, chords, notation, and play piano or organ accompaniment.', ko: '찬송가 가사, 코드, 악보 검색 및 피아노·오르간 멜로디 재생' },
  'hymns.searchPlaceholder': { en: 'Search by number, Korean/English title, or lyrics...', ko: '찬송가 번호, 한글/영문 제목, 가사로 검색...' },
  'hymns.play': { en: 'Play Melody', ko: '멜로디 재생' },
  'hymns.pause': { en: 'Pause', ko: '일시정지' },
  'hymns.stop': { en: 'Stop', ko: '정지' },
  'hymns.piano': { en: 'Piano', ko: '피아노' },
  'hymns.organ': { en: 'Pipe Organ', ko: '파이프 오르간' },
  'hymns.tempo': { en: 'Tempo', ko: '빠르기' },
  'hymns.transpose': { en: 'Key', ko: '조옮김' },
  'hymns.showChords': { en: 'Chords', ko: '코드 표시' },
  'hymns.showNotation': { en: 'Melody Staff', ko: '악보 보기' },
  'hymns.relatedScripture': { en: 'Related Scripture', ko: '관련 성경 말씀' },

  // Maps
  'maps.title': { en: 'Interactive Bible Atlas', ko: '성경 시대별 인터랙티브 지도' },
  'maps.subtitle': { en: 'Explore Old & New Testament lands, journeys, and historical sites.', ko: '구약과 신약의 주요 성지, 여정, 사건 장소를 탐험하세요.' },
  'maps.smartChapterMap': { en: 'Locations in This Chapter', ko: '이 장의 성경 지명' },
  'maps.openFullAtlas': { en: 'Open Full Atlas', ko: '전체 지도 열기' },
  'maps.routes': { en: 'Routes & Journeys', ko: '이동 경로' },
  'maps.keyEvents': { en: 'Key Biblical Events', ko: '주요 성경 사건' },
  'maps.jumpToVerse': { en: 'Read Passage', ko: '말씀 읽기' },

  // Personal Study Suite
  'notes.title': { en: 'Personal Study Suite', ko: '개인 성경 연구실' },
  'notes.highlights': { en: 'Highlights', ko: '하이라이트' },
  'notes.bookmarks': { en: 'Bookmarks', ko: '책갈피' },
  'notes.verseNotes': { en: 'Verse Notes', ko: '구절 묵상' },
  'notes.sermons': { en: 'Sermon Notes', ko: '설교 노트' },
  'notes.newSermon': { en: 'New Sermon Note', ko: '새 설교 노트' },
  'notes.save': { en: 'Save', ko: '저장' },
  'notes.delete': { en: 'Delete', ko: '삭제' },
  'notes.cancel': { en: 'Cancel', ko: '취소' },
  'notes.empty': { en: 'No saved items yet. Click any verse while reading to add highlights, bookmarks, or notes.', ko: '아직 저장된 항목이 없습니다. 성경을 읽으며 구절을 클릭해 하이라이트나 노트를 남겨보세요.' },

  // Reading Plans
  'plans.title': { en: 'Bible Reading Plans', ko: '성경 통독 계획' },
  'plans.subtitle': { en: 'Track your daily Scripture reading with structured plans.', ko: '체계적인 통독표로 매일 말씀 읽기를 기록하세요.' },
  'plans.startPlan': { en: 'Start Plan', ko: '통독 시작' },
  'plans.continuePlan': { en: 'Continue', ko: '계속하기' },
  'plans.completed': { en: 'Completed', ko: '완료' },
  'plans.daysCompleted': { en: 'days completed', ko: '일 완료' },
  'plans.markComplete': { en: 'Mark Day Complete', ko: '오늘 읽기 완료' },
  'plans.readPassage': { en: 'Read Now', ko: '본문 읽기' },

  // Settings Modal
  'settings.title': { en: 'Study Bible Settings', ko: '스터디 성경 설정' },
  'settings.appearance': { en: 'Appearance & Typography', ko: '화면 테마 및 글꼴' },
  'settings.theme': { en: 'Reading Theme', ko: '읽기 테마' },
  'settings.fontFamily': { en: 'Scripture Typeface', ko: '성경 본문 글꼴' },
  'settings.fontSize': { en: 'Font Size', ko: '글자 크기' },
  'settings.lineHeight': { en: 'Line Spacing', ko: '줄 간격' },
  'settings.display': { en: 'Reader Display Options', ko: '본문 표시 옵션' },
  'settings.redLetter': { en: 'Red-Letter Words of Christ', ko: '예수님 말씀 붉은 글씨' },
  'settings.verseNumbers': { en: 'Show Verse Numbers', ko: '절 번호 표시' },
  'settings.footnotes': { en: 'Show Study Footnotes', ko: '각주 표시' },
  'settings.crossRefsInline': { en: 'Inline Cross-Ref Indicators', ko: '본문 내 관주 표시' },
  'settings.strongsInline': { en: 'Show Strong’s Badges', ko: '스트롱 코드 배지 표시' },
  'settings.smartMap': { en: 'Smart Chapter Map Panel', ko: '장별 스마트 지도 패널' },
  'settings.apiAndImport': { en: 'Live API Keys & Custom Bible JSON', ko: '외부 API 키 및 사용자 역본 가져오기' },
  'settings.esvKey': { en: 'ESV API Key (Optional)', ko: 'ESV API 키 (선택)' },
  'settings.apiBibleKey': { en: 'API.Bible Key (Optional)', ko: 'API.Bible 키 (선택)' },
  'settings.importJson': { en: 'Import Custom Bible JSON', ko: '사용자 성경 JSON 가져오기' },
  'settings.importHelp': { en: 'Upload a JSON file with { id, name, language, verses: [{ bookId, chapter, verse, text }] } to add a local Bible translation.', ko: '{ id, name, language, verses: [{ bookId, chapter, verse, text }] } 형식의 JSON 파일을 업로드하여 로컬 역본을 추가할 수 있습니다.' },
  'settings.close': { en: 'Done', ko: '완료' },
} as const;

export type TranslationKey = keyof typeof UI_DICTIONARY;

export function t(key: TranslationKey, lang: UiLanguage): string {
  const entry = UI_DICTIONARY[key];
  if (!entry) return key;
  return entry[lang] ?? entry.en;
}

export function createTranslator(lang: UiLanguage) {
  return (key: TranslationKey): string => t(key, lang);
}
