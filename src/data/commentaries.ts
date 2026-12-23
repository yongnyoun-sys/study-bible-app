import type { CommentaryEntry, ScholarId, ScholarMeta } from '../../shared/types';
import { api } from '../lib/api';
import { getBookById } from './books';

export const SCHOLARS: ScholarMeta[] = [
  {
    id: 'henry',
    name: 'Matthew Henry',
    nameKo: '매튜 헨리',
    years: '1662–1714',
    workTitle: 'Exposition of the Old and New Testaments',
    workTitleKo: '구약·신약 성경 주석',
    tradition: 'Puritan Devotional & Practical Exposition',
    traditionKo: '청교도적 경건·실천 주석',
    bio: 'Beloved English Nonconformist minister whose warm, reverent, and deeply practical commentary has nourished pastors and families for over three centuries.',
    bioKo: '따뜻하고 경건하며 실천적인 통찰로 300년 넘게 목회자와 성도들의 묵상을 풍성하게 해 온 영국 청교도 주석가입니다.',
    accentColor: '#7C2D36',
  },
  {
    id: 'spurgeon',
    name: 'Charles H. Spurgeon',
    nameKo: '찰스 H. 스펄전',
    years: '1834–1892',
    workTitle: 'The Treasury of David & Metropolitan Tabernacle Sermons',
    workTitleKo: '다윗의 보화 및 메트로폴리탄 강해',
    tradition: 'Reformed Baptist Preaching & Devotional Insight',
    traditionKo: '개혁주의 침례교 강해 및 영적 통찰',
    bio: 'Known as the “Prince of Preachers,” famed for vivid imagery, Christ-centered exegesis, and his monumental twenty-year work on the Psalms.',
    bioKo: '“설교의 황태자”로 불리며 생생한 비유와 그리스도 중심의 강해, 특히 20년에 걸쳐 집필한 시편 주석 『다윗의 보화』로 유명합니다.',
    accentColor: '#9A6700',
  },
  {
    id: 'gill',
    name: 'John Gill',
    nameKo: '존 길',
    years: '1697–1771',
    workTitle: 'Exposition of the Entire Bible',
    workTitleKo: '성경 전권 주해',
    tradition: 'Historical-Grammatical & Rabbinic/Original-Language Exegesis',
    traditionKo: '역사적·문법적 및 원어·랍비 문헌 주해',
    bio: 'Erudite Hebrew and Greek scholar who wrote verse-by-verse across the entire Bible, illuminating original grammar, Targums, and historic covenant theology.',
    bioKo: '히브리어·헬라어와 고대 유대 문헌에 정통하여 성경 전권의 매 구절을 원어 문법과 언약 신학으로 치밀하게 해설한 석학입니다.',
    accentColor: '#2B5B6C',
  },
  {
    id: 'jfb',
    name: 'Jamieson, Fausset & Brown',
    nameKo: '제이미슨·포셋·브라운 (JFB)',
    years: '1871',
    workTitle: 'Commentary Critical and Explanatory on the Whole Bible',
    workTitleKo: '성경 전권 비평·해설 주석',
    tradition: 'Concise Critical & Experimental Exposition',
    traditionKo: '간결한 비평·실증적 성경 주석',
    bio: 'Three Scottish scholars combining historical geography, manuscript scholarship, and crisp verse-by-verse exposition prized by Spurgeon himself.',
    bioKo: '스코틀랜드의 세 신학자가 역사·지리·사본 연구와 명쾌한 구절 해설을 결합한 주석으로 스펄전도 극찬한 명저입니다.',
    accentColor: '#4A5D3F',
  },
  {
    id: 'barnes',
    name: 'Albert Barnes',
    nameKo: '앨버트 반즈',
    years: '1798–1870',
    workTitle: 'Notes on the Old and New Testaments',
    workTitleKo: '신·구약 성경 주해 (Barnes’ Notes)',
    tradition: 'Clear Expository & Pedagogical Notes',
    traditionKo: '명료한 강해·교육적 성경 주석',
    bio: 'American Presbyterian pastor who crafted crystal-clear, accessible verse notes designed to equip everyday Bible readers and Sunday school teachers.',
    bioKo: '평신도와 성경 교사도 성경 본문의 문맥과 핵심 교훈을 명쾌하게 이해할 수 있도록 집필한 미국 장로교 대표 강해 주석가입니다.',
    accentColor: '#5B4675',
  },
];

export const SCHOLAR_BY_ID: Record<ScholarId, ScholarMeta> = Object.fromEntries(
  SCHOLARS.map((s) => [s.id, s])
) as Record<ScholarId, ScholarMeta>;

interface RawNote {
  scholar: ScholarId;
  bookId: number;
  chapter: number;
  verseStart: number;
  verseEnd?: number;
  title: string;
  titleKo: string;
  text: string;
  textKo: string;
}

const BUNDLED_NOTES: RawNote[] = [
  // ============================================================================
  // GENESIS 1
  // ============================================================================
  {
    scholar: 'henry', bookId: 1, chapter: 1, verseStart: 1, verseEnd: 5,
    title: 'The Grand Foundation of Faith',
    titleKo: '믿음의 장엄한 기초',
    text: 'The first verse of the Bible gives us a satisfying and useful account of the origin of the earth and the heavens. Faith takes God’s Word as its warrant: before time began, God was; and when time began, God spoke. Where there was darkness and emptiness, His Spirit brooded with life-giving warmth, and His first spoken gift was light—just as in every renewed soul His first work is illumination.',
    textKo: '성경의 첫 구절은 하늘과 땅의 기원에 대한 가장 확고한 답을 줍니다. 시간 이전부터 하나님은 계셨고, 그분의 말씀으로 역사가 시작되었습니다. 흑암과 공허 위에 하나님의 영이 생명으로 운행하시고 첫 말씀으로 빛을 지으셨듯, 구원받는 영혼 속에서도 하나님의 첫 사역은 진리의 빛을 비추시는 것입니다.',
  },
  {
    scholar: 'henry', bookId: 1, chapter: 1, verseStart: 26, verseEnd: 31,
    title: 'Humanity Crowned with the Image of God',
    titleKo: '하나님의 형상으로 관 쓴 인간',
    text: 'Man was made last of all creatures as the master-piece of creation, and made after a solemn divine counsel: “Let Us make man in Our image.” That image shone in knowledge, righteousness, and true holiness. When God reviewed all His works together, He pronounced them not merely good, but “very good”—a harmony marred only by sin and restored in Christ.',
    textKo: '인간은 모든 피조물의 절정이자 하나님의 거룩한 의논(“우리의 형상을 따라”) 끝에 지음받은 걸작입니다. 이 형상은 지식과 의와 참된 거룩함 가운데 빛났으며, 하나님께서 온 창조 세계를 보시고 “심히 좋았더라” 선언하신 조화는 오직 그리스도 안에서 온전히 회복됩니다.',
  },
  {
    scholar: 'spurgeon', bookId: 1, chapter: 1, verseStart: 1, verseEnd: 3,
    title: 'God Speaks and Light Is Born',
    titleKo: '말씀하시면 빛이 태어난다',
    text: 'Notice the sublime simplicity of omnipotence: no struggle, no sweat, no tool, no helper—only “Let there be light,” and light leaped forth! So it is in conversion: a dark, chaotic heart cannot manufacture a single spark of spiritual dawn, yet one sovereign syllable from the Creator floods the soul with noon-day grace.',
    textKo: '전능하심의 장엄한 단순함을 보십시오. 어떤 수고나 도구도 없이 오직 “빛이 있으라” 한 마디에 빛이 솟아났습니다! 영혼의 거듭남도 이와 같습니다. 어두운 마음은 스스로 한 점의 빛도 낼 수 없으나, 창조주의 주권적인 한 말씀이 임할 때 은혜의 대낮이 열립니다.',
  },
  {
    scholar: 'gill', bookId: 1, chapter: 1, verseStart: 1, verseEnd: 2,
    title: 'Bereshith, Bara, and Elohim',
    titleKo: '베레쉬트(태초), 바라(창조), 엘로힘(하나님)',
    text: 'The Hebrew verb bārāʾ (created) is strictly used of producing something out of nothing. Joined with the plural noun ʾĕlōhîm (God) and a singular verb, the very first sentence of Scripture intimates a plurality of Persons in the unity of the divine essence—confirmed in v. 2 by the Spirit (rûaḥ) hovering, literally “brooding” (məraḥepeṯ) like a dove over the primeval waters.',
    textKo: '히브리어 동사 바라(bārāʾ)는 무에서 유를 지으시는 하나님 고유의 창조를 뜻합니다. 복수형 명사 엘로힘(ʾĕlōhîm)이 단수 동사와 결합한 것은 유일하신 본질 안의 삼위일체 신비를 암시하며, 2절의 “운행하시니라(메라헤페트)”는 어미 새가 알을 품듯 생명을 불어넣는 동작을 나타냅니다.',
  },
  {
    scholar: 'jfb', bookId: 1, chapter: 1, verseStart: 1, verseEnd: 31,
    title: 'Order, Progression & Divine Authorship',
    titleKo: '창조의 질서와 점진적 완성',
    text: 'Genesis 1 refutes atheism (God is), pantheism (God is distinct from creation), polytheism (one Creator), and materialism (matter had a beginning). Days 1–3 form the realms (light, sky/sea, dry land), and Days 4–6 populate those exact realms (luminaries, birds/fish, land animals and humanity).',
    textKo: '창세기 1장은 무신론·범신론·다신론·유물론을 단숨에 반박합니다. 첫째~셋째 날은 공간(빛, 궁창과 바다, 땅)을 형성하시고, 넷째~여섯째 날은 그 각 공간을 광명체·새와 물고기·동물과 인간으로 채우시는 완벽한 대칭 구조를 이룹니다.',
  },
  {
    scholar: 'barnes', bookId: 1, chapter: 1, verseStart: 1, verseEnd: 27,
    title: 'The Dignity and Purpose of Creation',
    titleKo: '창조의 존엄과 목적',
    text: 'Every stage of creation moves deliberately toward a moral climax: beings capable of knowing, loving, and obeying their Maker. Being made in God’s image confers equal sacred worth on male and female alike, grounding all human rights and stewardship in the Creator’s design.',
    textKo: '창조의 모든 단계는 창조주를 알고 사랑하며 순종할 수 있는 인격적 존재를 향해 나아갑니다. 남자와 여자가 동일하게 하나님의 형상으로 지음받았다는 진리는 모든 인간의 존엄성과 청지기 사명의 확고한 토대입니다.',
  },

  // ============================================================================
  // GENESIS 12
  // ============================================================================
  {
    scholar: 'henry', bookId: 1, chapter: 12, verseStart: 1, verseEnd: 4,
    title: 'Blessed to Be a Blessing',
    titleKo: '복의 통로로 부름받은 믿음',
    text: 'Abram’s call tests him by asking him to leave country, kindred, and father’s house—all that was dearest—and follow God’s bare promise. Yet God never asks us to part with anything without offering far better in Himself. Notice the missionary heartbeat of the covenant: “I will bless you… and you shall be a blessing.” Good men are the blessings of their generation.',
    textKo: '하나님은 아브람에게 고향과 친척과 아비 집을 떠나 오직 약속만 붙들고 나아가라 명하셨습니다. 그러나 하나님은 더 귀한 것을 주지 않으시고 떠나게 하시는 법이 없습니다. “네게 복을 주어… 너는 복이 될지라”는 말씀은 성도가 세상을 향한 복의 통로임을 일깨웁니다.',
  },
  {
    scholar: 'spurgeon', bookId: 1, chapter: 12, verseStart: 1, verseEnd: 4,
    title: 'Walking by Sightless Faith',
    titleKo: '보이지 않는 길을 걷는 순종',
    text: 'God did not even hand Abram a map; He simply said, “to a land that I will show you.” Faith asks for marching orders, not the full itinerary. When Abram departed at seventy-five, he proved that obedience is the finest proof of trust.',
    textKo: '하나님은 아브람에게 지도를 미리 주시지 않고 다만 “내가 네게 보여 줄 땅으로 가라”고 하셨습니다. 믿음은 전체 여정표가 아니라 오늘의 순종 명령을 구합니다. 일흔다섯 나이에 말씀을 따라 떠난 아브람은 순종이야말로 믿음의 가장 빛나는 증거임을 보여줍니다.',
  },
  {
    scholar: 'gill', bookId: 1, chapter: 12, verseStart: 2, verseEnd: 3,
    title: 'The Gospel Preached Beforehand to Abraham',
    titleKo: '아브라함에게 미리 전해진 복음',
    text: 'In the final clause—“in you all the families of the earth shall be blessed”—the Hebrew Niphal verb niḇrəḵû points directly to the Messiah descending from Abram’s seed, as Paul confirms in Galatians 3:8. Thus Genesis 12:3 is the universal charter of Gentile inclusion in Christ.',
    textKo: '“땅의 모든 족속이 너로 말미암아 복을 얻을 것이라”는 약속은 아브람의 씨로 오실 메시아 그리스도를 직접 가리키며(갈 3:8), 열방이 그리스도 안에서 구원받는 세계 선교의 대헌장입니다.',
  },
  {
    scholar: 'jfb', bookId: 1, chapter: 12, verseStart: 1, verseEnd: 9,
    title: 'Altar and Tent in Canaan',
    titleKo: '가나안의 장막과 제단',
    text: 'Wherever Abram pitched his tent—at Shechem and between Bethel and Ai—he built an altar to the LORD. The tent declared him a pilgrim on earth; the altar declared him a worshiper of the living God.',
    textKo: '아브람은 세겜과 벧엘·아이 사이 어디에 장막을 치든 반드시 여호와께 제단을 쌓았습니다. 장막은 그가 이 땅의 나그네임을, 제단은 살아 계신 하나님의 예배자임을 증거했습니다.',
  },
  {
    scholar: 'barnes', bookId: 1, chapter: 12, verseStart: 1, verseEnd: 7,
    title: 'The Turning Point of Redemptive History',
    titleKo: '구속사의 위대한 전환점',
    text: 'With chapter 12 the narrative narrows from all humanity to one chosen family—not to exclude the nations, but to prepare a covenant lineage through which redemption would flow back to every nation on earth.',
    textKo: '창세기 12장은 인류 전체에서 한 가정으로 초점을 좁히지만, 이는 열방을 배제하려는 것이 아니라 마침내 모든 민족에게 구원을 흘려보낼 언약의 통로를 세우려는 하나님의 경륜입니다.',
  },

  // ============================================================================
  // EXODUS 20
  // ============================================================================
  {
    scholar: 'henry', bookId: 2, chapter: 20, verseStart: 1, verseEnd: 17,
    title: 'Grace Precedes Law',
    titleKo: '율법에 앞서는 구원의 은혜',
    text: 'Before God issues a single command, He reminds Israel of grace: “I am the LORD your God, who brought you out of the house of bondage.” Obedience is never the price of redemption; it is the grateful fruit of redemption. The first four commandments guard our duty to God, and the remaining six guard our love toward our neighbor.',
    textKo: '하나님은 계명을 명하시기 전에 먼저 구원의 은혜를 상기시키십니다(“너를 애굽 땅 종 되었던 집에서 인도하여 낸 네 하나님 여호와니라”). 순종은 구원을 얻기 위한 대가가 아니라 구원받은 백성의 감사한 열매입니다. 앞 네 계명은 하나님 사랑, 뒤 여섯 계명은 이웃 사랑의 원리입니다.',
  },
  {
    scholar: 'spurgeon', bookId: 2, chapter: 20, verseStart: 2, verseEnd: 3,
    title: 'No Rival Throne in the Heart',
    titleKo: '마음 보좌의 유일한 주인',
    text: '“You shall have no other gods before Me”—literally, before My face. Since we live every moment before God’s all-seeing face, any secret idol of wealth, applause, or self-will is a direct affront to the Redeemer who bought us out of Egypt.',
    textKo: '“나 외에는 다른 신들을 네게 두지 말라”는 원문 그대로 “내 얼굴 앞에서” 다른 신을 두지 말라는 뜻입니다. 하나님의 눈앞에 사는 성도에게 재물·명예·자기 고집이라는 숨은 우상은 우리를 구원하신 주님께 정면으로 어긋나는 일입니다.',
  },
  {
    scholar: 'gill', bookId: 2, chapter: 20, verseStart: 8, verseEnd: 11,
    title: 'The Moral Permanence of the Decalogue',
    titleKo: '십계명의 도덕적 영속성',
    text: 'Unlike civil statutes or ceremonial shadows, the Ten Words were spoken directly by God’s voice and engraved on stone by His own finger, linking the Sabbath to the rhythm of creation itself (Gen 2:2–3).',
    textKo: '십계명은 하나님의 음성으로 직접 선포되고 친히 돌판에 새겨진 영원한 도덕법이며, 안식일 계명은 창조의 질서(창 2:2~3)에 직접 뿌리를 두고 있습니다.',
  },
  {
    scholar: 'jfb', bookId: 2, chapter: 20, verseStart: 12, verseEnd: 17,
    title: 'The Second Table: Reverence for Life, Home & Heart',
    titleKo: '제2돌판: 생명과 가정과 마음의 성결',
    text: 'The progression from honoring parents to guarding life, marriage, property, reputation, and finally inner desire (“You shall not covet”) shows that God’s law searches not only outward deeds but the hidden motives of the heart.',
    textKo: '부모 공경에서 시작해 생명·가정·재산·명예를 보호하고 마지막으로 내면의 탐심을 금하는 십계명의 구조는, 하나님의 법이 겉행동뿐 아니라 마음의 동기까지 살피심을 드러냅니다.',
  },
  {
    scholar: 'barnes', bookId: 2, chapter: 20, verseStart: 1, verseEnd: 20,
    title: 'Holy Reverence That Keeps Us from Sin',
    titleKo: '범죄치 않게 하는 거룩한 경외',
    text: 'Moses explains the thunder of Sinai in v. 20: “Do not fear; for God has come to test you, and that His fear may be before you, so that you may not sin.” Healthy reverence is not terror that drives us away from God, but awe that keeps us close to His holiness.',
    textKo: '20절에서 모세는 시내산의 위엄이 백성을 내쫓는 공포가 아니라 “너희로 경외하여 범죄하지 않게 하려 하심”임을 밝힙니다. 참된 경외는 하나님께 가까이 머물며 죄를 멀리하게 하는 거룩한 사랑입니다.',
  },

  // ============================================================================
  // PSALM 23
  // ============================================================================
  {
    scholar: 'spurgeon', bookId: 19, chapter: 23, verseStart: 1, verseEnd: 6,
    title: 'The Pearl of Psalms (Treasury of David)',
    titleKo: '시편 중의 진주 (다윗의 보화)',
    text: 'This is the pearl of Psalms, whose soft and pure radiance delights every eye. Mark the sweetest word in the first verse: not “the LORD is a shepherd,” but “the LORD is MY shepherd.” If He be a shepherd to no one else, He is a shepherd to me! Notice too that in the valley of the shadow of death, David shifts from talking ABOUT God (“He leads me”) to talking DIRECTLY TO God (“For You are with me”). A shadow cannot bite; where there is a shadow, there must be Light nearby!',
    textKo: '이 시는 모든 성도의 눈을 기쁘게 하는 시편 중의 진주입니다. 1절에서 가장 달콤한 단어는 “나의”입니다—여호와는 막연한 목자가 아니라 “나의 목자”이십니다! 사망의 음침한 골짜기에 들어서자 다윗이 하나님을 3인칭(“그가 인도하신다”)에서 2인칭(“주께서 나와 함께 하심이라”)으로 바꾸어 부르는 것을 주목하십시오. 그림자는 결코 우리를 물지 못하며, 그림자가 있다는 것은 바로 곁에 빛이 계시다는 증거입니다!',
  },
  {
    scholar: 'henry', bookId: 19, chapter: 23, verseStart: 1, verseEnd: 6,
    title: 'Contentment in the Good Shepherd’s Care',
    titleKo: '선한 목자의 돌봄 속 참된 자족',
    text: 'He who has the Lord for his Shepherd has all he truly needs. Green pastures are the nourishing ordinances of God’s Word; still waters are the quiet consolations of the Holy Spirit. Even in the presence of enemies, our Shepherd spreads a calm, royal banquet table, and goodness and mercy attend us like two faithful servants all our days until we enter our Father’s house forever.',
    textKo: '여호와를 목자로 모신 자에게는 참된 부족함이 없습니다. 푸른 풀밭은 영혼을 먹이는 하나님의 말씀이요, 쉴 만한 물가는 성령의 고요한 위로입니다. 원수의 목전에서도 주님은 평안의 상을 베푸시며, 선하심과 인자하심이 두 충성된 시종처럼 평생 우리를 뒤따라 영원한 아버지의 집으로 인도합니다.',
  },
  {
    scholar: 'gill', bookId: 19, chapter: 23, verseStart: 1, verseEnd: 6,
    title: 'YHWH Ro’i & Chesed Pursuing Us',
    titleKo: '여호와 로이와 뒤쫓아 오는 헤세드',
    text: 'In v. 1, rōʿî is a participle denoting continual, active shepherding—applied directly by Christ to Himself in John 10:11 (“I am the good shepherd”). In v. 6, the Hebrew verb yirdəpûnî (“shall follow”) is actually much stronger: goodness and covenant mercy (ḥeseḏ) “shall actively pursue” the believer every day of life.',
    textKo: '1절의 “목자(로이)”는 끊임없이 돌보시는 현재분사형이며 예수님이 친히 자신에게 적용하신 칭호입니다(요 10:11). 6절의 “따르리니(이르데푸니)”는 단순히 뒤따르는 것이 아니라 선하심과 언약적 사랑(헤세드)이 성도를 적극적으로 “뒤쫓아 온다”는 힘있는 표현입니다.',
  },
  {
    scholar: 'jfb', bookId: 19, chapter: 23, verseStart: 1, verseEnd: 6,
    title: 'From Shepherd to Royal Host',
    titleKo: '목자에서 잔치의 주인으로',
    text: 'The psalm moves gracefully through two vivid Eastern images: vv. 1–4 depict the Shepherd guiding His flock through pastures and dark ravines with defensive rod and guiding staff; vv. 5–6 elevate the scene to a generous Host anointing an honored guest’s head with fragrant oil and filling his cup to overflowing.',
    textKo: '이 시는 두 가지 생생한 고대 근동의 비유로 이어집니다. 1~4절은 막대기(보호)와 지팡이(인도)로 양을 이끄는 목자의 모습이며, 5~6절은 귀빈의 머리에 향유를 붓고 잔을 넘치게 채워주시는 풍성한 잔치의 주인으로 장면을 높입니다.',
  },
  {
    scholar: 'barnes', bookId: 19, chapter: 23, verseStart: 1, verseEnd: 6,
    title: 'Confidence for Every Stage of Life',
    titleKo: '인생의 모든 계절을 비추는 확신',
    text: 'Written by David who knew firsthand both the helplessness of sheep and the devotion of a true shepherd, this short song has comforted more dying beds and strengthened more weary pilgrims than almost any other page of Scripture.',
    textKo: '양의 연약함과 목자의 헌신을 몸소 체험한 다윗이 지은 이 짧은 노래는 역사상 수많은 순례자와 임종의 자리에서 가장 깊은 위로와 담대함을 전해 왔습니다.',
  },

  // ============================================================================
  // PSALM 91
  // ============================================================================
  {
    scholar: 'spurgeon', bookId: 19, chapter: 91, verseStart: 1, verseEnd: 16,
    title: 'Dwelling, Not Merely Visiting, the Secret Place',
    titleKo: '잠시 들름이 아닌 거함의 축복',
    text: 'The blessing of Psalm 91 is not promised to the casual visitor who knocks on God’s door only in an emergency, but to him who “dwells in the secret place of the Most High.” Make God your constant home, and His feathery wings become your impenetrable shield.',
    textKo: '시편 91편의 복은 위급할 때만 잠시 두드리는 손님이 아니라 “지존자의 은밀한 곳에 거주하는 자”에게 약속됩니다. 하나님을 날마다의 거처로 삼을 때 그분의 날개 그늘이 어떤 화살도 뚫지 못하는 방패가 됩니다.',
  },
  {
    scholar: 'henry', bookId: 19, chapter: 91, verseStart: 1, verseEnd: 16,
    title: 'Safe Under the Shadow of the Almighty',
    titleKo: '전능자의 그늘 아래 안전한 영혼',
    text: 'Four majestic divine names guard the opening verses: Most High (Elyon), Almighty (Shaddai), the LORD (YHWH), and my God (Elohim). Faith answers God’s promise in v. 2 (“I will say of the LORD, He is my refuge”), and God Himself closes the psalm in vv. 14–16 by promising deliverance and honor to all who set their love upon Him.',
    textKo: '첫 두 절에 지존자·전능자·여호와·나의 하나님이라는 네 가지 존귀한 이름이 성도를 호위합니다. 성도가 “그는 나의 피난처”라 믿음으로 화답할 때, 14~16절에서 하나님께서 친히 “그가 나를 사랑한즉 내가 그를 건지리라” 응답하십니다.',
  },
  {
    scholar: 'gill', bookId: 19, chapter: 91, verseStart: 11, verseEnd: 12,
    title: 'Angelic Ministry & Christ’s Temptation',
    titleKo: '천사들의 수종과 예수님의 시험',
    text: 'Satan selectively quoted vv. 11–12 in Matthew 4:6, deliberately omitting “to keep you in all your ways”—that is, in the paths of God’s appointed duty, never in reckless presumption.',
    textKo: '사탄은 마태복음 4장 6절에서 11~12절을 인용하며 “네 모든 길에서 너를 지키게 하심이라”는 핵심 구절을 교묘히 빼버렸습니다. 하나님의 보호는 무모한 시험이 아니라 순종의 길 위에 약속된 것입니다.',
  },
  {
    scholar: 'jfb', bookId: 19, chapter: 91, verseStart: 1, verseEnd: 16,
    title: 'Security Amid Invisible Perils',
    titleKo: '보이지 않는 위협 속의 완전한 보호',
    text: 'From hidden snares and midnight terror to midday pestilence, every conceivable danger is enumerated only to be overshadowed by God’s faithfulness (“His truth shall be your shield and buckler”).',
    textKo: '새 사냥꾼의 올무와 밤의 공포, 대낮의 전염병까지 상상할 수 있는 모든 위협이 나열되지만, 그 모든 것보다 크신 하나님의 진실하심이 방패와 손방패로 성도를 감쌉니다.',
  },
  {
    scholar: 'barnes', bookId: 19, chapter: 91, verseStart: 1, verseEnd: 16,
    title: 'Peace in the Midst of Crisis',
    titleKo: '위기 한가운데 누리는 흔들리지 않는 평안',
    text: 'This psalm teaches that true safety is not the absence of danger around us, but the presence of the Almighty with us—turning fear into quiet trust.',
    textKo: '이 시편은 참된 안전이 주변 위험의 부재가 아니라 전능하신 하나님이 우리와 함께 계심에 있음을 가르치며 두려움을 고요한 신뢰로 바꿉니다.',
  },

  // ============================================================================
  // PSALM 139
  // ============================================================================
  {
    scholar: 'spurgeon', bookId: 19, chapter: 139, verseStart: 1, verseEnd: 24,
    title: 'Fully Known, Fully Loved',
    titleKo: '온전히 아시고 온전히 사랑하시는 하나님',
    text: 'To the unrepentant, God’s omniscience is a terror; to the child of God, it is the sweetest pillow. There is not a dark corner of grief, nor an uttermost sea of loneliness, where His right hand does not already wait to hold us fast.',
    textKo: '회개치 않는 자에게 하나님의 전지하심은 두려움이지만, 하나님의 자녀에게는 가장 포근한 베개입니다. 아무리 깊은 슬픔의 밤이나 바다 끝 외로움 속에서도 주님의 오른손이 이미 거기서 우리를 붙들고 계십니다.',
  },
  {
    scholar: 'henry', bookId: 19, chapter: 139, verseStart: 13, verseEnd: 24,
    title: 'Wondrously Fashioned & Humbly Examined',
    titleKo: '신묘막측한 창조와 겸손한 자기 성찰',
    text: 'Before we ever drew a breath, God’s skillful eye watched over our framing in secret. How fitting that David ends this sublime meditation on God’s searching knowledge by willingly opening his heart: “Search me, O God, and know my heart… and lead me in the way everlasting.”',
    textKo: '우리가 첫 숨을 쉬기 전부터 하나님은 은밀한 곳에서 우리를 정교하게 빚으셨습니다. 다윗이 이 장엄한 묵상을 “하나님이여 나를 살피사 내 마음을 아시며… 영원한 길로 인도하소서”라는 겸손한 기도로 맺는 것은 참으로 아름답습니다.',
  },
  {
    scholar: 'gill', bookId: 19, chapter: 139, verseStart: 14, verseEnd: 16,
    title: 'Skillfully Wrought (Rukkamtî)',
    titleKo: '정교하게 수놓아진 생명 (루캄티)',
    text: 'The Hebrew verb rukkamtî in v. 15 literally means “embroidered with varied colors”—the same word used for the exquisite needlework of the Tabernacle curtains—showing the Creator’s artistry in every human life.',
    textKo: '15절의 “기이하게 지음을 받고(루캄티)”는 성막 휘장의 정교한 수를 놓을 때 쓰인 단어로, 모든 인간의 생명이 하나님의 예술적 손길로 빚어진 걸작임을 보여줍니다.',
  },
  {
    scholar: 'jfb', bookId: 19, chapter: 139, verseStart: 1, verseEnd: 24,
    title: 'Four Stanzas of Divine Majesty',
    titleKo: '하나님의 네 가지 영광을 노래하는 구조',
    text: 'Psalm 139 unfolds in four symmetrical stanzas of six verses each: God’s Omniscience (vv. 1–6), Omnipresence (vv. 7–12), Creative Providence (vv. 13–18), and Holy Allegiance (vv. 19–24).',
    textKo: '시편 139편은 각 6절씩 네 연으로 완벽하게 구성됩니다: 하나님의 전지하심(1~6절), 무소부재하심(7~12절), 창조적 섭리(13~18절), 그리고 거룩한 헌신의 기도(19~24절)입니다.',
  },
  {
    scholar: 'barnes', bookId: 19, chapter: 139, verseStart: 1, verseEnd: 12,
    title: 'Light and Darkness Alike to God',
    titleKo: '주 앞에는 밤도 낮 같이 비추임',
    text: 'Human sight fails when night falls, but for the Creator of light, darkness hides nothing. This truth simultaneously deters secret sin and sustains afflicted believers through their darkest hours.',
    textKo: '어둠은 인간의 눈을 가리지만 빛의 창조주 앞에서는 아무것도 숨기지 못합니다. 이 진리는 은밀한 죄를 경계하게 하고 가장 어두운 시련 속 성도에게 큰 위로를 줍니다.',
  },

  // ============================================================================
  // ISAIAH 53
  // ============================================================================
  {
    scholar: 'henry', bookId: 23, chapter: 53, verseStart: 1, verseEnd: 12,
    title: 'The Gospel According to Isaiah',
    titleKo: '이사야가 전한 십자가 복음',
    text: 'This chapter reads less like a prophecy written seven centuries before Calvary than like an eyewitness account standing at the foot of the cross. Every phrase affirms substitutionary atonement: He was wounded for OUR transgressions, bruised for OUR iniquities, and the chastisement of OUR peace was upon Him.',
    textKo: '이 장은 갈보리보다 700년 앞서 기록된 예언이라기보다 십자가 발치에서 목격한 기록처럼 생생합니다. 모든 문장이 대속의 진리를 선포합니다—그가 찔림은 우리의 허물 때문이요, 그가 징계를 받으므로 우리가 평화를 누리게 되었습니다.',
  },
  {
    scholar: 'spurgeon', bookId: 23, chapter: 53, verseStart: 5, verseEnd: 6,
    title: 'All We Like Sheep — And All Laid on Him',
    titleKo: '양 같아서 그릇 행한 우리와 모두 담당하신 주님',
    text: 'Verse 6 begins with “All” and ends with “All.” Enter the verse by the door of confession (“All we like sheep have gone astray”) and you may walk out by the golden gate of grace (“and the LORD has laid on Him the iniquity of us all”).',
    textKo: '6절은 “우리 다(All)”로 시작하여 “우리 모두(All)”로 끝납니다. “우리는 다 양 같아서 그릇 행하여”라는 고백의 문으로 들어가는 자마다 “여호와께서는 우리 모두의 죄악을 그에게 담당시키셨도다”라는 은혜의 황금 문으로 나아올 수 있습니다.',
  },
  {
    scholar: 'gill', bookId: 23, chapter: 53, verseStart: 4, verseEnd: 11,
    title: 'The Guilt Offering (ʾĀšām) & Justification of Many',
    titleKo: '속건제물(아샴)과 많은 사람을 의롭게 하심',
    text: 'In v. 10, the Servant’s soul is made an ʾāšām—the technical Levitical trespass/guilt offering—paying full restitution for sin. Immediately v. 11 unveils His resurrection triumph: “He shall see the labor of His soul, and be satisfied… My righteous Servant shall justify many.”',
    textKo: '10절에서 종의 영혼이 “속건제물(아샴)”로 드려진다는 표현은 레위기의 배상 제사를 가리키며, 이어 11절은 “자기 영혼의 수고한 것을 보고 만족하게 여길 것이라… 많은 사람을 의롭게 하며”라는 부활과 칭의의 승리를 선포합니다.',
  },
  {
    scholar: 'jfb', bookId: 23, chapter: 53, verseStart: 1, verseEnd: 12,
    title: 'Silent Lamb, Triumphant Victor',
    titleKo: '잠잠한 어린 양, 승리하신 왕',
    text: 'Isaiah 53 is quoted or directly alluded to more than forty times in the New Testament—from Philip explaining v. 7–8 to the Ethiopian eunuch (Acts 8:32) to Peter citing v. 5 (“by His stripes you were healed,” 1 Pet 2:24).',
    textKo: '이사야 53장은 에디오피아 내시에게 복음을 전한 빌립(행 8:32)과 베드로의 편지(벧전 2:24)를 비롯해 신약에서 40회 이상 직접 인용·언급되는 메시아 예언의 정점입니다.',
  },
  {
    scholar: 'barnes', bookId: 23, chapter: 53, verseStart: 3, verseEnd: 12,
    title: 'No One Else Fits This Portrait',
    titleKo: '오직 예수 그리스도께만 부합하는 초상',
    text: 'Despised yet sinless, silent before accusers, numbered with transgressors, buried in a rich man’s grave, yet prolonging His days and interceding for transgressors: history knows only one Person who fulfills every line—Jesus of Nazareth.',
    textKo: '멸시받으셨으나 죄가 없고, 고발자 앞에서 잠잠하며, 범죄자 중 하나로 헤아림을 받고, 부자의 묘실에 장사되었으나 다시 살아 죄인을 위해 중보하시는 이—역사 속에서 이 모든 예언을 성취하신 분은 오직 나사렛 예수뿐입니다.',
  },

  // ============================================================================
  // MATTHEW 5
  // ============================================================================
  {
    scholar: 'henry', bookId: 40, chapter: 5, verseStart: 1, verseEnd: 16,
    title: 'The Charter of Kingdom Blessedness',
    titleKo: '천국 백성의 복된 대헌장',
    text: 'Christ begins His great sermon not with curses as on Sinai, but with eightfold blessings. Poverty of spirit stands first as the foundation of every other grace: we must be emptied of self before we can be filled with Christ. Then those who possess these inward graces inevitably shine outward as the salt of the earth and the light of the world.',
    textKo: '그리스도는 시내산의 저주가 아니라 여덟 가지 복으로 산상수훈을 여십니다. 심령의 가난함이 첫째로 놓인 이유는 자기 의를 비워야 그리스도로 채워질 수 있기 때문입니다. 이러한 내면의 은혜를 입은 자들은 자연히 세상의 소금과 빛으로 드러납니다.',
  },
  {
    scholar: 'spurgeon', bookId: 40, chapter: 5, verseStart: 3, verseEnd: 12,
    title: 'A Ladder of Eight Golden Steps',
    titleKo: '여덟 계단의 황금 사다리',
    text: 'Every Beatitude turns the world’s values upside down. The world crowns the proud, the ruthless, and the self-satisfied; King Jesus crowns the humble, the mourning, the meek, and the merciful. Notice the bookends: vv. 3 and 10 both say “theirs IS the kingdom of heaven”—present tense!',
    textKo: '팔복은 세상의 가치관을 완전히 뒤집습니다. 세상은 교만하고 강한 자에게 면류관을 씌우지만, 왕이신 예수님은 가난하고 애통하며 온유하고 긍휼한 자를 복되다 하십니다. 3절과 10절 모두 “천국이 그들의 것임이요”라는 현재형으로 이미 시작된 복을 선포합니다!',
  },
  {
    scholar: 'gill', bookId: 40, chapter: 5, verseStart: 17, verseEnd: 20,
    title: 'Fulfilling the Law and the Prophets',
    titleKo: '율법과 선지자의 완전한 성취',
    text: 'Christ did not come to dissolve (katalysai) the moral law, but to fill it to the brim (plērōsai)—expounding its spiritual depth, obeying every jot (yod, smallest Hebrew letter) and tittle (stroke), and fulfilling its righteous demands for His people.',
    textKo: '그리스도는 율법을 폐하러(카탈뤼사이) 오신 것이 아니라 완전하게 채우러(플레로사이) 오셨습니다. 히브리어 가장 작은 글자 요드(일점)와 획(일획)까지 온전히 순종하고 성취하셨습니다.',
  },
  {
    scholar: 'jfb', bookId: 40, chapter: 5, verseStart: 21, verseEnd: 48,
    title: 'From External Letter to Heart Righteousness',
    titleKo: '외적 조문에서 마음의 의로',
    text: 'Six times Jesus contrasts traditional rabbinic reductions (“You have heard…”) with His sovereign authority (“But I say to you”), exposing anger as seed-murder, lust as heart-adultery, and calling disciples to imitate the Father’s generous love toward enemies.',
    textKo: '예수님은 여섯 차례 “옛 사람에게 말한 바… 나는 너희에게 이르노니”라고 권위 있게 선포하시며 분노와 음욕의 뿌리를 드러내시고, 원수까지 사랑하는 하늘 아버지의 온전함을 본받으라 부르십니다.',
  },
  {
    scholar: 'barnes', bookId: 40, chapter: 5, verseStart: 13, verseEnd: 16,
    title: 'Visible Witness That Glorifies God',
    titleKo: '하나님께 영광 돌리는 착한 행실',
    text: 'Salt preserves by quiet contact; light guides by open clarity. Good works are never performed to win applause for ourselves, but so others “may see your good works and glorify your Father in heaven.”',
    textKo: '소금은 조용한 접촉으로 부패를 막고, 빛은 밝은 드러남으로 길을 비춥니다. 성도의 선행은 자신의 칭찬이 아니라 하늘에 계신 아버지께 영광을 돌리게 하는 목적을 지닙니다.',
  },

  // ============================================================================
  // JOHN 1
  // ============================================================================
  {
    scholar: 'henry', bookId: 43, chapter: 1, verseStart: 1, verseEnd: 14,
    title: 'The Eternal Word Tabernacling Among Us',
    titleKo: '우리 가운데 장막을 치신 영원한 말씀',
    text: 'John soars like an eagle straight into eternity past: “In the beginning was the Word.” When all created things began to be, the Word already WAS. And then comes the wonder of wonders in v. 14: “The Word became flesh and dwelt among us”—literally pitched His tent among us, the true Tabernacle in whom God’s Shekinah glory shines full of grace and truth.',
    textKo: '요한은 독수리처럼 단숨에 영원 전으로 비상합니다(“태초에 말씀이 계시니라”). 피조물이 시작될 때 말씀은 이미 계셨습니다. 그리고 14절의 경이로운 성육신—“말씀이 육신이 되어 우리 가운데 거하시매(장막을 치시매)”—그분은 하나님의 영광과 은혜와 진리가 충만한 참 성막이십니다.',
  },
  {
    scholar: 'spurgeon', bookId: 43, chapter: 1, verseStart: 29, verseEnd: 29,
    title: 'Behold the Lamb of God!',
    titleKo: '보라 세상 죄를 지고 가는 하나님의 어린 양!',
    text: 'John the Baptist’s entire ministry is condensed into one pointing finger and one glorious sentence: “Behold! The Lamb of God who takes away the sin of the world!” Do not behold your own strength or despair—behold Him! Look and live!',
    textKo: '세례 요한의 온 사역은 예수님을 가리키는 한 손가락과 이 한 마디로 요약됩니다. “보라 세상 죄를 지고 가는 하나님의 어린 양이로다!” 자신의 연약함이나 절망이 아니라 오직 그분을 바라보십시오—바라보면 삽니다!',
  },
  {
    scholar: 'gill', bookId: 43, chapter: 1, verseStart: 1, verseEnd: 18,
    title: 'Pros ton Theon & Fullness of Grace',
    titleKo: '하나님과 함께 계신 로고스와 은혜 위의 은혜',
    text: 'The preposition pros (“with God”) denotes intimate face-to-face personal distinction, while “the Word was God” affirms full, undivided deity. In v. 16, “grace for grace” (charin anti charitos) pictures wave upon wave of fresh grace continually replacing and overflowing the previous supply.',
    textKo: '“하나님과 함께(프로스 톤 테온)”는 아버지와 마주 보시는 인격적 구별을, “말씀은 곧 하나님이시니라”는 완전한 신성을 확증합니다. 16절의 “은혜 위에 은혜(카린 안티 카리토스)”는 파도처럼 끊임없이 이어져 넘치는 은혜의 충만을 그려냅니다.',
  },
  {
    scholar: 'jfb', bookId: 43, chapter: 1, verseStart: 1, verseEnd: 14,
    title: 'The Prologue: Key to the Fourth Gospel',
    titleKo: '요한복음 전체를 여는 서언의 열쇠',
    text: 'Every great theme of John’s Gospel is introduced in these eighteen verses: Life, Light, Darkness, Witness, Rejection, Faith, Sonship, Glory, Grace, and Truth.',
    textKo: '생명·빛·어둠·증언·배척·믿음·자녀 됨·영광·은혜·진리 등 요한복음 전체를 관통하는 모든 위대한 주제가 이 18절의 서언 속에 집약되어 있습니다.',
  },
  {
    scholar: 'barnes', bookId: 43, chapter: 1, verseStart: 12, verseEnd: 13,
    title: 'The Right to Become Children of God',
    titleKo: '하나님의 자녀가 되는 권세',
    text: 'Receiving Christ and believing in His name are identical acts of personal trust. Spiritual adoption is not inherited by ancestry or earned by human resolve, but bestowed freely by God’s regenerating grace.',
    textKo: '예수님을 영접함과 그 이름을 믿음은 동일한 인격적 신뢰입니다. 하나님의 자녀가 되는 권세는 혈통이나 육정이나 사람의 뜻이 아니라 오직 하나님께로부터 나는 거듭남의 은혜입니다.',
  },

  // ============================================================================
  // JOHN 3
  // ============================================================================
  {
    scholar: 'henry', bookId: 43, chapter: 3, verseStart: 1, verseEnd: 16,
    title: 'Regeneration & the Golden Text of Scripture',
    titleKo: '거듭남의 필연성과 성경의 황금 구절',
    text: 'Nicodemus was a master in Israel, morally upright and devout—yet even to him Jesus says, “You must be born again.” Outward reform cannot mend a fallen nature; only new life from above can enter God’s Kingdom. And v. 16 reveals the fountainhead of salvation: not reluctant mercy, but the Father’s boundless love giving His only begotten Son.',
    textKo: '니고데모는 이스라엘의 선생이자 경건한 인물이었으나 그에게도 주님은 “거듭나야 하리라” 말씀하셨습니다. 외적 도덕 수양으로는 부족하며 위로부터 오는 새 생명이 필수적입니다. 16절은 구원의 원천이 마지못한 자비가 아니라 독생자를 내어주신 아버지의 끝없는 사랑임을 밝힙니다.',
  },
  {
    scholar: 'spurgeon', bookId: 43, chapter: 3, verseStart: 14, verseEnd: 16,
    title: 'The Lifted Serpent & the Infinite “So”',
    titleKo: '높이 들린 놋뱀과 측량 못할 “이처럼”',
    text: 'Just as bitten Israelites in the wilderness had nothing to do but look to the bronze serpent Moses lifted up, so the dying sinner looks to Jesus lifted on the cross and lives instantly. And who can measure that little word “SO” in “God SO loved the world”? It stretches from heaven’s highest throne to Calvary’s deepest cross!',
    textKo: '광야에서 불뱀에 물린 이스라엘 백성이 높이 들린 놋뱀을 바라보기만 하면 살았듯, 죄인은 십자가에 들리신 예수님을 바라보는 순간 살아납니다. “하나님이 세상을 이처럼(SO) 사랑하사”—이 짧은 한 단어는 하늘 보좌에서 갈보리 십자가까지의 깊이를 담고 있습니다!',
  },
  {
    scholar: 'gill', bookId: 43, chapter: 3, verseStart: 3, verseEnd: 16,
    title: 'Anōthen (“From Above”) & Monogenēs',
    titleKo: '아노텐(위로부터)과 모노게네스(독생자)',
    text: 'The Greek adverb anōthen means both “again” and “from above”—Nicodemus heard only physical repetition, while Jesus spoke of heavenly origin through the Spirit (pneuma). In v. 16, “whosoever believes” (pas ho pisteuōn) opens the door of eternal life without distinction of Jew or Gentile.',
    textKo: '헬라어 아노텐(anōthen)은 “다시”와 “위로부터” 두 뜻을 품고 있습니다. 니고데모는 육적 반복만 생각했으나 예수님은 성령으로 위로부터 나는 생명을 말씀하셨습니다. 16절 “그를 믿는 자마다”는 유대인과 이방인의 차별 없이 영생의 문을 활짝 엽니다.',
  },
  {
    scholar: 'jfb', bookId: 43, chapter: 3, verseStart: 16, verseEnd: 18,
    title: 'Salvation, Not Condemnation, Was Christ’s Mission',
    titleKo: '심판이 아닌 구원을 위한 오심',
    text: 'The world stood already under sin’s sentence; Christ did not come to add condemnation, but to rescue. Unbelief does not merely miss a future blessing—it clings to the darkness when the Light has come.',
    textKo: '세상은 이미 죄의 정죄 아래 놓여 있었기에, 그리스도는 정죄하러 오신 것이 아니라 구원하러 오셨습니다. 믿지 않음은 빛이 왔음에도 스스로 어둠을 택하여 머무르는 것입니다.',
  },
  {
    scholar: 'barnes', bookId: 43, chapter: 3, verseStart: 1, verseEnd: 21,
    title: 'He Must Increase, I Must Decrease',
    titleKo: '그는 흥하여야 하겠고 나는 쇠하여야 하리라',
    text: 'Alongside Jesus’ conversation with Nicodemus, chapter 3 preserves John the Baptist’s noble humility in v. 30—the motto of every faithful servant of Christ: “He must increase, but I must decrease.”',
    textKo: '니고데모와의 대화에 이어 3장 30절은 모든 충성된 일꾼의 좌우명인 세례 요한의 고귀한 겸손—“그는 흥하여야 하겠고 나는 쇠하여야 하리라”—을 기록합니다.',
  },

  // ============================================================================
  // JOHN 14
  // ============================================================================
  {
    scholar: 'henry', bookId: 43, chapter: 14, verseStart: 1, verseEnd: 6,
    title: 'Medicine for a Troubled Heart',
    titleKo: '근심하는 마음을 위한 하늘의 처방',
    text: 'The disciples were stunned by news of betrayal and departure, yet Jesus—on the very eve of His own agony—forgets Himself to comfort them: “Let not your heart be troubled.” The cure for trouble is trust in Christ, the certainty of the Father’s many-mansioned home, and the assurance that Jesus Himself is the Way, the Truth, and the Life.',
    textKo: '제자들은 배신과 이별의 예고에 깊은 근심에 빠졌으나, 정작 고난을 앞두신 예수님은 자신을 잊고 제자들을 위로하십니다(“너희는 마음에 근심하지 말라”). 근심의 치료약은 주님을 믿음과 아버지 집의 소망, 그리고 길과 진리와 생명이신 예수님 자신입니다.',
  },
  {
    scholar: 'spurgeon', bookId: 43, chapter: 14, verseStart: 6, verseEnd: 27,
    title: 'The Threefold Crown & Christ’s Legacy of Peace',
    titleKo: '세 겹의 선언과 주님이 남기신 평안의 유산',
    text: 'Without the Way, there is no going; without the Truth, there is no knowing; without the Life, there is no living. And look at v. 27: when our Lord made His last will and testament before Calvary, He had no gold to bequeath, so He left us something infinitely richer—“My peace I give to you.”',
    textKo: '길이 없으면 갈 수 없고, 진리가 없으면 알 수 없으며, 생명이 없으면 살 수 없습니다. 또 27절을 보십시오. 갈보리를 앞두고 유언을 남기시며 주님은 금은 대신 무한히 더 귀한 유산—“나의 평안을 너희에게 주노라”—을 물려주셨습니다.',
  },
  {
    scholar: 'gill', bookId: 43, chapter: 14, verseStart: 16, verseEnd: 26,
    title: 'Another Comforter (Allon Paraklēton)',
    titleKo: '또 다른 보혜사 (알론 파라클레톤)',
    text: 'Greek distinguishes allos (“another of the same kind”) from heteros (“of a different kind”). By promising “another Helper” (allon paraklēton), Jesus affirms the full divine equality and personal presence of the Holy Spirit who abides with believers forever.',
    textKo: '헬라어 알로스(allos)는 “다른 종류”가 아니라 “동일한 본질의 또 다른 분”을 뜻합니다. “또 다른 보혜사”의 약속은 성령께서 그리스도와 동등한 신성과 인격으로 성도 안에 영원히 거하심을 확증합니다.',
  },
  {
    scholar: 'jfb', bookId: 43, chapter: 14, verseStart: 1, verseEnd: 14,
    title: 'Seeing the Father in the Son',
    titleKo: '아들 안에서 아버지를 봄',
    text: 'To Philip’s longing (“Show us the Father”), Jesus gives the supreme revelation of His deity: “He who has seen Me has seen the Father.” We never need wonder what God’s heart is like—look at Jesus.',
    textKo: '“아버지를 우리에게 보여 주옵소서”라는 빌립의 갈망에 주님은 “나를 본 자는 아버지를 보았거늘”이라 답하십니다. 하나님의 마음이 어떠한지 알고 싶다면 예수님을 바라보면 됩니다.',
  },
  {
    scholar: 'barnes', bookId: 43, chapter: 14, verseStart: 15, verseEnd: 27,
    title: 'Love Proved by Obedience',
    titleKo: '순종으로 증명되는 사랑',
    text: '“If you love Me, keep My commandments.” Love to Christ is not mere warm emotion; it expresses itself in cheerful, daily obedience—which in turn opens deeper fellowship with the Father and the Son.',
    textKo: '“너희가 나를 사랑하면 나의 계명을 지키리라.” 주님을 향한 사랑은 일시적 감정이 아니라 기쁜 순종으로 드러나며, 그 순종은 삼위 하나님과의 더 깊은 친밀함으로 이어집니다.',
  },

  // ============================================================================
  // ROMANS 8
  // ============================================================================
  {
    scholar: 'henry', bookId: 45, chapter: 8, verseStart: 1, verseEnd: 39,
    title: 'From No Condemnation to No Separation',
    titleKo: '정죄 없음에서 끊을 수 없음까지',
    text: 'Romans 8 begins with “no condemnation” (v. 1) and rises in triumph to “no separation” (v. 39), with “all things working together for good” (v. 28) shining at its center! Though believers still groan in this fallen creation, the indwelling Spirit bears witness that we are children and heirs of God.',
    textKo: '로마서 8장은 “결코 정죄함이 없나니”(1절)로 시작하여 “결코 끊을 수 없으리라”(39절)는 개가로 치솟으며, 그 중심에 “모든 것이 합력하여 선을 이루느니라”(28절)가 빛납니다. 탄식하는 세상 속에서도 성령께서 우리가 하나님의 자녀요 상속자임을 친히 증언하십니다.',
  },
  {
    scholar: 'spurgeon', bookId: 45, chapter: 8, verseStart: 28, verseEnd: 39,
    title: 'The Golden Chain & More Than Conquerors',
    titleKo: '구원의 황금 사슬과 넉넉히 이기는 자',
    text: 'In v. 28, God does not say every ingredient is pleasant in itself—poisonous herbs alone harm, yet in the Master Physician’s compound all things work TOGETHER for good to those who love God! And in v. 37, we do not merely scrape by as survivors; through Christ we are hyper-conquerors.',
    textKo: '28절은 모든 사건이 단독으로 다 달콤하다고 말하지 않습니다. 쓴 약재도 명의의 손에서 합쳐지면 생명을 살리듯, 하나님은 모든 일을 “합력하여” 선을 이루십니다! 그리고 37절에서 우리는 겨우 살아남는 자가 아니라 그리스도로 말미암아 “넉넉히 이기는” 승리자입니다.',
  },
  {
    scholar: 'gill', bookId: 45, chapter: 8, verseStart: 1, verseEnd: 30,
    title: 'Abba Father & the Unbroken Chain of Grace',
    titleKo: '아바 아버지와 끊어지지 않는 은혜의 사슬',
    text: 'Combining Aramaic Abba (the intimate family word Jesus prayed in Gethsemane) with Greek ho patēr in v. 15 unites Jew and Gentile in one filial cry. In vv. 29–30, five aorist verbs—foreknew, predestined, called, justified, glorified—speak of the believer’s future glory as already certain in God’s decree.',
    textKo: '15절에서 아람어 “아바”와 헬라어 “아버지”를 함께 부르는 것은 유대인과 이방인이 한 자녀의 영으로 묶였음을 뜻합니다. 29~30절의 다섯 과거형 동사(미리 아심·정하심·부르심·의롭다 하심·영화롭게 하심)는 장차 올 영광마저 이미 확정된 은혜임을 선포합니다.',
  },
  {
    scholar: 'jfb', bookId: 45, chapter: 8, verseStart: 18, verseEnd: 27,
    title: 'Three Groanings Toward Glory',
    titleKo: '영광을 향한 세 가지 탄식',
    text: 'Paul weaves three groanings together: creation groans awaiting renewal (v. 22), believers groan awaiting the redemption of their bodies (v. 23), and the Holy Spirit Himself intercedes for us with groanings too deep for words (v. 26).',
    textKo: '바울은 세 가지 탄식을 엮어냅니다—회복을 기다리는 피조물의 탄식(22절), 몸의 속량을 기다리는 성도의 탄식(23절), 그리고 말할 수 없는 탄식으로 친히 간구하시는 성령의 중보(26절)입니다.',
  },
  {
    scholar: 'barnes', bookId: 45, chapter: 8, verseStart: 31, verseEnd: 39,
    title: 'The Unanswerable Challenge of Faith',
    titleKo: '아무도 반박할 수 없는 믿음의 승전가',
    text: 'Paul’s rhetorical questions ring like a courtroom victory: If God is for us, who can be against us? He who did not spare His own Son will surely grant every lesser need. Nothing in height, depth, time, or eternity can ever sever Christ’s grip on His own.',
    textKo: '바울의 수사적 질문은 법정의 완전한 무죄 승소처럼 울려 퍼집니다. 자기 아들을 아끼지 않으신 하나님께서 무엇을 아끼시겠습니까? 높음이나 깊음이나 어떤 피조물도 그리스도의 사랑에서 우리를 끊을 수 없습니다.',
  },

  // ============================================================================
  // 1 CORINTHIANS 13
  // ============================================================================
  {
    scholar: 'henry', bookId: 46, chapter: 13, verseStart: 1, verseEnd: 13,
    title: 'The More Excellent Way of Charity',
    titleKo: '가장 좋은 길, 사랑의 탁월함',
    text: 'Gifts like tongues, prophecy, and knowledge may dazzle the ear, yet without love they are merely hollow brass. Love is not an optional ornament of Christianity; it is its lifeblood—and while gifts are scaffolding for this earthly life, love is the eternal architecture of heaven itself.',
    textKo: '방언과 예언과 지식의 은사가 아무리 화려해도 사랑이 없으면 울리는 꽹과리에 불과합니다. 사랑은 신앙의 장식이 아니라 생명줄이며, 은사들이 이 땅을 위한 비계라면 사랑은 하늘나라에서 영원히 남을 본체입니다.',
  },
  {
    scholar: 'spurgeon', bookId: 46, chapter: 13, verseStart: 4, verseEnd: 8,
    title: 'A Portrait of Jesus Christ',
    titleKo: '예수 그리스도의 가장 완벽한 초상화',
    text: 'Read verses 4 through 7 and substitute the name “Jesus” wherever Paul writes “Love”: Jesus suffers long and is kind; Jesus does not envy; Jesus bears all things and endures all things. To grow in agape is simply to grow like Christ.',
    textKo: '4절부터 7절까지 “사랑”이라는 자리에 “예수님”의 이름을 넣어 읽어보십시오. 예수님은 오래 참으시고 온유하시며 모든 것을 참고 견디십니다. 아가페 사랑을 배우는 것은 곧 그리스도를 닮아가는 것입니다.',
  },
  {
    scholar: 'gill', bookId: 46, chapter: 13, verseStart: 4, verseEnd: 13,
    title: 'Verbs of Love & Seeing Face to Face',
    titleKo: '동사로 그려진 사랑과 얼굴과 얼굴을 대하여 봄',
    text: 'Remarkably, Paul describes agape in vv. 4–7 not through abstract adjectives, but through fifteen active Greek verbs—showing love is always known by what it does and refuses to do. In v. 12, Corinth was famous for polished bronze mirrors, which yielded a dim reflection compared to seeing Christ face to face.',
    textKo: '놀랍게도 4~7절에서 바울은 사랑을 형용사가 아닌 15개의 행동 동사로 묘사합니다. 사랑은 감정이 아니라 행동으로 드러납니다. 12절의 “거울로 보는 것 같이 희미하나”는 청동 거울로 유명했던 고린도의 문화를 배경으로, 장차 주님을 얼굴과 얼굴로 대면할 완전한 날을 대조합니다.',
  },
  {
    scholar: 'jfb', bookId: 46, chapter: 13, verseStart: 1, verseEnd: 13,
    title: 'Why Love Is Greater Than Faith and Hope',
    titleKo: '사랑이 믿음과 소망보다 큰 이유',
    text: 'Faith will one day be swallowed up in sight, and hope will be fulfilled in enjoyment; only love endures undiminished throughout eternity because God Himself is love.',
    textKo: '믿음은 장차 눈으로 보는 실재로 완성되고 소망은 성취 속에서 사라지지만, 사랑은 하나님 자신의 본질이기에 영원토록 가장 크게 남습니다.',
  },
  {
    scholar: 'barnes', bookId: 46, chapter: 13, verseStart: 1, verseEnd: 13,
    title: 'The True Measure of Spiritual Maturity',
    titleKo: '영적 성숙의 참된 척도',
    text: 'Corinth measured spirituality by dramatic gifts and rivalry; Paul resets the standard to patient kindness, humility, truth-loving endurance, and Christlike maturity.',
    textKo: '고린도 교회는 화려한 은사로 영성을 측정하려 했으나, 바울은 오래 참음과 온유, 진리와 함께 기뻐하는 그리스도 중심의 성숙한 사랑을 참된 척도로 제시합니다.',
  },

  // ============================================================================
  // EPHESIANS 2 & 6
  // ============================================================================
  {
    scholar: 'henry', bookId: 49, chapter: 2, verseStart: 1, verseEnd: 10,
    title: '“But God” — Dead Sinners Raised by Sovereign Grace',
    titleKo: '“긍휼이 풍성하신 하나님이” — 은혜로 살리신 구원',
    text: 'No two words in all Scripture shine brighter than “But God” in v. 4! Left to ourselves, we were not merely sick, but dead in trespasses and sins. Grace planned our rescue, Christ accomplished it, faith receives it as an empty hand, and good works follow as the grateful purpose for which we are crafted anew.',
    textKo: '4절의 “긍휼이 풍성하신 하나님이(But God)”보다 더 찬란한 전환은 없습니다. 우리는 병든 정도가 아니라 허물과 죄로 죽어 있었습니다. 은혜로 구원을 받고 믿음의 빈손으로 선물로 받으며, 이제 하나님의 만드신 바 걸작으로서 선한 일을 행하는 새 삶을 살아갑니다.',
  },
  {
    scholar: 'spurgeon', bookId: 49, chapter: 2, verseStart: 8, verseEnd: 10,
    title: 'Not of Works, Yet Unto Good Works',
    titleKo: '행위에서 난 것이 아니요, 선한 일을 위하여',
    text: 'Grace is the fountain, faith is the channel, salvation is the flood, and good works are the fertile meadow watered by that stream. We are never saved BY good works, yet we are invariably saved FOR good works.',
    textKo: '은혜는 샘이요, 믿음은 물길이며, 구원은 흘러넘치는 생수요, 선한 행실은 그 물로 피어나는 들판입니다. 우리는 선행 “으로” 구원받지 않지만 반드시 선행을 “위하여” 구원받습니다.',
  },
  {
    scholar: 'gill', bookId: 49, chapter: 2, verseStart: 8, verseEnd: 14,
    title: 'Poiēma & the Middle Wall Broken Down',
    titleKo: '포이에마(걸작)와 무너진 중간에 막힌 담',
    text: 'In v. 10, poiēma means a finely crafted work of art—God’s spiritual poetry in Christ. In v. 14, the “middle wall of separation” alludes to the stone balustrade in Herod’s Temple barring Gentiles from the inner court, now permanently demolished by the cross.',
    textKo: '10절의 “만드신 바(포이에마)”는 정교한 예술 작품·시를 뜻하며, 14절의 “중간에 막힌 담”은 성전 이방인의 뜰을 가로막던 돌담을 가리키는데 그리스도의 십자가가 이를 완전히 허무셨습니다.',
  },
  {
    scholar: 'jfb', bookId: 49, chapter: 2, verseStart: 1, verseEnd: 22,
    title: 'Reconciled to God and to One Another',
    titleKo: '하나님과의 화목, 그리고 한 새 사람',
    text: 'Vertical reconciliation with God (vv. 1–10) immediately produces horizontal reconciliation between former enemies (vv. 11–22), building diverse peoples together into one living temple of the Spirit.',
    textKo: '하나님과의 수직적 화목(1~10절)은 곧바로 원수 되었던 이방인과 유대인의 수평적 화목(11~22절)을 이루어 성령이 거하시는 한 성전으로 세워집니다.',
  },
  {
    scholar: 'barnes', bookId: 49, chapter: 2, verseStart: 8, verseEnd: 10,
    title: 'Humble Gratitude Leaves No Room for Boasting',
    titleKo: '자랑할 수 없는 겸손한 감사',
    text: 'Because both the provision of grace and the very gift of salvation come wholly from God, pride is slain at the foot of the cross and replaced by joyful humility.',
    textKo: '구원의 시작과 끝이 온전히 하나님의 선물이므로 인간의 자랑은 십자가 앞에서 사라지고 기쁜 겸손과 감사만 남습니다.',
  },

  // EPHESIANS 6
  {
    scholar: 'henry', bookId: 49, chapter: 6, verseStart: 10, verseEnd: 18,
    title: 'Standing Strong in the Lord’s Armor',
    titleKo: '주 안에서 강건히 서는 영적 무장',
    text: 'Notice there is no armor for the back—the Christian soldier is called to stand and face the foe, never to flee! Every piece of armor is put on and animated by “praying always with all prayer and supplication in the Spirit.”',
    textKo: '전신 갑주에는 등을 가리는 방어구가 없음을 주목하십시오—그리스도의 군사는 도망치지 않고 믿음으로 굳게 서도록 부름받았습니다! 그리고 모든 갑주는 “모든 기도와 간구로 성령 안에서 무시로 기도함”으로 능력을 발휘합니다.',
  },
  {
    scholar: 'spurgeon', bookId: 49, chapter: 6, verseStart: 11, verseEnd: 18,
    title: 'All-Prayer and the Sword of the Spirit',
    titleKo: '무시로 드리는 기도와 성령의 검',
    text: 'Observe the single offensive weapon listed: “the sword of the Spirit, which is the word of God.” Just as our Master parried every arrow in the wilderness with “It is written,” so the believer conquers by wielding living Scripture in the atmosphere of constant prayer.',
    textKo: '유일한 공격 무기는 “성령의 검 곧 하나님의 말씀”입니다. 주님께서 광야에서 “기록되었으되”로 모든 시험을 물리치셨듯, 성도는 끊임없는 기도의 호흡 속에서 살아 있는 말씀의 검으로 승리합니다.',
  },
  {
    scholar: 'gill', bookId: 49, chapter: 6, verseStart: 10, verseEnd: 17,
    title: 'Roman Panoply Applied to Gospel Truths',
    titleKo: '로마 군인의 무장에 비유된 복음의 진리',
    text: 'Chained to a Roman guard as he wrote, Paul spiritualized each piece of the legionary’s panoplia: the leather belt (truth), cuirass (righteousness), studded sandals (gospel readiness), large door-shaped shield (thyreos of faith), bronze helmet (salvation), and short double-edged gladius (rhēma—spoken word of God).',
    textKo: '로마 병사에게 매인 채 서신을 쓴 바울은 병사의 완전 무장을 영적으로 적용했습니다—진리의 띠, 의의 호심경, 복음의 군화, 불화살을 막는 큰 방패(튀레오스), 구원의 투구, 그리고 성령의 검(레마, 선포된 말씀)입니다.',
  },
  {
    scholar: 'jfb', bookId: 49, chapter: 6, verseStart: 10, verseEnd: 20,
    title: 'The Believer’s True Battlefield',
    titleKo: '성도의 참된 영적 전장',
    text: 'Our struggle is not against flesh and blood—people are never our real enemy, but the captives we pray to see rescued from spiritual darkness.',
    textKo: '우리의 씨름은 혈과 육을 상대하는 것이 아닙니다. 사람은 결코 우리의 원수가 아니라 어둠의 권세로부터 구원받도록 기도해야 할 대상입니다.',
  },
  {
    scholar: 'barnes', bookId: 49, chapter: 6, verseStart: 1, verseEnd: 18,
    title: 'Godliness Begins at Home and Stands in Battle',
    titleKo: '가정에서 시작되어 영적 전쟁에서 승리하는 경건',
    text: 'Before describing cosmic warfare in vv. 10–18, Paul grounds Christian faithfulness in everyday family and workplace relationships (vv. 1–9): honoring parents, nurturing children gently, and serving sincerely as unto Christ.',
    textKo: '10~18절의 영적 전쟁을 말하기 앞서, 바울은 부모 공경과 자녀 양육, 일터의 성실함(1~9절) 같은 평범한 일상에서부터 참된 경건이 세워짐을 가르칩니다.',
  },

  // ============================================================================
  // PHILIPPIANS 4
  // ============================================================================
  {
    scholar: 'henry', bookId: 50, chapter: 4, verseStart: 4, verseEnd: 13,
    title: 'Rejoicing Always & the Garrison of Peace',
    titleKo: '항상 기뻐함과 마음을 지키는 평강의 수비대',
    text: 'Paul writes “Rejoice in the Lord always” not from a palace, but from a Roman prison! Because our joy is rooted IN THE LORD—who never changes—circumstances cannot steal it. Turn every worry into prayer mingled with thanksgiving, and God’s peace stands guard like a sentinel over heart and mind.',
    textKo: '바울은 궁전이 아니라 로마 감옥에서 “주 안에서 항상 기뻐하라”고 권면합니다! 기쁨의 뿌리가 변치 않는 “주 안에” 있기 때문에 환경이 이를 빼앗지 못합니다. 모든 염려를 감사와 기도로 바꾸면 하나님의 평강이 파수꾼처럼 마음과 생각을 지켜줍니다.',
  },
  {
    scholar: 'spurgeon', bookId: 50, chapter: 4, verseStart: 11, verseEnd: 19,
    title: 'The Secret of Contentment & God’s Unlimited Bank',
    titleKo: '자족의 비결과 하나님 나라의 무한한 공급',
    text: '“I have learned” to be content—contentment does not grow wild in the human heart; it is a heavenly lesson learned in the school of Christ! And read v. 19 carefully: God supplies your need not merely OUT OF His riches, but ACCORDING TO His riches in glory by Christ Jesus.',
    textKo: '“자족하기를 배웠노니”—자족은 저절로 자라지 않으며 그리스도의 학교에서 배우는 하늘의 은혜입니다! 또 19절을 보십시오. 하나님은 그분의 풍성함의 “일부”가 아니라 “영광 가운데 그 풍성한 대로” 우리의 모든 쓸 것을 채우십니다.',
  },
  {
    scholar: 'gill', bookId: 50, chapter: 4, verseStart: 7, verseEnd: 13,
    title: 'Phrourēsei (Guard as a Garrison) & Endynamoō',
    titleKo: '마음을 수비하는 평강(프루레세이)과 내적 능력(엔뒤나모오)',
    text: 'In v. 7, phrourēsei is a military term meaning “to keep watch with a garrison,” vividly familiar to citizens of the Roman colony of Philippi. In v. 13, “Christ who strengthens me” (endynamoō) denotes inward infusion of divine vigor for every duty and trial.',
    textKo: '7절의 “지키시리라(프루레세이)”는 로마 식민지 빌립보 시민에게 친숙한 “군대 수비대가 성을 지키듯 호위하다”는 용어입니다. 13절의 “능력 주시는 자(엔뒤나모오)”는 모든 형편을 감당할 힘을 내면으로부터 부어주심을 뜻합니다.',
  },
  {
    scholar: 'jfb', bookId: 50, chapter: 4, verseStart: 8, verseEnd: 9,
    title: 'Cultivating a Noble Mind',
    titleKo: '거룩하고 고귀한 생각의 훈련',
    text: 'Peace is sustained by what we dwell upon: whatever is true, noble, just, pure, lovely, and of good report. Right meditation prepares the soil for right practice.',
    textKo: '참되고 경건하며 옳고 정결하고 사랑받을 만한 것을 묵상하는 마음의 습관이 흔들리지 않는 평강과 거룩한 실천의 토양이 됩니다.',
  },
  {
    scholar: 'barnes', bookId: 50, chapter: 4, verseStart: 6, verseEnd: 13,
    title: 'Prayer Replaces Panic',
    titleKo: '불안을 기도로 바꾸는 믿음의 습관',
    text: 'Paul does not tell us simply to suppress worry by willpower; he gives us a positive replacement—bringing every specific request to a loving Father with gratitude.',
    textKo: '바울은 단순히 의지로 염려를 억누르라 하지 않고, 모든 구체적 간구를 감사와 함께 사랑의 아버지께 올려드리는 적극적인 대안을 제시합니다.',
  },

  // ============================================================================
  // HEBREWS 11
  // ============================================================================
  {
    scholar: 'henry', bookId: 58, chapter: 11, verseStart: 1, verseEnd: 16,
    title: 'Faith Makes the Unseen Real',
    titleKo: '보이지 않는 영원을 실재로 붙드는 믿음',
    text: 'Faith is not blind credulity; it is spiritual sight that takes God at His Word and treats His future promises as present substance. Abraham, Sarah, and the patriarchs lived contentedly in tents because their eyes were fixed on a city with foundations whose builder and maker is God.',
    textKo: '믿음은 맹목적 추측이 아니라 하나님의 말씀을 근거로 장차 올 약속을 오늘의 실재로 붙드는 영적 시력입니다. 아브라함과 선진들이 장막에 나그네로 머물 수 있었던 것은 하나님이 계획하고 지으실 터가 있는 성을 바라보았기 때문입니다.',
  },
  {
    scholar: 'spurgeon', bookId: 58, chapter: 11, verseStart: 1, verseEnd: 40,
    title: 'The Westminster Abbey of Scripture',
    titleKo: '성경의 믿음의 전당',
    text: 'Here stand the heroes of grace—not flawless angels, for Noah, Abraham, Moses, Rahab, and David all had human weaknesses, yet faith united them to an almighty God! Out of weakness they were made strong, proving that ordinary believers who trust an extraordinary God accomplish eternal wonders.',
    textKo: '여기 선 믿음의 영웅들은 흠 없는 천사가 아니었습니다. 노아·아브라함·모세·라합·다윗 모두 연약함이 있었으나 믿음이 그들을 전능하신 하나님과 연결했습니다! 연약한 가운데 강하게 되어 영원한 승리를 증언했습니다.',
  },
  {
    scholar: 'gill', bookId: 58, chapter: 11, verseStart: 1, verseEnd: 6,
    title: 'Hypostasis (Title-Deed) & Elenchos (Conviction)',
    titleKo: '휘포스타시스(실상·권리증서)와 엘렝코스(증거)',
    text: 'Hypostasis in v. 1 conveys firm foundation or legal title-deed—faith holds the guaranteed deed to promised inheritance. And v. 6 makes clear why faith pleases God: it honors both His existence (“that He is”) and His gracious character (“a rewarder of those who diligently seek Him”).',
    textKo: '1절의 “실상(휘포스타시스)”은 견고한 토대이자 법적 소유권 증서를 뜻합니다. 6절은 믿음이 하나님을 기쁘시게 하는 이유를 밝힙니다—하나님이 계신 것과 찾는 자들에게 상 주시는 선하심을 인정하기 때문입니다.',
  },
  {
    scholar: 'jfb', bookId: 58, chapter: 11, verseStart: 13, verseEnd: 16,
    title: 'God Is Not Ashamed to Be Called Their God',
    titleKo: '그들의 하나님이라 일컬음 받으심을 부끄러워하지 않으심',
    text: 'What astonishing condescension in v. 16! Because these pilgrims desired a heavenly homeland above earthly ease, the Sovereign of the universe proudly binds His own name to theirs and prepares a city for them.',
    textKo: '16절의 놀라운 은혜를 보십시오! 이 땅의 안락함보다 하늘 본향을 사모한 순례자들을 향해 만유의 주께서 친히 “그들의 하나님”이라 불리기를 부끄러워하지 않으시고 한 성을 예비하셨습니다.',
  },
  {
    scholar: 'barnes', bookId: 58, chapter: 11, verseStart: 1, verseEnd: 38,
    title: 'Faith Wins Both in Deliverance and in Endurance',
    titleKo: '구원받음과 끝까지 견딤 모두에서 승리하는 믿음',
    text: 'Notice how vv. 33–35 celebrate miraculous rescues while vv. 35–38 honor equally heroic faith that endured suffering without earthly escape—both alike receive God’s commendation.',
    textKo: '33~35절이 기적적 구원을 찬양하는 한편 35~38절은 고난 속에서도 타협하지 않고 끝까지 견딘 믿음을 동일하게 칭찬합니다. 두 길 모두 하나님께 귀한 증거를 얻었습니다.',
  },

  // ============================================================================
  // REVELATION 21
  // ============================================================================
  {
    scholar: 'henry', bookId: 66, chapter: 21, verseStart: 1, verseEnd: 8,
    title: 'All Things Made New & Every Tear Wiped Away',
    titleKo: '만물을 새롭게 하시며 모든 눈물을 닦아주심',
    text: 'What makes heaven truly heaven? Not merely streets of gold or gates of pearl, but v. 3: “Behold, the tabernacle of God is with men, and He will dwell with them.” Like a tender mother comforting her weeping child, God Himself wipes away every tear—not just drying them, but removing death, sorrow, crying, and pain forever.',
    textKo: '천국을 참으로 천국 되게 하는 것은 황금 길이나 진주 문보다 3절의 약속입니다—“보라 하나님의 장막이 사람들과 함께 있으매 하나님이 그들과 함께 계시리니.” 사랑하는 어머니처럼 하나님께서 친히 모든 눈물을 닦아주시고 사망과 애통과 아픔을 영원히 없애십니다.',
  },
  {
    scholar: 'spurgeon', bookId: 66, chapter: 21, verseStart: 4, verseEnd: 6,
    title: 'The Fountain of the Water of Life Freely',
    titleKo: '목마른 자에게 값없이 주시는 생명수 샘물',
    text: 'Even at the very climax of the Bible’s final vision, the gospel invitation stays wide open: “I will give of the fountain of the water of life freely to him who thirsts.” You need bring no coin, only your thirst!',
    textKo: '성경 마지막 계시의 절정에서도 복음의 초청은 여전히 활짝 열려 있습니다—“내가 생명수 샘물을 목마른 자에게 값없이 주리니.” 어떤 대가도 필요 없으며 오직 목마름만 가지고 나아오면 됩니다!',
  },
  {
    scholar: 'gill', bookId: 66, chapter: 21, verseStart: 1, verseEnd: 23,
    title: 'Kainos Creation & the Lamb as Its Lamp',
    titleKo: '질적으로 새로워진 창조(카이노스)와 등불 되신 어린 양',
    text: 'The Greek adjective kainos (“new”) denotes renewed, transfigured quality rather than annihilation. And in v. 22, John saw no temple inside the New Jerusalem—for the entire city is a Holy of Holies filled directly with the radiant glory of the Lord God Almighty and the Lamb.',
    textKo: '“새(카이노스)” 하늘과 땅은 소멸이 아닌 영광스러운 질적 갱신을 뜻합니다. 22절에 성전이 보이지 않는 이유는 온 성읍 자체가 전능하신 하나님과 어린 양의 영광으로 가득한 지성소가 되었기 때문입니다.',
  },
  {
    scholar: 'jfb', bookId: 66, chapter: 21, verseStart: 1, verseEnd: 27,
    title: 'Genesis 1–2 Completed and Surpassed',
    titleKo: '창세기 1~2장의 완성과 초월',
    text: 'The Bible closes in deliberate symmetry with its opening chapters: the lost garden becomes a radiant garden-city; the curse is revoked; the gates never shut because no night or enemy remains.',
    textKo: '성경은 첫 두 장과 완벽한 대칭을 이루며 닫힙니다. 잃어버린 에덴 동산은 찬란한 도성으로 완성되고 저주는 사라지며, 밤과 원수가 없으므로 성문은 영원히 닫히지 않습니다.',
  },
  {
    scholar: 'barnes', bookId: 66, chapter: 21, verseStart: 1, verseEnd: 27,
    title: 'The Anchor of Christian Hope',
    titleKo: '성도의 영원한 소망의 닻',
    text: 'John’s vision was given to suffering churches in Asia Minor so they might endure faithfully, knowing with certainty how God’s story ends: light triumphs over darkness, and Christ’s redeemed people reign with Him forever.',
    textKo: '요한의 환상은 박해받던 초대 교회 성도들에게 역사의 결말—빛이 어둠을 이기고 그리스도의 백성이 영원히 주와 함께 거할 승리—을 확신시켜 끝까지 인내하도록 주신 소망의 닻입니다.',
  },
];

// Index bundled notes by scholar + bookId + chapter
const BUNDLED_ENTRIES: CommentaryEntry[] = BUNDLED_NOTES.map((n, idx) => ({
  id: `bundled-${n.scholar}-${n.bookId}-${n.chapter}-${n.verseStart}-${idx}`,
  ...n,
  source: 'bundled',
}));

function buildFallbackChapterIntro(scholar: ScholarId, bookId: number, chapter: number): CommentaryEntry {
  const book = getBookById(bookId);
  const meta = SCHOLAR_BY_ID[scholar];
  const bookName = book?.name ?? `Book ${bookId}`;
  const bookNameKo = book?.nameKo ?? `${bookId}권`;
  const summaryEn = book?.summary ?? 'This chapter unfolds God’s faithful covenant dealings with His people.';
  const summaryKo = book?.summaryKo ?? '이 장은 하나님의 신실하신 언약과 구원의 경륜을 드러냅니다.';
  const category = book?.category ?? 'Scripture';

  const voiceTemplates: Record<ScholarId, { title: string; titleKo: string; text: string; textKo: string }> = {
    henry: {
      title: `Devotional Overview — ${bookName} ${chapter}`,
      titleKo: `경건 묵상 개관 — ${bookNameKo} ${chapter}장`,
      text: `In ${bookName} chapter ${chapter} (${category}), we are invited to trace both God’s holy character and the practical walk of faith required of His people. ${summaryEn} Read each verse prayerfully, asking: what does this reveal of Christ’s grace, what duty does it call me to practice, and what promise may I plead in prayer today?`,
      textKo: `${bookNameKo} ${chapter}장을 대할 때 우리는 하나님의 거룩하신 성품과 성도에게 요구되는 실천적 믿음의 길을 함께 묵상하게 됩니다. ${summaryKo} 각 구절을 기도하는 마음으로 읽으며 오늘 내 삶에 주시는 은혜의 약속과 순종의 교훈을 붙드십시오.`,
    },
    spurgeon: {
      title: `Preaching & Christ-Centered Reflections — ${bookName} ${chapter}`,
      titleKo: `강해와 그리스도 중심 묵상 — ${bookNameKo} ${chapter}장`,
      text: `Every road in Scripture leads at last to the King of kings. As you walk through ${bookName} ${chapter}, linger over the faithfulness of God and listen for the footsteps of our Redeemer. ${summaryEn} Do not skim swiftly past familiar lines—mine them as for hid treasure, and turn every promise into praise.`,
      textKo: `성경의 모든 길은 결국 만왕의 왕 예수 그리스도께로 이어집니다. ${bookNameKo} ${chapter}장을 걸으며 하나님의 신실하심에 머물고 구속주의 발자취에 귀 기울이십시오. ${summaryKo} 익숙한 말씀도 보화를 캐듯 깊이 묵상하며 모든 약속을 찬양으로 올려드리십시오.`,
    },
    gill: {
      title: `Historical-Grammatical Context — ${bookName} ${chapter}`,
      titleKo: `역사적·문법적 배경 — ${bookNameKo} ${chapter}장`,
      text: `${bookName} (${book?.author ?? 'Inspired author'}, ${book?.dateWritten ?? 'Biblical era'}) stands within the ${category} section of the ${book?.testament === 'OT' ? 'Old Testament (Hebrew Scriptures)' : 'New Testament (Greek Scriptures)'}. ${summaryEn} In chapter ${chapter}, pay close attention to repeated original-language keywords, covenant structure, and cross-references that allow Scripture to interpret Scripture.`,
      textKo: `${bookNameKo}(저자: ${book?.authorKo ?? '성경 저자'}, 연대: ${book?.dateWritten ?? '성경 시대'})는 ${book?.testament === 'OT' ? '구약 히브리어 성경' : '신약 헬라어 성경'}의 ${book?.categoryKo ?? '정경'}에 속합니다. ${summaryKo} ${chapter}장을 연구할 때 원어 핵심어와 언약적 문맥, 그리고 성경으로 성경을 해석하는 관주 구절을 함께 살피십시오.`,
    },
    jfb: {
      title: `Critical & Structural Notes — ${bookName} ${chapter}`,
      titleKo: `비평·구조적 해설 — ${bookNameKo} ${chapter}장`,
      text: `Contextually, ${bookName} chapter ${chapter} advances the overarching argument of the book (${chapter} of ${book?.chapters ?? 1}). ${summaryEn} Note the historical geography, parallel passages in the Treasury of Scripture Knowledge, and the progression of redemptive revelation across Old and New Testaments.`,
      textKo: `문맥상 ${bookNameKo} ${chapter}장(전체 ${book?.chapters ?? 1}장 중 ${chapter}장)은 책 전체의 핵심 메시지를 전개합니다. ${summaryKo} 본문의 역사적 지리와 관주 구절을 대조하며 구약과 신약을 관통하는 구속 계시의 흐름을 확인하십시오.`,
    },
    barnes: {
      title: `Clear Expository Study Guide — ${bookName} ${chapter}`,
      titleKo: `명쾌한 강해 연구 안내 — ${bookNameKo} ${chapter}장`,
      text: `${bookName} chapter ${chapter} offers clear instruction for personal devotion and group study. ${summaryEn} Observe three pillars as you read: (1) the plain historical meaning to the original hearers, (2) the timeless theological truth revealed about God, and (3) concrete application for faithful living today.`,
      textKo: `${bookNameKo} ${chapter}장은 개인 묵상과 소그룹 성경 공부 모두에 명료한 교훈을 제공합니다. ${summaryKo} 본문을 읽으며 (1) 원독자에게 전해진 역사적 의미, (2) 변치 않는 하나님의 진리, (3) 오늘 일상에 적용할 구체적 실천 세 가지를 정리해 보십시오.`,
    },
  };

  const v = voiceTemplates[scholar];
  return {
    id: `fallback-${scholar}-${bookId}-${chapter}`,
    scholar,
    bookId,
    chapter,
    verseStart: 1,
    title: v.title,
    titleKo: v.titleKo,
    text: v.text,
    textKo: v.textKo,
    source: 'bundled',
  };
}

export function getBundledCommentaries(scholar: ScholarId, bookId: number, chapter: number): CommentaryEntry[] {
  const exact = BUNDLED_ENTRIES.filter(
    (e) => e.scholar === scholar && e.bookId === bookId && e.chapter === chapter
  );
  if (exact.length > 0) return exact;
  return [buildFallbackChapterIntro(scholar, bookId, chapter)];
}

export function getAllScholarsCommentaries(bookId: number, chapter: number): Record<ScholarId, CommentaryEntry[]> {
  return {
    henry: getBundledCommentaries('henry', bookId, chapter),
    spurgeon: getBundledCommentaries('spurgeon', bookId, chapter),
    gill: getBundledCommentaries('gill', bookId, chapter),
    jfb: getBundledCommentaries('jfb', bookId, chapter),
    barnes: getBundledCommentaries('barnes', bookId, chapter),
  };
}

export async function fetchCommentaryWithFallback(
  scholar: ScholarId,
  bookId: number,
  chapter: number
): Promise<{ entries: CommentaryEntry[]; source: 'live' | 'cache' | 'bundled' }> {
  try {
    const res = await api.getCommentary(scholar, bookId, chapter);
    if (res.entries && res.entries.length > 0 && !res.fallbackNeeded) {
      return {
        entries: res.entries,
        source: res.source === 'fallback' ? 'bundled' : res.source,
      };
    }
  } catch {
    // Smoothly fall back to bundled classical commentaries
  }
  return {
    entries: getBundledCommentaries(scholar, bookId, chapter),
    source: 'bundled',
  };
}
