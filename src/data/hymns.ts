import type { Hymn, HymnCategory, HymnNote, HymnVerse } from '../../shared/types';
import {
  HYMN_CATALOG_645,
  OFFICIAL_HYMN_CATEGORIES,
  getSubsectionForHymn,
} from './hymnCatalog645';
import { EXTRA_PUBLIC_DOMAIN_HYMNS } from './hymnsExtraPD';
import { generateLiturgicalAccompaniment } from '../lib/hymnAudio';

function n(pitch: string, beats: number, lyric?: string, chord?: string): HymnNote {
  const note: HymnNote = { pitch, beats };
  if (lyric !== undefined) note.lyric = lyric;
  if (chord !== undefined) note.chord = chord;
  return note;
}

export const HYMN_CATEGORIES: HymnCategory[] = OFFICIAL_HYMN_CATEGORIES;

const FULL_HYMNS: Hymn[] = [
  // 1. 찬송가 1장 — 만복의 근원 하나님 (Doxology / Old Hundredth)
  {
    number: 1,
    oldNumber: 1,
    titleKo: '만복의 근원 하나님',
    titleEn: 'Praise God, from Whom All Blessings Flow',
    categoryId: 'worship',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 94,
    year: 1674,
    composer: 'Louis Bourgeois',
    composerKo: '루이 부르주아',
    lyricist: 'Thomas Ken',
    lyricistKo: '토마스 켄',
    tuneName: 'OLD HUNDREDTH',
    scriptureRefs: [
      { bookId: 19, chapter: 100, verse: 1, labelEn: 'Psalm 100:1-5', labelKo: '시편 100:1-5' },
      { bookId: 45, chapter: 11, verse: 36, labelEn: 'Romans 11:36', labelKo: '로마서 11:36' },
      { bookId: 66, chapter: 4, verse: 11, labelEn: 'Revelation 4:11', labelKo: '요한계시록 4:11' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '만복의 근원 하나님 온 백성 찬송 드리고',
          '저 천사여 찬송하세 찬송 성부 성자 성령 아멘',
        ],
        linesEn: [
          'Praise God, from whom all blessings flow; praise Him, all creatures here below;',
          'Praise Him above, ye heav’nly host; praise Father, Son, and Holy Ghost. Amen.',
        ],
        chords: ['G | Em D G D', 'G Em C D G | C G'],
      },
    ],
    melody: [
      n('G4', 2, '만', 'G'), n('G4', 1, '복'), n('F#4', 1, '의', 'D'), n('E4', 1, '근', 'Em'), n('D4', 1, '원', 'Bm'),
      n('G4', 2, '하', 'G'), n('A4', 2, '나', 'D'), n('B4', 2, '님', 'G'),
      n('B4', 2, '온', 'G'), n('B4', 1, '백'), n('B4', 1, '성', 'Em'), n('A4', 1, '찬', 'D'), n('G4', 1, '송', 'G'),
      n('C5', 2, '드', 'C'), n('B4', 2, '리', 'G'), n('A4', 2, '고', 'D'),
      n('G4', 2, '저', 'G'), n('A4', 1, '천', 'D'), n('B4', 1, '사', 'G'), n('A4', 1, '여', 'D'), n('G4', 1, '찬', 'Em'),
      n('E4', 2, '송', 'C'), n('F#4', 2, '하', 'D'), n('G4', 2, '세', 'G'),
      n('D5', 2, '찬', 'G'), n('B4', 1, '송', 'Em'), n('G4', 1, '성', 'C'), n('A4', 1, '부', 'D'), n('C5', 1, '성', 'C'),
      n('B4', 2, '자', 'G'), n('A4', 2, '성', 'D'), n('G4', 4, '령', 'G'),
      n('C5', 2, '아', 'C'), n('B4', 2, '멘', 'G'),
    ],
    historyNote: 'Written by Bishop Thomas Ken as the closing stanza to his Morning and Evening Hymns (1674) and set to Louis Bourgeois’s 1551 Genevan Psalter melody for Psalm 100.',
    historyNoteKo: '토마스 켄 감독이 1674년 아침·저녁 찬송의 끝절로 지었으며, 루이 부르주아가 1551년 제네바 시편가(시편 100편)를 위해 작곡한 장엄한 선율에 실렸습니다.',
  },

  // 2. 찬송가 8장 — 거룩 거룩 거룩 (Holy, Holy, Holy / Nicaea)
  {
    number: 8,
    oldNumber: 9,
    titleKo: '거룩 거룩 거룩 전능하신 주님',
    titleEn: 'Holy, Holy, Holy! Lord God Almighty',
    categoryId: 'worship',
    keySignature: 'D Major',
    timeSignature: '4/4',
    tempo: 96,
    year: 1861,
    composer: 'John B. Dykes',
    composerKo: '존 B. 다이크스',
    lyricist: 'Reginald Heber',
    lyricistKo: '레지널드 히버',
    tuneName: 'NICAEA',
    scriptureRefs: [
      { bookId: 23, chapter: 6, verse: 3, labelEn: 'Isaiah 6:3', labelKo: '이사야 6:3' },
      { bookId: 66, chapter: 4, verse: 8, labelEn: 'Revelation 4:8', labelKo: '요한계시록 4:8' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '거룩 거룩 거룩 전능하신 주님 이른 아침 우리 주를 찬송합니다',
          '거룩 거룩 거룩 자비하신 주님 성삼위 일체 우리 주로다',
        ],
        linesEn: [
          'Holy, holy, holy! Lord God Almighty! Early in the morning our song shall rise to Thee;',
          'Holy, holy, holy! Merciful and mighty! God in three Persons, blessed Trinity!',
        ],
        chords: ['D Bm A D | G D A7', 'D Bm A D | G Em A7 D'],
      },
      {
        number: 2,
        linesKo: [
          '거룩 거룩 거룩 주의 보좌 앞에 모든 성도 금 면류관 벗어 드리네',
          '천군 천사 모두 주께 굴복하니 영원히 위에 계신 주로다',
        ],
        linesEn: [
          'Holy, holy, holy! All the saints adore Thee, casting down their golden crowns around the glassy sea;',
          'Cherubim and seraphim falling down before Thee, which wert, and art, and evermore shalt be.',
        ],
        chords: ['D Bm A D | G D A7', 'D Bm A D | G Em A7 D'],
      },
      {
        number: 3,
        linesKo: [
          '거룩 거룩 거룩 주의 빛난 영광 모든 죄인 눈 어두워 보지 못하네',
          '거룩하신 이가 주님밖에 뉘뇨 권능과 사랑 온전하셔라',
        ],
        linesEn: [
          'Holy, holy, holy! Though the darkness hide Thee, though the eye of sinful man Thy glory may not see,',
          'Only Thou art holy; there is none beside Thee, perfect in pow’r, in love, and purity.',
        ],
        chords: ['D Bm A D | G D A7', 'D Bm A D | G Em A7 D'],
      },
      {
        number: 4,
        linesKo: [
          '거룩 거룩 거룩 전능하신 주님 천지 만물 모두 주를 찬송합니다',
          '거룩 거룩 거룩 자비하신 주님 성삼위 일체 우리 주로다 아멘',
        ],
        linesEn: [
          'Holy, holy, holy! Lord God Almighty! All Thy works shall praise Thy name, in earth, and sky, and sea;',
          'Holy, holy, holy! Merciful and mighty! God in three Persons, blessed Trinity!',
        ],
        chords: ['D Bm A D | G D A7', 'D Bm A D | G Em A7 D'],
      },
    ],
    melody: [
      n('D4', 1, '거', 'D'), n('D4', 1, '룩'), n('F#4', 1, '거', 'Bm'), n('F#4', 1, '룩'),
      n('A4', 2, '거', 'A'), n('A4', 2, '룩', 'D'),
      n('B4', 1.5, '전', 'G'), n('B4', 0.5, '능'), n('B4', 1, '하'), n('B4', 1, '신'),
      n('A4', 2, '주', 'D'), n('F#4', 2, '님'),
      n('A4', 1, '이', 'A'), n('A4', 1, '른'), n('A4', 1, '아', 'D'), n('A4', 1, '침'),
      n('D5', 2, '우', 'Bm'), n('C#5', 1, '리', 'A'), n('A4', 1, '주'),
      n('E4', 1, '를', 'E7'), n('A4', 1, '찬'), n('B4', 1.5, '송', 'E7'), n('A4', 0.5, '합'),
      n('A4', 4, '니다', 'A'),
      n('D4', 1, '거', 'D'), n('D4', 1, '룩'), n('F#4', 1, '거', 'Bm'), n('F#4', 1, '룩'),
      n('A4', 2, '거', 'A'), n('A4', 2, '룩', 'D'),
      n('B4', 1.5, '자', 'G'), n('B4', 0.5, '비'), n('B4', 1, '하'), n('B4', 1, '신'),
      n('A4', 2, '주', 'D'), n('A4', 2, '님'),
      n('D5', 2, '성', 'D'), n('A4', 1, '삼', 'F#m'), n('A4', 1, '위'),
      n('B4', 2, '일', 'G'), n('F#4', 2, '체', 'D'),
      n('G4', 1, '우', 'Em'), n('E4', 1, '리'), n('E4', 1.5, '주', 'A7'), n('D4', 0.5, '로'),
      n('D4', 4, '다', 'D'),
    ],
    historyNote: 'Inspired by Revelation 4:8 for Trinity Sunday, John B. Dykes composed the tune NICAEA in 1861, naming it after the Council of Nicaea (AD 325).',
    historyNoteKo: '요한계시록 4장 8절의 천상 예배를 바탕으로 레지널드 히버가 삼위일체 주일을 위해 작사했고, 다이크스가 니케아 공의회(325년)를 기리며 작곡했습니다.',
  },

  // 3. 찬송가 21장 — 다 찬양하여라 (Praise to the Lord, the Almighty / Lobe den Herren)
  {
    number: 21,
    oldNumber: 21,
    titleKo: '다 찬양하여라',
    titleEn: 'Praise to the Lord, the Almighty',
    categoryId: 'worship',
    keySignature: 'G Major',
    timeSignature: '3/4',
    tempo: 108,
    year: 1680,
    composer: 'Stralsund Gesangbuch',
    composerKo: '슈트랄준트 찬송가집',
    lyricist: 'Joachim Neander',
    lyricistKo: '요아힘 네안더',
    tuneName: 'LOBE DEN HERREN',
    scriptureRefs: [
      { bookId: 19, chapter: 103, verse: 1, labelEn: 'Psalm 103:1-6', labelKo: '시편 103:1-6' },
      { bookId: 19, chapter: 150, verse: 6, labelEn: 'Psalm 150:6', labelKo: '시편 150:6' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '다 찬양하여라 전능왕 창조의 주께',
          '내 영아 주님은 너의 구원이시로다',
          '다 함께 나와 주 앞에 경배드리세',
          '주 이름 찬양하여라',
        ],
        linesEn: [
          'Praise to the Lord, the Almighty, the King of creation!',
          'O my soul, praise Him, for He is thy health and salvation!',
          'All ye who hear, now to His temple draw near;',
          'Praise Him in glad adoration.',
        ],
        chords: ['G D G', 'C G D G', 'G Em D', 'C D G'],
      },
      {
        number: 2,
        linesKo: [
          '다 찬양하여라 만물을 다스리는 주',
          '독수리 날개로 너를 늘 업어 주시네',
          '네 모든 소원 은혜로 이루어 주며',
          '널 항상 지켜 주시네',
        ],
        linesEn: [
          'Praise to the Lord, who o’er all things so wondrously reigneth,',
          'Shelters thee under His wings, yea, so gently sustaineth!',
          'Hast thou not seen how thy desires e’er have been',
          'Granted in what He ordaineth?',
        ],
        chords: ['G D G', 'C G D G', 'G Em D', 'C D G'],
      },
    ],
    melody: [
      n('G4', 1, '다', 'G'), n('G4', 1, '찬'), n('D5', 1, '양'),
      n('B4', 1.5, '하', 'G'), n('A4', 0.5, '여'), n('G4', 1, '라'),
      n('F#4', 1, '전', 'D'), n('E4', 1, '능'), n('D4', 1, '왕'),
      n('E4', 1, '창', 'C'), n('F#4', 1, '조'), n('G4', 1, '의'),
      n('A4', 2, '주', 'D'), n('G4', 1, '께', 'G'),
      n('G4', 1, '내', 'G'), n('G4', 1, '영'), n('D5', 1, '아'),
      n('B4', 1.5, '주', 'G'), n('A4', 0.5, '님'), n('G4', 1, '은'),
      n('F#4', 1, '너', 'D'), n('E4', 1, '의'), n('D4', 1, '구'),
      n('E4', 1, '원', 'C'), n('F#4', 1, '이'), n('G4', 1, '시'),
      n('A4', 2, '로', 'D'), n('G4', 1, '다', 'G'),
      n('D5', 1, '다', 'G'), n('D5', 1, '함'), n('D5', 1, '께'),
      n('E5', 3, '나', 'C'),
      n('B4', 1, '와', 'G'), n('C5', 1, '주'), n('D5', 1, '앞'),
      n('D5', 1.5, '에', 'G'), n('C5', 0.5, '경'), n('B4', 1, '배'),
      n('A4', 3, '드', 'D'),
      n('D4', 1, '주', 'G'), n('E4', 1, '이'), n('F#4', 1, '름'),
      n('G4', 1, '찬', 'C'), n('A4', 1, '양'), n('B4', 1, '하'),
      n('A4', 2, '여', 'D'), n('G4', 4, '라', 'G'),
    ],
    historyNote: 'Written by German Reformed pastor Joachim Neander in 1680, paraphrasing Psalms 103 and 150.',
    historyNoteKo: '독일 개혁교회 목사 요아힘 네안더가 시편 103편과 150편을 묵상하며 1680년에 지은 장엄한 찬양시입니다.',
  },

  // 4. 찬송가 28장 — 복의 근원 강림하사 (Come, Thou Fount / Nettleton)
  {
    number: 28,
    oldNumber: 28,
    titleKo: '복의 근원 강림하사',
    titleEn: 'Come, Thou Fount of Every Blessing',
    categoryId: 'worship',
    keySignature: 'D Major',
    timeSignature: '3/4',
    tempo: 92,
    year: 1758,
    composer: 'John Wyeth (Nettleton)',
    composerKo: '존 와이어스',
    lyricist: 'Robert Robinson',
    lyricistKo: '로버트 로빈슨',
    tuneName: 'NETTLETON',
    scriptureRefs: [
      { bookId: 9, chapter: 7, verse: 12, labelEn: '1 Samuel 7:12', labelKo: '사무엘상 7:12' },
      { bookId: 19, chapter: 119, verse: 176, labelEn: 'Psalm 119:176', labelKo: '시편 119:176' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '복의 근원 강림하사 찬송하게 하소서',
          '한량없이 자비하심 측량할 길 없도다',
          '천사들의 찬송가를 내게 가르치소서',
          '구속하신 그 사랑을 항상 찬송합니다',
        ],
        linesEn: [
          'Come, Thou Fount of every blessing, tune my heart to sing Thy grace;',
          'Streams of mercy, never ceasing, call for songs of loudest praise.',
          'Teach me some melodious sonnet, sung by flaming tongues above;',
          'Praise the mount! I’m fixed upon it, mount of Thy redeeming love.',
        ],
        chords: ['D A7 G D', 'D A7 G D', 'D G D A7', 'D A7 G D'],
      },
      {
        number: 2,
        linesKo: [
          '주의 크신 도움 받아 이때까지 왔으니',
          '이와 같이 천국에도 이르기를 바라네',
          '하나님의 품을 떠나 죄에 빠진 우리를',
          '예수 구원하시려고 보혈 흘려 주셨네',
        ],
        linesEn: [
          'Here I raise mine Ebenezer; hither by Thy help I’m come;',
          'And I hope, by Thy good pleasure, safely to arrive at home.',
          'Jesus sought me when a stranger, wand’ring from the fold of God;',
          'He, to rescue me from danger, interposed His precious blood.',
        ],
        chords: ['D A7 G D', 'D A7 G D', 'D G D A7', 'D A7 G D'],
      },
      {
        number: 3,
        linesKo: [
          '주의 귀한 은혜 받고 일생 빚진 자 되네',
          '주의 은혜 사슬 되사 나를 주께 매소서',
          '우리 맘은 연약하여 범죄하기 쉬우니',
          '하나님이 받으시고 천국 인을 치소서 아멘',
        ],
        linesEn: [
          'O to grace how great a debtor daily I’m constrained to be!',
          'Let Thy goodness, like a fetter, bind my wand’ring heart to Thee.',
          'Prone to wander, Lord, I feel it, prone to leave the God I love;',
          'Here’s my heart, O take and seal it, seal it for Thy courts above.',
        ],
        chords: ['D A7 G D', 'D A7 G D', 'D G D A7', 'D A7 G D'],
      },
    ],
    melody: [
      n('F#4', 0.5, '복', 'D'), n('E4', 0.5, '의'),
      n('D4', 1, '근', 'D'), n('D4', 1, '원'), n('F#4', 0.5, '강'), n('A4', 0.5, '림'),
      n('E4', 1, '하', 'A7'), n('E4', 1, '사'), n('F#4', 0.5, '찬'), n('A4', 0.5, '송'),
      n('B4', 1, '하', 'G'), n('A4', 1, '게', 'D'), n('F#4', 0.5, '하', 'A7'), n('E4', 0.5, '소'),
      n('D4', 2, '서', 'D'),
      n('F#4', 0.5, '한', 'D'), n('E4', 0.5, '량'),
      n('D4', 1, '없', 'D'), n('D4', 1, '이'), n('F#4', 0.5, '자'), n('A4', 0.5, '비'),
      n('E4', 1, '하', 'A7'), n('E4', 1, '심'), n('F#4', 0.5, '측'), n('A4', 0.5, '량'),
      n('B4', 1, '할', 'G'), n('A4', 1, '길', 'D'), n('F#4', 0.5, '없', 'A7'), n('E4', 0.5, '도'),
      n('D4', 2, '다', 'D'),
      n('A4', 0.5, '천', 'D'), n('B4', 0.5, '사'),
      n('D5', 1, '들', 'G'), n('B4', 1, '의'), n('A4', 0.5, '찬', 'D'), n('F#4', 0.5, '송'),
      n('A4', 1, '가', 'D'), n('F#4', 1, '를'), n('A4', 0.5, '내'), n('B4', 0.5, '게'),
      n('D5', 1, '가', 'G'), n('B4', 1, '르'), n('A4', 0.5, '치', 'D'), n('F#4', 0.5, '소'),
      n('E4', 2, '서', 'A7'),
      n('F#4', 0.5, '구', 'D'), n('E4', 0.5, '속'),
      n('D4', 1, '하', 'D'), n('D4', 1, '신'), n('F#4', 0.5, '그'), n('A4', 0.5, '사'),
      n('E4', 1, '랑', 'A7'), n('E4', 1, '을'), n('F#4', 0.5, '항'), n('A4', 0.5, '상'),
      n('B4', 1, '찬', 'G'), n('A4', 1, '송', 'D'), n('F#4', 0.5, '합', 'A7'), n('E4', 0.5, '니'),
      n('D4', 3, '다', 'D'),
    ],
    historyNote: 'Converted under George Whitefield’s preaching, 22-year-old Robert Robinson wrote this confession of grace referencing Samuel’s stone of help, Ebenezer (1 Sam. 7:12).',
    historyNoteKo: '조지 휫필드의 설교를 듣고 회심한 22세의 로버트 로빈슨이 사무엘상 7장 12절의 “에벤에셀(도움의 돌)”을 묵상하며 지은 찬송입니다.',
  },

  // 5. 찬송가 31장 — 찬양하라 복되신 구세주 예수 (Praise Him! Praise Him!)
  {
    number: 31,
    oldNumber: 46,
    titleKo: '찬양하라 복되신 구세주 예수',
    titleEn: 'Praise Him! Praise Him!',
    categoryId: 'worship',
    keySignature: 'G Major',
    timeSignature: '6/8',
    tempo: 112,
    year: 1869,
    composer: 'Chester G. Allen',
    composerKo: '체스터 G. 앨런',
    lyricist: 'Fanny J. Crosby',
    lyricistKo: '패니 J. 크로스비',
    tuneName: 'JOYFUL SONG',
    scriptureRefs: [
      { bookId: 19, chapter: 96, verse: 2, labelEn: 'Psalm 96:2-4', labelKo: '시편 96:2-4' },
      { bookId: 43, chapter: 10, verse: 11, labelEn: 'John 10:11', labelKo: '요한복음 10:11' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '찬양하라 복되신 구세주 예수 백성들아 사랑을 전하세',
          '경배하라 하늘의 천군과 천사 주님 앞에 영광을 돌리세',
          '목자같이 우리를 지키시고 종일 품에 늘 안아 주시니',
        ],
        linesEn: [
          'Praise Him! praise Him! Jesus, our blessed Redeemer! Sing, O Earth, His wonderful love proclaim!',
          'Hail Him! hail Him! highest archangels in glory; strength and honor give to His holy name!',
          'Like a shepherd, Jesus will guard His children, in His arms He carries them all day long:',
        ],
        chords: ['G | C G | D7 G', 'G | C G | D7 G', 'D7 G | C D7'],
      },
      {
        number: 2,
        linesKo: [
          '찬양하라 복되신 구세주 예수 우리 죄를 대신해 죽었네',
          '구원 반석 영원한 소망이시니 십자가의 주님을 찬양해',
          '슬픔 당해 우리를 구하셨네 한량없는 그 크신 사랑은',
        ],
        linesEn: [
          'Praise Him! praise Him! Jesus, our blessed Redeemer! For our sins He suffered, and bled, and died;',
          'He our Rock, our hope of eternal salvation, hail Him! hail Him! Jesus the Crucified.',
          'Sound His praises! Jesus who bore our sorrows, love unbounded, wonderful, deep and strong:',
        ],
        chords: ['G | C G | D7 G', 'G | C G | D7 G', 'D7 G | C D7'],
      },
    ],
    chorus: {
      linesKo: ['찬양하라 그 크신 은혜를 찬양하라 즐거운 노래로'],
      linesEn: ['Praise Him! praise Him! tell of His excellent greatness; praise Him! praise Him! ever in joyful song!'],
      chords: ['G C | G D7 G'],
    },
    melody: [
      n('B4', 1.5, '찬', 'G'), n('A4', 0.5, '양'), n('G4', 1, '하'),
      n('D4', 1.5, '라', 'G'), n('E4', 0.5, '복'), n('G4', 1, '되'),
      n('C5', 1.5, '신', 'C'), n('B4', 0.5, '구'), n('A4', 1, '세'),
      n('G4', 2, '주', 'G'), n('D4', 1, '예'),
      n('B4', 1.5, '수', 'G'), n('A4', 0.5, '백'), n('G4', 1, '성'),
      n('A4', 1.5, '들', 'D7'), n('B4', 0.5, '아'), n('A4', 1, '사'),
      n('G4', 3, '랑', 'G'),
      n('D5', 1.5, '찬', 'G'), n('C5', 0.5, '양'), n('B4', 1, '하'),
      n('C5', 1.5, '라', 'C'), n('B4', 0.5, '그'), n('A4', 1, '크'),
      n('B4', 1.5, '신', 'G'), n('A4', 0.5, '은'), n('G4', 1, '혜'),
      n('A4', 3, '를', 'D7'),
      n('D5', 1.5, '찬', 'G'), n('C5', 0.5, '양'), n('B4', 1, '하'),
      n('C5', 1.5, '라', 'C'), n('A4', 0.5, '즐'), n('F#4', 1, '거'),
      n('G4', 1.5, '운', 'G'), n('A4', 0.5, '노', 'D7'), n('B4', 1, '래'),
      n('G4', 3, '로', 'G'),
    ],
    historyNote: 'Fanny Crosby’s exuberant 1869 hymn of adoration celebrates Christ as Redeemer, Shepherd, and coming King.',
    historyNoteKo: '시각장애 찬송 시인 패니 크로스비가 1869년에 지은 밝고 경쾌한 찬양으로, 목자요 구속주 되신 예수님을 노래합니다.',
  },

  // 6. 찬송가 64장 — 기뻐하며 경배하세 (Joyful, Joyful, We Adore Thee / Hymn to Joy)
  {
    number: 64,
    oldNumber: 13,
    titleKo: '기뻐하며 경배하세',
    titleEn: 'Joyful, Joyful, We Adore Thee',
    categoryId: 'worship',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 108,
    year: 1907,
    composer: 'Ludwig van Beethoven',
    composerKo: '루트비히 판 베토벤',
    lyricist: 'Henry van Dyke',
    lyricistKo: '헨리 반 다이크',
    tuneName: 'HYMN TO JOY',
    scriptureRefs: [
      { bookId: 19, chapter: 100, verse: 2, labelEn: 'Psalm 100:2', labelKo: '시편 100:2' },
      { bookId: 50, chapter: 4, verse: 4, labelEn: 'Philippians 4:4', labelKo: '빌립보서 4:4' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '기뻐하며 경배하세 영광의 주 하나님',
          '주 앞에서 우리 마음 피어나는 꽃 같아',
          '죄와 슬픔 사라지고 의심 구름 걷히니',
          '변함없는 기쁨의 주 밝은 빛을 주시네',
        ],
        linesEn: [
          'Joyful, joyful, we adore Thee, God of glory, Lord of love;',
          'Hearts unfold like flow’rs before Thee, op’ning to the sun above.',
          'Melt the clouds of sin and sadness, drive the dark of doubt away;',
          'Giver of immortal gladness, fill us with the light of day!',
        ],
        chords: ['G D | G D7', 'G D | G D7 G', 'D G | D G D', 'G D | G D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '땅과 하늘 만물들이 주의 솜씨 빛내고',
          '별과 천사 노래 소리 끊임없이 드높아',
          '물과 숲과 산과 골짝 들판이나 바다나',
          '모든 만물 주를 향해 기뻐 찬양하여라',
        ],
        linesEn: [
          'All Thy works with joy surround Thee, earth and heav’n reflect Thy rays,',
          'Stars and angels sing around Thee, center of unbroken praise.',
          'Field and forest, vale and mountain, flow’ry meadow, flashing sea,',
          'Chanting bird and flowing fountain call us to rejoice in Thee.',
        ],
        chords: ['G D | G D7', 'G D | G D7 G', 'D G | D G D', 'G D | G D7 G'],
      },
      {
        number: 3,
        linesKo: [
          '우리 주는 사랑이요 복의 근원 되시니',
          '삶이 기쁜 샘이 되어 바다처럼 넘치네',
          '아버지의 사랑 안에 우리 모두 형제니',
          '서로 서로 사랑하게 도와 주시옵소서 아멘',
        ],
        linesEn: [
          'Thou art giving and forgiving, ever blessing, ever blest,',
          'Wellspring of the joy of living, ocean depth of happy rest!',
          'Thou our Father, Christ our Brother, all who live in love are Thine;',
          'Teach us how to love each other, lift us to the joy divine.',
        ],
        chords: ['G D | G D7', 'G D | G D7 G', 'D G | D G D', 'G D | G D7 G'],
      },
    ],
    melody: [
      n('B4', 1, '기', 'G'), n('B4', 1, '뻐'), n('C5', 1, '하'), n('D5', 1, '며'),
      n('D5', 1, '경', 'D'), n('C5', 1, '배'), n('B4', 1, '하', 'G'), n('A4', 1, '세', 'D'),
      n('G4', 1, '영', 'G'), n('G4', 1, '광'), n('A4', 1, '의', 'D'), n('B4', 1, '주', 'G'),
      n('B4', 1.5, '하', 'G'), n('A4', 0.5, '나', 'D'), n('A4', 2, '님', 'D'),
      n('B4', 1, '주', 'G'), n('B4', 1, '앞'), n('C5', 1, '에'), n('D5', 1, '서'),
      n('D5', 1, '우', 'D'), n('C5', 1, '리'), n('B4', 1, '마', 'G'), n('A4', 1, '음', 'D'),
      n('G4', 1, '피', 'G'), n('G4', 1, '어'), n('A4', 1, '나', 'C'), n('B4', 1, '는', 'G'),
      n('A4', 1.5, '꽃', 'D7'), n('G4', 0.5, '같', 'G'), n('G4', 2, '아', 'G'),
      n('A4', 1, '죄', 'D'), n('A4', 1, '와'), n('B4', 1, '슬', 'G'), n('G4', 1, '픔'),
      n('A4', 1, '사', 'D'), n('B4', 0.5, '라'), n('C5', 0.5, '지'), n('B4', 1, '고', 'G'), n('G4', 1, '의'),
      n('A4', 1, '심', 'D'), n('B4', 0.5, '구'), n('C5', 0.5, '름'), n('B4', 1, '걷', 'G'), n('A4', 1, '히', 'A7'),
      n('G4', 1, '니', 'D'), n('A4', 1, '변'), n('D4', 2, '함', 'D7'),
      n('B4', 1, '없', 'G'), n('B4', 1, '는'), n('C5', 1, '기'), n('D5', 1, '쁨'),
      n('D5', 1, '의', 'D'), n('C5', 1, '주'), n('B4', 1, '밝', 'G'), n('A4', 1, '은', 'D'),
      n('G4', 1, '빛', 'G'), n('G4', 1, '을'), n('A4', 1, '주', 'C'), n('B4', 1, '시', 'G'),
      n('A4', 1.5, '네', 'D7'), n('G4', 0.5, '아', 'G'), n('G4', 2, '멘', 'G'),
    ],
    historyNote: 'Henry van Dyke penned these lyrics in 1907 while gazing at the Berkshire Mountains, specifying they must be sung to Beethoven’s Ninth Symphony "Ode to Joy" (1824).',
    historyNoteKo: '헨리 반 다이크가 1907년 매사추세츠 버크셔 산맥의 아침 풍경을 바라보며 베토벤 교향곡 9번 “환희의 송가”에 맞추어 지은 찬송입니다.',
  },

  // 7. 찬송가 67장 — 영광의 왕께 다 경배하며 (O Worship the King / Lyons)
  {
    number: 67,
    oldNumber: 31,
    titleKo: '영광의 왕께 다 경배하며',
    titleEn: 'O Worship the King',
    categoryId: 'worship',
    keySignature: 'G Major',
    timeSignature: '3/4',
    tempo: 104,
    year: 1833,
    composer: 'Johann Michael Haydn',
    composerKo: '요한 미하엘 하이든',
    lyricist: 'Robert Grant',
    lyricistKo: '로버트 그랜트',
    tuneName: 'LYONS',
    scriptureRefs: [
      { bookId: 19, chapter: 104, verse: 1, labelEn: 'Psalm 104:1-4', labelKo: '시편 104:1-4' },
      { bookId: 54, chapter: 1, verse: 17, labelEn: '1 Timothy 1:17', labelKo: '디모데전서 1:17' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '영광의 왕께 다 경배하며 그 크신 사랑 늘 찬송하라',
          '예부터 영원히 방패시요 그 영광의 빛이 찬란도 하다',
        ],
        linesEn: [
          'O worship the King, all-glorious above, O gratefully sing His pow’r and His love;',
          'Our Shield and Defender, the Ancient of Days, pavilioned in splendor, and girded with praise.',
        ],
        chords: ['G D7 G | C G D', 'D7 G Em | C D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '주의 큰 권능과 은혜를 찬양 빛으로 옷 입고 궁창을 펴사',
          '폭풍과 구름을 수레 삼고 저 날개 바람을 타고 다니네',
        ],
        linesEn: [
          'O tell of His might, O sing of His grace, whose robe is the light, whose canopy space.',
          'His chariots of wrath the deep thunderclouds form, and dark is His path on the wings of the storm.',
        ],
        chords: ['G D7 G | C G D', 'D7 G Em | C D7 G'],
      },
    ],
    melody: [
      n('D4', 1, '영', 'G'), n('G4', 1, '광'), n('G4', 1, '의'),
      n('A4', 2, '왕', 'D7'), n('B4', 1, '께', 'G'),
      n('C5', 1, '다', 'C'), n('B4', 1, '경', 'G'), n('A4', 1, '배'),
      n('B4', 2, '하', 'G'), n('G4', 1, '며'),
      n('B4', 1, '그', 'G'), n('C5', 1, '크', 'C'), n('D5', 1, '신'),
      n('B4', 2, '사', 'G'), n('G4', 1, '랑'),
      n('A4', 1, '늘', 'D'), n('F#4', 1, '찬'), n('E4', 1, '송'),
      n('D4', 3, '하', 'D'),
      n('D4', 1, '예', 'D7'), n('A4', 1, '부'), n('A4', 1, '터'),
      n('B4', 2, '영', 'G'), n('G4', 1, '원'),
      n('C5', 1, '히', 'C'), n('B4', 1, '방', 'G'), n('A4', 1, '패'),
      n('B4', 2, '시', 'G'), n('D5', 1, '요'),
      n('E5', 1, '그', 'C'), n('D5', 1, '영', 'G'), n('C5', 1, '광'),
      n('B4', 1, '의', 'G'), n('A4', 1, '빛', 'D7'), n('G4', 1, '이'),
      n('A4', 2, '찬', 'D7'), n('G4', 3, '란', 'G'),
    ],
    historyNote: 'A majestic paraphrase of Psalm 104 by Sir Robert Grant (1833), paired with the exuberant tune LYONS.',
    historyNoteKo: '로버트 그랜트가 시편 104편을 바탕으로 1833년에 지었으며, 하이든의 웅장한 선율에 실려 널리 애창됩니다.',
  },

  // 8. 찬송가 79장 — 주 하나님 지으신 모든 세계 (How Great Thou Art)
  {
    number: 79,
    oldNumber: 40,
    titleKo: '주 하나님 지으신 모든 세계',
    titleEn: 'How Great Thou Art',
    categoryId: 'worship',
    keySignature: 'Bb Major',
    timeSignature: '4/4',
    tempo: 88,
    year: 1885,
    composer: 'Swedish Folk Melody',
    composerKo: '스웨덴 민요',
    lyricist: 'Carl G. Boberg / Stuart K. Hine',
    lyricistKo: '칼 보베르그',
    tuneName: 'O STORE GUD',
    scriptureRefs: [
      { bookId: 19, chapter: 19, verse: 1, labelEn: 'Psalm 19:1', labelKo: '시편 19:1' },
      { bookId: 19, chapter: 145, verse: 3, labelEn: 'Psalm 145:3', labelKo: '시편 145:3' },
      { bookId: 45, chapter: 5, verse: 8, labelEn: 'Romans 5:8', labelKo: '로마서 5:8' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '주 하나님 지으신 모든 세계 내 마음 속에 그리어 볼 때',
          '하늘의 별 울려 퍼지는 뇌성 주님의 권능 우주에 찼네',
        ],
        linesEn: [
          'O Lord my God, when I in awesome wonder consider all the worlds Thy hands have made,',
          'I see the stars, I hear the rolling thunder, Thy pow’r throughout the universe displayed.',
        ],
        chords: ['Bb | Eb | Bb F7 Bb', 'Bb | Eb | Bb F7 Bb'],
      },
      {
        number: 2,
        linesKo: [
          '숲속이나 험한 산골짝에서 지저귀는 저 새소리들과',
          '고요하게 흐르는 시냇물은 주님의 솜씨 노래하도다',
        ],
        linesEn: [
          'When through the woods and forest glades I wander and hear the birds sing sweetly in the trees,',
          'When I look down from lofty mountain grandeur and hear the brook and feel the gentle breeze.',
        ],
        chords: ['Bb | Eb | Bb F7 Bb', 'Bb | Eb | Bb F7 Bb'],
      },
      {
        number: 3,
        linesKo: [
          '주 하나님 독생자 아낌없이 우리를 위해 보내 주셨네',
          '십자가에 피 흘려 죽으신 주 내 모든 죄를 사해 주셨네',
        ],
        linesEn: [
          'And when I think that God, His Son not sparing, sent Him to die, I scarce can take it in,',
          'That on the cross, my burden gladly bearing, He bled and died to take away my sin.',
        ],
        chords: ['Bb | Eb | Bb F7 Bb', 'Bb | Eb | Bb F7 Bb'],
      },
      {
        number: 4,
        linesKo: [
          '내 주 예수 세상에 다시 올 때 저 천국으로 날 인도하리',
          '나 겸손히 엎드려 경배하며 영원히 주를 찬양하리라',
        ],
        linesEn: [
          'When Christ shall come with shout of acclamation and take me home, what joy shall fill my heart!',
          'Then I shall bow in humble adoration and there proclaim, “My God, how great Thou art!”',
        ],
        chords: ['Bb | Eb | Bb F7 Bb', 'Bb | Eb | Bb F7 Bb'],
      },
    ],
    chorus: {
      linesKo: [
        '주님의 높고 위대하심을 내 영혼이 찬양하네',
        '주님의 높고 위대하심을 내 영혼이 찬양하네',
      ],
      linesEn: [
        'Then sings my soul, my Savior God, to Thee: How great Thou art, how great Thou art!',
        'Then sings my soul, my Savior God, to Thee: How great Thou art, how great Thou art!',
      ],
      chords: ['Bb Eb | Bb F7', 'Bb Eb | Cm F7 Bb'],
    },
    melody: [
      n('F4', 0.5, '주', 'Bb'), n('F4', 0.5, '하'), n('F4', 0.5, '나'),
      n('D4', 1.5, '님', 'Bb'), n('F4', 0.5, '지'), n('F4', 0.5, '으'), n('F4', 0.5, '신'),
      n('G4', 1.5, '모', 'Eb'), n('Eb4', 0.5, '든'), n('G4', 0.5, '세'), n('G4', 0.5, '계'),
      n('F4', 1.5, '내', 'Bb'), n('D4', 0.5, '마'), n('F4', 0.5, '음'), n('F4', 0.5, '속'),
      n('Eb4', 1.5, '에', 'F7'), n('C4', 0.5, '그'), n('Eb4', 0.5, '리'), n('Eb4', 0.5, '어'),
      n('D4', 2, '볼때', 'Bb'),
      // Chorus: Then sings my soul
      n('F4', 0.5, '주', 'Bb'), n('F4', 0.5, '님'), n('Bb4', 0.5, '의'),
      n('D5', 1.5, '높', 'Bb'), n('C5', 0.5, '고'), n('Bb4', 0.5, '위'), n('A4', 0.5, '대'),
      n('Bb4', 1, '하', 'Eb'), n('G4', 1, '심'), n('F4', 2, '을', 'Bb'),
      n('Bb4', 1, '내', 'Bb'), n('Bb4', 1, '영'), n('A4', 2, '혼', 'F7'),
      n('C4', 0.5, '이', 'F7'), n('Eb4', 0.5, '찬'), n('G4', 0.5, '양'), n('F4', 2.5, '하네', 'Bb'),
      n('F4', 0.5, '주', 'Bb'), n('F4', 0.5, '님'), n('Bb4', 0.5, '의'),
      n('D5', 1.5, '높', 'Bb'), n('C5', 0.5, '고'), n('Bb4', 0.5, '위'), n('A4', 0.5, '대'),
      n('Bb4', 1, '하', 'Eb'), n('G4', 1, '심'), n('Eb5', 2, '을', 'Eb'),
      n('D5', 1.5, '내', 'Bb'), n('C5', 0.5, '영'), n('Bb4', 1, '혼', 'F7'), n('A4', 1, '이'),
      n('Bb4', 4, '찬양해', 'Bb'),
    ],
    historyNote: 'Originally a Swedish poem "O Store Gud" written by Carl Boberg in 1885 after a sudden summer thunderstorm cleared into a radiant rainbow.',
    historyNoteKo: '스웨덴의 칼 보베르그 목사가 1885년 여름 폭풍이 지나간 뒤 맑게 갠 하늘과 무지개를 보며 하나님을 경배하며 지은 시가 전 세계로 퍼졌습니다.',
  },

  // 9. 찬송가 88장 — 내 진정 사모하는 (The Lily of the Valley)
  {
    number: 88,
    oldNumber: 88,
    titleKo: '내 진정 사모하는',
    titleEn: 'The Lily of the Valley',
    categoryId: 'worship',
    keySignature: 'F Major',
    timeSignature: '4/4',
    tempo: 100,
    year: 1881,
    composer: 'William S. Hays',
    composerKo: '윌리엄 S. 헤이스',
    lyricist: 'Charles W. Fry',
    lyricistKo: '찰스 W. 프라이',
    tuneName: 'SALVATIONIST',
    scriptureRefs: [
      { bookId: 22, chapter: 2, verse: 1, labelEn: 'Song of Solomon 2:1', labelKo: '아가 2:1' },
      { bookId: 66, chapter: 22, verse: 16, labelEn: 'Revelation 22:16', labelKo: '요한계시록 22:16' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '내 진정 사모하는 친구가 되시는 구주 예수님은 아름다워라',
          '산 밑에 백합화요 빛나는 새벽별 주님 형언할 길 아주 없도다',
          '내 맘이 아플 적에 큰 위로 되시며 나 외로울 때 좋은 친구라',
          '주는 저 산 밑에 백합 빛나는 새벽별 이 땅 위에 비길 것이 없도다',
        ],
        linesEn: [
          'I have found a friend in Jesus, He’s everything to me, He’s the fairest of ten thousand to my soul;',
          'The Lily of the Valley, in Him alone I see all I need to cleanse and make me fully whole.',
          'In sorrow He’s my comfort, in trouble He’s my stay; He tells me every care on Him to roll.',
          'He’s the Lily of the Valley, the Bright and Morning Star, He’s the fairest of ten thousand to my soul.',
        ],
        chords: ['F | Bb F | C7 F', 'F | Bb F | C7 F', 'Bb | F | C7', 'F Bb | F C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '내 몸의 모든 염려 이 세상 고락간 나와 항상 같이 하여 주시고',
          '시험을 당할 때에 악마의 계교를 즉시 물리치사 나를 지키네',
          '온 세상 날 버려도 주 예수 안 버려 끝까지 나를 돌아보시니',
          '주는 저 산 밑에 백합 빛나는 새벽별 이 땅 위에 비길 것이 없도다',
        ],
        linesEn: [
          'He all my griefs has taken, and all my sorrows borne; in temptation He’s my strong and mighty tow’r;',
          'I have all for Him forsaken, and all my idols torn from my heart, and now He keeps me by His pow’r.',
          'Though all the world forsake me, and Satan tempt me sore, through Jesus I shall safely reach the goal.',
          'He’s the Lily of the Valley, the Bright and Morning Star, He’s the fairest of ten thousand to my soul.',
        ],
        chords: ['F | Bb F | C7 F', 'F | Bb F | C7 F', 'Bb | F | C7', 'F Bb | F C7 F'],
      },
    ],
    melody: [
      n('C4', 0.5, '내', 'F'), n('F4', 0.5, '진'),
      n('A4', 1, '정', 'F'), n('A4', 0.5, '사'), n('G4', 0.5, '모'), n('F4', 1, '하'), n('D4', 1, '는', 'Bb'),
      n('C4', 1, '친', 'F'), n('F4', 0.5, '구'), n('F4', 0.5, '가'), n('A4', 1, '되'), n('G4', 1, '시', 'C7'),
      n('F4', 2, '는', 'F'), n('A4', 1, '구'), n('C5', 1, '주'),
      n('C5', 1, '예', 'F'), n('D5', 0.5, '수'), n('C5', 0.5, '님'), n('A4', 1, '은'), n('G4', 1, '아', 'C7'),
      n('F4', 2, '름', 'F'), n('D4', 1, '다', 'Bb'), n('C4', 1, '워', 'F'),
      n('F4', 2, '라', 'F'),
      n('Bb4', 1, '내', 'Bb'), n('Bb4', 0.5, '맘'), n('Bb4', 0.5, '이'), n('D5', 1, '아'), n('C5', 1, '플'),
      n('A4', 1, '적', 'F'), n('A4', 0.5, '에'), n('G4', 0.5, '큰'), n('F4', 2, '위', 'F'),
      n('G4', 1, '로', 'C7'), n('G4', 0.5, '되'), n('A4', 0.5, '시'), n('C5', 2, '며', 'C7'),
      n('C5', 1, '주', 'F'), n('D5', 1, '는', 'Bb'), n('C5', 1, '저', 'F'), n('A4', 1, '산'),
      n('G4', 1, '밑', 'C7'), n('F4', 1, '에'), n('G4', 1, '백', 'C7'), n('F4', 3, '합', 'F'),
    ],
    historyNote: 'Written by Salvation Army bandmaster Charles W. Fry in 1881, drawing poetic titles for Jesus from Song of Solomon 2:1 and Revelation 22:16.',
    historyNoteKo: '구세군 악단장 찰스 프라이가 아가서 2장 1절과 요한계시록 22장 16절의 “골짜기의 백합화”, “빛나는 새벽별”을 노래한 찬송입니다.',
  },

  // 10. 찬송가 109장 — 고요한 밤 거룩한 밤 (Silent Night)
  {
    number: 109,
    oldNumber: 109,
    titleKo: '고요한 밤 거룩한 밤',
    titleEn: 'Silent Night, Holy Night',
    categoryId: 'christmas',
    keySignature: 'C Major',
    timeSignature: '3/4',
    tempo: 78,
    year: 1818,
    composer: 'Franz Xaver Gruber',
    composerKo: '프란츠 그루버',
    lyricist: 'Joseph Mohr',
    lyricistKo: '요제프 모어',
    tuneName: 'STILLE NACHT',
    scriptureRefs: [
      { bookId: 42, chapter: 2, verse: 7, labelEn: 'Luke 2:7-14', labelKo: '누가복음 2:7-14' },
      { bookId: 23, chapter: 9, verse: 6, labelEn: 'Isaiah 9:6', labelKo: '이사야 9:6' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '고요한 밤 거룩한 밤 어둠에 묻힌 밤',
          '주의 부모 앉아서 감사 기도 드릴 때',
          '아기 잘도 잔다 아기 잘도 잔다',
        ],
        linesEn: [
          'Silent night, holy night, all is calm, all is bright',
          'Round yon virgin mother and Child. Holy Infant, so tender and mild,',
          'Sleep in heavenly peace, sleep in heavenly peace.',
        ],
        chords: ['C | C | G7 | C', 'F | C | F | C', 'G7 | C Am | C G7 C'],
      },
      {
        number: 2,
        linesKo: [
          '고요한 밤 거룩한 밤 영광이 둘린 밤',
          '천군 천사 나타나 기뻐 노래 불렀네',
          '왕이 나셨도다 왕이 나셨도다',
        ],
        linesEn: [
          'Silent night, holy night, shepherds quake at the sight;',
          'Glories stream from heaven afar, heav’nly hosts sing Alleluia!',
          'Christ, the Savior, is born! Christ, the Savior, is born!',
        ],
        chords: ['C | C | G7 | C', 'F | C | F | C', 'G7 | C Am | C G7 C'],
      },
      {
        number: 3,
        linesKo: [
          '고요한 밤 거룩한 밤 동방의 박사들',
          '별을 보고 찾아와 꿇어 경배 드렸네',
          '왕이 나셨도다 왕이 나셨도다',
        ],
        linesEn: [
          'Silent night, holy night, Son of God, love’s pure light;',
          'Radiant beams from Thy holy face, with the dawn of redeeming grace,',
          'Jesus, Lord, at Thy birth, Jesus, Lord, at Thy birth.',
        ],
        chords: ['C | C | G7 | C', 'F | C | F | C', 'G7 | C Am | C G7 C'],
      },
    ],
    melody: [
      n('G4', 1.5, '고', 'C'), n('A4', 0.5, '요'), n('G4', 1, '한'),
      n('E4', 3, '밤', 'C'),
      n('G4', 1.5, '거', 'C'), n('A4', 0.5, '룩'), n('G4', 1, '한'),
      n('E4', 3, '밤', 'C'),
      n('D5', 2, '어', 'G7'), n('D5', 1, '둠'),
      n('B4', 3, '에', 'G7'),
      n('C5', 2, '묻', 'C'), n('C5', 1, '힌'),
      n('G4', 3, '밤', 'C'),
      n('A4', 2, '주', 'F'), n('A4', 1, '의'),
      n('C5', 1.5, '부', 'F'), n('B4', 0.5, '모'), n('A4', 1, '앉'),
      n('G4', 1.5, '아', 'C'), n('A4', 0.5, '서'), n('G4', 1, '감'),
      n('E4', 3, '사', 'C'),
      n('A4', 2, '기', 'F'), n('A4', 1, '도'),
      n('C5', 1.5, '드', 'F'), n('B4', 0.5, '릴'), n('A4', 1, '때'),
      n('G4', 1.5, '아', 'C'), n('A4', 0.5, '기'), n('G4', 1, '잘'),
      n('E4', 3, '도', 'C'),
      n('D5', 2, '잔', 'G7'), n('D5', 1, '다'),
      n('F5', 1.5, '아', 'G7'), n('D5', 0.5, '기'), n('B4', 1, '잘'),
      n('C5', 3, '도', 'C'),
      n('E5', 3, '잔', 'Am'),
      n('C5', 1.5, '다', 'C'), n('G4', 0.5, '아'), n('E4', 1, '기'),
      n('G4', 1.5, '잘', 'G7'), n('F4', 0.5, '도'), n('D4', 1, '잔'),
      n('C4', 3, '다', 'C'),
    ],
    historyNote: 'First performed on Christmas Eve 1818 in Oberndorf, Austria, with guitar accompaniment after the church organ fell silent.',
    historyNoteKo: '1818년 성탄 전야 오스트리아 오베른도르프 교회의 오르간이 고장 나자, 모어 신부와 그루버가 기타 반주에 맞춰 처음 연주한 세계적인 성탄 찬송입니다.',
  },

  // 11. 찬송가 115장 — 기쁘다 구주 오셨네 (Joy to the World)
  {
    number: 115,
    oldNumber: 115,
    titleKo: '기쁘다 구주 오셨네',
    titleEn: 'Joy to the World! The Lord Is Come',
    categoryId: 'christmas',
    keySignature: 'D Major',
    timeSignature: '4/4',
    tempo: 108,
    year: 1719,
    composer: 'Lowell Mason (arr. from Handel)',
    composerKo: '로웰 메이슨 (헨델 편곡)',
    lyricist: 'Isaac Watts',
    lyricistKo: '아이작 왓츠',
    tuneName: 'ANTIOCH',
    scriptureRefs: [
      { bookId: 19, chapter: 98, verse: 4, labelEn: 'Psalm 98:4-9', labelKo: '시편 98:4-9' },
      { bookId: 42, chapter: 2, verse: 10, labelEn: 'Luke 2:10-11', labelKo: '누가복음 2:10-11' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '기쁘다 구주 오셨네 만백성 맞으라',
          '온 교회여 다 일어나 다 찬양하여라',
          '다 찬양하여라 다 찬양 찬양하여라',
        ],
        linesEn: [
          'Joy to the world! The Lord is come: let earth receive her King;',
          'Let every heart prepare Him room, and heav’n and nature sing,',
          'And heav’n and nature sing, and heav’n, and heav’n and nature sing.',
        ],
        chords: ['D G A7 D', 'G A7 D', 'D | A7 | D G A7 D'],
      },
      {
        number: 2,
        linesKo: [
          '구세주 탄생했으니 다 찬양하여라',
          '이 세상의 만물들아 다 화답하여라',
          '다 화답하여라 다 화답 화답하여라',
        ],
        linesEn: [
          'Joy to the earth! The Savior reigns: let men their songs employ;',
          'While fields and floods, rocks, hills, and plains repeat the sounding joy,',
          'Repeat the sounding joy, repeat, repeat the sounding joy.',
        ],
        chords: ['D G A7 D', 'G A7 D', 'D | A7 | D G A7 D'],
      },
      {
        number: 3,
        linesKo: [
          '온 세상 죄를 사하려 주 예수 오셨네',
          '죄와 슬픔 몰아내고 다 구원하시네',
          '다 구원하시네 다 구원 구원하시네',
        ],
        linesEn: [
          'No more let sins and sorrows grow, nor thorns infest the ground;',
          'He comes to make His blessings flow far as the curse is found,',
          'Far as the curse is found, far as, far as the curse is found.',
        ],
        chords: ['D G A7 D', 'G A7 D', 'D | A7 | D G A7 D'],
      },
      {
        number: 4,
        linesKo: [
          '은혜와 진리 되신 주 다 주관하시니',
          '만국 백성 구주 앞에 다 경배하여라',
          '다 경배하여라 다 경배 경배하여라',
        ],
        linesEn: [
          'He rules the world with truth and grace, and makes the nations prove',
          'The glories of His righteousness, and wonders of His love,',
          'And wonders of His love, and wonders, wonders of His love.',
        ],
        chords: ['D G A7 D', 'G A7 D', 'D | A7 | D G A7 D'],
      },
    ],
    melody: [
      n('D5', 1, '기', 'D'), n('C#5', 0.75, '쁘'), n('B4', 0.25, '다'),
      n('A4', 1.5, '구', 'D'), n('G4', 0.5, '주', 'G'),
      n('F#4', 1, '오', 'D'), n('E4', 1, '셨', 'A7'), n('D4', 1.5, '네', 'D'), n('A4', 0.5, '만'),
      n('B4', 1.5, '백', 'G'), n('B4', 0.5, '성'), n('C#5', 1.5, '맞', 'A7'), n('C#5', 0.5, '으'),
      n('D5', 3, '라', 'D'), n('D5', 0.5, '온'), n('D5', 0.5, '교'),
      n('C#5', 0.5, '회'), n('B4', 0.5, '여'), n('A4', 0.5, '다'), n('A4', 0.75, '일'), n('G4', 0.25, '어'), n('F#4', 0.5, '나'), n('D5', 0.5, '다'),
      n('D5', 0.5, '찬'), n('C#5', 0.5, '양'), n('B4', 0.5, '하'), n('A4', 0.5, '여'), n('A4', 0.75, '라'), n('G4', 0.25, '다'), n('F#4', 0.5, '찬'), n('F#4', 0.5, '양'),
      n('F#4', 0.5, '하', 'D'), n('F#4', 0.5, '여'), n('F#4', 0.5, '라'), n('F#4', 0.25, '다'), n('G4', 0.25, '찬'), n('A4', 1.5, '양'), n('G4', 0.25, '하'), n('F#4', 0.25, '여'),
      n('E4', 0.5, '라', 'A7'), n('E4', 0.5, '다'), n('E4', 0.5, '찬'), n('E4', 0.25, '양'), n('F#4', 0.25, '찬'), n('G4', 1.5, '양'), n('F#4', 0.25, '하'), n('E4', 0.25, '여'),
      n('D4', 0.5, '라', 'D'), n('D5', 1, '찬'), n('B4', 0.5, '양', 'G'), n('A4', 0.75, '하', 'D'), n('G4', 0.25, '여'), n('F#4', 0.5, '라', 'A7'), n('G4', 0.5, '찬'),
      n('F#4', 1, '양', 'D'), n('E4', 1, '하', 'A7'), n('D4', 2, '라', 'D'),
    ],
    historyNote: 'Isaac Watts paraphrased Psalm 98 in 1719 as a hymn of Christ’s kingdom; Lowell Mason arranged the jubilant melody ANTIOCH from themes in Handel’s Messiah (1836).',
    historyNoteKo: '아이작 왓츠가 시편 98편을 바탕으로 그리스도의 통치를 노래했고, 로웰 메이슨이 헨델의 「메시아」 선율에서 영감을 얻어 편곡했습니다.',
  },

  // 12. 찬송가 122장 — 참 반가운 신도여 (O Come, All Ye Faithful / Adeste Fideles)
  {
    number: 122,
    oldNumber: 122,
    titleKo: '참 반가운 성도여',
    titleEn: 'O Come, All Ye Faithful',
    categoryId: 'christmas',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 98,
    year: 1743,
    composer: 'John Francis Wade',
    composerKo: '존 프랜시스 웨이드',
    lyricist: 'John Francis Wade',
    lyricistKo: '존 프랜시스 웨이드',
    tuneName: 'ADESTE FIDELES',
    scriptureRefs: [
      { bookId: 42, chapter: 2, verse: 15, labelEn: 'Luke 2:15-16', labelKo: '누가복음 2:15-16' },
      { bookId: 40, chapter: 2, verse: 2, labelEn: 'Matthew 2:2', labelKo: '마태복음 2:2' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '참 반가운 신도여 다 이리 와서 베들레헴 성내에 가 봅시다',
          '저 구유에 누이신 아기를 보고',
        ],
        linesEn: [
          'O come, all ye faithful, joyful and triumphant, O come ye, O come ye to Bethlehem;',
          'Come and behold Him, born the King of angels:',
        ],
        chords: ['G D | G C G D', 'Em D A7 | D'],
      },
      {
        number: 2,
        linesKo: [
          '저 천사여 기쁘게 찬송을 불러 이 세상에 들리게 다 합시다',
          '지극히 높은 곳 하나님께 영광',
        ],
        linesEn: [
          'Sing, choirs of angels, sing in exultation, sing, all ye citizens of heav’n above;',
          'Glory to God, all glory in the highest:',
        ],
        chords: ['G D | G C G D', 'Em D A7 | D'],
      },
    ],
    chorus: {
      linesKo: ['엎드려 절하세 엎드려 절하세 엎드려 절하세 구주께'],
      linesEn: ['O come, let us adore Him, O come, let us adore Him, O come, let us adore Him, Christ the Lord!'],
      chords: ['G | G D | G C G D7 | G'],
    },
    melody: [
      n('G4', 1, '참', 'G'),
      n('G4', 2, '반', 'G'), n('D4', 1, '가', 'D'), n('G4', 1, '운', 'G'),
      n('A4', 2, '신', 'D'), n('D4', 2, '도'),
      n('B4', 1, '여', 'G'), n('A4', 1, '다', 'D'), n('B4', 1, '이', 'G'), n('C5', 1, '리', 'C'),
      n('B4', 2, '와', 'G'), n('A4', 1, '서', 'D'), n('G4', 1, '베'),
      n('G4', 2, '들', 'Em'), n('F#4', 1, '레', 'D'), n('E4', 1, '헴'),
      n('F#4', 1, '성', 'D'), n('G4', 1, '내'), n('A4', 1, '에', 'A7'), n('B4', 1, '가'),
      n('F#4', 2, '봅', 'D'), n('E4', 1.5, '시', 'A7'), n('D4', 0.5, '다'),
      n('D4', 3, '엎', 'D'),
      // Chorus
      n('D5', 2, '드', 'G'), n('C5', 1, '려', 'C'), n('B4', 1, '절', 'G'),
      n('C5', 2, '하', 'C'), n('B4', 2, '세', 'G'),
      n('A4', 1, '엎', 'D'), n('B4', 1, '드'), n('G4', 1, '려', 'Em'), n('A4', 1, '절', 'D'),
      n('F#4', 1.5, '하', 'D'), n('E4', 0.5, '세'), n('D4', 1, '엎'), n('G4', 1, '드'),
      n('G4', 1, '려', 'G'), n('F#4', 1, '절'), n('G4', 1, '하', 'C'), n('A4', 1, '세'),
      n('G4', 2, '구', 'G'), n('D4', 1, '주'), n('B4', 1, '께'),
      n('B4', 1, '엎', 'G'), n('A4', 1, '드', 'D'), n('B4', 1, '려', 'G'), n('C5', 1, '절', 'C'),
      n('B4', 2, '하', 'G'), n('A4', 1, '세', 'D7'), n('G4', 3, '주께', 'G'),
    ],
    historyNote: 'Originally published in Latin as "Adeste Fideles" by John Francis Wade around 1743, inviting believers to hasten to Bethlehem.',
    historyNoteKo: '1743년경 존 프랜시스 웨이드가 라틴어 “아데스테 피델레스(Adeste Fideles)”로 작사·작곡하여 베들레헴으로 경배하러 나아가자고 초청하는 찬송입니다.',
  },

  // 13. 찬송가 123장 — 저 들 밖에 한밤중에 (The First Noel)
  {
    number: 123,
    oldNumber: 123,
    titleKo: '저 들 밖에 한밤중에',
    titleEn: 'The First Noel',
    categoryId: 'christmas',
    keySignature: 'D Major',
    timeSignature: '3/4',
    tempo: 98,
    year: 1833,
    composer: 'Traditional English Carol',
    composerKo: '영국 전통 캐럴',
    lyricist: 'Traditional English Carol',
    lyricistKo: '영국 전통 캐럴',
    tuneName: 'THE FIRST NOWELL',
    scriptureRefs: [
      { bookId: 42, chapter: 2, verse: 8, labelEn: 'Luke 2:8-11', labelKo: '누가복음 2:8-11' },
      { bookId: 40, chapter: 2, verse: 9, labelEn: 'Matthew 2:9-11', labelKo: '마태복음 2:9-11' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '저 들 밖에 한밤중에 양 틈에 자던 목자들',
          '천사들이 전하여 준 주 나신 소식 들었네',
        ],
        linesEn: [
          'The first Noel the angel did say was to certain poor shepherds in fields as they lay;',
          'In fields where they lay keeping their sheep, on a cold winter’s night that was so deep.',
        ],
        chords: ['D A | G D | G D A D', 'D A | G D | G D A D'],
      },
      {
        number: 2,
        linesKo: [
          '저 동방에 별 하나가 이상한 빛을 비추어',
          '이 땅 위에 큰 영광이 나타날 징조 보였네',
        ],
        linesEn: [
          'They looked up and saw a star shining in the east, beyond them far,',
          'And to the earth it gave great light, and so it continued both day and night.',
        ],
        chords: ['D A | G D | G D A D', 'D A | G D | G D A D'],
      },
    ],
    chorus: {
      linesKo: ['노엘 노엘 노엘 노엘 이스라엘 왕이 나셨네'],
      linesEn: ['Noel, Noel, Noel, Noel, born is the King of Israel!'],
      chords: ['D A Bm F#m | G D A7 D'],
    },
    melody: [
      n('F#4', 0.5, '저', 'D'), n('E4', 0.5, '들'),
      n('D4', 1.5, '밖', 'D'), n('E4', 0.5, '에'), n('F#4', 0.5, '한'), n('G4', 0.5, '밤'),
      n('A4', 2, '중', 'A'), n('B4', 0.5, '에'), n('C#5', 0.5, '양'),
      n('D5', 1, '틈', 'G'), n('C#5', 1, '에'), n('B4', 1, '자'),
      n('A4', 2, '던', 'D'), n('B4', 0.5, '목'), n('C#5', 0.5, '자'),
      n('D5', 1, '들', 'G'), n('C#5', 1, '천'), n('B4', 1, '사'),
      n('A4', 1, '들', 'D'), n('B4', 1, '이'), n('C#5', 1, '전', 'A'),
      n('D5', 1, '하', 'D'), n('A4', 1, '여'), n('G4', 1, '준', 'G'),
      n('F#4', 2, '주', 'D'),
      // Chorus: Noel, Noel
      n('F#4', 0.5, '노', 'D'), n('E4', 0.5, '엘'),
      n('D4', 1.5, '노', 'D'), n('E4', 0.5, '엘'), n('F#4', 0.5, '노'), n('G4', 0.5, '엘'),
      n('A4', 2, '노', 'A'), n('D5', 0.5, '엘'), n('C#5', 0.5, '이'),
      n('B4', 2, '스', 'G'), n('B4', 1, '라'),
      n('A4', 2, '엘', 'D'), n('D5', 1, '왕'),
      n('C#5', 1, '이', 'A'), n('B4', 1, '나', 'G'), n('A4', 1, '셨', 'D'),
      n('B4', 0.5, '네', 'G'), n('C#5', 0.5, '노'), n('D5', 1, '엘', 'D'), n('A4', 1, '왕', 'A7'),
      n('G4', 1, '나', 'G'), n('F#4', 2, '셨네', 'D'),
    ],
    historyNote: 'A cherished Cornish folk carol published in William Sandys’s 1833 collection, celebrating the shepherds’ and Magi’s witness to Christ’s birth.',
    historyNoteKo: '영국 콘월 지방에서 전해 내려온 전통 캐럴로, 목자들과 동방 박사들에게 비췬 구주 탄생의 기쁜 소식을 담고 있습니다.',
  },

  // 14. 찬송가 126장 — 천사 찬송하기를 (Hark! The Herald Angels Sing)
  {
    number: 126,
    oldNumber: 126,
    titleKo: '천사 찬송하기를',
    titleEn: 'Hark! The Herald Angels Sing',
    categoryId: 'christmas',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 110,
    year: 1739,
    composer: 'Felix Mendelssohn',
    composerKo: '펠릭스 멘델스존',
    lyricist: 'Charles Wesley',
    lyricistKo: '찰스 웨슬리',
    tuneName: 'MENDELSSOHN',
    scriptureRefs: [
      { bookId: 42, chapter: 2, verse: 13, labelEn: 'Luke 2:13-14', labelKo: '누가복음 2:13-14' },
      { bookId: 40, chapter: 1, verse: 23, labelEn: 'Matthew 1:23', labelKo: '마태복음 1:23' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '천사 찬송하기를 거룩하신 구주께',
          '영광 돌려 보내세 구주 오늘 나셨네',
          '크고 작은 나라들 기뻐 화답하여라',
          '영광 받을 왕의 왕 베들레헴에 나신 주',
          '천사 찬송하기를 거룩하신 구주께',
        ],
        linesEn: [
          'Hark! the herald angels sing, “Glory to the newborn King;',
          'Peace on earth, and mercy mild, God and sinners reconciled!”',
          'Joyful, all ye nations rise, join the triumph of the skies;',
          'With th’angelic host proclaim, “Christ is born in Bethlehem!”',
          'Hark! the herald angels sing, “Glory to the newborn King!”',
        ],
        chords: ['G D7 G', 'G D A7 D', 'G D G D', 'G D G D', 'C Am D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '태초부터 계신 주 영원하신 하나님',
          '동정녀의 몸에서 사람 되어 오셨네',
          '육신 입은 하나님 우리 함께 계시니',
          '임마누엘 예수여 찬양 받으옵소서',
          '천사 찬송하기를 거룩하신 구주께',
        ],
        linesEn: [
          'Christ, by highest heav’n adored; Christ, the everlasting Lord!',
          'Late in time behold Him come, offspring of the Virgin’s womb.',
          'Veiled in flesh the Godhead see; hail th’incarnate Deity,',
          'Pleased as man with men to dwell, Jesus, our Emmanuel.',
          'Hark! the herald angels sing, “Glory to the newborn King!”',
        ],
        chords: ['G D7 G', 'G D A7 D', 'G D G D', 'G D G D', 'C Am D7 G'],
      },
    ],
    melody: [
      n('D4', 1, '천', 'G'), n('G4', 1, '사'), n('G4', 1.5, '찬'), n('F#4', 0.5, '송'),
      n('G4', 1, '하', 'G'), n('B4', 1, '기'), n('B4', 1, '를', 'D7'), n('A4', 1, '거'),
      n('D5', 1, '룩', 'G'), n('D5', 1, '하'), n('D5', 1.5, '신', 'G'), n('C5', 0.5, '구'),
      n('B4', 1, '주', 'D'), n('A4', 1, '께', 'A7'), n('B4', 2, '영', 'G'),
      n('D4', 1, '광', 'G'), n('G4', 1, '돌'), n('G4', 1.5, '려'), n('F#4', 0.5, '보'),
      n('G4', 1, '내', 'G'), n('B4', 1, '세'), n('B4', 1, '구', 'D'), n('A4', 1, '주'),
      n('D5', 1, '오', 'D'), n('A4', 1, '늘'), n('A4', 1.5, '나', 'A7'), n('F#4', 0.5, '셨'),
      n('F#4', 1, '네', 'D'), n('E4', 1, '크', 'A7'), n('D4', 2, '고', 'D'),
      n('D5', 1, '작', 'G'), n('D5', 1, '은'), n('D5', 1, '나', 'D'), n('G4', 1, '라'),
      n('C5', 1, '들', 'C'), n('B4', 1, '기'), n('B4', 1, '뻐', 'D'), n('A4', 1, '화'),
      n('D5', 1, '답', 'G'), n('D5', 1, '하'), n('D5', 1, '여', 'D'), n('G4', 1, '라'),
      n('C5', 1, '영', 'C'), n('B4', 1, '광'), n('B4', 1, '받', 'D'), n('A4', 1, '을'),
      n('E5', 1, '천', 'C'), n('E5', 1, '사'), n('E5', 1, '찬', 'C'), n('D5', 1, '송'),
      n('C5', 1, '하', 'Am'), n('B4', 1, '기'), n('C5', 2, '를', 'C'),
      n('A4', 1, '거', 'D7'), n('B4', 0.5, '룩'), n('C5', 0.5, '하'), n('D5', 1.5, '신', 'G'), n('G4', 0.5, '구'),
      n('G4', 1, '주', 'D7'), n('A4', 1, '께', 'D7'), n('G4', 2, '아멘', 'G'),
    ],
    historyNote: 'Charles Wesley’s rich theological Christmas poem (1739) was united in 1855 by William H. Cummings with Felix Mendelssohn’s triumphant 1840 Festgesang melody.',
    historyNoteKo: '찰스 웨슬리의 깊이 있는 성육신 신학 찬송시에 1855년 윌리엄 커밍스가 멘델스존의 웅장한 축전 합창 선율을 결합하여 탄생했습니다.',
  },

  // 15. 찬송가 439장 — 십자가로 가까이 (Jesus, Keep Me Near the Cross)
  {
    number: 439,
    oldNumber: 496,
    titleKo: '십자가로 가까이',
    titleEn: 'Jesus, Keep Me Near the Cross',
    categoryId: 'christian-life',
    keySignature: 'F Major',
    timeSignature: '6/8',
    tempo: 88,
    year: 1869,
    composer: 'William H. Doane',
    composerKo: '윌리엄 H. 돈',
    lyricist: 'Fanny J. Crosby',
    lyricistKo: '패니 J. 크로스비',
    tuneName: 'NEAR THE CROSS',
    scriptureRefs: [
      { bookId: 48, chapter: 6, verse: 14, labelEn: 'Galatians 6:14', labelKo: '갈라디아서 6:14' },
      { bookId: 46, chapter: 2, verse: 2, labelEn: '1 Corinthians 2:2', labelKo: '고린도전서 2:2' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '예수 나를 위하여 십자가를 질 때',
          '세상 죄를 지시고 고초 당하셨네',
        ],
        linesEn: [
          'Jesus, keep me near the cross, there a precious fountain,',
          'Free to all, a healing stream, flows from Calv’ry’s mountain.',
        ],
        chords: ['F Bb | F C7', 'F Bb | F C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '예수여 그 십자가 늘 기억하오며',
          '나의 죄를 씻으신 보혈 찬송하리',
        ],
        linesEn: [
          'Near the cross, a trembling soul, love and mercy found me;',
          'There the Bright and Morning Star sheds its beams around me.',
        ],
        chords: ['F Bb | F C7', 'F Bb | F C7 F'],
      },
      {
        number: 3,
        linesKo: [
          '십자가에 가까이 나를 이끄시고',
          '거기 서신 주님을 항상 뵙게 하소서',
        ],
        linesEn: [
          'Near the cross! O Lamb of God, bring its scenes before me;',
          'Help me walk from day to day with its shadow o’er me.',
        ],
        chords: ['F Bb | F C7', 'F Bb | F C7 F'],
      },
    ],
    chorus: {
      linesKo: ['예수여 예수여 나의 죄 위하여 보배 피를 흘리니 죄인 받으소서'],
      linesEn: ['In the cross, in the cross, be my glory ever, till my raptured soul shall find rest beyond the river.'],
      chords: ['F Bb | F C7 | F Bb | F C7 F'],
    },
    melody: [
      n('A4', 1.5, '예', 'F'), n('G4', 0.5, '수'), n('F4', 1, '나'),
      n('D4', 1.5, '를', 'Bb'), n('F4', 0.5, '위'), n('D4', 1, '하'),
      n('C4', 3, '여', 'F'),
      n('F4', 1.5, '십', 'F'), n('F4', 0.5, '자'), n('A4', 1, '가'),
      n('A4', 1.5, '를', 'C7'), n('G4', 0.5, '질'), n('G4', 1, '때'),
      n('A4', 1.5, '세', 'F'), n('G4', 0.5, '상'), n('F4', 1, '죄'),
      n('D4', 1.5, '를', 'Bb'), n('F4', 0.5, '지'), n('D4', 1, '시'),
      n('C4', 2, '고', 'F'), n('F4', 1, '고'),
      n('A4', 1.5, '초', 'F'), n('G4', 0.5, '당', 'C7'), n('F4', 1, '하'),
      n('F4', 3, '셨네', 'F'),
      // Chorus
      n('A4', 1.5, '예', 'F'), n('C5', 1.5, '수여'),
      n('D5', 1.5, '예', 'Bb'), n('B4', 1.5, '수여'),
      n('C5', 1, '나', 'F'), n('A4', 1, '의'), n('F4', 1, '죄'),
      n('G4', 3, '위하여', 'C7'),
      n('A4', 1.5, '보', 'F'), n('G4', 0.5, '배'), n('F4', 1, '피'),
      n('D4', 1.5, '를', 'Bb'), n('F4', 0.5, '흘'), n('D4', 1, '리'),
      n('C4', 1, '니', 'F'), n('A4', 1, '죄', 'C7'), n('G4', 1, '인'),
      n('F4', 3, '받으소서', 'F'),
    ],
    historyNote: 'Composed in 1869 when William H. Doane sent Fanny Crosby a tender melody and asked for words centering on Paul’s boast in Galatians 6:14.',
    historyNoteKo: '윌리엄 돈이 패니 크로스비에게 작곡한 선율을 보내며 십자가에 관한 가사를 요청해 1869년에 완성된 사순절·성찬 대표 찬송입니다.',
  },

  // 16. 찬송가 149장 — 주 달려 죽은 십자가 (When I Survey the Wondrous Cross)
  {
    number: 149,
    oldNumber: 147,
    titleKo: '주 달려 죽은 십자가',
    titleEn: 'When I Survey the Wondrous Cross',
    categoryId: 'cross',
    keySignature: 'F Major',
    timeSignature: '4/4',
    tempo: 82,
    year: 1707,
    composer: 'Lowell Mason (Gregorian Chant)',
    composerKo: '로웰 메이슨 (그레고리안 성가)',
    lyricist: 'Isaac Watts',
    lyricistKo: '아이작 왓츠',
    tuneName: 'HAMBURG',
    scriptureRefs: [
      { bookId: 48, chapter: 6, verse: 14, labelEn: 'Galatians 6:14', labelKo: '갈라디아서 6:14' },
      { bookId: 50, chapter: 3, verse: 7, labelEn: 'Philippians 3:7-8', labelKo: '빌립보서 3:7-8' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '주 달려 죽은 십자가 우리가 생각할 때에',
          '세상에 속한 욕심을 헛된 줄 알고 버리네',
        ],
        linesEn: [
          'When I survey the wondrous cross on which the Prince of glory died,',
          'My richest gain I count but loss, and pour contempt on all my pride.',
        ],
        chords: ['F C7 F | Bb F C7', 'F Bb F | C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '죽으신 구주 밖에는 자랑을 말게 하소서',
          '보혈의 공로 힘입어 교만한 맘을 버리네',
        ],
        linesEn: [
          'Forbid it, Lord, that I should boast, save in the death of Christ my God!',
          'All the vain things that charm me most, I sacrifice them to His blood.',
        ],
        chords: ['F C7 F | Bb F C7', 'F Bb F | C7 F'],
      },
      {
        number: 3,
        linesKo: [
          '못 박힌 손발 보오니 큰 자비 나타냈도다',
          '가시로 만든 면류관 우리를 위해 쓰셨네',
        ],
        linesEn: [
          'See from His head, His hands, His feet, sorrow and love flow mingled down!',
          'Did e’er such love and sorrow meet, or thorns compose so rich a crown?',
        ],
        chords: ['F C7 F | Bb F C7', 'F Bb F | C7 F'],
      },
      {
        number: 4,
        linesKo: [
          '온 세상 만물 가져도 주 은혜 못 다 갚겠네',
          '놀라운 사랑 받은 나 몸으로 제물 삼겠네 아멘',
        ],
        linesEn: [
          'Were the whole realm of nature mine, that were a present far too small;',
          'Love so amazing, so divine, demands my soul, my life, my all.',
        ],
        chords: ['F C7 F | Bb F C7', 'F Bb F | C7 F'],
      },
    ],
    melody: [
      n('F4', 2, '주', 'F'), n('F4', 1, '달'), n('G4', 1, '려', 'C7'),
      n('A4', 2, '죽', 'F'), n('G4', 1, '은'), n('A4', 1, '십'),
      n('Bb4', 2, '자', 'Bb'), n('A4', 2, '가', 'F'),
      n('G4', 4, '우', 'C7'),
      n('G4', 2, '리', 'C7'), n('G4', 1, '가'), n('A4', 1, '생'),
      n('G4', 2, '각', 'C7'), n('F4', 1, '할'), n('E4', 1, '때'),
      n('F4', 4, '에', 'F'),
      n('F4', 2, '세', 'F'), n('F4', 1, '상'), n('G4', 1, '에'),
      n('A4', 2, '속', 'F'), n('G4', 1, '한'), n('A4', 1, '욕'),
      n('Bb4', 2, '심', 'Bb'), n('A4', 2, '을', 'F'),
      n('G4', 4, '헛', 'C7'),
      n('G4', 2, '된', 'C7'), n('A4', 1, '줄'), n('G4', 1, '알'),
      n('F4', 2, '고', 'F'), n('E4', 1, '버', 'C7'), n('G4', 1, '리'),
      n('F4', 4, '네', 'F'),
    ],
    historyNote: 'Widely hailed as one of the greatest hymns in the English language, written by Isaac Watts in 1707 for the Lord’s Supper.',
    historyNoteKo: '아이작 왓츠가 1707년 성찬식을 위해 지은 시로, “영어권에서 가장 위대한 찬송가” 중 하나로 손꼽히며 그레고리안 성가 선율에 불립니다.',
  },

  // 17. 찬송가 150장 — 갈보리산 위에 (The Old Rugged Cross)
  {
    number: 150,
    oldNumber: 135,
    titleKo: '갈보리산 위에',
    titleEn: 'The Old Rugged Cross',
    categoryId: 'cross',
    keySignature: 'Bb Major',
    timeSignature: '6/8',
    tempo: 90,
    year: 1913,
    composer: 'George Bennard',
    composerKo: '조지 베너드',
    lyricist: 'George Bennard',
    lyricistKo: '조지 베너드',
    tuneName: 'OLD RUGGED CROSS',
    scriptureRefs: [
      { bookId: 42, chapter: 23, verse: 33, labelEn: 'Luke 23:33', labelKo: '누가복음 23:33' },
      { bookId: 60, chapter: 2, verse: 24, labelEn: '1 Peter 2:24', labelKo: '베드로전서 2:24' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '갈보리산 위에 십자가 섰으니 주가 고난을 당한 표라',
          '험한 십자가를 내가 사랑함은 주가 보혈을 흘림이라',
        ],
        linesEn: [
          'On a hill far away stood an old rugged cross, the emblem of suff’ring and shame;',
          'And I love that old cross where the dearest and best for a world of lost sinners was slain.',
        ],
        chords: ['Bb | Eb | F7 | Bb', 'Bb | Eb | F7 | Bb'],
      },
      {
        number: 2,
        linesKo: [
          '멸시 천대 받은 주의 십자가에 나의 마음이 끌리도다',
          '귀한 어린 양이 세상에 오셔서 험한 십자가 지셨도다',
        ],
        linesEn: [
          'O that old rugged cross, so despised by the world, has a wondrous attraction for me;',
          'For the dear Lamb of God left His glory above to bear it to dark Calvary.',
        ],
        chords: ['Bb | Eb | F7 | Bb', 'Bb | Eb | F7 | Bb'],
      },
      {
        number: 3,
        linesKo: [
          '험한 십자가에 주가 흘린 피를 믿는 맘으로 바라보니',
          '나를 용서하고 내 죄 사하시려 주가 흘리신 보혈이라',
        ],
        linesEn: [
          'In that old rugged cross, stained with blood so divine, a wondrous beauty I see,',
          'For ’twas on that old cross Jesus suffered and died, to pardon and sanctify me.',
        ],
        chords: ['Bb | Eb | F7 | Bb', 'Bb | Eb | F7 | Bb'],
      },
    ],
    chorus: {
      linesKo: [
        '최후 승리를 얻기까지 주의 십자가 사랑하리',
        '빛난 면류관 받기까지 험한 십자가 붙들겠네',
      ],
      linesEn: [
        'So I’ll cherish the old rugged cross, till my trophies at last I lay down;',
        'I will cling to the old rugged cross, and exchange it some day for a crown.',
      ],
      chords: ['F7 | Bb | Eb | Bb', 'Bb Eb | Bb F7 Bb'],
    },
    melody: [
      n('D4', 0.5, '갈', 'Bb'), n('Eb4', 0.5, '보'),
      n('F4', 1.5, '리', 'Bb'), n('E4', 0.5, '산'), n('F4', 0.5, '위'), n('G4', 0.5, '에'),
      n('G4', 1.5, '십', 'Eb'), n('F#4', 0.5, '자'), n('G4', 0.5, '가'), n('A4', 0.5, '섰'),
      n('F4', 2, '으', 'Bb'), n('F4', 0.5, '니'), n('F4', 0.5, '주'),
      n('Eb4', 1, '가', 'F7'), n('D4', 0.5, '고'), n('C4', 0.5, '난'), n('D4', 0.5, '을'), n('Eb4', 0.5, '당'),
      n('D4', 2, '한표', 'Bb'),
      // Chorus: So I'll cherish the old rugged cross
      n('A4', 0.5, '최', 'F7'), n('Bb4', 0.5, '후'),
      n('C5', 1.5, '승', 'F7'), n('C5', 0.5, '리'), n('C5', 0.5, '를'), n('A4', 0.5, '얻'),
      n('Bb4', 2, '기', 'Bb'), n('Bb4', 0.5, '까'), n('A4', 0.5, '지'),
      n('G4', 1.5, '주', 'Eb'), n('G4', 0.5, '의'), n('G4', 0.5, '십'), n('A4', 0.5, '자'),
      n('F4', 2, '가', 'Bb'), n('F4', 0.5, '사'), n('Bb4', 0.5, '랑'),
      n('D5', 1.5, '빛', 'Bb'), n('D5', 0.5, '난'), n('D5', 0.5, '면'), n('Eb5', 0.5, '류'),
      n('C5', 2, '관', 'Eb'), n('Eb5', 0.5, '받'), n('D5', 0.5, '기'),
      n('C5', 1, '까', 'F7'), n('Bb4', 0.5, '지'), n('A4', 0.5, '험'), n('C5', 0.5, '한'), n('A4', 0.5, '십'),
      n('Bb4', 3, '자가', 'Bb'),
    ],
    historyNote: 'Written by Methodist evangelist George Bennard in 1913 in Michigan after deeply meditating on the meaning of the Cross.',
    historyNoteKo: '감리교 부흥사 조지 베너드가 1913년 십자가의 의미를 깊이 묵상하며 작사·작곡하여 한국 교회에서 가장 사랑받는 십자가 찬송이 되었습니다.',
  },

  // 18. 찬송가 160장 — 무덤에 머물러 (Christ Arose)
  {
    number: 160,
    oldNumber: 150,
    titleKo: '무덤에 머물러',
    titleEn: 'Christ Arose! (Low in the Grave He Lay)',
    categoryId: 'cross',
    keySignature: 'C Major',
    timeSignature: '4/4',
    tempo: 100,
    year: 1874,
    composer: 'Robert Lowry',
    composerKo: '로버트 로리',
    lyricist: 'Robert Lowry',
    lyricistKo: '로버트 로리',
    tuneName: 'CHRIST AROSE',
    scriptureRefs: [
      { bookId: 40, chapter: 28, verse: 6, labelEn: 'Matthew 28:6', labelKo: '마태복음 28:6' },
      { bookId: 46, chapter: 15, verse: 55, labelEn: '1 Corinthians 15:55-57', labelKo: '고린도전서 15:55-57' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '무덤에 머물러 예수 내 구주 새벽 기다렸네 예수 내 주',
        ],
        linesEn: [
          'Low in the grave He lay, Jesus my Savior! Waiting the coming day, Jesus my Lord!',
        ],
        chords: ['C F C | G7 C | C F C | G7 C'],
      },
      {
        number: 2,
        linesKo: [
          '헛되이 지키네 예수 내 구주 헛되이 봉했네 예수 내 주',
        ],
        linesEn: [
          'Vainly they watch His bed, Jesus my Savior! Vainly they seal the dead, Jesus my Lord!',
        ],
        chords: ['C F C | G7 C | C F C | G7 C'],
      },
      {
        number: 3,
        linesKo: [
          '죽음을 이겼네 예수 내 구주 사망권 깨뜨렸네 예수 내 주',
        ],
        linesEn: [
          'Death cannot keep his prey, Jesus my Savior! He tore the bars away, Jesus my Lord!',
        ],
        chords: ['C F C | G7 C | C F C | G7 C'],
      },
    ],
    chorus: {
      linesKo: [
        '원수를 다 이기고 무덤에서 살아나셨네',
        '어두움을 이기시고 나와서 성도 함께 길이 다스리시네',
        '사셨네 사셨네 예수 다시 사셨네',
      ],
      linesEn: [
        'Up from the grave He arose, with a mighty triumph o’er His foes;',
        'He arose a Victor from the dark domain, and He lives forever with His saints to reign.',
        'He arose! He arose! Hallelujah! Christ arose!',
      ],
      chords: ['C | G7 C | F C | G7 C | F G7 C'],
    },
    melody: [
      // Verse (slow & solemn)
      n('C4', 1.5, '무', 'C'), n('E4', 0.5, '덤'), n('G4', 1, '에'), n('G4', 1, '머'),
      n('A4', 1.5, '물', 'F'), n('A4', 0.5, '러'), n('G4', 2, '예', 'C'),
      n('F4', 1, '수', 'G7'), n('E4', 1, '내'), n('D4', 1, '구'), n('E4', 1, '주', 'C'),
      n('C4', 2, '새벽', 'C'), n('G4', 1, '기', 'G7'), n('G4', 1, '다'),
      n('A4', 1, '렸', 'F'), n('G4', 1, '네', 'C'), n('E4', 1, '예', 'G7'), n('D4', 1, '수'),
      n('C4', 2, '내주', 'C'),
      // Chorus: Up from the grave He arose!
      n('C4', 0.5, '원', 'C'), n('C4', 0.5, '수'), n('C4', 0.5, '를'), n('E4', 0.5, '다'),
      n('G4', 1, '이'), n('C5', 1, '기', 'C'), n('C5', 2, '고', 'C'),
      n('B4', 0.5, '무', 'G7'), n('A4', 0.5, '덤'), n('G4', 0.5, '에'), n('A4', 0.5, '서'),
      n('B4', 1, '살'), n('C5', 1, '아', 'C'), n('G4', 2, '나셨네', 'C'),
      n('A4', 1, '사', 'F'), n('A4', 1, '셨'), n('C5', 2, '네', 'F'),
      n('B4', 1, '사', 'G7'), n('B4', 1, '셨'), n('D5', 2, '네', 'G7'),
      n('E5', 1, '예', 'C'), n('D5', 0.5, '수'), n('C5', 0.5, '다'),
      n('A4', 1, '시', 'F'), n('B4', 1, '사', 'G7'), n('C5', 4, '셨네', 'C'),
    ],
    historyNote: 'Composed by Baptist pastor Robert Lowry in 1874, contrasting the hushed solemnity of the tomb in the verses with the explosive Easter fanfare of the refrain.',
    historyNoteKo: '로버트 로리 목사가 1874년 부활절을 앞두고 무덤의 고요함에서 부활 승리의 함성으로 전환되는 극적인 대비로 작사·작곡했습니다.',
  },

  // 19. 찬송가 213장 — 나의 생명 드리니 (Take My Life and Let It Be / Hendon)
  {
    number: 213,
    oldNumber: 348,
    titleKo: '나의 생명 드리니',
    titleEn: 'Take My Life and Let It Be',
    categoryId: 'devotion',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 98,
    year: 1874,
    composer: 'H. A. César Malan',
    composerKo: '세자르 말랑',
    lyricist: 'Frances R. Havergal',
    lyricistKo: '프랜시스 R. 해버갈',
    tuneName: 'HENDON',
    scriptureRefs: [
      { bookId: 45, chapter: 12, verse: 1, labelEn: 'Romans 12:1', labelKo: '로마서 12:1' },
      { bookId: 47, chapter: 8, verse: 5, labelEn: '2 Corinthians 8:5', labelKo: '고린도후서 8:5' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '나의 생명 드리니 주여 받아 주셔서',
          '세상 살아갈 동안 찬송하게 하소서 찬송하게 하소서',
        ],
        linesEn: [
          'Take my life and let it be consecrated, Lord, to Thee;',
          'Take my moments and my days, let them flow in ceaseless praise.',
        ],
        chords: ['G D7 G | C G D7', 'G C G D7 | G C D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '손과 발을 드리니 주여 받아 주셔서',
          '주의 일을 위하여 민첩하게 하소서 민첩하게 하소서',
        ],
        linesEn: [
          'Take my hands and let them move at the impulse of Thy love;',
          'Take my feet and let them be swift and beautiful for Thee.',
        ],
        chords: ['G D7 G | C G D7', 'G C G D7 | G C D7 G'],
      },
      {
        number: 3,
        linesKo: [
          '나의 음성 드리니 주여 받아 주셔서',
          '주의 진리 말씀만 전파하게 하소서 전파하게 하소서',
        ],
        linesEn: [
          'Take my voice and let me sing always, only, for my King;',
          'Take my lips and let them be filled with messages from Thee.',
        ],
        chords: ['G D7 G | C G D7', 'G C G D7 | G C D7 G'],
      },
      {
        number: 4,
        linesKo: [
          '나의 맘을 드리니 주여 받아 주셔서',
          '주의 보좌 삼으사 항상 계셔 주소서 항상 계셔 주소서 아멘',
        ],
        linesEn: [
          'Take my love; my Lord, I pour at Thy feet its treasure store;',
          'Take myself, and I will be ever, only, all for Thee.',
        ],
        chords: ['G D7 G | C G D7', 'G C G D7 | G C D7 G'],
      },
    ],
    melody: [
      n('G4', 1, '나', 'G'), n('G4', 1, '의'), n('G4', 1, '생'), n('B4', 1, '명'),
      n('D5', 1.5, '드', 'G'), n('B4', 0.5, '리'), n('G4', 2, '니', 'G'),
      n('A4', 1, '주', 'D7'), n('A4', 1, '여'), n('A4', 1, '받'), n('C5', 1, '아'),
      n('B4', 1.5, '주', 'G'), n('A4', 0.5, '셔'), n('G4', 2, '서', 'G'),
      n('B4', 1, '세', 'G'), n('B4', 1, '상'), n('B4', 1, '살'), n('D5', 1, '아'),
      n('C5', 1.5, '갈', 'C'), n('B4', 0.5, '동'), n('A4', 2, '안', 'D7'),
      n('D5', 1, '찬', 'G'), n('B4', 1, '송'), n('G4', 1, '하'), n('E4', 1, '게', 'C'),
      n('D4', 1, '하', 'D7'), n('F#4', 1, '소'), n('G4', 2, '서', 'G'),
      n('C5', 1, '찬', 'C'), n('B4', 1, '송', 'G'), n('A4', 1, '하', 'D7'), n('G4', 1, '게'),
      n('A4', 1, '하', 'D7'), n('F#4', 1, '소'), n('G4', 2, '서', 'G'),
    ],
    historyNote: 'Frances Ridley Havergal wrote this complete consecration prayer in 1874 during a house visit where every person in the home came to faith in Christ.',
    historyNoteKo: '프랜시스 해버갈이 1874년 머물던 가정의 모든 가족이 회심한 감격 속에서 삶의 모든 영역을 주께 드리기로 서원하며 지은 헌신 찬송입니다.',
  },

  // 20. 찬송가 221장 — 주 믿는 형제들 (Blest Be the Tie That Binds / Dennis)
  {
    number: 221,
    oldNumber: 525,
    titleKo: '주 믿는 형제들',
    titleEn: 'Blest Be the Tie That Binds',
    categoryId: 'church',
    keySignature: 'F Major',
    timeSignature: '3/4',
    tempo: 94,
    year: 1782,
    composer: 'Hans Georg Nägeli / Lowell Mason',
    composerKo: '한스 게오르그 네겔리',
    lyricist: 'John Fawcett',
    lyricistKo: '존 포셋',
    tuneName: 'DENNIS',
    scriptureRefs: [
      { bookId: 49, chapter: 4, verse: 3, labelEn: 'Ephesians 4:3', labelKo: '에베소서 4:3' },
      { bookId: 51, chapter: 3, verse: 14, labelEn: 'Colossians 3:14', labelKo: '골로새서 3:14' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '사랑하는 주님 앞에 형제 자매 한자리에',
          '크신 은혜 생각하며 즐거운 찬송 부르네',
        ],
        linesEn: [
          'Blest be the tie that binds our hearts in Christian love;',
          'The fellowship of kindred minds is like to that above.',
        ],
        chords: ['F | Bb F | C7 F', 'F Bb | F C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '주 예수님 크신 사랑 우리 맘을 감동시켜',
          '한마음과 한뜻 되어 주님만 섬기게 하네',
        ],
        linesEn: [
          'Before our Father’s throne we pour our ardent prayers;',
          'Our fears, our hopes, our aims are one, our comforts and our cares.',
        ],
        chords: ['F | Bb F | C7 F', 'F Bb | F C7 F'],
      },
      {
        number: 3,
        linesKo: [
          '서로 서로 도와주며 서로 서로 위로하며',
          '이 세상을 지날 동안 주님의 사랑 나누세',
        ],
        linesEn: [
          'We share each other’s woes, our mutual burdens bear,',
          'And often for each other flows the sympathizing tear.',
        ],
        chords: ['F | Bb F | C7 F', 'F Bb | F C7 F'],
      },
    ],
    melody: [
      n('A4', 1, '사', 'F'), n('A4', 1, '랑'), n('F4', 1, '하'),
      n('G4', 1, '는', 'C7'), n('E4', 1, '주'), n('F4', 1, '님'),
      n('A4', 2, '앞', 'F'), n('C5', 1, '에'),
      n('C5', 1, '형', 'F'), n('A4', 1, '제'), n('Bb4', 1, '자', 'Bb'),
      n('A4', 2, '매', 'F'), n('G4', 1, '한', 'C7'),
      n('G4', 1, '자', 'C7'), n('A4', 1, '리'), n('Bb4', 1, '에'),
      n('A4', 2, '크', 'F'), n('F4', 1, '신'),
      n('G4', 1, '은', 'C7'), n('G4', 1, '혜'), n('A4', 1, '생', 'F'),
      n('Bb4', 1, '각', 'Bb'), n('D5', 1, '하'), n('C5', 1, '며', 'F'),
      n('A4', 1, '즐', 'F'), n('G4', 1, '거', 'C7'), n('F4', 3, '운찬송', 'F'),
    ],
    historyNote: 'John Fawcett wrote this hymn of Christian fellowship in 1782 when the tears of his humble Yorkshire congregation moved him to unpack his wagons and stay with them for life.',
    historyNoteKo: '존 포셋 목사가 큰 교회로 떠나려다 눈물로 붙드는 가난한 성도들의 사랑에 감동해 짐을 풀고 평생 함께하기로 결단하며 지은 성도의 교제 찬송입니다.',
  },

  // 21. 찬송가 252장 — 나의 죄를 씻기는 (Nothing But the Blood)
  {
    number: 252,
    oldNumber: 184,
    titleKo: '나의 죄를 씻기는',
    titleEn: 'Nothing But the Blood of Jesus',
    categoryId: 'grace',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 102,
    year: 1876,
    composer: 'Robert Lowry',
    composerKo: '로버트 로리',
    lyricist: 'Robert Lowry',
    lyricistKo: '로버트 로리',
    tuneName: 'PLAINFIELD',
    scriptureRefs: [
      { bookId: 58, chapter: 9, verse: 22, labelEn: 'Hebrews 9:22', labelKo: '히브리서 9:22' },
      { bookId: 62, chapter: 1, verse: 7, labelEn: '1 John 1:7', labelKo: '요한일서 1:7' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '나의 죄를 씻기는 예수의 피밖에 없네',
          '다시 정케 하기도 예수의 피밖에 없네',
        ],
        linesEn: [
          'What can wash away my sin? Nothing but the blood of Jesus;',
          'What can make me whole again? Nothing but the blood of Jesus.',
        ],
        chords: ['G | Em D7 G', 'G | Em D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '나를 정케 하기는 예수의 피밖에 없네',
          '사죄하는 증거도 예수의 피밖에 없네',
        ],
        linesEn: [
          'For my pardon, this I see, nothing but the blood of Jesus;',
          'For my cleansing this my plea, nothing but the blood of Jesus.',
        ],
        chords: ['G | Em D7 G', 'G | Em D7 G'],
      },
      {
        number: 3,
        linesKo: [
          '나의 죄 속하기는 예수의 피밖에 없네',
          '나는 공로 없으니 예수의 피밖에 없네',
        ],
        linesEn: [
          'Nothing can for sin atone, nothing but the blood of Jesus;',
          'Naught of good that I have done, nothing but the blood of Jesus.',
        ],
        chords: ['G | Em D7 G', 'G | Em D7 G'],
      },
      {
        number: 4,
        linesKo: [
          '평안함과 소망은 예수의 피밖에 없네',
          '나의 의는 이것뿐 예수의 피밖에 없네',
        ],
        linesEn: [
          'This is all my hope and peace, nothing but the blood of Jesus;',
          'This is all my righteousness, nothing but the blood of Jesus.',
        ],
        chords: ['G | Em D7 G', 'G | Em D7 G'],
      },
    ],
    chorus: {
      linesKo: [
        '예수의 흘린 피 날 희게 하오니',
        '귀하고 귀하다 예수의 피밖에 없네',
      ],
      linesEn: [
        'O precious is the flow that makes me white as snow;',
        'No other fount I know, nothing but the blood of Jesus.',
      ],
      chords: ['G | D7 G', 'G C | G D7 G'],
    },
    melody: [
      n('G4', 1, '나', 'G'), n('G4', 1, '의'), n('G4', 1, '죄'), n('A4', 1, '를'),
      n('B4', 1.5, '씻', 'G'), n('D5', 0.5, '기'), n('B4', 2, '는', 'G'),
      n('A4', 1, '예', 'D7'), n('A4', 1, '수'), n('B4', 1, '의', 'G'), n('G4', 1, '피'),
      n('A4', 1.5, '밖', 'D7'), n('A4', 0.5, '에'), n('G4', 2, '없네', 'G'),
      n('G4', 1, '다', 'G'), n('G4', 1, '시'), n('G4', 1, '정'), n('A4', 1, '케'),
      n('B4', 1.5, '하', 'G'), n('D5', 0.5, '기'), n('B4', 2, '도', 'G'),
      n('A4', 1, '예', 'D7'), n('A4', 1, '수'), n('B4', 1, '의', 'G'), n('G4', 1, '피'),
      n('A4', 1.5, '밖', 'D7'), n('A4', 0.5, '에'), n('G4', 2, '없네', 'G'),
      // Chorus
      n('D5', 1.5, '예', 'G'), n('B4', 0.5, '수'), n('A4', 1, '의', 'D7'), n('G4', 1, '흘'),
      n('A4', 2, '린', 'D7'), n('B4', 2, '피', 'G'),
      n('D5', 1.5, '날', 'G'), n('B4', 0.5, '희'), n('A4', 1, '게', 'D7'), n('G4', 1, '하'),
      n('A4', 2, '오', 'D7'), n('B4', 2, '니', 'G'),
      n('D5', 1, '귀', 'G'), n('D5', 1, '하'), n('E5', 1, '고', 'C'), n('D5', 1, '귀'),
      n('B4', 1, '하', 'G'), n('A4', 1, '다', 'D7'), n('G4', 2, '예', 'G'),
      n('A4', 1, '수', 'D7'), n('A4', 1, '의'), n('B4', 1, '피', 'G'), n('G4', 1, '밖'),
      n('A4', 1.5, '에', 'D7'), n('A4', 0.5, '없'), n('G4', 2, '네', 'G'),
    ],
    historyNote: 'Written by Robert Lowry in 1876 at Ocean Grove, New Jersey, expressing the Gospel’s simplicity in Hebrews 9:22 and 1 John 1:7.',
    historyNoteKo: '로버트 로리가 1876년 뉴저지 오션 그로브 집회에서 히브리서 9장 22절을 바탕으로 오직 예수 보혈의 복음을 단순하고 힘차게 노래한 찬송입니다.',
  },

  // 22. 찬송가 288장 — 예수로 나의 구주 삼고 (Blessed Assurance)
  {
    number: 288,
    oldNumber: 204,
    titleKo: '예수를 나의 구주 삼고',
    titleEn: 'Blessed Assurance, Jesus Is Mine',
    categoryId: 'grace',
    keySignature: 'D Major',
    timeSignature: '3/4',
    tempo: 94,
    year: 1873,
    composer: 'Phoebe P. Knapp',
    composerKo: '피비 P. 냅',
    lyricist: 'Fanny J. Crosby',
    lyricistKo: '패니 J. 크로스비',
    tuneName: 'ASSURANCE',
    scriptureRefs: [
      { bookId: 58, chapter: 10, verse: 22, labelEn: 'Hebrews 10:22', labelKo: '히브리서 10:22' },
      { bookId: 45, chapter: 8, verse: 16, labelEn: 'Romans 8:16-17', labelKo: '로마서 8:16-17' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '예수로 나의 구주 삼고 성령과 피로써 거듭나니',
          '이 세상에서 내 영혼이 하늘의 영광 누리도다',
        ],
        linesEn: [
          'Blessed assurance, Jesus is mine! O what a foretaste of glory divine!',
          'Heir of salvation, purchase of God, born of His Spirit, washed in His blood.',
        ],
        chords: ['D | G D | Bm E7 A', 'D | G D | Em A7 D'],
      },
      {
        number: 2,
        linesKo: [
          '온전히 주께 맡긴 내 영 사랑의 음성을 듣는 중에',
          '천사들 왕래하는 것과 하늘의 영광 보리로다',
        ],
        linesEn: [
          'Perfect submission, perfect delight, visions of rapture now burst on my sight;',
          'Angels descending bring from above echoes of mercy, whispers of love.',
        ],
        chords: ['D | G D | Bm E7 A', 'D | G D | Em A7 D'],
      },
      {
        number: 3,
        linesKo: [
          '주 안에 기쁨 누림으로 마음의 풍랑이 잔잔하니',
          '세상과 나는 간 곳 없고 구속한 주만 보이도다',
        ],
        linesEn: [
          'Perfect submission, all is at rest; I in my Savior am happy and blest,',
          'Watching and waiting, looking above, filled with His goodness, lost in His love.',
        ],
        chords: ['D | G D | Bm E7 A', 'D | G D | Em A7 D'],
      },
    ],
    chorus: {
      linesKo: [
        '이것이 나의 간증이요 이것이 나의 찬송일세',
        '나 사는 동안 끊임없이 구주를 찬송하리로다',
      ],
      linesEn: [
        'This is my story, this is my song, praising my Savior all the day long;',
        'This is my story, this is my song, praising my Savior all the day long.',
      ],
      chords: ['D | G D | G A7 D', 'D | G D | Em A7 D'],
    },
    melody: [
      n('F#4', 0.5, '예', 'D'), n('E4', 0.5, '수'), n('D4', 0.5, '로'),
      n('A4', 1.5, '나', 'D'), n('A4', 1, '의'), n('G4', 0.5, '구'),
      n('A4', 0.5, '주'), n('B4', 1.5, '삼', 'G'), n('A4', 1, '고', 'D'),
      n('A4', 0.5, '성'), n('F#4', 0.5, '령'), n('A4', 0.5, '과'),
      n('D5', 1.5, '피', 'D'), n('C#5', 1, '로', 'Bm'), n('C#5', 0.5, '써'),
      n('B4', 0.5, '거', 'E7'), n('A4', 1, '듭'), n('G#4', 0.5, '나'), n('A4', 1.5, '니', 'A'),
      n('F#4', 0.5, '이', 'D'), n('E4', 0.5, '세'), n('D4', 0.5, '상'),
      n('A4', 1.5, '에', 'D'), n('A4', 1, '서'), n('G4', 0.5, '내'),
      n('A4', 0.5, '영'), n('B4', 1.5, '혼', 'G'), n('A4', 1, '이', 'D'),
      n('D4', 0.5, '하'), n('E4', 0.5, '늘'), n('F#4', 0.5, '의'),
      n('G4', 1.5, '영', 'Em'), n('E4', 1, '광'), n('D4', 0.5, '누'),
      n('E4', 1, '리', 'A7'), n('D4', 2, '도다', 'D'),
      // Chorus: This is my story
      n('A4', 0.5, '이', 'D'), n('A4', 0.5, '것'), n('A4', 0.5, '이'),
      n('D5', 1.5, '나', 'D'), n('A4', 1, '의'), n('B4', 0.5, '간'),
      n('B4', 0.5, '증'), n('C#5', 1, '이'), n('D5', 1, '요', 'G'),
      n('A4', 0.5, '이', 'D'), n('A4', 0.5, '것'), n('A4', 0.5, '이'),
      n('D5', 1.5, '나', 'D'), n('C#5', 1, '의'), n('B4', 0.5, '찬'),
      n('A4', 1, '송', 'A7'), n('B4', 0.5, '일'), n('A4', 1.5, '세', 'A7'),
      n('A4', 0.5, '나', 'D'), n('A4', 0.5, '사'), n('A4', 0.5, '는'),
      n('D5', 1.5, '동', 'D'), n('A4', 1, '안'), n('B4', 0.5, '끊'),
      n('B4', 0.5, '임'), n('B4', 1, '없', 'G'), n('A4', 1, '이', 'D'),
      n('D4', 0.5, '구'), n('E4', 0.5, '주'), n('F#4', 0.5, '를'),
      n('G4', 1.5, '찬', 'Em'), n('E4', 1, '송', 'A7'), n('D4', 0.5, '하'),
      n('E4', 1, '리', 'A7'), n('D4', 2, '로다', 'D'),
    ],
    historyNote: 'When Phoebe Knapp played this new melody on her parlor piano in 1873 and asked what it said, Fanny Crosby immediately replied, “Blessed assurance, Jesus is mine!”',
    historyNoteKo: '1873년 피비 냅이 새로 작곡한 곡을 피아노로 연주하며 어떤 느낌인지 묻자, 패니 크로스비가 그 자리에서 “예수로 나의 구주 삼고”라고 화답하며 완성되었습니다.',
  },

  // 23. 찬송가 305장 — 나 같은 죄인 살리신 (Amazing Grace)
  {
    number: 305,
    oldNumber: 405,
    titleKo: '나 같은 죄인 살리신',
    titleEn: 'Amazing Grace! How Sweet the Sound',
    categoryId: 'grace',
    keySignature: 'G Major',
    timeSignature: '3/4',
    tempo: 84,
    year: 1779,
    composer: 'Early American Melody (New Britain)',
    composerKo: '미국 전통 민요',
    lyricist: 'John Newton',
    lyricistKo: '존 뉴턴',
    tuneName: 'NEW BRITAIN',
    scriptureRefs: [
      { bookId: 49, chapter: 2, verse: 8, labelEn: 'Ephesians 2:8-9', labelKo: '에베소서 2:8-9' },
      { bookId: 13, chapter: 17, verse: 16, labelEn: '1 Chronicles 17:16-17', labelKo: '역대상 17:16-17' },
      { bookId: 47, chapter: 12, verse: 9, labelEn: '2 Corinthians 12:9', labelKo: '고린도후서 12:9' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '나 같은 죄인 살리신 주 은혜 놀라워',
          '잃었던 생명 찾았고 광명을 얻었네',
        ],
        linesEn: [
          'Amazing grace! How sweet the sound that saved a wretch like me!',
          'I once was lost, but now am found, was blind, but now I see.',
        ],
        chords: ['G | C G | Em D7', 'G | C G | D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '큰 죄악에서 건지신 주 은혜 고마워',
          '나 처음 믿은 그 시간 귀하고 귀하다',
        ],
        linesEn: [
          '’Twas grace that taught my heart to fear, and grace my fears relieved;',
          'How precious did that grace appear the hour I first believed!',
        ],
        chords: ['G | C G | Em D7', 'G | C G | D7 G'],
      },
      {
        number: 3,
        linesKo: [
          '이제껏 내가 산 것도 주님의 은혜라',
          '또 나를 장차 본향에 인도해 주시리',
        ],
        linesEn: [
          'Through many dangers, toils, and snares, I have already come;',
          '’Tis grace hath brought me safe thus far, and grace will lead me home.',
        ],
        chords: ['G | C G | Em D7', 'G | C G | D7 G'],
      },
      {
        number: 4,
        linesKo: [
          '거기서 우리 영원히 주님의 은혜로',
          '해처럼 밝게 살면서 주 찬양하리라 아멘',
        ],
        linesEn: [
          'When we’ve been there ten thousand years, bright shining as the sun,',
          'We’ve no less days to sing God’s praise than when we’d first begun.',
        ],
        chords: ['G | C G | Em D7', 'G | C G | D7 G'],
      },
    ],
    melody: [
      n('D4', 1, '나', 'G'),
      n('G4', 2, '같', 'G'), n('B4', 0.5, '은'), n('G4', 0.5, '죄'),
      n('B4', 2, '인', 'G'), n('A4', 1, '살', 'D7'),
      n('G4', 2, '리', 'C'), n('E4', 1, '신', 'C'),
      n('D4', 2, '주', 'G'), n('D4', 1, '은'),
      n('G4', 2, '혜', 'G'), n('B4', 0.5, '놀'), n('G4', 0.5, '라'),
      n('B4', 2, '워', 'Em'), n('A4', 1, '잃'),
      n('D5', 3, '었', 'D7'), n('D5', 2, '던', 'D7'), n('B4', 1, '생'),
      n('D5', 1.5, '명', 'G'), n('B4', 0.5, '찾'), n('D5', 0.5, '았'), n('B4', 0.5, '고'),
      n('G4', 2, '광', 'C'), n('D4', 1, '명'),
      n('E4', 1.5, '을', 'C'), n('G4', 0.5, '얻'), n('G4', 0.5, '었'), n('E4', 0.5, '네'),
      n('D4', 2, '주', 'G'), n('D4', 1, '은'),
      n('G4', 2, '혜', 'G'), n('B4', 0.5, '놀'), n('G4', 0.5, '라'),
      n('B4', 2, '워', 'D7'), n('A4', 1, '라'),
      n('G4', 3, '아멘', 'G'),
    ],
    historyNote: 'Written by former slave-ship captain John Newton for his New Year’s Day sermon in 1773 on 1 Chronicles 17:16–17, and paired with the pentatonic American melody NEW BRITAIN in 1835.',
    historyNoteKo: '노예선 선장에서 회심해 목사가 된 존 뉴턴이 역대상 17장을 설교하며 하나님의 놀라운 구원의 은혜를 고백한 전 세계 교회의 대표 찬송입니다.',
  },

  // 24. 찬송가 310장 — 아 하나님의 은혜로 (I Know Whom I Have Believed)
  {
    number: 310,
    oldNumber: 410,
    titleKo: '아 하나님의 은혜로',
    titleEn: 'I Know Whom I Have Believed',
    categoryId: 'grace',
    keySignature: 'Eb Major',
    timeSignature: '4/4',
    tempo: 98,
    year: 1883,
    composer: 'James McGranahan',
    composerKo: '제임스 맥그래너핸',
    lyricist: 'Daniel W. Whittle',
    lyricistKo: '다니엘 W. 휘틀',
    tuneName: 'EL NATHAN',
    scriptureRefs: [
      { bookId: 55, chapter: 1, verse: 12, labelEn: '2 Timothy 1:12', labelKo: '디모데후서 1:12' },
      { bookId: 49, chapter: 2, verse: 8, labelEn: 'Ephesians 2:8', labelKo: '에베소서 2:8' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '아 하나님의 은혜로 이 쓸데없는 자',
          '왜 구속하여 주는지 난 알 수 없도다',
        ],
        linesEn: [
          'I know not why God’s wondrous grace to me He hath made known,',
          'Nor why, unworthy, Christ in love redeemed me for His own.',
        ],
        chords: ['Eb | Ab Eb | Bb7', 'Eb Ab | Eb Bb7 Eb'],
      },
      {
        number: 2,
        linesKo: [
          '왜 내게 굳센 믿음과 또 복음 주셔서',
          '내 맘이 항상 편한지 난 알 수 없도다',
        ],
        linesEn: [
          'I know not how this saving faith to me He did impart,',
          'Nor how believing in His Word wrought peace within my heart.',
        ],
        chords: ['Eb | Ab Eb | Bb7', 'Eb Ab | Eb Bb7 Eb'],
      },
      {
        number: 3,
        linesKo: [
          '왜 내게 성령 주셔서 내 마음 감동해',
          '주 예수 믿게 하는지 난 알 수 없도다',
        ],
        linesEn: [
          'I know not how the Spirit moves, convincing men of sin,',
          'Revealing Jesus through the Word, creating faith in Him.',
        ],
        chords: ['Eb | Ab Eb | Bb7', 'Eb Ab | Eb Bb7 Eb'],
      },
      {
        number: 4,
        linesKo: [
          '주 언제 강림하실지 혹 밤에 혹 낮에',
          '또 주님 만날 그 곳도 난 알 수 없도다',
        ],
        linesEn: [
          'I know not when my Lord may come, at night or noonday fair,',
          'Nor if I’ll walk the vale with Him, or meet Him in the air.',
        ],
        chords: ['Eb | Ab Eb | Bb7', 'Eb Ab | Eb Bb7 Eb'],
      },
    ],
    chorus: {
      linesKo: [
        '내가 믿고 또 의지함은 내 모든 형편 아시는 주님',
        '늘 보호해 주실 것을 나는 확실히 아네',
      ],
      linesEn: [
        'But I know whom I have believed, and am persuaded that He is able',
        'To keep that which I’ve committed unto Him against that day.',
      ],
      chords: ['Eb | Ab | Bb7 | Eb', 'Eb Ab | Eb Bb7 Eb'],
    },
    melody: [
      n('Bb4', 1, '아', 'Eb'),
      n('G4', 1, '하', 'Eb'), n('F4', 0.5, '나'), n('Eb4', 0.5, '님'), n('Eb4', 1, '의'), n('F4', 1, '은'),
      n('G4', 1.5, '혜', 'Eb'), n('Ab4', 0.5, '로'), n('G4', 1, '이'), n('G4', 1, '쓸'),
      n('F4', 1, '데', 'Bb7'), n('Eb4', 1, '없'), n('F4', 2, '는자', 'Bb7'),
      n('Bb4', 1, '왜', 'Eb'),
      n('G4', 1, '구', 'Eb'), n('F4', 0.5, '속'), n('Eb4', 0.5, '하'), n('Eb4', 1, '여'), n('F4', 1, '주'),
      n('G4', 1.5, '는', 'Eb'), n('Ab4', 0.5, '지'), n('G4', 1, '난', 'Ab'), n('F4', 1, '알', 'Bb7'),
      n('Eb4', 3, '수없도다', 'Eb'),
      // Chorus
      n('G4', 1, '내', 'Eb'), n('Bb4', 1.5, '가', 'Eb'), n('G4', 0.5, '믿'), n('Ab4', 1, '고', 'Ab'), n('C5', 1, '또'),
      n('Bb4', 1.5, '의', 'Eb'), n('G4', 0.5, '지'), n('F4', 2, '함은', 'Bb7'),
      n('F4', 1, '내', 'Bb7'), n('G4', 1, '모'), n('Ab4', 1, '든'), n('Bb4', 1, '형'),
      n('G4', 2, '편아시는', 'Eb'), n('Bb4', 2, '주님', 'Eb'),
      n('C5', 1.5, '늘', 'Ab'), n('Bb4', 0.5, '보'), n('Ab4', 1, '호'), n('G4', 1, '해', 'Eb'),
      n('F4', 1, '주', 'Bb7'), n('G4', 1, '실'), n('Ab4', 1, '것'), n('F4', 1, '을'),
      n('G4', 1.5, '나', 'Eb'), n('F4', 0.5, '는'), n('Eb4', 1, '확', 'Bb7'), n('D4', 1, '실히'),
      n('Eb4', 4, '아네', 'Eb'),
    ],
    historyNote: 'Civil War major Daniel W. Whittle wrote this hymn of unshakable trust directly on Paul’s testimony in 2 Timothy 1:12.',
    historyNoteKo: '다니엘 휘틀이 디모데후서 1장 12절의 “내가 믿는 자를 내가 알고”라는 바울의 확신을 토대로 1883년에 지은 은혜의 찬송입니다.',
  },

  // 25. 찬송가 338장 — 내 주를 가까이 하게 함은 (Nearer, My God, to Thee)
  {
    number: 338,
    oldNumber: 364,
    titleKo: '내 주를 가까이 하게 함은',
    titleEn: 'Nearer, My God, to Thee',
    categoryId: 'prayer',
    keySignature: 'F Major',
    timeSignature: '4/4',
    tempo: 84,
    year: 1856,
    composer: 'Lowell Mason',
    composerKo: '로웰 메이슨',
    lyricist: 'Sarah F. Adams',
    lyricistKo: '사라 F. 아담스',
    tuneName: 'BETHANY',
    scriptureRefs: [
      { bookId: 1, chapter: 28, verse: 11, labelEn: 'Genesis 28:11-19', labelKo: '창세기 28:11-19' },
      { bookId: 59, chapter: 4, verse: 8, labelEn: 'James 4:8', labelKo: '야고보서 4:8' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '내 주를 가까이 하게 함은 십자가 짐 같은 고생이나',
          '내 일생 소원은 늘 찬송하면서 주께 더 나가기 원합니다',
        ],
        linesEn: [
          'Nearer, my God, to Thee, nearer to Thee! E’en though it be a cross that raiseth me,',
          'Still all my song shall be, nearer, my God, to Thee, nearer, my God, to Thee, nearer to Thee!',
        ],
        chords: ['F Bb | F C7 | F Bb | F C7 F', 'F Bb | F Dm C7 | F Bb | F C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '내 고생하는 것 옛 야곱이 돌베개 베고 잠 같습니다',
          '꿈에도 소원이 늘 찬송하면서 주께 더 나가기 원합니다',
        ],
        linesEn: [
          'Though like the wanderer, the sun gone down, darkness be over me, my rest a stone;',
          'Yet in my dreams I’d be nearer, my God, to Thee, nearer, my God, to Thee, nearer to Thee!',
        ],
        chords: ['F Bb | F C7 | F Bb | F C7 F', 'F Bb | F Dm C7 | F Bb | F C7 F'],
      },
      {
        number: 3,
        linesKo: [
          '천성에 가는 길 험하여도 생명 길 되나니 은혜로다',
          '천사 날 부르니 늘 찬송하면서 주께 더 나가기 원합니다',
        ],
        linesEn: [
          'There let the way appear, steps unto heav’n; all that Thou sendest me, in mercy giv’n;',
          'Angels to beckon me nearer, my God, to Thee, nearer, my God, to Thee, nearer to Thee!',
        ],
        chords: ['F Bb | F C7 | F Bb | F C7 F', 'F Bb | F Dm C7 | F Bb | F C7 F'],
      },
      {
        number: 4,
        linesKo: [
          '야곱이 잠 깨어 일어난 후 돌단을 쌓은 것 본받아서',
          '숨질 때 되도록 늘 찬송하면서 주께 더 나가기 원합니다 아멘',
        ],
        linesEn: [
          'Then, with my waking thoughts bright with Thy praise, out of my stony griefs Bethel I’ll raise;',
          'So by my woes to be nearer, my God, to Thee, nearer, my God, to Thee, nearer to Thee!',
        ],
        chords: ['F Bb | F C7 | F Bb | F C7 F', 'F Bb | F Dm C7 | F Bb | F C7 F'],
      },
    ],
    melody: [
      n('A4', 2, '내', 'F'), n('G4', 1, '주'), n('F4', 1, '를'),
      n('F4', 1.5, '가', 'Bb'), n('D4', 0.5, '까'), n('D4', 2, '이', 'Bb'),
      n('C4', 2, '하', 'F'), n('F4', 1, '게'), n('A4', 1, '함'),
      n('G4', 4, '은', 'C7'),
      n('A4', 2, '십', 'F'), n('G4', 1, '자'), n('F4', 1, '가'),
      n('F4', 1.5, '짐', 'Bb'), n('D4', 0.5, '같'), n('D4', 2, '은', 'Bb'),
      n('C4', 1, '고', 'F'), n('F4', 1, '생'), n('A4', 1, '이', 'C7'), n('G4', 1, '나'),
      n('F4', 4, '내', 'F'),
      n('C5', 2, '일', 'F'), n('D5', 1, '생', 'Bb'), n('C5', 1, '소', 'F'),
      n('C5', 1.5, '원', 'F'), n('A4', 0.5, '은'), n('C5', 2, '늘', 'F'),
      n('C5', 2, '찬', 'F'), n('D5', 1, '송', 'Bb'), n('C5', 1, '하', 'F'),
      n('C5', 1.5, '면', 'Dm'), n('A4', 0.5, '서'), n('G4', 2, '주', 'C7'),
      n('A4', 2, '께', 'F'), n('G4', 1, '더'), n('F4', 1, '나'),
      n('F4', 1.5, '가', 'Bb'), n('D4', 0.5, '기'), n('D4', 2, '원', 'Bb'),
      n('C4', 1, '합', 'F'), n('F4', 1, '니'), n('A4', 1, '다', 'C7'), n('G4', 1, '아'),
      n('F4', 4, '멘', 'F'),
    ],
    historyNote: 'Based on Jacob’s dream at Bethel (Genesis 28:11–19), Sarah Flower Adams wrote these verses in 1841; Lowell Mason’s tender tune BETHANY (1856) made it beloved worldwide.',
    historyNoteKo: '창세기 28장 벧엘에서 돌베개를 베고 누웠던 야곱의 꿈을 바탕으로 사라 아담스가 작사하고 로웰 메이슨이 작곡한 경건한 찬송입니다.',
  },

  // 26. 찬송가 364장 — 내 기도하는 그 시간 (Sweet Hour of Prayer)
  {
    number: 364,
    oldNumber: 482,
    titleKo: '내 기도하는 그 시간',
    titleEn: 'Sweet Hour of Prayer',
    categoryId: 'prayer',
    keySignature: 'D Major',
    timeSignature: '6/8',
    tempo: 86,
    year: 1861,
    composer: 'William B. Bradbury',
    composerKo: '윌리엄 B. 브래드버리',
    lyricist: 'William W. Walford',
    lyricistKo: '윌리엄 W. 왈포드',
    tuneName: 'SWEET HOUR',
    scriptureRefs: [
      { bookId: 58, chapter: 4, verse: 16, labelEn: 'Hebrews 4:16', labelKo: '히브리서 4:16' },
      { bookId: 50, chapter: 4, verse: 6, labelEn: 'Philippians 4:6-7', labelKo: '빌립보서 4:6-7' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '내 기도하는 그 시간 그때가 가장 즐겁다',
          '이 세상 근심 걱정에 얽매인 나를 부르사',
          '내 진정 소원 주 앞에 낱낱이 바로 아뢰어',
          '큰 불행 당해 슬플 때 나 위로 받게 하시네',
        ],
        linesEn: [
          'Sweet hour of prayer! Sweet hour of prayer! That calls me from a world of care,',
          'And bids me at my Father’s throne make all my wants and wishes known.',
          'In seasons of distress and grief, my soul has often found relief,',
          'And oft escaped the tempter’s snare by thy return, sweet hour of prayer!',
        ],
        chords: ['D G | D A7', 'D G | D A7 D', 'D A7 | D G D', 'D G | D A7 D'],
      },
      {
        number: 2,
        linesKo: [
          '내 기도하는 그 시간 내게는 가장 귀하다',
          '저 광야 같은 세상을 끝없이 방황하면서',
          '위태한 길로 나갈 때 주께서 나를 이끌어',
          '그 보좌 앞에 나아가 큰 은혜 받게 하시네',
        ],
        linesEn: [
          'Sweet hour of prayer! Sweet hour of prayer! Thy wings shall my petition bear',
          'To Him whose truth and faithfulness engage the waiting soul to bless.',
          'And since He bids me seek His face, believe His Word and trust His grace,',
          'I’ll cast on Him my every care, and wait for thee, sweet hour of prayer!',
        ],
        chords: ['D G | D A7', 'D G | D A7 D', 'D A7 | D G D', 'D G | D A7 D'],
      },
    ],
    melody: [
      n('D4', 0.5, '내', 'D'),
      n('F#4', 1, '기', 'D'), n('G4', 0.5, '도'), n('A4', 1, '하'), n('A4', 0.5, '는'),
      n('B4', 1, '그', 'G'), n('C#5', 0.5, '시'), n('D5', 1, '간', 'D'), n('B4', 0.5, '그'),
      n('A4', 1, '때', 'D'), n('F#4', 0.5, '가'), n('F#4', 1, '가'), n('E4', 0.5, '장', 'A7'),
      n('D4', 1, '즐', 'D'), n('E4', 0.5, '겁', 'A7'), n('F#4', 1, '다', 'D'), n('E4', 0.5, '이'),
      n('F#4', 1, '세', 'D'), n('G4', 0.5, '상'), n('A4', 1, '근'), n('A4', 0.5, '심'),
      n('B4', 1, '걱', 'G'), n('C#5', 0.5, '정'), n('D5', 1, '에', 'D'), n('B4', 0.5, '얽'),
      n('A4', 1, '매', 'D'), n('F#4', 0.5, '인'), n('F#4', 1, '나'), n('E4', 0.5, '를', 'A7'),
      n('D4', 2, '부르사', 'D'), n('A4', 0.5, '내'),
      n('D5', 1, '진', 'D'), n('C#5', 0.5, '정'), n('D5', 1, '소'), n('B4', 0.5, '원', 'G'),
      n('A4', 1, '주', 'D'), n('F#4', 0.5, '앞'), n('A4', 1, '에', 'A7'), n('A4', 0.5, '낱'),
      n('D5', 1, '낱', 'D'), n('C#5', 0.5, '이'), n('D5', 1, '바'), n('B4', 0.5, '로', 'G'),
      n('A4', 2, '아뢰어', 'D'), n('D4', 0.5, '큰'),
      n('F#4', 1, '불', 'D'), n('G4', 0.5, '행'), n('A4', 1, '당'), n('A4', 0.5, '해'),
      n('B4', 1, '슬', 'G'), n('C#5', 0.5, '플'), n('D5', 1, '때', 'D'), n('B4', 0.5, '나'),
      n('A4', 1, '위', 'D'), n('F#4', 0.5, '로'), n('E4', 1, '받', 'A7'), n('E4', 0.5, '게'),
      n('D4', 3, '하시네', 'D'),
    ],
    historyNote: 'Dictated by blind English lay preacher William Walford in 1845 and set to William Bradbury’s flowing 6/8 melody in 1861.',
    historyNoteKo: '시각장애인 평신도 설교자 윌리엄 왈포드가 기도의 기쁨을 시로 읊고 윌리엄 브래드버리가 온화한 6/8박자 선율을 붙여 새벽기도회에서 즐겨 불립니다.',
  },

  // 27. 찬송가 369장 — 죄짐 맡은 우리 구주 (What a Friend We Have in Jesus)
  {
    number: 369,
    oldNumber: 487,
    titleKo: '죄짐 맡은 우리 구주',
    titleEn: 'What a Friend We Have in Jesus',
    categoryId: 'prayer',
    keySignature: 'F Major',
    timeSignature: '4/4',
    tempo: 92,
    year: 1868,
    composer: 'Charles C. Converse',
    composerKo: '찰스 C. 컨버스',
    lyricist: 'Joseph M. Scriven',
    lyricistKo: '조셉 M. 스크리븐',
    tuneName: 'CONVERSE',
    scriptureRefs: [
      { bookId: 40, chapter: 11, verse: 28, labelEn: 'Matthew 11:28-30', labelKo: '마태복음 11:28-30' },
      { bookId: 60, chapter: 5, verse: 7, labelEn: '1 Peter 5:7', labelKo: '베드로전서 5:7' },
      { bookId: 43, chapter: 15, verse: 15, labelEn: 'John 15:15', labelKo: '요한복음 15:15' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '죄짐 맡은 우리 구주 어찌 좋은 친군지',
          '걱정 근심 무거운 짐 우리 주께 맡기세',
          '주께 고함 없는 고로 복을 얻지 못하네',
          '사람들이 어찌하여 아뢸 줄을 모를까',
        ],
        linesEn: [
          'What a friend we have in Jesus, all our sins and griefs to bear!',
          'What a privilege to carry everything to God in prayer!',
          'O what peace we often forfeit, O what needless pain we bear,',
          'All because we do not carry everything to God in prayer!',
        ],
        chords: ['F Bb | F C7', 'F Bb | F C7 F', 'C7 F | Bb C7', 'F Bb | F C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '시험 걱정 모든 괴롬 없는 사람 누군가',
          '부질없이 낙심 말고 기도 드려 아뢰세',
          '이런 진실하신 친구 찾아볼 수 있을까',
          '우리 약함 아시오니 어찌 아니 아뢸까',
        ],
        linesEn: [
          'Have we trials and temptations? Is there trouble anywhere?',
          'We should never be discouraged; take it to the Lord in prayer!',
          'Can we find a friend so faithful who will all our sorrows share?',
          'Jesus knows our every weakness; take it to the Lord in prayer!',
        ],
        chords: ['F Bb | F C7', 'F Bb | F C7 F', 'C7 F | Bb C7', 'F Bb | F C7 F'],
      },
      {
        number: 3,
        linesKo: [
          '근심 걱정 무거운 짐 아니 진 자 누군가',
          '피난처는 우리 예수 주께 기도 드리세',
          '세상 친구 멸시하고 너를 조롱하여도',
          '예수 품에 안기어서 참된 위로 받겠네 아멘',
        ],
        linesEn: [
          'Are we weak and heavy-laden, cumbered with a load of care?',
          'Precious Savior, still our refuge—take it to the Lord in prayer!',
          'Do thy friends despise, forsake thee? Take it to the Lord in prayer!',
          'In His arms He’ll take and shield thee; thou wilt find a solace there.',
        ],
        chords: ['F Bb | F C7', 'F Bb | F C7 F', 'C7 F | Bb C7', 'F Bb | F C7 F'],
      },
    ],
    melody: [
      n('C5', 1.5, '죄', 'F'), n('C5', 0.5, '짐'), n('D5', 1, '맡'), n('C5', 1, '은'),
      n('A4', 1, '우', 'F'), n('F4', 1, '리'), n('F4', 1, '구', 'Bb'), n('D4', 1, '주'),
      n('C4', 1.5, '어', 'F'), n('F4', 0.5, '찌'), n('A4', 1, '좋'), n('F4', 1, '은'),
      n('C5', 1, '친', 'F'), n('A4', 1, '군'), n('G4', 2, '지', 'C7'),
      n('C5', 1.5, '걱', 'F'), n('C5', 0.5, '정'), n('D5', 1, '근'), n('C5', 1, '심'),
      n('A4', 1, '무', 'F'), n('F4', 1, '거'), n('F4', 1, '운', 'Bb'), n('D4', 1, '짐'),
      n('C4', 1.5, '우', 'F'), n('F4', 0.5, '리'), n('A4', 1, '주', 'C7'), n('G4', 1, '께'),
      n('F4', 3, '맡기세', 'F'), n('REST', 1),
      n('G4', 1.5, '주', 'C7'), n('F#4', 0.5, '께'), n('G4', 1, '고'), n('A4', 1, '함'),
      n('Bb4', 1, '없', 'C7'), n('G4', 1, '는'), n('A4', 2, '고로', 'F'),
      n('C5', 1.5, '복', 'F'), n('C5', 0.5, '을'), n('D5', 1, '얻', 'Bb'), n('C5', 1, '지'),
      n('A4', 1, '못', 'F'), n('F4', 1, '하'), n('G4', 2, '네', 'C7'),
      n('C5', 1.5, '사', 'F'), n('C5', 0.5, '람'), n('D5', 1, '들'), n('C5', 1, '이'),
      n('A4', 1, '어', 'F'), n('F4', 1, '찌'), n('F4', 1, '하', 'Bb'), n('D4', 1, '여'),
      n('C4', 1.5, '아', 'F'), n('F4', 0.5, '뢸'), n('A4', 1, '줄', 'C7'), n('G4', 1, '을'),
      n('F4', 4, '모를까', 'F'),
    ],
    historyNote: 'Joseph Scriven originally sent this poem in 1855 to comfort his ailing mother in Ireland; he never intended it for publication, yet it became one of Christendom’s most treasured hymns.',
    historyNoteKo: '조셉 스크리븐이 1855년 아일랜드에 계신 병든 어머니를 위로하려고 편지로 써 보낸 시로, 출판할 뜻이 없었으나 세상에 알려져 수많은 영혼을 위로했습니다.',
  },

  // 28. 찬송가 370장 — 주 안에 있는 나에게 (The Trusting Heart to Jesus Clings)
  {
    number: 370,
    oldNumber: 455,
    titleKo: '주 안에 있는 나에게',
    titleEn: 'The Trusting Heart to Jesus Clings',
    categoryId: 'prayer',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 100,
    year: 1882,
    composer: 'William J. Kirkpatrick',
    composerKo: '윌리엄 J. 커크패트릭',
    lyricist: 'Eliza E. Hewitt',
    lyricistKo: '엘리자 E. 휴잇',
    tuneName: 'TRUSTING HEART',
    scriptureRefs: [
      { bookId: 43, chapter: 15, verse: 4, labelEn: 'John 15:4-5', labelKo: '요한복음 15:4-5' },
      { bookId: 19, chapter: 23, verse: 4, labelEn: 'Psalm 23:4', labelKo: '시편 23:4' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '주 안에 있는 나에게 딴 근심 있으랴',
          '십자가 밑에 나아가 내 짐을 풀었네',
        ],
        linesEn: [
          'The trusting heart to Jesus clings, nor any ill forbodes,',
          'But at the cross of Calvary, its burden of sin unloads.',
        ],
        chords: ['G | C G | D7', 'G | C G | D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '그 두려움이 변하여 내 기도 되었고',
          '전날의 한숨 변하여 내 노래 되었네',
        ],
        linesEn: [
          'When fear and sorrow cloud the way, He turns my night to prayer;',
          'The sighs of yesterday become a song of praises there.',
        ],
        chords: ['G | C G | D7', 'G | C G | D7 G'],
      },
      {
        number: 3,
        linesKo: [
          '내 주는 자비하셔서 늘 함께 계시고',
          '내 궁핍함을 아시고 늘 채워 주시네',
        ],
        linesEn: [
          'My Lord is merciful and near, abiding every day;',
          'He knows my every hidden need and guards me all the way.',
        ],
        chords: ['G | C G | D7', 'G | C G | D7 G'],
      },
      {
        number: 4,
        linesKo: [
          '내 주와 맺은 언약은 영 불변하시니',
          '그 나라 가기까지는 늘 보호하시네',
        ],
        linesEn: [
          'The covenant He made with me shall never pass away;',
          'Until I reach His heav’nly home, He keeps me day by day.',
        ],
        chords: ['G | C G | D7', 'G | C G | D7 G'],
      },
    ],
    chorus: {
      linesKo: [
        '주님을 찬송하면서 할렐루야 할렐루야',
        '내 앞길 멀고 험해도 나 주님만 따라가리',
      ],
      linesEn: [
        'Singing I go along life’s road, praising the Lord, praising the Lord;',
        'Singing I go along life’s road, for Jesus has lifted my load.',
      ],
      chords: ['G | C G | D7 G', 'G C | G D7 G'],
    },
    melody: [
      n('D4', 1, '주', 'G'),
      n('G4', 1.5, '안', 'G'), n('A4', 0.5, '에'), n('B4', 1, '있'), n('G4', 1, '는'),
      n('C5', 1.5, '나', 'C'), n('B4', 0.5, '에'), n('A4', 2, '게', 'D7'),
      n('A4', 1, '딴', 'D7'), n('B4', 1, '근'), n('C5', 1, '심'), n('A4', 1, '있'),
      n('B4', 3, '으랴', 'G'), n('D4', 1, '십'),
      n('G4', 1.5, '자', 'G'), n('A4', 0.5, '가'), n('B4', 1, '밑'), n('G4', 1, '에'),
      n('C5', 1.5, '나', 'C'), n('B4', 0.5, '아'), n('A4', 2, '가', 'D7'),
      n('A4', 1, '내', 'D7'), n('B4', 1, '짐'), n('A4', 1, '을'), n('F#4', 1, '풀'),
      n('G4', 3, '었네', 'G'),
      // Chorus
      n('B4', 1, '주', 'G'), n('D5', 1.5, '님', 'G'), n('B4', 0.5, '을'), n('C5', 1, '찬', 'C'), n('A4', 1, '송'),
      n('B4', 1.5, '하', 'G'), n('G4', 0.5, '면'), n('A4', 2, '서', 'D7'),
      n('B4', 1, '할', 'G'), n('C5', 1, '렐'), n('D5', 2, '루야', 'G'),
      n('A4', 1, '할', 'D7'), n('B4', 1, '렐'), n('C5', 2, '루야', 'D7'),
      n('D5', 1.5, '내', 'G'), n('B4', 0.5, '앞'), n('C5', 1, '길', 'C'), n('A4', 1, '멀고'),
      n('B4', 1, '험', 'G'), n('G4', 1, '해'), n('A4', 1, '도', 'D7'), n('F#4', 1, '나주님'),
      n('G4', 4, '따라가리', 'G'),
    ],
    historyNote: 'Beloved across Korean churches for turning fear into prayer and sighs into joyful Hallelujah songs.',
    historyNoteKo: '“그 두려움이 변하여 내 기도 되었고 전날의 한숨 변하여 내 노래 되었네”라는 고백으로 한국 성도들의 기도와 감사 예배에서 가장 자주 불리는 찬송입니다.',
  },

  // 29. 찬송가 384장 — 나의 갈 길 다 가도록 (All the Way My Savior Leads Me)
  {
    number: 384,
    oldNumber: 434,
    titleKo: '나의 갈 길 다 가도록',
    titleEn: 'All the Way My Savior Leads Me',
    categoryId: 'prayer',
    keySignature: 'G Major',
    timeSignature: '3/4',
    tempo: 92,
    year: 1875,
    composer: 'Robert Lowry',
    composerKo: '로버트 로리',
    lyricist: 'Fanny J. Crosby',
    lyricistKo: '패니 J. 크로스비',
    tuneName: 'ALL THE WAY',
    scriptureRefs: [
      { bookId: 19, chapter: 23, verse: 3, labelEn: 'Psalm 23:3', labelKo: '시편 23:3' },
      { bookId: 23, chapter: 58, verse: 11, labelEn: 'Isaiah 58:11', labelKo: '이사야 58:11' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '나의 갈 길 다 가도록 예수 인도하시니',
          '내 주 안에 있는 긍휼 어찌 의심하리요',
          '믿음으로 사는 자는 하늘 위로 받겠네',
          '무슨 일을 만나든지 만사 형통하리라',
        ],
        linesEn: [
          'All the way my Savior leads me; what have I to ask beside?',
          'Can I doubt His tender mercy, who through life has been my Guide?',
          'Heav’nly peace, divinest comfort, here by faith in Him to dwell!',
          'For I know, whate’er befall me, Jesus doeth all things well.',
        ],
        chords: ['G C | G D7', 'G C | G D7 G', 'G D7 | G C', 'G Em | A7 D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '나의 갈 길 다 가도록 예수 인도하시니',
          '어려운 일 당한 때도 족한 은혜 주시네',
          '나는 심히 고단하고 영혼 매우 갈하나',
          '나의 앞에 반석에서 샘물 나게 하시네',
        ],
        linesEn: [
          'All the way my Savior leads me, cheers each winding path I tread,',
          'Gives me grace for every trial, feeds me with the living Bread.',
          'Though my weary steps may falter and my soul athirst may be,',
          'Gushing from the Rock before me, lo! a spring of joy I see.',
        ],
        chords: ['G C | G D7', 'G C | G D7 G', 'G D7 | G C', 'G Em | A7 D7 G'],
      },
      {
        number: 3,
        linesKo: [
          '나의 갈 길 다 가도록 예수 인도하시니',
          '그의 사랑 어찌 큰지 말로 할 수 없도다',
          '성령 감화 받은 영혼 하늘나라 갈 때에',
          '영영 부를 나의 찬송 예수 인도하셨네 아멘',
        ],
        linesEn: [
          'All the way my Savior leads me; O the fullness of His love!',
          'Perfect rest to me is promised in my Father’s house above.',
          'When my spirit, clothed immortal, wings its flight to realms of day,',
          'This my song through endless ages: Jesus led me all the way!',
        ],
        chords: ['G C | G D7', 'G C | G D7 G', 'G D7 | G C', 'G Em | A7 D7 G'],
      },
    ],
    melody: [
      n('B4', 1, '나', 'G'), n('A4', 1, '의'), n('G4', 1, '갈'),
      n('G4', 1.5, '길', 'G'), n('F#4', 0.5, '다'), n('E4', 1, '가', 'C'),
      n('D4', 2, '도', 'G'), n('G4', 1, '록'),
      n('B4', 1, '예', 'G'), n('C5', 1, '수'), n('D5', 1, '인'),
      n('B4', 2, '도', 'G'), n('A4', 1, '하', 'D7'),
      n('A4', 2, '시', 'D7'), n('G4', 1, '니'),
      n('B4', 1, '믿', 'G'), n('C5', 1, '음'), n('D5', 1, '으'),
      n('D5', 1.5, '로', 'G'), n('C5', 0.5, '사'), n('B4', 1, '는'),
      n('A4', 2, '자', 'D7'), n('A4', 1, '는'),
      n('B4', 1, '하', 'G'), n('C5', 1, '늘'), n('D5', 1, '위'),
      n('E5', 2, '로', 'C'), n('C5', 1, '받'),
      n('B4', 2, '겠', 'G'), n('A4', 1, '네', 'D7'),
      n('G4', 1, '무', 'G'), n('A4', 1, '슨'), n('B4', 1, '일'),
      n('C5', 1.5, '을', 'C'), n('B4', 0.5, '만'), n('A4', 1, '나'),
      n('G4', 1, '든', 'G'), n('A4', 1, '지', 'D7'), n('G4', 3, '형통하리', 'G'),
    ],
    historyNote: 'Fanny Crosby wrote this testimony in 1875 after an unexpected anonymous gift arrived at her door the very moment she prayed for rent money.',
    historyNoteKo: '패니 크로스비가 당장 필요한 집세를 놓고 기도하던 순간 뜻밖의 도움을 통해 하나님의 세밀한 인도하심을 경험하고 지은 간증 찬송입니다.',
  },

  // 30. 찬송가 405장 — 주의 친절한 팔에 안기세 (Leaning on the Everlasting Arms)
  {
    number: 405,
    oldNumber: 458,
    titleKo: '주의 친절한 팔에 안기세',
    titleEn: 'Leaning on the Everlasting Arms',
    categoryId: 'comfort',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 102,
    year: 1887,
    composer: 'Anthony J. Showalter',
    composerKo: '앤서니 J. 쇼월터',
    lyricist: 'Elisha A. Hoffman',
    lyricistKo: '엘리샤 A. 호프만',
    tuneName: 'SHOWALTER',
    scriptureRefs: [
      { bookId: 5, chapter: 33, verse: 27, labelEn: 'Deuteronomy 33:27', labelKo: '신명기 33:27' },
      { bookId: 23, chapter: 41, verse: 10, labelEn: 'Isaiah 41:10', labelKo: '이사야 41:10' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '주의 친절한 팔에 안기세 우리 맘이 평안하리니',
          '항상 기쁘고 복이 되겠네 영원하신 팔에 안기세',
        ],
        linesEn: [
          'What a fellowship, what a joy divine, leaning on the everlasting arms;',
          'What a blessedness, what a peace is mine, leaning on the everlasting arms.',
        ],
        chords: ['G | C G | G D7', 'G | C G | D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '날이 갈수록 주의 사랑이 두루 광명하게 비치고',
          '천성 가는 길 편히 가리니 영원하신 팔에 안기세',
        ],
        linesEn: [
          'O how sweet to walk in this pilgrim way, leaning on the everlasting arms;',
          'O how bright the path grows from day to day, leaning on the everlasting arms.',
        ],
        chords: ['G | C G | G D7', 'G | C G | D7 G'],
      },
      {
        number: 3,
        linesKo: [
          '주의 보좌로 나아갈 때에 기뻐 찬미 소리 외치고',
          '겁과 두려움 없어지리니 영원하신 팔에 안기세',
        ],
        linesEn: [
          'What have I to dread, what have I to fear, leaning on the everlasting arms?',
          'I have blessed peace with my Lord so near, leaning on the everlasting arms.',
        ],
        chords: ['G | C G | G D7', 'G | C G | D7 G'],
      },
    ],
    chorus: {
      linesKo: [
        '주의 팔에 그 크신 팔에 안기세',
        '주의 팔에 영원하신 팔에 안기세',
      ],
      linesEn: [
        'Leaning, leaning, safe and secure from all alarms;',
        'Leaning, leaning, leaning on the everlasting arms.',
      ],
      chords: ['G | C | G | D7', 'G | C | G D7 G'],
    },
    melody: [
      n('D4', 0.5, '주', 'G'), n('E4', 0.5, '의'), n('G4', 1, '친'), n('G4', 1, '절'), n('G4', 1, '한'),
      n('B4', 1, '팔', 'G'), n('A4', 1, '에'), n('G4', 2, '안기세', 'G'),
      n('C5', 1, '우', 'C'), n('C5', 0.5, '리'), n('B4', 0.5, '맘'), n('A4', 1, '이'), n('G4', 1, '평'),
      n('A4', 4, '안하리니', 'D7'),
      n('D4', 0.5, '항', 'G'), n('E4', 0.5, '상'), n('G4', 1, '기'), n('G4', 1, '쁘'), n('G4', 1, '고'),
      n('B4', 1, '복', 'G'), n('A4', 1, '이'), n('G4', 2, '되겠네', 'G'),
      n('C5', 1, '영', 'C'), n('B4', 1, '원'), n('A4', 1, '하', 'D7'), n('F#4', 1, '신'),
      n('G4', 4, '팔에안기세', 'G'),
      // Chorus: Leaning, leaning
      n('B4', 2, '주', 'G'), n('G4', 2, '의팔에'),
      n('C5', 2, '그', 'C'), n('A4', 2, '크신팔'),
      n('B4', 1, '안', 'G'), n('B4', 1, '기'), n('A4', 1, '세', 'D7'), n('G4', 1, '주'),
      n('A4', 4, '의팔에', 'D7'),
      n('B4', 2, '주', 'G'), n('G4', 2, '의팔에'),
      n('C5', 2, '영', 'C'), n('A4', 2, '원하신'),
      n('B4', 1, '팔', 'G'), n('A4', 1, '에', 'D7'), n('G4', 2, '안기세', 'G'),
    ],
    historyNote: 'Inspired by Deuteronomy 33:27 (“underneath are the everlasting arms”) when Anthony Showalter wrote letters of condolence to two grieving former students in 1887.',
    historyNoteKo: '쇼월터가 1887년 상실의 슬픔에 잠긴 제자들에게 신명기 33장 27절(“영원하신 팔이 네 아래에 있도다”)로 위로 편지를 쓰며 탄생한 찬송입니다.',
  },

  // 31. 찬송가 413장 — 내 평생에 가는 길 (It Is Well with My Soul)
  {
    number: 413,
    oldNumber: 470,
    titleKo: '내 평생에 가는 길',
    titleEn: 'It Is Well with My Soul',
    categoryId: 'comfort',
    keySignature: 'C Major',
    timeSignature: '4/4',
    tempo: 88,
    year: 1876,
    composer: 'Philip P. Bliss',
    composerKo: '필립 P. 블리스',
    lyricist: 'Horatio G. Spafford',
    lyricistKo: '호레이쇼 G. 스패포드',
    tuneName: 'VILLE DU HAVRE',
    scriptureRefs: [
      { bookId: 19, chapter: 46, verse: 1, labelEn: 'Psalm 46:1-3', labelKo: '시편 46:1-3' },
      { bookId: 50, chapter: 4, verse: 7, labelEn: 'Philippians 4:7', labelKo: '빌립보서 4:7' },
      { bookId: 51, chapter: 2, verse: 14, labelEn: 'Colossians 2:14', labelKo: '골로새서 2:14' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '내 평생에 가는 길 순탄하여 늘 잔잔한 강 같든지',
          '큰 풍파로 무섭고 어렵든지 나의 영혼은 늘 편하다',
        ],
        linesEn: [
          'When peace, like a river, attendeth my way, when sorrows like sea billows roll;',
          'Whatever my lot, Thou hast taught me to say, “It is well, it is well with my soul.”',
        ],
        chords: ['C | G7 C | Am D7 G', 'C F | D7 G | C F G7 C'],
      },
      {
        number: 2,
        linesKo: [
          '저 마귀는 우리를 삼키려고 입 벌리고 달려와도',
          '주 예수는 우리의 대장 되니 끝내 싸워서 이기리라',
        ],
        linesEn: [
          'Though Satan should buffet, though trials should come, let this blest assurance control,',
          'That Christ has regarded my helpless estate, and hath shed His own blood for my soul.',
        ],
        chords: ['C | G7 C | Am D7 G', 'C F | D7 G | C F G7 C'],
      },
      {
        number: 3,
        linesKo: [
          '내 지은 죄 주홍빛 같더라도 주 예수께 다 아뢰면',
          '그 십자가 피로써 다 씻으사 흰 눈보다 더 희어지리',
        ],
        linesEn: [
          'My sin—O the bliss of this glorious thought!—my sin, not in part but the whole,',
          'Is nailed to the cross, and I bear it no more, praise the Lord, praise the Lord, O my soul!',
        ],
        chords: ['C | G7 C | Am D7 G', 'C F | D7 G | C F G7 C'],
      },
      {
        number: 4,
        linesKo: [
          '저 공중에 구름이 일어나며 큰 나팔이 울릴 때에',
          '주 오셔서 세상을 심판해도 나의 영혼은 겁 없으리',
        ],
        linesEn: [
          'And, Lord, haste the day when my faith shall be sight, the clouds be rolled back as a scroll;',
          'The trump shall resound, and the Lord shall descend, even so, it is well with my soul.',
        ],
        chords: ['C | G7 C | Am D7 G', 'C F | D7 G | C F G7 C'],
      },
    ],
    chorus: {
      linesKo: ['내 영혼 평안해 내 영혼 내 영혼 평안해'],
      linesEn: ['It is well with my soul, it is well, it is well with my soul.'],
      chords: ['C G7 | C | F G7 | C'],
    },
    melody: [
      n('G4', 1, '내', 'C'),
      n('G4', 2, '평', 'C'), n('F4', 1, '생'), n('E4', 1, '에'),
      n('E4', 2, '가', 'C'), n('D4', 1, '는', 'G7'), n('E4', 1, '길'),
      n('F4', 1, '순', 'Dm'), n('A4', 1, '탄', 'F'), n('G4', 1, '하', 'G7'), n('F4', 1, '여'),
      n('E4', 3, '늘', 'C'), n('G4', 1, '잔'),
      n('C5', 2, '잔', 'C'), n('B4', 1, '한', 'G'), n('A4', 1, '강', 'Am'),
      n('A4', 2, '같', 'D7'), n('G4', 1, '든'), n('F#4', 1, '지'),
      n('G4', 3, '큰', 'G'), n('G4', 1, '풍'),
      n('C5', 2, '파', 'C'), n('C5', 1, '로'), n('B4', 1, '무'),
      n('A4', 2, '섭', 'F'), n('A4', 1, '고'), n('A4', 1, '어'),
      n('D5', 2, '렵', 'D7'), n('D5', 1, '든'), n('C5', 1, '지'),
      n('B4', 2, '나', 'G'), n('A4', 1, '의'), n('G4', 1, '영'),
      n('C5', 2, '혼', 'C'), n('C5', 1, '은', 'F'), n('C5', 1, '늘'),
      n('C5', 2, '편', 'C'), n('B4', 1, '하', 'G7'), n('C5', 1, '다'),
      n('C5', 3, '내', 'C'), n('REST', 1),
      // Chorus: It is well with my soul
      n('G4', 2, '내', 'C'), n('G4', 2, '영혼'),
      n('G4', 3, '평안해', 'G7'), n('G4', 1, '내'),
      n('A4', 2, '영', 'F'), n('A4', 2, '혼'),
      n('A4', 3, '내영혼', 'F'), n('A4', 1, '평'),
      n('G4', 2, '안', 'C'), n('C5', 1, '해', 'C'), n('C5', 1, '평'),
      n('C5', 2, '안', 'G7'), n('B4', 2, '해'),
      n('C5', 4, '아멘', 'C'),
    ],
    historyNote: 'Horatio Spafford wrote this triumphant confession of peace in 1873 as his ship crossed the exact Atlantic waters where his four daughters perished in the sinking of the Ville du Havre.',
    historyNoteKo: '호레이쇼 스패포드가 1873년 대서양 침몰 사고로 네 딸을 잃고 그 해역을 지나며 눈물 속에서 고백한 “내 영혼 평안해”의 불멸의 찬송입니다.',
  },

  // 32. 찬송가 438장 — 내 영혼이 은총 입어 (Since Christ My Soul from Sin Set Free)
  {
    number: 438,
    oldNumber: 495,
    titleKo: '내 영혼이 은총 입어',
    titleEn: 'Since Christ My Soul from Sin Set Free',
    categoryId: 'comfort',
    keySignature: 'F Major',
    timeSignature: '4/4',
    tempo: 100,
    year: 1898,
    composer: 'James M. Black',
    composerKo: '제임스 M. 블랙',
    lyricist: 'Charles F. Butler',
    lyricistKo: '찰스 F. 버틀러',
    tuneName: 'WHERE JESUS IS, ’TIS HEAVEN',
    scriptureRefs: [
      { bookId: 42, chapter: 17, verse: 21, labelEn: 'Luke 17:21', labelKo: '누가복음 17:21' },
      { bookId: 45, chapter: 14, verse: 17, labelEn: 'Romans 14:17', labelKo: '로마서 14:17' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '내 영혼이 은총 입어 중한 죄짐 벗고 보니',
          '슬픔 많은 이 세상도 천국으로 화하도다',
        ],
        linesEn: [
          'Since Christ my soul from sin set free, this world has been a heav’n to me;',
          'And ’mid earth’s sorrows and its woe, ’tis heav’n my Jesus here to know.',
        ],
        chords: ['F | Bb F | C7', 'F Bb | F C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '주의 얼굴 뵙기 전에 멀리 뵈던 하늘나라',
          '내 맘속에 이뤄지니 날로 날로 가깝도다',
        ],
        linesEn: [
          'Once heaven seemed a far-off place, till Jesus showed His smiling face;',
          'Now it’s begun within my soul, ’twill last while endless ages roll.',
        ],
        chords: ['F | Bb F | C7', 'F Bb | F C7 F'],
      },
      {
        number: 3,
        linesKo: [
          '높은 산이 거친 들이 초막이나 궁궐이나',
          '내 주 예수 모신 곳이 그 어디나 하늘나라',
        ],
        linesEn: [
          'What matters where on earth we dwell? On mountain top, or in the dell?',
          'In cottage, or a mansion fair, where Jesus is, ’tis heaven there.',
        ],
        chords: ['F | Bb F | C7', 'F Bb | F C7 F'],
      },
    ],
    chorus: {
      linesKo: [
        '할렐루야 찬양하세 내 모든 죄 사함 받고',
        '주 예수와 동행하니 그 어디나 하늘나라',
      ],
      linesEn: [
        'O hallelujah, yes, ’tis heav’n, ’tis heav’n to know my sins forgiv’n!',
        'On land or sea, what matters where? Where Jesus is, ’tis heaven there.',
      ],
      chords: ['F | Bb F | C7', 'F Bb | F C7 F'],
    },
    melody: [
      n('C4', 0.5, '내', 'F'), n('F4', 0.5, '영'),
      n('A4', 1, '혼', 'F'), n('A4', 0.5, '이'), n('A4', 0.5, '은'), n('G4', 1, '총'), n('F4', 1, '입'),
      n('G4', 1, '어', 'C7'), n('G4', 0.5, '중'), n('G4', 0.5, '한'), n('F4', 1, '죄'), n('D4', 1, '짐', 'Bb'),
      n('C4', 2, '벗고', 'F'), n('F4', 1, '보'), n('G4', 1, '니'),
      n('A4', 1, '슬', 'F'), n('A4', 0.5, '픔'), n('A4', 0.5, '많'), n('G4', 1, '은'), n('F4', 1, '이'),
      n('D4', 1, '세', 'Bb'), n('F4', 1, '상'), n('G4', 1, '도', 'C7'), n('A4', 1, '천'),
      n('G4', 1, '국', 'C7'), n('F4', 3, '화하도다', 'F'),
      // Chorus
      n('C5', 1.5, '할', 'F'), n('C5', 0.5, '렐'), n('C5', 1, '루'), n('A4', 1, '야'),
      n('D5', 1.5, '찬', 'Bb'), n('D5', 0.5, '양'), n('C5', 2, '하세', 'F'),
      n('A4', 1, '내', 'F'), n('A4', 0.5, '모'), n('A4', 0.5, '든'), n('G4', 1, '죄', 'C7'), n('F4', 1, '사함'),
      n('G4', 3, '받고', 'C7'), n('C4', 1, '주'),
      n('A4', 1.5, '예', 'F'), n('A4', 0.5, '수'), n('Bb4', 1, '와', 'Bb'), n('D5', 1, '동행'),
      n('C5', 1, '하', 'F'), n('A4', 1, '니'), n('G4', 1, '그', 'C7'), n('F4', 1, '어디'),
      n('G4', 1, '나', 'C7'), n('F4', 3, '하늘나라', 'F'),
    ],
    historyNote: 'Beloved throughout Korea for verse 3: “Whether mountain or wilderness, hut or palace—wherever my Lord Jesus dwells is heaven.”',
    historyNoteKo: '“초막이나 궁궐이나 내 주 예수 모신 곳이 그 어디나 하늘나라”라는 3절 가사로 한국 기독교 신앙의 대표적 고백이 된 찬송입니다.',
  },

  // 33. 찬송가 449장 — 예수 따라가며 (Trust and Obey)
  {
    number: 449,
    oldNumber: 377,
    titleKo: '예수 따라가며',
    titleEn: 'Trust and Obey',
    categoryId: 'devotion',
    keySignature: 'F Major',
    timeSignature: '3/4',
    tempo: 102,
    year: 1887,
    composer: 'Daniel B. Towner',
    composerKo: '다니엘 B. 타우너',
    lyricist: 'John H. Sammis',
    lyricistKo: '존 H. 새미스',
    tuneName: 'TRUST AND OBEY',
    scriptureRefs: [
      { bookId: 43, chapter: 14, verse: 15, labelEn: 'John 14:15', labelKo: '요한복음 14:15' },
      { bookId: 20, chapter: 3, verse: 5, labelEn: 'Proverbs 3:5-6', labelKo: '잠언 3:5-6' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '예수 따라가며 복음 순종하면 우리 행할 길 환하겠네',
          '주를 의지하며 순종하는 자를 주가 늘 함께 하시리라',
        ],
        linesEn: [
          'When we walk with the Lord in the light of His Word, what a glory He sheds on our way!',
          'While we do His good will, He abides with us still, and with all who will trust and obey.',
        ],
        chords: ['F | C7 F | Bb F C7', 'F | C7 F | Bb C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '해를 당하거나 우리 고생할 때 주가 곧 없이 해 주시네',
          '주를 의지하며 순종하는 자를 주가 안위해 주시리라',
        ],
        linesEn: [
          'Not a shadow can rise, not a cloud in the skies, but His smile quickly drives it away;',
          'Not a doubt or a fear, not a sigh or a tear, can abide while we trust and obey.',
        ],
        chords: ['F | C7 F | Bb F C7', 'F | C7 F | Bb C7 F'],
      },
      {
        number: 3,
        linesKo: [
          '남의 짐을 지고 슬픔 위로하면 주가 상급을 주시리라',
          '주를 의지하며 순종하는 자를 항상 복 내려 주시리라',
        ],
        linesEn: [
          'Not a burden we bear, not a sorrow we share, but our toil He doth richly repay;',
          'Not a grief or a loss, not a frown or a cross, but is blest if we trust and obey.',
        ],
        chords: ['F | C7 F | Bb F C7', 'F | C7 F | Bb C7 F'],
      },
    ],
    chorus: {
      linesKo: ['의지하고 순종하는 길은 예수 안에 즐겁고 복된 길이로다'],
      linesEn: ['Trust and obey, for there’s no other way to be happy in Jesus, but to trust and obey.'],
      chords: ['C7 F | Bb F | C7 F'],
    },
    melody: [
      n('C4', 1, '예', 'F'),
      n('F4', 1, '수', 'F'), n('A4', 1, '따'), n('A4', 1, '라'),
      n('G4', 2, '가', 'C7'), n('F4', 1, '며', 'F'),
      n('G4', 1, '복', 'C7'), n('Bb4', 1, '음'), n('Bb4', 1, '순'),
      n('A4', 2, '종', 'F'), n('A4', 1, '하'),
      n('C5', 1, '면', 'F'), n('C5', 1, '우'), n('D5', 1, '리', 'Bb'),
      n('C5', 1, '행', 'F'), n('A4', 1, '할'), n('F4', 1, '길'),
      n('G4', 2, '환하겠네', 'C7'), n('C4', 1, '주'),
      n('F4', 1, '를', 'F'), n('A4', 1, '의'), n('A4', 1, '지'),
      n('G4', 2, '하', 'C7'), n('F4', 1, '며', 'F'),
      n('G4', 1, '순', 'C7'), n('Bb4', 1, '종'), n('Bb4', 1, '하'),
      n('A4', 2, '는', 'F'), n('A4', 1, '자'),
      n('C5', 1, '를', 'F'), n('D5', 1, '주', 'Bb'), n('C5', 1, '가', 'F'),
      n('A4', 1, '늘', 'F'), n('G4', 1, '함', 'C7'), n('F4', 2, '께하시리', 'F'),
      // Chorus: Trust and obey
      n('C5', 1, '의', 'C7'), n('Bb4', 1, '지'), n('G4', 1, '하'),
      n('A4', 2, '고', 'F'), n('A4', 1, '순'),
      n('Bb4', 1, '종', 'Bb'), n('D5', 1, '하'), n('C5', 1, '는', 'F'),
      n('G4', 2, '길은', 'C7'), n('C5', 1, '예'),
      n('C5', 1, '수', 'F'), n('A4', 1, '안'), n('F4', 1, '에'),
      n('Bb4', 1, '즐', 'Bb'), n('A4', 1, '겁', 'F'), n('G4', 1, '고', 'C7'),
      n('A4', 1, '복', 'F'), n('G4', 1, '된', 'C7'), n('F4', 3, '길이로다', 'F'),
    ],
    historyNote: 'Born at a D. L. Moody revival in 1886 when a young convert testified, “I’m not quite sure, but I’m going to trust, and I’m going to obey.”',
    historyNoteKo: '1886년 무디 부흥 집회에서 한 청년이 “다 알지는 못하지만 주님을 의지하고 순종하겠다”고 간증한 말에 감동받아 지어진 찬송입니다.',
  },

  // 34. 찬송가 478장 — 참 아름다워라 (This Is My Father's World / Terra Beata)
  {
    number: 478,
    oldNumber: 78,
    titleKo: '참 아름다워라',
    titleEn: 'This Is My Father’s World',
    categoryId: 'worship',
    keySignature: 'D Major',
    timeSignature: '4/4',
    tempo: 100,
    year: 1901,
    composer: 'Franklin L. Sheppard',
    composerKo: '프랭클린 L. 셰퍼드',
    lyricist: 'Maltbie D. Babcock',
    lyricistKo: '몰트비 D. 밥콕',
    tuneName: 'TERRA BEATA',
    scriptureRefs: [
      { bookId: 19, chapter: 24, verse: 1, labelEn: 'Psalm 24:1', labelKo: '시편 24:1' },
      { bookId: 1, chapter: 1, verse: 31, labelEn: 'Genesis 1:31', labelKo: '창세기 1:31' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '참 아름다워라 주님의 세계는 저 솔로몬의 옷보다 더 고운 백합화',
          '주 찬송하는 듯 저 맑은 새소리 내 아버지의 지으신 그 솜씨 깊도다',
        ],
        linesEn: [
          'This is my Father’s world, and to my list’ning ears all nature sings, and round me rings the music of the spheres.',
          'This is my Father’s world: I rest me in the thought of rocks and trees, of skies and seas—His hand the wonders wrought.',
        ],
        chords: ['D A7 | Bm G D A7', 'D A7 | G D A7 D'],
      },
      {
        number: 2,
        linesKo: [
          '참 아름다워라 주님의 세계는 저 아침 해와 저녁 놀 밤하늘 빛난 별',
          '망망한 바다와 늘 푸른 봉우리 다 주 하나님 영광을 잘 드러내도다',
        ],
        linesEn: [
          'This is my Father’s world: the birds their carols raise, the morning light, the lily white, declare their Maker’s praise.',
          'This is my Father’s world: He shines in all that’s fair; in the rustling grass I hear Him pass, He speaks to me ev’rywhere.',
        ],
        chords: ['D A7 | Bm G D A7', 'D A7 | G D A7 D'],
      },
      {
        number: 3,
        linesKo: [
          '참 아름다워라 주님의 세계는 저 산에 부는 바람과 잔잔한 시냇물',
          '그 소리 가운데 주 음성 들리니 주 하나님의 큰 뜻을 나 알 듯하도다',
        ],
        linesEn: [
          'This is my Father’s world: O let me ne’er forget that though the wrong seems oft so strong, God is the Ruler yet.',
          'This is my Father’s world: the battle is not done; Jesus who died shall be satisfied, and earth and heav’n be one.',
        ],
        chords: ['D A7 | Bm G D A7', 'D A7 | G D A7 D'],
      },
    ],
    melody: [
      n('D4', 1, '참', 'D'),
      n('F#4', 1, '아', 'D'), n('G4', 1, '름'), n('A4', 1, '다'), n('D5', 1, '워'),
      n('B4', 2, '라', 'G'), n('A4', 2, '주', 'D'),
      n('F#4', 1, '님', 'D'), n('E4', 1, '의', 'A7'), n('D4', 1, '세', 'Bm'), n('E4', 1, '계'),
      n('F#4', 2, '는', 'D'), n('E4', 2, '저', 'A7'),
      n('D4', 1, '솔', 'D'), n('F#4', 1, '로'), n('G4', 1, '몬'), n('A4', 1, '의'),
      n('B4', 1, '옷', 'G'), n('D5', 1, '보'), n('C#5', 1, '다', 'A7'), n('B4', 1, '더'),
      n('A4', 3, '고운백합화', 'D'), n('A4', 1, '주'),
      n('D5', 1, '찬', 'D'), n('C#5', 1, '송'), n('B4', 1, '하', 'G'), n('A4', 1, '는'),
      n('B4', 1, '듯', 'G'), n('A4', 1, '저', 'D'), n('F#4', 1, '맑'), n('E4', 1, '은'),
      n('D4', 1, '새', 'D'), n('F#4', 1, '소'), n('A4', 2, '리', 'A7'),
      n('B4', 1, '내', 'G'), n('D5', 1, '아'), n('C#5', 1, '버', 'A7'), n('B4', 1, '지'),
      n('A4', 1, '지', 'D'), n('F#4', 1, '으'), n('E4', 1, '신', 'A7'), n('D4', 3, '솜씨깊도다', 'D'),
    ],
    historyNote: 'Pastor Maltbie Babcock loved morning walks along Lake Ontario, telling friends he was “going out to see my Father’s world.”',
    historyNoteKo: '몰트비 밥콕 목사가 매일 아침 자연을 산책하며 “아버지의 세계를 보러 간다”고 말하던 신앙 고백이 담긴 아름다운 창조 찬송입니다.',
  },

  // 35. 찬송가 488장 — 이 몸의 소망 무엔가 (My Hope Is Built on Nothing Less / Solid Rock)
  {
    number: 488,
    oldNumber: 539,
    titleKo: '이 몸의 소망 무엔가',
    titleEn: 'My Hope Is Built on Nothing Less (The Solid Rock)',
    categoryId: 'comfort',
    keySignature: 'F Major',
    timeSignature: '3/4',
    tempo: 100,
    year: 1863,
    composer: 'William B. Bradbury',
    composerKo: '윌리엄 B. 브래드버리',
    lyricist: 'Edward Mote',
    lyricistKo: '에드워드 모트',
    tuneName: 'SOLID ROCK',
    scriptureRefs: [
      { bookId: 40, chapter: 7, verse: 24, labelEn: 'Matthew 7:24-25', labelKo: '마태복음 7:24-25' },
      { bookId: 46, chapter: 3, verse: 11, labelEn: '1 Corinthians 3:11', labelKo: '고린도전서 3:11' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '이 몸의 소망 무엔가 우리 주 예수뿐일세',
          '우리 주 예수 밖에는 믿을 이 아주 없도다',
        ],
        linesEn: [
          'My hope is built on nothing less than Jesus’ blood and righteousness;',
          'I dare not trust the sweetest frame, but wholly lean on Jesus’ name.',
        ],
        chords: ['F | C7 F', 'F Bb | C7 F'],
      },
      {
        number: 2,
        linesKo: [
          '무섭게 바람 부는 밤 물결이 높이 설렐 때',
          '우리 주 크신 은혜에 소망의 닻을 주리라',
        ],
        linesEn: [
          'When darkness veils His lovely face, I rest on His unchanging grace;',
          'In every high and stormy gale, my anchor holds within the veil.',
        ],
        chords: ['F | C7 F', 'F Bb | C7 F'],
      },
      {
        number: 3,
        linesKo: [
          '세상에 믿던 모든 것 끊어질 그날 되어도',
          '구주의 언약 믿사와 내 소망 더욱 크리라',
        ],
        linesEn: [
          'His oath, His covenant, His blood support me in the whelming flood;',
          'When all around my soul gives way, He then is all my hope and stay.',
        ],
        chords: ['F | C7 F', 'F Bb | C7 F'],
      },
      {
        number: 4,
        linesKo: [
          '바라던 천국 올라가 하나님 앞에 뵈올 때',
          '구주의 의를 힘입어 어엿이 바로 서리라',
        ],
        linesEn: [
          'When He shall come with trumpet sound, O may I then in Him be found;',
          'Dressed in His righteousness alone, faultless to stand before the throne.',
        ],
        chords: ['F | C7 F', 'F Bb | C7 F'],
      },
    ],
    chorus: {
      linesKo: ['주 나의 반석이시니 그 위에 내가 서리라 그 위에 내가 서리라'],
      linesEn: ['On Christ, the solid Rock, I stand; all other ground is sinking sand, all other ground is sinking sand.'],
      chords: ['F Bb | F C7 | F Bb | C7 F'],
    },
    melody: [
      n('C4', 1, '이', 'F'),
      n('F4', 1, '몸', 'F'), n('A4', 1, '의'), n('C5', 1, '소'),
      n('A4', 1, '망', 'F'), n('G4', 1, '무', 'C7'), n('F4', 1, '엔'),
      n('G4', 2, '가', 'C7'), n('G4', 1, '우'),
      n('G4', 1, '리', 'C7'), n('G4', 1, '주'), n('A4', 1, '예'),
      n('Bb4', 1, '수', 'Bb'), n('A4', 1, '뿐', 'F'), n('G4', 1, '일'),
      n('A4', 2, '세', 'F'), n('C5', 1, '우'),
      n('C5', 1, '리', 'F'), n('C5', 1, '주'), n('D5', 1, '예', 'Bb'),
      n('C5', 1, '수', 'F'), n('A4', 1, '밖'), n('F4', 1, '에'),
      n('G4', 2, '는', 'C7'), n('A4', 1, '믿'),
      n('Bb4', 1, '을', 'Bb'), n('A4', 1, '이', 'F'), n('G4', 1, '아', 'C7'),
      n('F4', 2, '주없도다', 'F'),
      // Chorus: On Christ the solid Rock I stand
      n('C5', 1, '주', 'F'),
      n('C5', 1, '나', 'F'), n('C5', 1, '의'), n('D5', 1, '반', 'Bb'),
      n('C5', 2, '석', 'F'), n('A4', 1, '이시니'),
      n('Bb4', 1, '그', 'Bb'), n('Bb4', 1, '위'), n('Bb4', 1, '에'),
      n('A4', 1, '내', 'F'), n('A4', 1, '가'), n('A4', 1, '서'),
      n('G4', 2, '리라', 'C7'), n('C4', 1, '그'),
      n('F4', 1, '위', 'F'), n('F4', 1, '에'), n('G4', 1, '내', 'C7'),
      n('A4', 1, '가', 'F'), n('G4', 1, '서', 'C7'), n('F4', 3, '리라', 'F'),
    ],
    historyNote: 'Cabinetmaker Edward Mote conceived the refrain “On Christ, the solid Rock, I stand” while walking to work in London in 1834.',
    historyNoteKo: '영국 목수였던 에드워드 모트가 1834년 출근길에 “반석 되신 그리스도 위에 내가 서리라”는 영감을 받아 지은 견고한 믿음의 찬송입니다.',
  },

  // 36. 찬송가 542장 — 구주 예수 의지함이 ('Tis So Sweet to Trust in Jesus)
  {
    number: 542,
    oldNumber: 340,
    titleKo: '구주 예수 의지함이',
    titleEn: '’Tis So Sweet to Trust in Jesus',
    categoryId: 'devotion',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 96,
    year: 1882,
    composer: 'William J. Kirkpatrick',
    composerKo: '윌리엄 J. 커크패트릭',
    lyricist: 'Louisa M. R. Stead',
    lyricistKo: '루이자 M. R. 스테드',
    tuneName: 'TRUST IN JESUS',
    scriptureRefs: [
      { bookId: 20, chapter: 3, verse: 5, labelEn: 'Proverbs 3:5', labelKo: '잠언 3:5' },
      { bookId: 19, chapter: 37, verse: 5, labelEn: 'Psalm 37:5', labelKo: '시편 37:5' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '구주 예수 의지함이 심히 기쁜 일일세',
          '영생 허락 받았으니 의심 아주 없도다',
        ],
        linesEn: [
          '’Tis so sweet to trust in Jesus, just to take Him at His word;',
          'Just to rest upon His promise, just to know, “Thus saith the Lord.”',
        ],
        chords: ['G C | G D7', 'G C | G D7 G'],
      },
      {
        number: 2,
        linesKo: [
          '구주 예수 의지함이 심히 기쁜 일일세',
          '주를 믿는 나의 맘을 그의 피에 적시네',
        ],
        linesEn: [
          'O how sweet to trust in Jesus, just to trust His cleansing blood;',
          'Just in simple faith to plunge me ’neath the healing, cleansing flood!',
        ],
        chords: ['G C | G D7', 'G C | G D7 G'],
      },
      {
        number: 3,
        linesKo: [
          '구주 예수 의지하여 죄악 벗어 버리네',
          '안위 받고 영생함을 주께 모두 얻었네',
        ],
        linesEn: [
          'Yes, ’tis sweet to trust in Jesus, just from sin and self to cease;',
          'Just from Jesus simply taking life and rest, and joy and peace.',
        ],
        chords: ['G C | G D7', 'G C | G D7 G'],
      },
      {
        number: 4,
        linesKo: [
          '구주 예수 의지하여 구원함을 얻었네',
          '영원무궁 지나도록 주여 함께 하소서',
        ],
        linesEn: [
          'I’m so glad I learned to trust Thee, precious Jesus, Savior, Friend;',
          'And I know that Thou art with me, wilt be with me to the end.',
        ],
        chords: ['G C | G D7', 'G C | G D7 G'],
      },
    ],
    chorus: {
      linesKo: [
        '예수 예수 믿는 것은 받은 증거 많도다',
        '예수 예수 귀한 예수 믿음 더욱 주소서',
      ],
      linesEn: [
        'Jesus, Jesus, how I trust Him! How I’ve proved Him o’er and o’er!',
        'Jesus, Jesus, precious Jesus! O for grace to trust Him more!',
      ],
      chords: ['G | C G | D7', 'G C | G D7 G'],
    },
    melody: [
      n('B4', 1, '구', 'G'), n('B4', 1, '주'), n('A4', 0.5, '예'), n('G4', 0.5, '수'), n('A4', 1, '의', 'D7'),
      n('B4', 1, '지', 'G'), n('G4', 1, '함'), n('E4', 2, '이', 'C'),
      n('D4', 1, '심', 'G'), n('G4', 1, '히'), n('B4', 1, '기'), n('A4', 1, '쁜'),
      n('G4', 1, '일', 'G'), n('A4', 1, '일', 'D7'), n('A4', 2, '세', 'D7'),
      n('B4', 1, '영', 'G'), n('B4', 1, '생'), n('A4', 0.5, '허'), n('G4', 0.5, '락'), n('A4', 1, '받', 'D7'),
      n('B4', 1, '았', 'G'), n('G4', 1, '으'), n('E4', 2, '니', 'C'),
      n('D4', 1, '의', 'G'), n('G4', 1, '심'), n('B4', 1, '아'), n('A4', 1, '주', 'D7'),
      n('G4', 4, '없도다', 'G'),
      // Chorus: Jesus, Jesus, how I trust Him
      n('D5', 2, '예', 'G'), n('B4', 2, '수'),
      n('C5', 2, '예', 'C'), n('A4', 2, '수'),
      n('B4', 1, '믿', 'G'), n('B4', 1, '는'), n('A4', 1, '것', 'D7'), n('G4', 1, '은'),
      n('A4', 4, '증거많도다', 'D7'),
      n('D5', 2, '예', 'G'), n('B4', 2, '수'),
      n('C5', 2, '예', 'C'), n('A4', 2, '수'),
      n('B4', 1, '귀', 'G'), n('A4', 1, '한', 'D7'), n('G4', 1, '예'), n('A4', 1, '수', 'D7'),
      n('G4', 4, '믿음주소서', 'G'),
    ],
    historyNote: 'Louisa Stead wrote this hymn in 1882 after losing her husband while he rescued a drowning boy off Long Island, later serving 25 years as a missionary in South Africa.',
    historyNoteKo: '루이자 스테드가 물에 빠진 소년을 구하다 남편을 잃은 아픔 속에서도 주님을 신뢰하는 믿음으로 지어, 남아프리카 선교 사역으로 이어진 찬송입니다.',
  },

  // 37. 찬송가 563장 — 예수 사랑하심은 (Jesus Loves Me)
  {
    number: 563,
    oldNumber: 411,
    titleKo: '예수 사랑하심은',
    titleEn: 'Jesus Loves Me! This I Know',
    categoryId: 'devotion',
    keySignature: 'D Major',
    timeSignature: '4/4',
    tempo: 100,
    year: 1862,
    composer: 'William B. Bradbury',
    composerKo: '윌리엄 B. 브래드버리',
    lyricist: 'Anna B. Warner',
    lyricistKo: '안나 B. 워너',
    tuneName: 'CHINA',
    scriptureRefs: [
      { bookId: 43, chapter: 3, verse: 16, labelEn: 'John 3:16', labelKo: '요한복음 3:16' },
      { bookId: 41, chapter: 10, verse: 14, labelEn: 'Mark 10:14', labelKo: '마가복음 10:14' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '예수 사랑하심은 거룩하신 말일세',
          '우리들은 약하나 예수 권세 많도다',
        ],
        linesEn: [
          'Jesus loves me! This I know, for the Bible tells me so;',
          'Little ones to Him belong; they are weak, but He is strong.',
        ],
        chords: ['D | G D', 'D | G D A7 D'],
      },
      {
        number: 2,
        linesKo: [
          '나를 사랑하시고 나의 죄를 다 씻어',
          '하늘 문을 여시고 들어가게 하시네',
        ],
        linesEn: [
          'Jesus loves me! He who died heaven’s gate to open wide;',
          'He will wash away my sin, let His little child come in.',
        ],
        chords: ['D | G D', 'D | G D A7 D'],
      },
      {
        number: 3,
        linesKo: [
          '내가 연약할수록 더욱 귀히 여기사',
          '높은 보좌 위에서 나를 내려다보네',
        ],
        linesEn: [
          'Jesus loves me! Loves me still, though I’m very weak and ill;',
          'From His shining throne on high comes to watch me where I lie.',
        ],
        chords: ['D | G D', 'D | G D A7 D'],
      },
    ],
    chorus: {
      linesKo: ['날 사랑하심 날 사랑하심 날 사랑하심 성경에 써 있네'],
      linesEn: ['Yes, Jesus loves me! Yes, Jesus loves me! Yes, Jesus loves me! The Bible tells me so.'],
      chords: ['D G | D A7 | D G | D A7 D'],
    },
    melody: [
      n('A4', 1, '예', 'D'), n('F#4', 1, '수'), n('F#4', 1, '사'), n('E4', 1, '랑'),
      n('F#4', 1, '하', 'D'), n('A4', 1, '심'), n('A4', 2, '은'),
      n('B4', 1, '거', 'G'), n('B4', 1, '룩'), n('D5', 1, '하'), n('B4', 1, '신'),
      n('B4', 1, '말', 'D'), n('A4', 1, '일'), n('A4', 2, '세'),
      n('A4', 1, '우', 'D'), n('F#4', 1, '리'), n('F#4', 1, '들'), n('E4', 1, '은'),
      n('F#4', 1, '약', 'D'), n('A4', 1, '하'), n('A4', 2, '나'),
      n('B4', 1, '예', 'G'), n('B4', 1, '수'), n('A4', 1, '권', 'D'), n('D4', 1, '세'),
      n('F#4', 1, '많', 'A7'), n('E4', 1, '도'), n('D4', 2, '다', 'D'),
      // Chorus: Yes, Jesus loves me!
      n('A4', 2, '날', 'D'), n('F#4', 1, '사'), n('A4', 1, '랑'),
      n('B4', 1, '하', 'G'), n('D5', 3, '심'),
      n('A4', 2, '날', 'D'), n('F#4', 1, '사'), n('D4', 1, '랑'),
      n('F#4', 1, '하', 'A7'), n('E4', 3, '심'),
      n('A4', 2, '날', 'D'), n('F#4', 1, '사'), n('A4', 1, '랑'),
      n('B4', 1, '하', 'G'), n('D5', 2, '심'), n('B4', 1, '성'),
      n('A4', 1, '경', 'D'), n('D4', 1, '에'), n('F#4', 1, '써', 'A7'), n('E4', 1, '있'),
      n('D4', 4, '네', 'D'),
    ],
    historyNote: 'Written by Anna B. Warner in 1860; when famed theologian Karl Barth was asked to summarize his life’s theology, he answered: “Jesus loves me, this I know, for the Bible tells me so.”',
    historyNoteKo: '안나 워너가 1860년에 지은 어린이 찬송으로, 신학자 칼 바르트가 평생 신학의 핵심을 한 문장으로 요약해 달라는 질문에 이 찬송 가사로 답한 일화가 유명합니다.',
  },

  // 38. 찬송가 585장 — 내 주는 강한 성이요 (A Mighty Fortress Is Our God)
  {
    number: 585,
    oldNumber: 384,
    titleKo: '내 주는 강한 성이요',
    titleEn: 'A Mighty Fortress Is Our God',
    categoryId: 'devotion',
    keySignature: 'C Major',
    timeSignature: '4/4',
    tempo: 96,
    year: 1529,
    composer: 'Martin Luther',
    composerKo: '마르틴 루터',
    lyricist: 'Martin Luther',
    lyricistKo: '마르틴 루터',
    tuneName: 'EIN’ FESTE BURG',
    scriptureRefs: [
      { bookId: 19, chapter: 46, verse: 1, labelEn: 'Psalm 46:1-11', labelKo: '시편 46:1-11' },
      { bookId: 49, chapter: 6, verse: 10, labelEn: 'Ephesians 6:10-18', labelKo: '에베소서 6:10-18' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '내 주는 강한 성이요 방패와 병기 되시니',
          '큰 환난에서 우리를 구하여 내시리로다',
          '옛 원수 마귀는 이때도 힘을 써',
          '모략과 권세로 무기를 삼으니 천하에 누가 당하랴',
        ],
        linesEn: [
          'A mighty fortress is our God, a bulwark never failing;',
          'Our helper He, amid the flood of mortal ills prevailing:',
          'For still our ancient foe doth seek to work us woe;',
          'His craft and pow’r are great, and, armed with cruel hate, on earth is not his equal.',
        ],
        chords: ['C G C | F G C', 'C G C | F G C', 'C G Am D7 G', 'C F G C | F G7 C'],
      },
      {
        number: 2,
        linesKo: [
          '내 힘만 의지할 때는 패할 수밖에 없도다',
          '힘 있는 장수 나와서 날 대신하여 싸우네',
          '이 장수 누군가 주 예수 그리스도',
          '만군의 주로다 당할 자 누구랴 반드시 이기리로다',
        ],
        linesEn: [
          'Did we in our own strength confide, our striving would be losing;',
          'Were not the right Man on our side, the Man of God’s own choosing:',
          'Dost ask who that may be? Christ Jesus, it is He;',
          'Lord Sabaoth, His Name, from age to age the same, and He must win the battle.',
        ],
        chords: ['C G C | F G C', 'C G C | F G C', 'C G Am D7 G', 'C F G C | F G7 C'],
      },
      {
        number: 3,
        linesKo: [
          '이 땅에 마귀 들끓어 우리를 삼키려 하나',
          '겁내지 말고 섰거라 진리로 이기리로다',
          '친척과 재물과 명예와 생명을',
          '다 빼앗긴대도 진리는 살아서 그 나라 영원하리라 아멘',
        ],
        linesEn: [
          'And though this world, with devils filled, should threaten to undo us,',
          'We will not fear, for God hath willed His truth to triumph through us:',
          'Let goods and kindred go, this mortal life also;',
          'The body they may kill: God’s truth abideth still, His kingdom is forever.',
        ],
        chords: ['C G C | F G C', 'C G C | F G C', 'C G Am D7 G', 'C F G C | F G7 C'],
      },
    ],
    melody: [
      n('C5', 1, '내', 'C'),
      n('C5', 1, '주', 'C'), n('C5', 1, '는'), n('G4', 0.5, '강', 'G'), n('A4', 0.5, '한'), n('B4', 1, '성'),
      n('C5', 0.5, '이', 'C'), n('B4', 0.5, '요'), n('A4', 1, '방', 'F'), n('G4', 1, '패', 'C'), n('C5', 1, '와'),
      n('B4', 1, '병', 'G'), n('A4', 1, '기', 'Am'), n('G4', 1, '되', 'C'), n('A4', 1, '시', 'F'),
      n('F4', 0.5, '니', 'Dm'), n('E4', 0.5, '큰'), n('D4', 1, '환', 'G7'), n('C4', 1, '난', 'C'),
      n('C5', 1, '에', 'C'),
      n('C5', 1, '서', 'C'), n('C5', 1, '우'), n('G4', 0.5, '리', 'G'), n('A4', 0.5, '를'), n('B4', 1, '구'),
      n('C5', 0.5, '하', 'C'), n('B4', 0.5, '여'), n('A4', 1, '내', 'F'), n('G4', 1, '시', 'C'), n('C5', 1, '리'),
      n('B4', 1, '로', 'G'), n('A4', 1, '다', 'Am'), n('G4', 1, '옛', 'C'), n('A4', 1, '원', 'F'),
      n('F4', 0.5, '수', 'Dm'), n('E4', 0.5, '마'), n('D4', 1, '귀', 'G7'), n('C4', 1, '는', 'C'),
      n('C4', 1, '이', 'C'),
      n('G4', 1, '때', 'G'), n('A4', 1, '도', 'F'), n('G4', 1, '힘', 'C'), n('F#4', 1, '을', 'D7'),
      n('G4', 2, '써', 'G'), n('C4', 1, '모', 'C'), n('G4', 1, '략'),
      n('G4', 1, '과', 'G'), n('A4', 1, '권', 'Am'), n('B4', 1, '세', 'G'), n('C5', 1, '로', 'C'),
      n('B4', 2, '무기', 'G'), n('C5', 1, '삼', 'C'), n('B4', 1, '으', 'G'),
      n('A4', 1, '니', 'Am'), n('A4', 1, '천'), n('G4', 1, '하', 'C'), n('A4', 1, '에', 'F'),
      n('A4', 1, '누', 'F'), n('G4', 0.5, '가', 'C'), n('F4', 0.5, '당'), n('E4', 1, '하', 'C'), n('C5', 1, '랴'),
      n('B4', 1, '주', 'G'), n('A4', 1, '예', 'F'), n('G4', 1, '수', 'C'), n('A4', 1, '승', 'F'),
      n('F4', 0.5, '리', 'Dm'), n('E4', 0.5, '하'), n('D4', 1, '리', 'G7'), n('C4', 3, '라', 'C'),
    ],
    historyNote: 'Composed by Martin Luther around 1529 as the Battle Hymn of the Reformation, inspired by Psalm 46 (“God is our refuge and strength”).',
    historyNoteKo: '마르틴 루터가 시편 46편(“하나님은 우리의 피난처시요 힘이시니”)을 바탕으로 1529년경 작사·작곡한 종교개혁의 대표적인 승리 찬송입니다.',
  },

  // 39. 찬송가 645장 — 아멘 (Seven-Fold Amen / John Stainer)
  {
    number: 645,
    oldNumber: 558,
    titleKo: '아멘',
    titleEn: 'Seven-Fold Amen (Stainer)',
    categoryId: 'liturgy',
    keySignature: 'G Major',
    timeSignature: '4/4',
    tempo: 78,
    year: 1873,
    composer: 'John Stainer',
    composerKo: '존 스테이너',
    lyricist: 'Liturgical Response',
    lyricistKo: '전통 예배 응답송',
    tuneName: 'DRESDEN / STAINER SEVENFOLD AMEN',
    scriptureRefs: [
      { bookId: 66, chapter: 7, verse: 12, labelEn: 'Revelation 7:12', labelKo: '요한계시록 7:12' },
      { bookId: 19, chapter: 106, verse: 48, labelEn: 'Psalm 106:48', labelKo: '시편 106:48' },
    ],
    verses: [
      {
        number: 1,
        linesKo: [
          '아멘 아멘 아멘 아멘',
          '아멘 아멘 아멘',
        ],
        linesEn: [
          'Amen, Amen, Amen, Amen,',
          'Amen, Amen, Amen.',
        ],
        chords: ['G | C G | Em A7 D', 'G C | G D7 G | C G'],
      },
    ],
    melody: [
      n('G4', 2, '아', 'G'), n('A4', 2, '멘', 'D7'),
      n('B4', 2, '아', 'G'), n('C5', 2, '멘', 'C'),
      n('D5', 2, '아', 'G'), n('C5', 2, '멘', 'Am'),
      n('B4', 2, '아', 'Em'), n('A4', 2, '멘', 'D7'),
      n('B4', 2, '아', 'G'), n('C5', 2, '멘', 'C'),
      n('D5', 2, '아', 'G'), n('B4', 2, '멘', 'D7'),
      n('C5', 2, '아', 'C'), n('B4', 4, '멘', 'G'),
    ],
    historyNote: 'Composed in 1873 by Sir John Stainer, organist of St. Paul’s Cathedral, London, as the closing liturgical benediction response of the 21st-Century Korean Hymnal (#645).',
    historyNoteKo: '런던 세인트폴 대성당 오르가니스트 존 스테이너가 1873년에 작곡한 7중 아멘송으로, 21세기 새찬송가의 대미를 장식하는 645장입니다.',
  },
];

const FULL_HYMN_MAP = new Map<number, Hymn>();
for (const h of EXTRA_PUBLIC_DOMAIN_HYMNS) {
  FULL_HYMN_MAP.set(h.number, h);
}
for (const h of FULL_HYMNS) {
  FULL_HYMN_MAP.set(h.number, h);
}

// Complete 21세기 새찬송가 1장~645장 (exact 645 hymns, ordered 1..645, ALL 645 playable!)
export const HYMNS: Hymn[] = HYMN_CATALOG_645.map(([num, oldNum, titleKo, titleEn]) => {
  const sub = getSubsectionForHymn(num);
  const full = FULL_HYMN_MAP.get(num);

  if (full) {
    return {
      ...full,
      number: num,
      oldNumber: oldNum > 0 ? oldNum : full.oldNumber,
      titleKo,
      categoryId: sub.categoryId,
    };
  }

  const oldNoteKo = oldNum > 0 ? ` (통일찬송가 ${oldNum}장)` : ' (21세기 새찬송가 신수록곡)';
  const oldNoteEn = oldNum > 0 ? ` (Unified Hymnal #${oldNum})` : ' (Added in the 21st-Century Korean Hymnal)';

  return {
    number: num,
    oldNumber: oldNum > 0 ? oldNum : undefined,
    titleKo,
    titleEn,
    categoryId: sub.categoryId,
    keySignature: sub.keySignature,
    timeSignature: sub.timeSignature,
    tempo: sub.tempo,
    scriptureRefs: sub.scriptureRefs,
    verses: [],
    melody: generateLiturgicalAccompaniment(num, sub.keySignature, sub.timeSignature),
    historyNote: `Hymn #${num} in the 21st-Century Korean Hymnal${oldNoteEn}, classified under ${sub.subEn}. Includes playable liturgical piano/organ chord accompaniment in ${sub.keySignature}; personal lyrics and chord sheets can be added or imported locally above.`,
    historyNoteKo: `21세기 새찬송가 ${num}장${oldNoteKo}으로, 「${sub.subKo}」 부문에 수록된 찬송입니다. ${sub.keySignature} 조성의 예배용 피아노·오르간 코드 반주가 재생되며, 상단의 '가사·코드 입력' 또는 유튜브 듣기를 이용하실 수 있습니다.`,
  };
});

export const FULL_AUDIO_HYMN_COUNT = FULL_HYMN_MAP.size;

export function hasFullAudio(hymn: Hymn): boolean {
  return FULL_HYMN_MAP.has(hymn.number);
}

export function getHymnSubsectionLabel(num: number, lang: 'en' | 'ko'): string {
  const sub = getSubsectionForHymn(num);
  return lang === 'ko' ? sub.subKo : sub.subEn;
}

export function getHymnByNumber(num: number): Hymn | undefined {
  if (num >= 1 && num <= HYMNS.length) {
    const direct = HYMNS[num - 1];
    if (direct && direct.number === num) return direct;
  }
  return HYMNS.find((h) => h.number === num) ?? HYMNS.find((h) => h.oldNumber === num);
}

// ============================================================================
// Personal / Local Custom Lyrics & Chords Overlay (localStorage persistence)
// ============================================================================

export const CUSTOM_HYMNS_STORAGE_KEY = 'logos_study_bible_custom_hymns_v1';

export interface CustomHymnOverlay {
  verses: HymnVerse[];
  chorus?: {
    linesKo: string[];
    linesEn?: string[];
    chords?: string[];
  };
  keySignature?: string;
  timeSignature?: string;
  notes?: string;
  updatedAt: string;
}

export function loadCustomHymnOverlays(): Record<number, CustomHymnOverlay> {
  if (typeof window === 'undefined' || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(CUSTOM_HYMNS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<number, CustomHymnOverlay> = {};
    for (const [k, v] of Object.entries(parsed)) {
      const num = parseInt(k, 10);
      if (num >= 1 && num <= 645 && v && typeof v === 'object') {
        out[num] = v as CustomHymnOverlay;
      }
    }
    return out;
  } catch {
    return {};
  }
}

function persistCustomHymnOverlays(overlays: Record<number, CustomHymnOverlay>): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(CUSTOM_HYMNS_STORAGE_KEY, JSON.stringify(overlays));
  } catch {
    // ignore storage quota errors
  }
}

export function saveCustomHymnOverlay(
  hymnNumber: number,
  overlay: CustomHymnOverlay
): Record<number, CustomHymnOverlay> {
  const current = loadCustomHymnOverlays();
  const next: Record<number, CustomHymnOverlay> = {
    ...current,
    [hymnNumber]: {
      ...overlay,
      updatedAt: new Date().toISOString(),
    },
  };
  persistCustomHymnOverlays(next);
  return next;
}

export function deleteCustomHymnOverlay(hymnNumber: number): Record<number, CustomHymnOverlay> {
  const current = loadCustomHymnOverlays();
  const next = { ...current };
  delete next[hymnNumber];
  persistCustomHymnOverlays(next);
  return next;
}

export function getEffectiveHymn(
  hymn: Hymn,
  overlays?: Record<number, CustomHymnOverlay>
): Hymn {
  const ov = overlays?.[hymn.number];
  if (!ov) return hymn;
  return {
    ...hymn,
    keySignature: ov.keySignature?.trim() || hymn.keySignature,
    timeSignature: ov.timeSignature?.trim() || hymn.timeSignature,
    verses: ov.verses.length > 0 ? ov.verses : hymn.verses,
    chorus: ov.chorus && ov.chorus.linesKo.length > 0 ? ov.chorus : hymn.chorus,
  };
}

export function exportCustomHymnsJson(overlays: Record<number, CustomHymnOverlay>): string {
  const list = Object.entries(overlays)
    .map(([numStr, ov]) => ({
      number: parseInt(numStr, 10),
      ...ov,
    }))
    .sort((a, b) => a.number - b.number);
  return JSON.stringify(list, null, 2);
}

/**
 * Parses either JSON (array of { number, verses, chorus?, keySignature? } or map { "301": { ... } })
 * OR plain-text format:
 *   #301
 *   1. 지금까지 지내온 것...
 *   [후렴]
 *   ...
 */
export function bulkImportCustomHymns(rawText: string): {
  importedCount: number;
  overlays: Record<number, CustomHymnOverlay>;
  error?: string;
} {
  const trimmed = rawText.trim();
  const current = loadCustomHymnOverlays();
  if (!trimmed) {
    return { importedCount: 0, overlays: current, error: 'Empty input.' };
  }

  const next = { ...current };
  let importedCount = 0;

  // Attempt JSON import first
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      const entries: Array<{ num: number; data: any }> = [];
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item && typeof item === 'object') {
            const num = parseInt(String(item.number ?? item.hymnNumber ?? ''), 10);
            if (num >= 1 && num <= 645) entries.push({ num, data: item });
          }
        }
      } else if (parsed && typeof parsed === 'object') {
        for (const [k, v] of Object.entries(parsed)) {
          const num = parseInt(k, 10);
          if (num >= 1 && num <= 645 && v && typeof v === 'object') {
            entries.push({ num, data: v });
          }
        }
      }

      for (const { num, data } of entries) {
        const rawVerses: HymnVerse[] = Array.isArray(data.verses)
          ? data.verses
              .map((v: any, idx: number) => ({
                number: typeof v.number === 'number' ? v.number : idx + 1,
                linesKo: Array.isArray(v.linesKo)
                  ? v.linesKo.map(String).filter((s: string) => s.trim().length > 0)
                  : typeof v.text === 'string'
                    ? v.text.split('\n').map((s: string) => s.trim()).filter(Boolean)
                    : [],
                linesEn: Array.isArray(v.linesEn)
                  ? v.linesEn.map(String).filter((s: string) => s.trim().length > 0)
                  : undefined,
                chords: Array.isArray(v.chords)
                  ? v.chords.map(String).filter((s: string) => s.trim().length > 0)
                  : undefined,
              }))
              .filter((v: HymnVerse) => v.linesKo.length > 0)
          : [];

        const rawChorus =
          data.chorus && Array.isArray(data.chorus.linesKo) && data.chorus.linesKo.length > 0
            ? {
                linesKo: data.chorus.linesKo.map(String),
                linesEn: Array.isArray(data.chorus.linesEn) ? data.chorus.linesEn.map(String) : undefined,
                chords: Array.isArray(data.chorus.chords) ? data.chorus.chords.map(String) : undefined,
              }
            : undefined;

        if (rawVerses.length > 0 || rawChorus) {
          next[num] = {
            verses: rawVerses,
            chorus: rawChorus,
            keySignature: typeof data.keySignature === 'string' ? data.keySignature : undefined,
            timeSignature: typeof data.timeSignature === 'string' ? data.timeSignature : undefined,
            notes: typeof data.notes === 'string' ? data.notes : undefined,
            updatedAt: new Date().toISOString(),
          };
          importedCount += 1;
        }
      }

      if (importedCount === 0) {
        return {
          importedCount: 0,
          overlays: current,
          error: 'No valid hymn entries (number 1–645 with verses) found in JSON.',
        };
      }
      persistCustomHymnOverlays(next);
      return { importedCount, overlays: next };
    } catch {
      return {
        importedCount: 0,
        overlays: current,
        error: 'Invalid JSON syntax. Please verify formatting or use plain-text #number format.',
      };
    }
  }

  // Plain-text multi-hymn format (#301 ... #302 ...)
  const blocks = trimmed.split(/(?=^#\s*\d{1,3}\b)/m).filter((b) => b.trim().length > 0);
  for (const block of blocks) {
    const lines = block.split(/\r?\n/);
    const headerMatch = lines[0].trim().match(/^#\s*(\d{1,3})\b/);
    if (!headerMatch) continue;
    const num = parseInt(headerMatch[1], 10);
    if (num < 1 || num > 645) continue;

    const verses: HymnVerse[] = [];
    let currentVerse: HymnVerse | null = null;
    let inChorus = false;
    const chorusLines: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (/^\[?(후렴|refrain|chorus)\]?:?$/i.test(line)) {
        inChorus = true;
        currentVerse = null;
        continue;
      }
      const verseStart = line.match(/^(\d+)[.)]\s*(.+)$/);
      if (verseStart) {
        inChorus = false;
        currentVerse = {
          number: parseInt(verseStart[1], 10),
          linesKo: [verseStart[2].trim()],
        };
        verses.push(currentVerse);
        continue;
      }
      if (inChorus) {
        chorusLines.push(line);
      } else {
        if (!currentVerse) {
          currentVerse = { number: verses.length + 1, linesKo: [] };
          verses.push(currentVerse);
        }
        currentVerse.linesKo.push(line);
      }
    }

    if (verses.length > 0 || chorusLines.length > 0) {
      next[num] = {
        verses,
        chorus: chorusLines.length > 0 ? { linesKo: chorusLines } : undefined,
        updatedAt: new Date().toISOString(),
      };
      importedCount += 1;
    }
  }

  if (importedCount === 0) {
    return {
      importedCount: 0,
      overlays: current,
      error: 'Could not detect any #number blocks (e.g. "#301").',
    };
  }

  persistCustomHymnOverlays(next);
  return { importedCount, overlays: next };
}

export interface HymnSearchOptions {
  range?: [number, number] | null;
  onlyFullAudio?: boolean;
  customOverlays?: Record<number, CustomHymnOverlay>;
}

export function searchHymns(
  query: string,
  categoryId?: string,
  onlyFavorites?: Set<number>,
  options?: HymnSearchOptions
): Hymn[] {
  const q = query.trim().toLowerCase();
  const range = options?.range ?? null;
  const onlyFullAudio = Boolean(options?.onlyFullAudio);
  const overlays = options?.customOverlays;

  return HYMNS.filter((h) => {
    if (range && (h.number < range[0] || h.number > range[1])) {
      return false;
    }
    if (categoryId && categoryId !== 'all' && h.categoryId !== categoryId) {
      return false;
    }
    if (onlyFavorites && !onlyFavorites.has(h.number)) {
      return false;
    }
    if (onlyFullAudio && !hasFullAudio(h)) {
      return false;
    }
    if (!q) return true;

    const cleanNum = q.replace(/장$/g, '').replace(/^#/, '').trim();
    if (/^\d+$/.test(cleanNum)) {
      const nVal = parseInt(cleanNum, 10);
      if (
        h.number === nVal ||
        h.oldNumber === nVal ||
        String(h.number).includes(cleanNum) ||
        (h.oldNumber !== undefined && String(h.oldNumber).includes(cleanNum))
      ) {
        return true;
      }
    }

    if (
      h.titleKo.toLowerCase().includes(q) ||
      h.titleEn.toLowerCase().includes(q) ||
      (h.tuneName && h.tuneName.toLowerCase().includes(q)) ||
      (h.composer && h.composer.toLowerCase().includes(q)) ||
      (h.composerKo && h.composerKo.toLowerCase().includes(q)) ||
      (h.lyricist && h.lyricist.toLowerCase().includes(q)) ||
      (h.lyricistKo && h.lyricistKo.toLowerCase().includes(q))
    ) {
      return true;
    }

    const effective = overlays?.[h.number] ? getEffectiveHymn(h, overlays) : h;

    // Search across all Korean & English verse lines and chorus
    for (const v of effective.verses) {
      if (v.linesKo.some((l) => l.toLowerCase().includes(q))) return true;
      if (v.linesEn && v.linesEn.some((l) => l.toLowerCase().includes(q))) return true;
    }
    if (effective.chorus) {
      if (effective.chorus.linesKo.some((l) => l.toLowerCase().includes(q))) return true;
      if (effective.chorus.linesEn && effective.chorus.linesEn.some((l) => l.toLowerCase().includes(q))) return true;
    }

    return false;
  });
}


