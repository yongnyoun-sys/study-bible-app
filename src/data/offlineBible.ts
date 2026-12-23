import type { BibleVerse, BibleVersionId, ChapterData, SearchResult } from '../../shared/types';
import { api } from '../lib/api';
import { getBookById } from './books';

// Compact tuple: [verseNum, en (NKJV-style), ko (KRV/개역한글), isRedLetter?, headingEn?, headingKo?]
type CompactVerse = [number, string, string, boolean?, string?, string?];

interface OfflineChapterRecord {
  bookId: number;
  chapter: number;
  verses: CompactVerse[];
}

const OT_CHAPTERS: OfflineChapterRecord[] = [
  // Genesis 1
  {
    bookId: 1, chapter: 1,
    verses: [
      [1, 'In the beginning God created the heavens and the earth.', '태초에 하나님이 천지를 창조하시니라', false, 'The Creation of the World', '천지 창조'],
      [2, 'The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters.', '땅이 혼돈하고 공허하며 흑암이 깊음 위에 있고 하나님의 신은 수면에 운행하시니라'],
      [3, 'Then God said, "Let there be light"; and there was light.', '하나님이 가라사대 빛이 있으라 하시매 빛이 있었고'],
      [4, 'And God saw the light, that it was good; and God divided the light from the darkness.', '그 빛이 하나님의 보시기에 좋았더라 하나님이 빛과 어두움을 나누사'],
      [5, 'God called the light Day, and the darkness He called Night. So the evening and the morning were the first day.', '빛을 낮이라 칭하시고 어두움을 밤이라 칭하시니라 저녁이 되며 아침이 되니 이는 첫째 날이니라'],
      [6, 'Then God said, "Let there be a firmament in the midst of the waters, and let it divide the waters from the waters."', '하나님이 가라사대 물 가운데 궁창이 있어 물과 물로 나뉘게 하리라 하시고'],
      [7, 'Thus God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament; and it was so.', '하나님이 궁창을 만드사 궁창 아래의 물과 궁창 위의 물로 나뉘게 하시매 그대로 되니라'],
      [8, 'And God called the firmament Heaven. So the evening and the morning were the second day.', '하나님이 궁창을 하늘이라 칭하시니라 저녁이 되며 아침이 되니 이는 둘째 날이니라'],
      [9, 'Then God said, "Let the waters under the heavens be gathered together into one place, and let the dry land appear"; and it was so.', '하나님이 가라사대 천하의 물이 한 곳으로 모이고 뭍이 드러나라 하시매 그대로 되니라'],
      [10, 'And God called the dry land Earth, and the gathering together of the waters He called Seas. And God saw that it was good.', '하나님이 뭍을 땅이라 칭하시고 모인 물을 바다라 칭하시니라 하나님의 보시기에 좋았더라'],
      [11, 'Then God said, "Let the earth bring forth grass, the herb that yields seed, and the fruit tree that yields fruit according to its kind, whose seed is in itself, on the earth"; and it was so.', '하나님이 가라사대 땅은 풀과 씨 맺는 채소와 각기 종류대로 씨 가진 열매 맺는 과목을 내라 하시매 그대로 되어'],
      [12, 'And the earth brought forth grass, the herb that yields seed according to its kind, and the tree that yields fruit, whose seed is in itself according to its kind. And God saw that it was good.', '땅이 풀과 각기 종류대로 씨 맺는 채소와 각기 종류대로 씨 가진 열매 맺는 나무를 내니 하나님의 보시기에 좋았더라'],
      [13, 'So the evening and the morning were the third day.', '저녁이 되며 아침이 되니 이는 세째 날이니라'],
      [14, 'Then God said, "Let there be lights in the firmament of the heavens to divide the day from the night; and let them be for signs and seasons, and for days and years;"', '하나님이 가라사대 하늘의 궁창에 광명이 있어 주야를 나뉘게 하라 또 그 광명으로 하여 징조와 사시와 일자와 연한이 이루라'],
      [15, '"and let them be for lights in the firmament of the heavens to give light on the earth"; and it was so.', '또 그 광명이 하늘의 궁창에 있어 땅에 비취라 하시고 (그대로 되니라)'],
      [16, 'Then God made two great lights: the greater light to rule the day, and the lesser light to rule the night. He made the stars also.', '하나님이 두 큰 광명을 만드사 큰 광명으로 낮을 주관하게 하시고 작은 광명으로 밤을 주관하게 하시며 또 별들을 만드시고'],
      [17, 'God set them in the firmament of the heavens to give light on the earth,', '하나님이 그것들을 하늘의 궁창에 두어 땅에 비취게 하시며'],
      [18, 'and to rule over the day and over the night, and to divide the light from the darkness. And God saw that it was good.', '주야를 주관하게 하시며 빛과 어두움을 나뉘게 하시니라 하나님의 보시기에 좋았더라'],
      [19, 'So the evening and the morning were the fourth day.', '저녁이 되며 아침이 되니 이는 네째 날이니라'],
      [20, 'Then God said, "Let the waters abound with an abundance of living creatures, and let birds fly above the earth across the face of the firmament of the heavens."', '하나님이 가라사대 물들은 생물로 번성케 하라 땅 위 하늘의 궁창에는 새가 날으라 하시고'],
      [21, 'So God created great sea creatures and every living thing that moves, with which the waters abounded, according to their kind, and every winged bird according to its kind. And God saw that it was good.', '하나님이 큰 물고기와 물에서 번성하여 움직이는 모든 생물을 그 종류대로, 날개 있는 모든 새를 그 종류대로 창조하시니 하나님의 보시기에 좋았더라'],
      [22, 'And God blessed them, saying, "Be fruitful and multiply, and fill the waters in the seas, and let birds multiply on the earth."', '하나님이 그들에게 복을 주어 가라사대 생육하고 번성하여 여러 바다 물에 충만하라 새들도 땅에 번성하라 하시니라'],
      [23, 'So the evening and the morning were the fifth day.', '저녁이 되며 아침이 되니 이는 다섯째 날이니라'],
      [24, 'Then God said, "Let the earth bring forth the living creature according to its kind: cattle and creeping thing and beast of the earth, each according to its kind"; and it was so.', '하나님이 가라사대 땅은 생물을 그 종류대로 내되 육축과 기는 것과 땅의 짐승을 종류대로 내라 하시고 (그대로 되니라)'],
      [25, 'And God made the beast of the earth according to its kind, cattle according to its kind, and everything that creeps on the earth according to its kind. And God saw that it was good.', '하나님이 땅의 짐승을 그 종류대로, 육축을 그 종류대로, 땅에 기는 모든 것을 그 종류대로 만드시니 하나님의 보시기에 좋았더라'],
      [26, 'Then God said, "Let Us make man in Our image, according to Our likeness; let them have dominion over the fish of the sea, over the birds of the air, and over the cattle, over all the earth and over every creeping thing that creeps on the earth."', '하나님이 가라사대 우리의 형상을 따라 우리의 모양대로 우리가 사람을 만들고 그로 바다의 고기와 공중의 새와 육축과 온 땅과 땅에 기는 모든 것을 다스리게 하자 하시고', false, 'The Creation of Humanity', '인간의 창조'],
      [27, 'So God created man in His own image; in the image of God He created him; male and female He created them.', '하나님이 자기 형상 곧 하나님의 형상대로 사람을 창조하시되 남자와 여자를 창조하시고'],
      [28, 'Then God blessed them, and God said to them, "Be fruitful and multiply; fill the earth and subdue it; have dominion over the fish of the sea, over the birds of the air, and over every living thing that moves on the earth."', '하나님이 그들에게 복을 주시며 그들에게 이르시되 생육하고 번성하여 땅에 충만하라, 땅을 정복하라, 바다의 고기와 공중의 새와 땅에 움직이는 모든 생물을 다스리라 하시니라'],
      [29, 'And God said, "See, I have given you every herb that yields seed which is on the face of all the earth, and every tree whose fruit yields seed; to you it shall be for food."', '하나님이 가라사대 내가 온 지면의 씨 맺는 모든 채소와 씨 가진 열매 맺는 모든 나무를 너희에게 주노니 너희 식물이 되리라'],
      [30, '"Also, to every beast of the earth, to every bird of the air, and to everything that creeps on the earth, in which there is life, I have given every green herb for food"; and it was so.', '또 땅의 모든 짐승과 공중의 모든 새와 생명이 있어 땅에 기는 모든 것에게는 내가 모든 푸른 풀을 식물로 주노라 하시니 그대로 되니라'],
      [31, 'Then God saw everything that He had made, and indeed it was very good. So the evening and the morning were the sixth day.', '하나님이 그 지으신 모든 것을 보시니 보시기에 심히 좋았더라 저녁이 되며 아침이 되니 이는 여섯째 날이니라'],
    ],
  },
  // Genesis 2
  {
    bookId: 1, chapter: 2,
    verses: [
      [1, 'Thus the heavens and the earth, and all the host of them, were finished.', '천지와 만물이 다 이루니라', false, 'The Seventh Day & the Garden of Eden', '안식일과 에덴 동산'],
      [2, 'And on the seventh day God ended His work which He had done, and He rested on the seventh day from all His work which He had done.', '하나님의 지으시던 일이 일곱째 날이 이를 때에 마치니 그 지으시던 일이 다하므로 일곱째 날에 안식하시니라'],
      [3, 'Then God blessed the seventh day and sanctified it, because in it He rested from all His work which God had created and made.', '하나님이 일곱째 날을 복 주사 거룩하게 하셨으니 이는 하나님이 그 창조하시며 만드시던 모든 일을 마치시고 이 날에 안식하셨음이더라'],
      [7, 'And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living being.', '여호와 하나님이 흙으로 사람을 지으시고 생기를 그 코에 불어 넣으시니 사람이 생령이 된지라'],
      [8, 'The LORD God planted a garden eastward in Eden, and there He put the man whom He had formed.', '여호와 하나님이 동방의 에덴에 동산을 창설하시고 그 지으신 사람을 거기 두시고'],
      [9, 'And out of the ground the LORD God made every tree grow that is pleasant to the sight and good for food. The tree of life was also in the midst of the garden, and the tree of the knowledge of good and evil.', '여호와 하나님이 그 땅에서 보기에 아름답고 먹기에 좋은 나무가 나게 하시니 동산 가운데에는 생명나무와 선악을 알게 하는 나무도 있더라'],
      [15, 'Then the LORD God took the man and put him in the garden of Eden to tend and keep it.', '여호와 하나님이 그 사람을 이끌어 에덴 동산에 두사 그것을 다스리며 지키게 하시고'],
      [16, 'And the LORD God commanded the man, saying, "Of every tree of the garden you may freely eat;"', '여호와 하나님이 그 사람에게 명하여 가라사대 동산 각종 나무의 실과는 네가 임의로 먹되'],
      [17, '"but of the tree of the knowledge of good and evil you shall not eat, for in the day that you eat of it you shall surely die."', '선악을 알게 하는 나무의 실과는 먹지 말라 네가 먹는 날에는 정녕 죽으리라 하시니라'],
      [18, 'And the LORD God said, "It is not good that man should be alone; I will make him a helper comparable to him."', '여호와 하나님이 가라사대 사람의 독처하는 것이 좋지 못하니 내가 그를 위하여 돕는 배필을 지으리라 하시니라'],
      [21, 'And the LORD God caused a deep sleep to fall on Adam, and he slept; and He took one of his ribs, and closed up the flesh in its place.', '여호와 하나님이 아담을 깊이 잠들게 하시니 잠들매 그가 그 갈빗대 하나를 취하고 살로 대신 채우시고'],
      [22, 'Then the rib which the LORD God had taken from man He made into a woman, and He brought her to the man.', '여호와 하나님이 아담에게서 취하신 그 갈빗대로 여자를 만드시고 그를 아담에게로 이끌어 오시니'],
      [23, 'And Adam said: "This is now bone of my bones and flesh of my flesh; she shall be called Woman, because she was taken out of Man."', '아담이 가로되 이는 내 뼈 중의 뼈요 살 중의 살이라 이것을 남자에게서 취하였은즉 여자라 칭하리라 하니라'],
      [24, 'Therefore a man shall leave his father and mother and be joined to his wife, and they shall become one flesh.', '이러므로 남자가 부모를 떠나 그 아내와 연합하여 둘이 한 몸을 이룰지로다'],
      [25, 'And they were both naked, the man and his wife, and were not ashamed.', '아담과 그 아내 두 사람이 벌거벗었으나 부끄러워 아니하니라'],
    ],
  },
  // Genesis 3
  {
    bookId: 1, chapter: 3,
    verses: [
      [1, 'Now the serpent was more cunning than any beast of the field which the LORD God had made. And he said to the woman, "Has God indeed said, \'You shall not eat of every tree of the garden\'?"', '여호와 하나님의 지으신 들짐승 중에 뱀이 가장 간교하더라 뱀이 여자에게 물어 가로되 하나님이 참으로 너희더러 동산 모든 나무의 실과를 먹지 말라 하시더냐', false, 'The Temptation, the Fall & the First Promise', '유혹과 타락, 그리고 원시 복음'],
      [4, 'Then the serpent said to the woman, "You will not surely die."', '뱀이 여자에게 이르되 너희가 결코 죽지 아니하리라'],
      [5, '"For God knows that in the day you eat of it your eyes will be opened, and you will be like God, knowing good and evil."', '너희가 그것을 먹는 날에는 너희 눈이 밝아 하나님과 같이 되어 선악을 알 줄을 하나님이 아심이니라'],
      [6, 'So when the woman saw that the tree was good for food, that it was pleasant to the eyes, and a tree desirable to make one wise, she took of its fruit and ate. She also gave to her husband with her, and he ate.', '여자가 그 나무를 본즉 먹음직도 하고 보암직도 하고 지혜롭게 할 만큼 탐스럽기도 한 나무인지라 여자가 그 실과를 따먹고 자기와 함께한 남편에게도 주매 그도 먹은지라'],
      [7, 'Then the eyes of both of them were opened, and they knew that they were naked; and they sewed fig leaves together and made themselves coverings.', '이에 그들의 눈이 밝아 자기들의 몸이 벗은 줄을 알고 무화과나무 잎을 엮어 치마를 하였더라'],
      [8, 'And they heard the sound of the LORD God walking in the garden in the cool of the day, and Adam and his wife hid themselves from the presence of the LORD God among the trees of the garden.', '그들이 날이 서늘할 때에 동산에 거니시는 여호와 하나님의 음성을 듣고 아담과 그 아내가 여호와 하나님의 낯을 피하여 동산 나무 사이에 숨은지라'],
      [9, 'Then the LORD God called to Adam and said to him, "Where are you?"', '여호와 하나님이 아담을 부르시며 그에게 이르시되 네가 어디 있느냐'],
      [15, '"And I will put enmity between you and the woman, and between your seed and her Seed; He shall bruise your head, and you shall bruise His heel."', '내가 너로 여자와 원수가 되게 하고 너의 후손도 여자의 후손과 원수가 되게 하리니 여자의 후손은 네 머리를 상하게 할 것이요 너는 그의 발꿈치를 상하게 할 것이니라 하시고'],
      [19, '"In the sweat of your face you shall eat bread till you return to the ground, for out of it you were taken; for dust you are, and to dust you shall return."', '네가 얼굴에 땀이 흘러야 식물을 먹고 필경은 흙으로 돌아가리니 그 속에서 네가 취함을 입었음이라 너는 흙이니 흙으로 돌아갈 것이니라 하시니라'],
      [21, 'Also for Adam and his wife the LORD God made tunics of skin, and clothed them.', '여호와 하나님이 아담과 그 아내를 위하여 가죽옷을 지어 입히시니라'],
    ],
  },
  // Genesis 12
  {
    bookId: 1, chapter: 12,
    verses: [
      [1, 'Now the LORD had said to Abram: "Get out of your country, from your family and from your father\'s house, to a land that I will show you."', '여호와께서 아브람에게 이르시되 너는 너의 본토 친척 아비 집을 떠나 내가 네게 지시할 땅으로 가라', false, 'The Call and Covenant of Abram', '아브람의 소명과 언약'],
      [2, '"I will make you a great nation; I will bless you and make your name great; and you shall be a blessing."', '내가 너로 큰 민족을 이루고 네게 복을 주어 네 이름을 창대케 하리니 너는 복의 근원이 될지라'],
      [3, '"I will bless those who bless you, and I will curse him who curses you; and in you all the families of the earth shall be blessed."', '너를 축복하는 자에게는 내가 복을 내리고 너를 저주하는 자에게는 내가 저주하리니 땅의 모든 족속이 너를 인하여 복을 얻을 것이니라 하신지라'],
      [4, 'So Abram departed as the LORD had spoken to him, and Lot went with him. And Abram was seventy-five years old when he departed from Haran.', '이에 아브람이 여호와의 말씀을 좇아 갔고 롯도 그와 함께 갔으며 아브람이 하란을 떠날 때에 그 나이 칠십 오 세였더라'],
      [5, 'Then Abram took Sarai his wife and Lot his brother\'s son, and all their possessions that they had gathered, and the people whom they had acquired in Haran, and they departed to go to the land of Canaan. So they came to the land of Canaan.', '아브람이 그 아내 사래와 조카 롯과 하란에서 모은 모든 소유와 얻은 사람들을 이끌고 가나안 땅으로 가려고 떠나서 마침내 가나안 땅에 들어갔더라'],
      [6, 'Abram passed through the land to the place of Shechem, as far as the terebinth tree of Moreh. And the Canaanites were then in the land.', '아브람이 그 땅을 통과하여 세겜 땅 모레 상수리나무에 이르니 그 때에 가나안 사람이 그 땅에 거하였더라'],
      [7, 'Then the LORD appeared to Abram and said, "To your descendants I will give this land." And there he built an altar to the LORD, who had appeared to him.', '여호와께서 아브람에게 나타나 가라사대 내가 이 땅을 네 자손에게 주리라 하신지라 그가 자기에게 나타나신 여호와를 위하여 그 곳에 단을 쌓고'],
      [8, 'And he moved from there to the mountain east of Bethel, and he pitched his tent with Bethel on the west and Ai on the east; there he built an altar to the LORD and called on the name of the LORD.', '거기서 벧엘 동편 산으로 옮겨 장막을 치니 서는 벧엘이요 동은 아이라 그가 그 곳에서 여호와를 위하여 단을 쌓고 여호와의 이름을 부르더니'],
      [9, 'So Abram journeyed, going on still toward the South.', '점점 남방으로 옮겨갔더라'],
    ],
  },
  // Genesis 22
  {
    bookId: 1, chapter: 22,
    verses: [
      [1, 'Now it came to pass after these things that God tested Abraham, and said to him, "Abraham!" And he said, "Here I am."', '그 일 후에 하나님이 아브라함을 시험하시려고 그를 부르시되 아브라함아 하시니 그가 가로되 내가 여기 있나이다', false, 'Abraham’s Faith Tested on Mount Moriah', '모리아산의 시험과 여호와 이레'],
      [2, 'Then He said, "Take now your son, your only son Isaac, whom you love, and go to the land of Moriah, and offer him there as a burnt offering on one of the mountains of which I shall tell you."', '여호와께서 가라사대 네 아들 네 사랑하는 독자 이삭을 데리고 모리아 땅으로 가서 내가 네게 지시하는 한 산 거기서 그를 번제로 드리라'],
      [3, 'So Abraham rose early in the morning and saddled his donkey, and took two of his young men with him, and Isaac his son; and he split the wood for the burnt offering, and arose and went to the place of which God had told him.', '아브라함이 아침에 일찌기 일어나 나귀에 안장을 지우고 두 사환과 그 아들 이삭을 데리고 번제에 쓸 나무를 쪼개어 가지고 떠나 하나님의 자기에게 지시하시는 곳으로 가더니'],
      [7, 'But Isaac spoke to Abraham his father and said, "My father!" And he said, "Here I am, my son." Then he said, "Look, the fire and the wood, but where is the lamb for a burnt offering?"', '이삭이 그 아비 아브라함에게 말하여 가로되 내 아버지여 하니 그가 가로되 내 아들아 내가 여기 있노라 이삭이 가로되 불과 나무는 있거니와 번제할 어린 양은 어디 있나이까'],
      [8, 'And Abraham said, "My son, God will provide for Himself the lamb for a burnt offering." So the two of them went together.', '아브라함이 가로되 아들아 번제할 어린 양은 하나님이 자기를 위하여 친히 준비하시리라 하고 두 사람이 함께 나아가서'],
      [11, 'But the Angel of the LORD called to him from heaven and said, "Abraham, Abraham!" So he said, "Here I am."', '여호와의 사자가 하늘에서부터 그를 불러 가라사대 아브라함아 아브라함아 하시는지라 아브라함이 가로되 내가 여기 있나이다 하매'],
      [12, 'And He said, "Do not lay your hand on the lad, or do anything to him; for now I know that you fear God, since you have not withheld your son, your only son, from Me."', '사자가 가라사대 그 아이에게 네 손을 대지 말라 아무 일도 그에게 하지 말라 네가 네 아들 네 독자라도 내게 아끼지 아니하였으니 내가 이제야 네가 하나님을 경외하는 줄을 아노라'],
      [13, 'Then Abraham lifted his eyes and looked, and there behind him was a ram caught in a thicket by its horns. So Abraham went and took the ram, and offered it up for a burnt offering instead of his son.', '아브라함이 눈을 들어 살펴본즉 한 수양이 뒤에 있는데 뿔이 수풀에 걸렸는지라 아브라함이 가서 그 수양을 가져다가 아들을 대신하여 번제로 드렸더라'],
      [14, 'And Abraham called the name of the place, The-LORD-Will-Provide; as it is said to this day, "In the Mount of the LORD it shall be provided."', '아브라함이 그 땅 이름을 여호와 이레라 하였으므로 오늘까지 사람들이 이르기를 여호와의 산에서 준비되리라 하더라'],
      [17, '"blessing I will bless you, and multiplying I will multiply your descendants as the stars of the heaven and as the sand which is on the seashore; and your descendants shall possess the gate of their enemies."', '내가 네게 큰 복을 주고 네 씨로 크게 성하여 하늘의 별과 같고 바닷가의 모래와 같게 하리니 네 씨가 그 대적의 문을 얻으리라'],
      [18, '"In your seed all the nations of the earth shall be blessed, because you have obeyed My voice."', '또 네 씨로 말미암아 천하 만민이 복을 얻으리니 이는 네가 나의 말을 준행하였음이니라 하셨다 하니라'],
    ],
  },
  // Exodus 14
  {
    bookId: 2, chapter: 14,
    verses: [
      [13, 'And Moses said to the people, "Do not be afraid. Stand still, and see the salvation of the LORD, which He will accomplish for you today. For the Egyptians whom you see today, you shall see again no more forever."', '모세가 백성에게 이르되 너희는 두려워 말고 가만히 서서 여호와께서 오늘날 너희를 위하여 행하시는 구원을 보라 너희가 오늘 본 애굽 사람을 또 다시는 영원히 보지 못하리라', false, 'Crossing the Red Sea', '홍해를 건넘'],
      [14, '"The LORD will fight for you, and you shall hold your peace."', '여호와께서 너희를 위하여 싸우시리니 너희는 가만히 있을지니라'],
      [15, 'And the LORD said to Moses, "Why do you cry to Me? Tell the children of Israel to go forward."', '여호와께서 모세에게 이르시되 너는 어찌하여 내게 부르짖느뇨 이스라엘 자손을 명하여 앞으로 나아가게 하고'],
      [16, '"But lift up your rod, and stretch out your hand over the sea and divide it. And the children of Israel shall go on dry ground through the midst of the sea."', '지팡이를 들고 손을 바다 위로 내밀어 그것으로 갈라지게 하라 이스라엘 자손이 바다 가운데 육지로 행하리라'],
      [21, 'Then Moses stretched out his hand over the sea; and the LORD caused the sea to go back by a strong east wind all that night, and made the sea into dry land, and the waters were divided.', '모세가 바다 위로 손을 내어민대 여호와께서 큰 동풍으로 밤새도록 바닷물을 물러가게 하시니 물이 갈라져 바다가 마른 땅이 된지라'],
      [22, 'So the children of Israel went into the midst of the sea on the dry ground, and the waters were a wall to them on their right hand and on their left.', '이스라엘 자손이 바다 가운데 육지로 행하고 물은 그들의 좌우에 벽이 되니'],
      [30, 'So the LORD saved Israel that day out of the hand of the Egyptians, and Israel saw the Egyptians dead on the seashore.', '그 날에 여호와께서 이같이 이스라엘을 애굽 사람의 손에서 구원하시매 이스라엘이 바닷가의 애굽 사람의 시체를 보았더라'],
      [31, 'Thus Israel saw the great work which the LORD had done in Egypt; so the people feared the LORD, and believed the LORD and His servant Moses.', '이스라엘이 여호와께서 애굽 사람들에게 베푸신 큰 일을 보았으므로 백성이 여호와를 경외하며 여호와와 그 종 모세를 믿었더라'],
    ],
  },
  // Exodus 20
  {
    bookId: 2, chapter: 20,
    verses: [
      [1, 'And God spoke all these words, saying:', '하나님이 이 모든 말씀으로 일러 가라사대', false, 'The Ten Commandments', '십계명'],
      [2, '"I am the LORD your God, who brought you out of the land of Egypt, out of the house of bondage."', '나는 너를 애굽 땅, 종 되었던 집에서 인도하여 낸 너의 하나님 여호와로라'],
      [3, '"You shall have no other gods before Me."', '너는 나 외에는 다른 신들을 네게 있게 말지니라'],
      [4, '"You shall not make for yourself a carved image—any likeness of anything that is in heaven above, or that is in the earth beneath, or that is in the water under the earth;"', '너를 위하여 새긴 우상을 만들지 말고 또 위로 하늘에 있는 것이나 아래로 땅에 있는 것이나 땅 아래 물 속에 있는 것의 아무 형상이든지 만들지 말며'],
      [5, '"you shall not bow down to them nor serve them. For I, the LORD your God, am a jealous God..."', '그것들에게 절하지 말며 그것들을 섬기지 말라 나 여호와 너의 하나님은 질투하는 하나님인즉...'],
      [6, '"but showing mercy to thousands, to those who love Me and keep My commandments."', '나를 사랑하고 내 계명을 지키는 자에게는 천 대까지 은혜를 베푸느니라'],
      [7, '"You shall not take the name of the LORD your God in vain, for the LORD will not hold him guiltless who takes His name in vain."', '너는 너의 하나님 여호와의 이름을 망령되이 일컫지 말라 나 여호와는 나의 이름을 망령되이 일컫는 자를 죄 없다 하지 아니하리라'],
      [8, '"Remember the Sabbath day, to keep it holy."', '안식일을 기억하여 거룩히 지키라'],
      [9, '"Six days you shall labor and do all your work,"', '엿새 동안은 힘써 네 모든 일을 행할 것이나'],
      [10, '"but the seventh day is the Sabbath of the LORD your God. In it you shall do no work..."', '제칠일은 너의 하나님 여호와의 안식일인즉 너나 네 아들이나 네 딸이나 아무 일도 하지 말라'],
      [11, '"For in six days the LORD made the heavens and the earth, the sea, and all that is in them, and rested the seventh day. Therefore the LORD blessed the Sabbath day and hallowed it."', '이는 엿새 동안에 나 여호와가 하늘과 땅과 바다와 그 가운데 모든 것을 만들고 제칠일에 쉬었음이라 그러므로 나 여호와가 안식일을 복되게 하여 그 날을 거룩하게 하였느니라'],
      [12, '"Honor your father and your mother, that your days may be long upon the land which the LORD your God is giving you."', '네 부모를 공경하라 그리하면 너의 하나님 나 여호와가 네게 준 땅에서 네 생명이 길리라'],
      [13, '"You shall not murder."', '살인하지 말지니라'],
      [14, '"You shall not commit adultery."', '간음하지 말지니라'],
      [15, '"You shall not steal."', '도적질하지 말지니라'],
      [16, '"You shall not bear false witness against your neighbor."', '네 이웃에 대하여 거짓 증거하지 말지니라'],
      [17, '"You shall not covet your neighbor\'s house; you shall not covet your neighbor\'s wife... nor anything that is your neighbor\'s."', '네 이웃의 집을 탐내지 말지니라 네 이웃의 아내나 무릇 네 이웃의 소유를 탐내지 말지니라'],
      [20, 'And Moses said to the people, "Do not fear; for God has come to test you, and that His fear may be before you, so that you may not sin."', '모세가 백성에게 이르되 두려워 말라 하나님이 강림하심은 너희를 시험하고 너희로 경외하여 범죄치 않게 하려 하심이니라'],
    ],
  },
  // Psalm 1
  {
    bookId: 19, chapter: 1,
    verses: [
      [1, 'Blessed is the man who walks not in the counsel of the ungodly, nor stands in the path of sinners, nor sits in the seat of the scornful;', '복 있는 사람은 악인의 꾀를 좇지 아니하며 죄인의 길에 서지 아니하며 오만한 자의 자리에 앉지 아니하고', false, 'The Way of the Righteous and the Wicked', '복 있는 사람과 악인의 길'],
      [2, 'But his delight is in the law of the LORD, and in His law he meditates day and night.', '오직 여호와의 율법을 즐거워하여 그 율법을 주야로 묵상하는 자로다'],
      [3, 'He shall be like a tree planted by the rivers of water, that brings forth its fruit in its season, whose leaf also shall not wither; and whatever he does shall prosper.', '저는 시냇가에 심은 나무가 시절을 좇아 과실을 맺으며 그 잎사귀가 마르지 아니함 같으니 그 행사가 다 형통하리로다'],
      [4, 'The ungodly are not so, but are like the chaff which the wind drives away.', '악인은 그렇지 않음이여 오직 바람에 나는 겨와 같도다'],
      [5, 'Therefore the ungodly shall not stand in the judgment, nor sinners in the congregation of the righteous.', '그러므로 악인이 심판을 견디지 못하며 죄인이 의인의 회중에 들지 못하리로다'],
      [6, 'For the LORD knows the way of the righteous, but the way of the ungodly shall perish.', '대저 의인의 길은 여호와께서 인정하시나 악인의 길은 망하리로다'],
    ],
  },
  // Psalm 23
  {
    bookId: 19, chapter: 23,
    verses: [
      [1, 'The LORD is my shepherd; I shall not want.', '여호와는 나의 목자시니 내가 부족함이 없으리로다', false, 'The LORD the Shepherd of His People', '여호와는 나의 목자'],
      [2, 'He makes me to lie down in green pastures; He leads me beside the still waters.', '그가 나를 푸른 초장에 누이시며 쉴 만한 물가로 인도하시는도다'],
      [3, 'He restores my soul; He leads me in the paths of righteousness for His name\'s sake.', '내 영혼을 소생시키시고 자기 이름을 위하여 의의 길로 인도하시는도다'],
      [4, 'Yea, though I walk through the valley of the shadow of death, I will fear no evil; for You are with me; Your rod and Your staff, they comfort me.', '내가 사망의 음침한 골짜기로 다닐지라도 해를 두려워하지 않을 것은 주께서 나와 함께 하심이라 주의 지팡이와 막대기가 나를 안위하시나이다'],
      [5, 'You prepare a table before me in the presence of my enemies; You anoint my head with oil; my cup runs over.', '주께서 내 원수의 목전에서 내게 상을 베푸시고 기름으로 내 머리에 바르셨으니 내 잔이 넘치나이다'],
      [6, 'Surely goodness and mercy shall follow me all the days of my life; and I will dwell in the house of the LORD forever.', '나의 평생에 선하심과 인자하심이 정녕 나를 따르리니 내가 여호와의 집에 영원히 거하리로다'],
    ],
  },
  // Psalm 27
  {
    bookId: 19, chapter: 27,
    verses: [
      [1, 'The LORD is my light and my salvation; whom shall I fear? The LORD is the strength of my life; of whom shall I be afraid?', '여호와는 나의 빛이요 나의 구원이시니 내가 누구를 두려워하리요 여호와는 내 생명의 능력이시니 내가 누구를 무서워하리요', false, 'An Exuberant Declaration of Faith', '나의 빛, 나의 구원 여호와'],
      [3, 'Though an army may encamp against me, my heart shall not fear; though war may rise against me, in this I will be confident.', '군대가 나를 대적하여 진 칠지라도 내 마음이 두렵지 아니하며 전쟁이 일어나 나를 치려 할지라도 내가 오히려 안연하리로다'],
      [4, 'One thing I have desired of the LORD, that will I seek: that I may dwell in the house of the LORD all the days of my life, to behold the beauty of the LORD, and to inquire in His temple.', '내가 여호와께 청하였던 한 가지 일 곧 그것을 구하리니 곧 나로 내 생전에 여호와의 집에 거하여 여호와의 아름다움을 앙망하며 그 전에서 사모하게 하실 것이라'],
      [5, 'For in the time of trouble He shall hide me in His pavilion; in the secret place of His tabernacle He shall hide me; He shall set me high upon a rock.', '여호와께서 환난 날에 나를 그 초막 속에 비밀히 지키시고 그 장막 은밀한 곳에 나를 숨기시며 바위 위에 높이 두시리로다'],
      [8, 'When You said, "Seek My face," my heart said to You, "Your face, LORD, I will seek."', '너희는 내 얼굴을 찾으라 하실 때에 내 마음이 주께 말하되 여호와여 내가 주의 얼굴을 찾으리이다 하였나이다'],
      [13, 'I would have lost heart, unless I had believed that I would see the goodness of the LORD in the land of the living.', '내가 산 자의 땅에 있음이여 여호와의 은혜 볼 것을 믿었도다'],
      [14, 'Wait on the LORD; be of good courage, and He shall strengthen your heart; wait, I say, on the LORD!', '너는 여호와를 바랄지어다 강하고 담대하며 여호와를 바랄지어다'],
    ],
  },
  // Psalm 46
  {
    bookId: 19, chapter: 46,
    verses: [
      [1, 'God is our refuge and strength, a very present help in trouble.', '하나님은 우리의 피난처시요 힘이시니 환난 중에 만날 큰 도움이시라', false, 'God the Refuge of His People', '우리의 피난처와 산성 되신 하나님'],
      [2, 'Therefore we will not fear, even though the earth be removed, and though the mountains be carried into the midst of the sea;', '그러므로 땅이 변하든지 산이 흔들려 바다 가운데 빠지든지'],
      [3, 'Though its waters roar and be troubled, though the mountains shake with its swelling. Selah', '바닷물이 흉용하고 뛰놀든지 그것이 넘침으로 산이 요동할지라도 우리는 두려워 아니하리로다 (셀라)'],
      [4, 'There is a river whose streams shall make glad the city of God, the holy place of the tabernacle of the Most High.', '한 시내가 있어 나뉘어 흘러 하나님의 성 곧 지극히 높으신 자의 장막의 성소를 기쁘게 하도다'],
      [5, 'God is in the midst of her, she shall not be moved; God shall help her, just at the break of dawn.', '하나님이 그 성 중에 거하시매 성이 요동치 아니할 것이라 새벽에 하나님이 도우시리로다'],
      [7, 'The LORD of hosts is with us; the God of Jacob is our refuge. Selah', '만군의 여호와께서 우리와 함께 하시니 야곱의 하나님은 우리의 피난처시로다 (셀라)'],
      [10, 'Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth!', '이르시기를 너희는 가만히 있어 내가 하나님 됨을 알지어다 내가 열방과 세계 중에서 높임을 받으리라 하시도다'],
      [11, 'The LORD of hosts is with us; the God of Jacob is our refuge. Selah', '만군의 여호와께서 우리와 함께 하시니 야곱의 하나님은 우리의 피난처시로다 (셀라)'],
    ],
  },
  // Psalm 51
  {
    bookId: 19, chapter: 51,
    verses: [
      [1, 'Have mercy upon me, O God, according to Your lovingkindness; according to the multitude of Your tender mercies, blot out my transgressions.', '하나님이여 주의 인자를 좇아 나를 긍휼히 여기시며 주의 많은 자비를 좇아 내 죄과를 도말하소서', false, 'A Prayer of Repentance', '정결한 마음을 구하는 회개의 기도'],
      [2, 'Wash me thoroughly from my iniquity, and cleanse me from my sin.', '나의 죄악을 말갛게 씻기시며 나의 죄를 깨끗이 제하소서'],
      [3, 'For I acknowledge my transgressions, and my sin is always before me.', '대저 나는 내 죄과를 아오니 내 죄가 항상 내 앞에 있나이다'],
      [4, 'Against You, You only, have I sinned, and done this evil in Your sight—that You may be found just when You speak, and blameless when You judge.', '내가 주께만 범죄하여 주의 목전에 악을 행하였사오니 주께서 말씀하실 때에 의로우시다 하고 판단하실 때에 순전하시다 하리이다'],
      [7, 'Purge me with hyssop, and I shall be clean; wash me, and I shall be whiter than snow.', '우슬초로 나를 정결케 하소서 내가 정하리이다 나를 씻기소서 내가 눈보다 희리이다'],
      [10, 'Create in me a clean heart, O God, and renew a steadfast spirit within me.', '하나님이여 내 속에 정한 마음을 창조하시고 내 안에 정직한 영을 새롭게 하소서'],
      [11, 'Do not cast me away from Your presence, and do not take Your Holy Spirit from me.', '나를 주 앞에서 쫓아내지 마시며 주의 성신을 내게서 거두지 마소서'],
      [12, 'Restore to me the joy of Your salvation, and uphold me by Your generous Spirit.', '주의 구원의 즐거움을 내게 회복시키시고 자원하는 심령을 주사 나를 붙드소서'],
      [17, 'The sacrifices of God are a broken spirit, a broken and a contrite heart—these, O God, You will not despise.', '하나님의 구하시는 제사는 상한 심령이라 하나님이여 상하고 통회하는 마음을 주께서 멸시치 아니하시리이다'],
    ],
  },
  // Psalm 91
  {
    bookId: 19, chapter: 91,
    verses: [
      [1, 'He who dwells in the secret place of the Most High shall abide under the shadow of the Almighty.', '지존자의 은밀한 곳에 거하는 자는 전능하신 자의 그늘 아래 거하리로다', false, 'Safety of Abiding in the Presence of God', '전능자의 그늘 아래 보호하심'],
      [2, 'I will say of the LORD, "He is my refuge and my fortress; my God, in Him I will trust."', '내가 여호와를 가리켜 말하기를 저는 나의 피난처요 나의 요새요 나의 의뢰하는 하나님이라 하리니'],
      [3, 'Surely He shall deliver you from the snare of the fowler and from the perilous pestilence.', '이는 저가 너를 새 사냥꾼의 올무에서와 극한 염병에서 건지실 것임이로다'],
      [4, 'He shall cover you with His feathers, and under His wings you shall take refuge; His truth shall be your shield and buckler.', '저가 너를 그 깃으로 덮으시리니 네가 그 날개 아래 피하리로다 그의 진실함은 방패와 손방패가 되나니'],
      [5, 'You shall not be afraid of the terror by night, nor of the arrow that flies by day,', '너는 밤의 놀람과 낮에 흐르는 살과'],
      [6, 'Nor of the pestilence that walks in darkness, nor of the destruction that lays waste at noonday.', '흑암 중에 행하는 염병과 백주에 황폐케 하는 파멸을 두려워 아니하리로다'],
      [7, 'A thousand may fall at your side, and ten thousand at your right hand; but it shall not come near you.', '천 인이 네 곁에서, 만 인이 네 우편에서 엎드러지나 이 재앙이 네게 가까이 못하리로다'],
      [11, 'For He shall give His angels charge over you, to keep you in all your ways.', '저가 너를 위하여 그 사자들을 명하사 네 모든 길에 너를 지키게 하심이라'],
      [12, 'In their hands they shall bear you up, lest you dash your foot against a stone.', '저희가 그 손으로 너를 붙들어 발이 돌에 부딪히지 않게 하리로다'],
      [14, '"Because he has set his love upon Me, therefore I will deliver him; I will set him on high, because he has known My name."', '하나님이 가라사대 저가 나를 사랑한즉 내가 저를 건지리라 저가 내 이름을 안즉 내가 저를 높이리라'],
      [15, '"He shall call upon Me, and I will answer him; I will be with him in trouble; I will deliver him and honor him."', '저가 내게 간구하리니 내가 응답하리라 저희 환난 때에 내가 저와 함께 하여 저를 건지고 영화롭게 하리라'],
      [16, '"With long life I will satisfy him, and show him My salvation."', '내가 장수함으로 저를 만족케 하며 나의 구원으로 보이리라 하시도다'],
    ],
  },
  // Psalm 119 (Nun section 105-112 + opening 1-2)
  {
    bookId: 19, chapter: 119,
    verses: [
      [1, 'Blessed are the undefiled in the way, who walk in the law of the LORD!', '행위 완전하여 여호와의 법에 행하는 자가 복이 있음이여', false, 'Meditations on the Excellencies of the Word of God', '내 발의 등불 되신 주의 말씀'],
      [11, 'Your word I have hidden in my heart, that I might not sin against You.', '내가 주께 범죄치 아니하려 하여 주의 말씀을 내 마음에 두었나이다'],
      [105, 'Your word is a lamp to my feet and a light to my path.', '주의 말씀은 내 발에 등이요 내 길에 빛이니이다', false, 'Nun (vv. 105–112)', '눈(Nun) 연 (105–112절)'],
      [106, 'I have sworn and confirmed that I will keep Your righteous judgments.', '주의 의로운 규례를 지키기로 맹세하고 굳게 정하였나이다'],
      [107, 'I am afflicted very much; revive me, O LORD, according to Your word.', '나의 고난이 심하오니 여호와여 주의 말씀대로 나를 소성케 하소서'],
      [108, 'Accept, I pray, the freewill offerings of my mouth, O LORD, and teach me Your judgments.', '여호와여 구하오니 내 입의 낙헌제를 받으시고 주의 규례로 나를 가르치소서'],
      [109, 'My life is continually in my hand, yet I do not forget Your law.', '나의 생명이 항상 위경에 있사오나 주의 법은 잊지 아니하나이다'],
      [110, 'The wicked have laid a snare for me, yet I have not strayed from Your precepts.', '악인이 나를 해하려고 올무를 놓았사오나 나는 주의 법도에서 떠나지 아니하였나이다'],
      [111, 'Your testimonies I have taken as a heritage forever, for they are the rejoicing of my heart.', '주의 증거로 내가 영원한 기업을 삼았사오니 이는 내 마음의 즐거움이 됨이니이다'],
      [112, 'I have inclined my heart to perform Your statutes forever, to the very end.', '내가 주의 율례를 길이 끝까지 행하려고 내 마음을 기울였나이다'],
    ],
  },
  // Psalm 121
  {
    bookId: 19, chapter: 121,
    verses: [
      [1, 'I will lift up my eyes to the hills—from whence comes my help?', '내가 산을 향하여 눈을 들리라 나의 도움이 어디서 올꼬', false, 'God the Help of Those Who Seek Him', '이스라엘을 지키시는 여호와'],
      [2, 'My help comes from the LORD, who made heaven and earth.', '나의 도움이 천지를 지으신 여호와에게서로다'],
      [3, 'He will not allow your foot to be moved; He who keeps you will not slumber.', '여호와께서 너로 실족지 않게 하시며 너를 지키시는 자가 졸지 아니하시리로다'],
      [4, 'Behold, He who keeps Israel shall neither slumber nor sleep.', '이스라엘을 지키시는 자는 졸지도 아니하고 주무시지도 아니하시리로다'],
      [5, 'The LORD is your keeper; the LORD is your shade at your right hand.', '여호와는 너를 지키시는 자라 여호와께서 네 우편에서 네 그늘이 되시나니'],
      [6, 'The sun shall not strike you by day, nor the moon by night.', '낮의 해가 너를 상치 아니하며 밤의 달도 너를 해치 아니하리로다'],
      [7, 'The LORD shall preserve you from all evil; He shall preserve your soul.', '여호와께서 너를 지켜 모든 환난을 면케 하시며 또 네 영혼을 지키시리로다'],
      [8, 'The LORD shall preserve your going out and your coming in from this time forth, and even forevermore.', '여호와께서 너의 출입을 지금부터 영원까지 지키시리로다'],
    ],
  },
  // Psalm 139
  {
    bookId: 19, chapter: 139,
    verses: [
      [1, 'O LORD, You have searched me and known me.', '여호와여 주께서 나를 감찰하시고 아셨나이다', false, 'God’s Perfect Knowledge of Man', '나를 감찰하시고 아시는 하나님'],
      [2, 'You know my sitting down and my rising up; You understand my thought afar off.', '주께서 나의 앉고 일어섬을 아시며 멀리서도 나의 생각을 통촉하시오며'],
      [3, 'You comprehend my path and my lying down, and are acquainted with all my ways.', '나의 길과 눕는 것을 감찰하시며 나의 모든 행위를 익히 아시오니'],
      [4, 'For there is not a word on my tongue, but behold, O LORD, You know it altogether.', '여호와여 내 혀의 말을 알지 못하시는 것이 하나도 없으시니이다'],
      [7, 'Where can I go from Your Spirit? Or where can I flee from Your presence?', '내가 주의 신을 떠나 어디로 가며 주의 앞에서 어디로 피하리이까'],
      [8, 'If I ascend into heaven, You are there; if I make my bed in hell, behold, You are there.', '내가 하늘에 올라갈지라도 거기 계시며 음부에 내 자리를 펼지라도 거기 계시니이다'],
      [9, 'If I take the wings of the morning, and dwell in the uttermost parts of the sea,', '내가 새벽 날개를 치며 바다 끝에 가서 거할지라도'],
      [10, 'Even there Your hand shall lead me, and Your right hand shall hold me.', '곧 거기서도 주의 손이 나를 인도하시며 주의 오른손이 나를 붙드시리이다'],
      [13, 'For You formed my inward parts; You covered me in my mother\'s womb.', '주께서 내 장부를 지으시며 나의 모태에서 나를 조직하셨나이다'],
      [14, 'I will praise You, for I am fearfully and wonderfully made; marvelous are Your works, and that my soul knows very well.', '내가 주께 감사하옴은 나를 지으심이 신묘막측하심이라 주의 행사가 기이함을 내 영혼이 잘 아나이다'],
      [16, 'Your eyes saw my substance, being yet unformed. And in Your book they all were written, the days fashioned for me, when as yet there were none of them.', '내 형질이 이루기 전에 주의 눈이 보셨으며 나를 위하여 정한 날이 하나도 되기 전에 주의 책에 다 기록이 되었나이다'],
      [23, 'Search me, O God, and know my heart; try me, and know my anxieties;', '하나님이여 나를 살피사 내 마음을 아시며 나를 시험하사 내 뜻을 아옵소서'],
      [24, 'And see if there is any wicked way in me, and lead me in the way everlasting.', '내게 무슨 악한 행위가 있나 보시고 나를 영원한 길로 인도하소서'],
    ],
  },
  // Proverbs 3
  {
    bookId: 20, chapter: 3,
    verses: [
      [1, 'My son, do not forget my law, but let your heart keep my commands;', '내 아들아 나의 법을 잊어버리지 말고 네 마음으로 나의 명령을 지키라', false, 'Guidance for the Young — Trust in the LORD', '여호와를 의뢰하는 지혜의 축복'],
      [2, 'For length of days and long life and peace they will add to you.', '그리하면 그것이 너로 장수하여 많은 해를 누리게 하며 평강을 더하게 하리라'],
      [3, 'Let not mercy and truth forsake you; bind them around your neck, write them on the tablet of your heart,', '인자와 진리로 네게서 떠나지 않게 하고 그것을 네 목에 매며 네 마음판에 새기라'],
      [4, 'And so find favor and high esteem in the sight of God and man.', '그리하면 네가 하나님과 사람 앞에서 은총과 귀중히 여김을 받으리라'],
      [5, 'Trust in the LORD with all your heart, and lean not on your own understanding;', '너는 마음을 다하여 여호와를 의뢰하고 네 명철을 의지하지 말라'],
      [6, 'In all your ways acknowledge Him, and He shall direct your paths.', '너는 범사에 그를 인정하라 그리하면 네 길을 지도하시리라'],
      [7, 'Do not be wise in your own eyes; fear the LORD and depart from evil.', '스스로 지혜롭게 여기지 말지어다 여호와를 경외하며 악을 떠날지어다'],
      [9, 'Honor the LORD with your possessions, and with the firstfruits of all your increase;', '네 재물과 네 소산물의 처음 익은 열매로 여호와를 공경하라'],
      [11, 'My son, do not despise the chastening of the LORD, nor detest His correction;', '내 아들아 여호와의 징계를 경히 여기지 말라 그 꾸지람을 싫어하지 말라'],
      [12, 'For whom the LORD loves He corrects, just as a father the son in whom he delights.', '대저 여호와께서 그 사랑하시는 자를 징계하시기를 마치 아비가 그 기뻐하는 아들을 징계함 같이 하시느니라'],
      [13, 'Happy is the man who finds wisdom, and the man who gains understanding;', '지혜를 얻은 자와 명철을 얻은 자는 복이 있나니'],
      [15, 'She is more precious than rubies, and all the things you may desire cannot compare with her.', '지혜는 진주보다 귀하니 너의 사모하는 모든 것으로 이에 비교할 수 없도다'],
      [17, 'Her ways are ways of pleasantness, and all her paths are peace.', '그 길은 즐거운 길이요 그 첩경은 다 평강이니라'],
      [18, 'She is a tree of life to those who take hold of her, and happy are all who retain her.', '지혜는 그 얻은 자에게 생명나무라 지혜를 가진 자는 복되도다'],
    ],
  },
  // Isaiah 40
  {
    bookId: 23, chapter: 40,
    verses: [
      [1, '"Comfort, yes, comfort My people!" says your God.', '너희 하나님이 가라사대 너희는 위로하라 내 백성을 위로하라', false, 'God’s People Are Comforted', '내 백성을 위로하라'],
      [3, 'The voice of one crying in the wilderness: "Prepare the way of the LORD; make straight in the desert a highway for our God."', '외치는 자의 소리여 가로되 너희는 광야에서 여호와의 길을 예비하라 사막에서 우리 하나님의 대로를 평탄케 하라'],
      [4, '"Every valley shall be exalted and every mountain and hill brought low; the crooked places shall be made straight and the rough places smooth;"', '골짜기마다 돋우어지며 산마다 작은 산마다 낮아지며 고르지 않은 곳이 평탄케 되며 험한 곳이 평지가 될 것이요'],
      [5, '"The glory of the LORD shall be revealed, and all flesh shall see it together; for the mouth of the LORD has spoken."', '여호와의 영광이 나타나고 모든 육체가 그것을 함께 보리라 대저 여호와의 입이 말씀하셨느니라'],
      [8, 'The grass withers, the flower fades, but the word of our God stands forever.', '풀은 마르고 꽃은 시드나 우리 하나님의 말씀은 영영히 서리라 하라'],
      [11, 'He will feed His flock like a shepherd; He will gather the lambs with His arm, and carry them in His bosom, and gently lead those who are with young.', '그는 목자 같이 양무리를 먹이시며 어린 양을 그 팔로 모아 품에 안으시며 젖 먹이는 암컷들을 온순히 인도하시리로다'],
      [28, 'Have you not known? Have you not heard? The everlasting God, the LORD, the Creator of the ends of the earth, neither faints nor is weary. His understanding is unsearchable.', '너는 알지 못하였느냐 듣지 못하였느냐 영원하신 하나님 여호와, 땅 끝까지 창조하신 자는 피곤치 아니하시며 곤비치 아니하시며 명철이 한이 없으시며'],
      [29, 'He gives power to the weak, and to those who have no might He increases strength.', '피곤한 자에게는 능력을 주시며 무능한 자에게는 힘을 더하시나니'],
      [30, 'Even the youths shall faint and be weary, and the young men shall utterly fall,', '소년이라도 피곤하며 곤비하며 장정이라도 넘어지며 자빠지되'],
      [31, 'But those who wait on the LORD shall renew their strength; they shall mount up with wings like eagles, they shall run and not be weary, they shall walk and not faint.', '오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리의 날개 치며 올라감 같을 것이요 달음박질하여도 곤비치 아니하겠고 걸어가도 피곤치 아니하리로다'],
    ],
  },
  // Isaiah 53
  {
    bookId: 23, chapter: 53,
    verses: [
      [1, 'Who has believed our report? And to whom has the arm of the LORD been revealed?', '우리의 전한 것을 누가 믿었느뇨 여호와의 팔이 뉘게 나타났느뇨', false, 'The Sin-Bearing Messiah', '고난받는 여호와의 종'],
      [2, 'For He shall grow up before Him as a tender plant, and as a root out of dry ground. He has no form or comeliness; and when we see Him, there is no beauty that we should desire Him.', '그는 주 앞에서 자라나기를 연한 순 같고 마른 땅에서 나온 줄기 같아서 고운 모양도 없고 풍채도 없은즉 우리의 보기에 흠모할 만한 아름다운 것이 없도다'],
      [3, 'He is despised and rejected by men, a Man of sorrows and acquainted with grief. And we hid, as it were, our faces from Him; He was despised, and we did not esteem Him.', '그는 멸시를 받아서 사람에게 싫어 버린 바 되었으며 간고를 많이 겪었으며 질고를 아는 자라 마치 사람들에게 얼굴을 가리우고 보지 않음을 받는 자 같아서 멸시를 당하였고 우리도 그를 귀히 여기지 아니하였도다'],
      [4, 'Surely He has borne our griefs and carried our sorrows; yet we esteemed Him stricken, smitten by God, and afflicted.', '그는 실로 우리의 질고를 지고 우리의 슬픔을 당하였거늘 우리는 생각하기를 그는 징벌을 받아서 하나님에게 맞으며 고난을 당한다 하였노라'],
      [5, 'But He was wounded for our transgressions, He was bruised for our iniquities; the chastisement for our peace was upon Him, and by His stripes we are healed.', '그가 찔림은 우리의 허물을 인함이요 그가 상함은 우리의 죄악을 인함이라 그가 징계를 받음으로 우리가 평화를 누리고 그가 채찍에 맞음으로 우리가 나음을 입었도다'],
      [6, 'All we like sheep have gone astray; we have turned, every one, to his own way; and the LORD has laid on Him the iniquity of us all.', '우리는 다 양 같아서 그릇 행하여 각기 제 길로 갔거늘 여호와께서는 우리 무리의 죄악을 그에게 담당시키셨도다'],
      [7, 'He was oppressed and He was afflicted, yet He opened not His mouth; He was led as a lamb to the slaughter, and as a sheep before its shearers is silent, so He opened not His mouth.', '그가 곤욕을 당하여 괴로울 때에도 그 입을 열지 아니하였음이여 마치 도수장으로 끌려가는 어린 양과 털 깎는 자 앞에 잠잠한 양 같이 그 입을 열지 아니하였도다'],
      [10, 'Yet it pleased the LORD to bruise Him; He has put Him to grief. When You make His soul an offering for sin, He shall see His seed, He shall prolong His days, and the pleasure of the LORD shall prosper in His hand.', '여호와께서 그로 상함을 받게 하시기를 원하사 질고를 당케 하셨은즉 그 영혼을 속건제물로 드리기에 이르면 그가 그 씨를 보게 되며 그 날은 길 것이요 또 그의 손으로 여호와의 뜻을 성취하리로다'],
      [11, 'He shall see the labor of His soul, and be satisfied. By His knowledge My righteous Servant shall justify many, for He shall bear their iniquities.', '가라사대 그가 자기 영혼의 수고한 것을 보고 만족히 여길 것이라 나의 의로운 종이 자기 지식으로 많은 사람을 의롭게 하며 또 그들의 죄악을 친히 담당하리라'],
      [12, 'Therefore I will divide Him a portion with the great, and He shall divide the spoil with the strong, because He poured out His soul unto death, and He was numbered with the transgressors, and He bore the sin of many, and made intercession for the transgressors.', '이러므로 내가 그로 존귀한 자와 함께 분깃을 얻게 하며 강한 자와 함께 탈취한 것을 나누게 하리니 이는 그가 자기 영혼을 버려 사망에 이르게 하며 범죄자 중 하나로 헤아림을 입었음이라 그러나 실상은 그가 많은 사람의 죄를 지며 범죄자를 위하여 기도하였느니라 하시니라'],
    ],
  },
];

const NT_GOSPELS_ACTS_CHAPTERS: OfflineChapterRecord[] = [
  // Matthew 5 (Public Domain WEB / KJV + 개역한글 1961)
  {
    bookId: 40, chapter: 5,
    verses: [
      [1, 'Seeing the multitudes, he went up onto the mountain. When he had sat down, his disciples came to him.', '예수께서 무리를 보시고 산에 올라가 앉으시니 제자들이 나아온지라', false, 'The Sermon on the Mount — The Beatitudes', '산상수훈 — 팔복'],
      [2, 'He opened his mouth and taught them, saying,', '입을 열어 가르쳐 가라사대'],
      [3, '"Blessed are the poor in spirit, for theirs is the Kingdom of Heaven.', '심령이 가난한 자는 복이 있나니 천국이 저희 것임이요', true],
      [4, 'Blessed are those who mourn, for they shall be comforted.', '애통하는 자는 복이 있나니 저희가 위로를 받을 것임이요', true],
      [5, 'Blessed are the gentle, for they shall inherit the earth.', '온유한 자는 복이 있나니 저희가 땅을 기업으로 받을 것임이요', true],
      [6, 'Blessed are those who hunger and thirst after righteousness, for they shall be filled.', '의에 주리고 목마른 자는 복이 있나니 저희가 배부를 것임이요', true],
      [7, 'Blessed are the merciful, for they shall obtain mercy.', '긍휼히 여기는 자는 복이 있나니 저희가 긍휼히 여김을 받을 것임이요', true],
      [8, 'Blessed are the pure in heart, for they shall see God.', '마음이 청결한 자는 복이 있나니 저희가 하나님을 볼 것임이요', true],
      [9, 'Blessed are the peacemakers, for they shall be called children of God.', '화평케 하는 자는 복이 있나니 저희가 하나님의 아들이라 일컬음을 받을 것임이요', true],
      [10, 'Blessed are those who have been persecuted for righteousness\' sake, for theirs is the Kingdom of Heaven.', '의를 위하여 핍박을 받은 자는 복이 있나니 천국이 저희 것임이라', true],
      [13, 'You are the salt of the earth, but if the salt has lost its flavor, with what will it be salted?', '너희는 세상의 소금이니 소금이 만일 그 맛을 잃으면 무엇으로 짜게 하리요', true, 'Salt and Light', '세상의 소금과 빛'],
      [14, 'You are the light of the world. A city located on a hill can\'t be hidden.', '너희는 세상의 빛이라 산 위에 있는 동네가 숨기우지 못할 것이요', true],
      [16, 'Even so, let your light shine before men, that they may see your good works and glorify your Father who is in heaven.', '이같이 너희 빛을 사람 앞에 비취게 하여 저희로 너희 착한 행실을 보고 하늘에 계신 너희 아버지께 영광을 돌리게 하라', true],
      [17, 'Don\'t think that I came to destroy the law or the prophets. I didn\'t come to destroy, but to fulfill.', '내가 율법이나 선지자나 폐하러 온 줄로 생각지 말라 폐하러 온 것이 아니요 완전케 하려 함이로라', true],
      [44, 'But I tell you, love your enemies, bless those who curse you, do good to those who hate you, and pray for those who mistreat you and persecute you,', '나는 너희에게 이르노니 너희 원수를 사랑하며 너희를 핍박하는 자를 위하여 기도하라', true],
      [48, 'Therefore you shall be perfect, just as your Father in heaven is perfect."', '그러므로 하늘에 계신 너희 아버지의 온전하심과 같이 너희도 온전하라', true],
    ],
  },
  // Matthew 6
  {
    bookId: 40, chapter: 6,
    verses: [
      [6, '"But you, when you pray, enter into your inner room, and having shut your door, pray to your Father who is in secret, and your Father who sees in secret will reward you openly.', '너는 기도할 때에 네 골방에 들어가 문을 닫고 은밀한 중에 계신 네 아버지께 기도하라 은밀한 중에 보시는 네 아버지께서 갚으시리라', true, 'The Lord’s Prayer', '주기도문'],
      [9, 'Pray like this: Our Father in heaven, may your name be kept holy.', '그러므로 너희는 이렇게 기도하라 하늘에 계신 우리 아버지여 이름이 거룩히 여김을 받으시오며', true],
      [10, 'Let your Kingdom come. Let your will be done on earth as it is in heaven.', '나라이 임하옵시며 뜻이 하늘에서 이룬 것 같이 땅에서도 이루어지이다', true],
      [11, 'Give us today our daily bread.', '오늘날 우리에게 일용할 양식을 주옵시고', true],
      [12, 'Forgive us our debts, as we also forgive our debtors.', '우리가 우리에게 죄 지은 자를 사하여 준 것 같이 우리 죄를 사하여 주옵시고', true],
      [13, 'Bring us not into temptation, but deliver us from the evil one. For yours is the Kingdom, the power, and the glory forever. Amen.', '우리를 시험에 들게 하지 마옵시고 다만 악에서 구하옵소서 (나라와 권세와 영광이 아버지께 영원히 있사옵나이다 아멘)', true],
      [19, 'Don\'t lay up treasures for yourselves on the earth, where moth and rust consume, and where thieves break through and steal;', '너희를 위하여 보물을 땅에 쌓아 두지 말라 거기는 좀과 동록이 해하며 도적이 구멍을 뚫고 도적질하느니라', true, 'Do Not Worry — Seek First the Kingdom', '염려하지 말고 먼저 그의 나라를 구하라'],
      [21, 'for where your treasure is, there your heart will be also.', '네 보물 있는 그 곳에는 네 마음도 있느니라', true],
      [24, 'No one can serve two masters, for either he will hate the one and love the other; or else he will be devoted to one and despise the other. You can\'t serve both God and Mammon.', '한 사람이 두 주인을 섬기지 못할 것이니 너희가 하나님과 재물을 겸하여 섬기지 못하느니라', true],
      [25, 'Therefore I tell you, don\'t be anxious for your life: what you will eat, or what you will drink; nor yet for your body, what you will wear. Isn\'t life more than food, and the body more than clothing?', '그러므로 내가 너희에게 이르노니 목숨을 위하여 무엇을 먹을까 무엇을 마실까 몸을 위하여 무엇을 입을까 염려하지 말라', true],
      [26, 'See the birds of the sky, that they don\'t sow, neither do they reap, nor gather into barns. Your heavenly Father feeds them. Aren\'t you of much more value than they?', '공중의 새를 보라 심지도 않고 거두지도 않고 창고에 모아 들이지도 아니하되 너희 천부께서 기르시나니 너희는 이것들보다 귀하지 아니하냐', true],
      [33, 'But seek first God\'s Kingdom and his righteousness; and all these things will be given to you as well.', '너희는 먼저 그의 나라와 그의 의를 구하라 그리하면 이 모든 것을 너희에게 더하시리라', true],
      [34, 'Therefore don\'t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day\'s own evil is sufficient."', '그러므로 내일 일을 위하여 염려하지 말라 내일 일은 내일 염려할 것이요 한 날 괴로움은 그 날에 족하니라', true],
    ],
  },
  // Matthew 7
  {
    bookId: 40, chapter: 7,
    verses: [
      [1, '"Don\'t judge, so that you won\'t be judged.', '비판을 받지 아니하려거든 비판하지 말라', true, 'Ask, Seek, Knock & the Wise Builder', '구하라 찾으라 두드리라 및 반석 위의 집'],
      [7, 'Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.', '구하라 그러면 너희에게 주실 것이요 찾으라 그러면 찾을 것이요 문을 두드리라 그러면 너희에게 열릴 것이니', true],
      [8, 'For everyone who asks receives. He who seeks finds. To him who knocks it will be opened.', '구하는 이마다 얻을 것이요 찾는 이가 찾을 것이요 두드리는 이에게 열릴 것이니라', true],
      [12, 'Therefore whatever you desire for men to do to you, you shall also do to them; for this is the law and the prophets.', '그러므로 무엇이든지 남에게 대접을 받고자 하는 대로 너희도 남을 대접하라 이것이 율법이요 선지자니라', true],
      [13, 'Enter in by the narrow gate; for wide is the gate and broad is the way that leads to destruction, and many are those who enter in by it.', '좁은 문으로 들어가라 멸망으로 인도하는 문은 크고 그 길이 넓어 그리로 들어가는 자가 많고', true],
      [14, 'How narrow is the gate, and restricted is the way that leads to life! Few are those who find it.', '생명으로 인도하는 문은 좁고 길이 협착하여 찾는 이가 적음이니라', true],
      [24, 'Everyone therefore who hears these words of mine and does them, I will liken him to a wise man who built his house on a rock.', '그러므로 누구든지 나의 이 말을 듣고 행하는 자는 그 집을 반석 위에 지은 지혜로운 사람 같으리니', true],
      [25, 'The rain came down, the floods came, and the winds blew and beat on that house; and it didn\'t fall, for it was founded on the rock."', '비가 내리고 창수가 나고 바람이 불어 그 집에 부딪히되 무너지지 아니하나니 이는 주초를 반석 위에 놓은 연고요', true],
    ],
  },
  // Matthew 28
  {
    bookId: 40, chapter: 28,
    verses: [
      [5, 'The angel answered the women, "Don\'t be afraid, for I know that you seek Jesus, who has been crucified.', '천사가 여자들에게 일러 가로되 너희는 무서워 말라 십자가에 못 박히신 예수를 너희가 찾는 줄을 내가 아노라', false, 'The Resurrection & the Great Commission', '부활과 지상대명령'],
      [6, 'He is not here, for he has risen, just like he said. Come, see the place where the Lord was lying."', '그가 여기 계시지 않고 그의 말씀하시던 대로 살아나셨느니라 와서 그의 누우셨던 곳을 보라'],
      [18, 'Jesus came to them and spoke to them, saying, "All authority has been given to me in heaven and on earth.', '예수께서 나아와 일러 가라사대 하늘과 땅의 모든 권세를 내게 주셨으니', true],
      [19, 'Go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,', '그러므로 너희는 가서 모든 족속으로 제자를 삼아 아버지와 아들과 성령의 이름으로 세례를 주고', true],
      [20, 'teaching them to observe all things that I commanded you. Behold, I am with you always, even to the end of the age." Amen.', '내가 너희에게 분부한 모든 것을 가르쳐 지키게 하라 볼지어다 내가 세상 끝날까지 너희와 항상 함께 있으리라 하시니라', true],
    ],
  },
  // Mark 1
  {
    bookId: 41, chapter: 1,
    verses: [
      [1, 'The beginning of the Good News of Jesus Christ, the Son of God.', '하나님의 아들 예수 그리스도 복음의 시작이라', false, 'The Ministry of John & Beginning of Jesus’ Mission', '복음의 시작과 갈릴리 사역'],
      [3, 'The voice of one crying in the wilderness, "Make ready the way of the Lord! Make his paths straight!"', '광야에 외치는 자의 소리가 있어 가로되 너희는 주의 길을 예비하라 그의 첩경을 평탄케 하라 기록된 것과 같이'],
      [8, '"I baptized you in water, but he will baptize you in the Holy Spirit."', '나는 너희에게 물로 세례를 주었거니와 그는 성령으로 너희에게 세례를 주시리라'],
      [11, 'A voice came out of the sky, "You are my beloved Son, in whom I am well pleased."', '하늘로서 소리가 나기를 너는 내 사랑하는 아들이라 내가 너를 기뻐하노라 하시니라'],
      [15, 'and saying, "The time is fulfilled, and God\'s Kingdom is at hand! Repent, and believe in the Good News."', '가라사대 때가 찼고 하나님 나라가 가까왔으니 회개하고 복음을 믿으라 하시더라', true],
      [17, 'Jesus said to them, "Come after me, and I will make you into fishers for men."', '예수께서 이르시되 나를 따라 오너라 내가 너희로 사람을 낚는 어부가 되게 하리라 하시니', true],
      [35, 'Early in the morning, while it was still dark, he rose up and went out, and departed into a deserted place, and prayed there.', '새벽 오히려 미명에 예수께서 일어나 나가 한적한 곳으로 가사 거기서 기도하시더니'],
    ],
  },
  // Luke 2
  {
    bookId: 42, chapter: 2,
    verses: [
      [1, 'Now in those days, a decree went out from Caesar Augustus that all the world should be enrolled.', '이 때에 가이사 아구스도가 영을 내려 천하로 다 호적하라 하였으니', false, 'The Birth of Jesus Christ', '예수 그리스도의 탄생'],
      [4, 'Joseph also went up from Galilee, out of the city of Nazareth, into Judea, to David\'s city, which is called Bethlehem, because he was of the house and family of David,', '요셉도 다윗의 집 족속인 고로 갈릴리 나사렛 동네에서 유대를 향하여 베들레헴이라 하는 다윗의 동네로'],
      [7, 'She gave birth to her firstborn son. She wrapped him in bands of cloth and laid him in a feeding trough, because there was no room for them in the inn.', '맏아들을 낳아 강보로 싸서 구유에 뉘었으니 이는 사관에 있을 곳이 없음이러라'],
      [10, 'The angel said to them, "Don\'t be afraid, for behold, I bring you good news of great joy which will be to all the people.', '천사가 이르되 무서워 말라 보라 내가 온 백성에게 미칠 큰 기쁨의 좋은 소식을 너희에게 전하노라'],
      [11, 'For there is born to you today, in David\'s city, a Savior, who is Christ the Lord."', '오늘날 다윗의 동네에 너희를 위하여 구주가 나셨으니 곧 그리스도 주시니라'],
      [14, '"Glory to God in the highest, on earth peace, good will toward men."', '지극히 높은 곳에서는 하나님께 영광이요 땅에서는 기뻐하심을 입은 사람들 중에 평화로다 하니라'],
      [52, 'And Jesus increased in wisdom and stature, and in favor with God and men.', '예수는 그 지혜와 그 키가 자라가며 하나님과 사람에게 더 사랑스러워 가시더라'],
    ],
  },
  // Luke 15
  {
    bookId: 42, chapter: 15,
    verses: [
      [4, '"Which of you men, if you had one hundred sheep and lost one of them, wouldn\'t leave the ninety-nine in the wilderness and go after the one that was lost, until he found it?', '너희 중에 어느 사람이 양 일백 마리가 있는데 그 중에 하나를 잃으면 아흔 아홉 마리를 들에 두고 그 잃은 것을 찾도록 찾아 다니지 아니하느냐', true, 'The Lost Sheep & the Prodigal Son', '잃은 양과 탕자의 비유'],
      [7, 'I tell you that even so there will be more joy in heaven over one sinner who repents, than over ninety-nine righteous people who need no repentance.', '내가 너희에게 이르노니 이와 같이 죄인 하나가 회개하면 하늘에서는 회개할 것 없는 의인 아흔 아홉을 인하여 기뻐하는 것보다 더하리라', true],
      [11, 'He said, "A certain man had two sons.', '또 가라사대 어떤 사람이 두 아들이 있는데', true],
      [17, 'But when he came to himself he said, \'How many hired servants of my father\'s have bread enough to spare, and I\'m dying with hunger!', '이에 스스로 돌이켜 가로되 내 아버지에게는 양식이 풍족한 품군이 얼마나 많은고 나는 여기서 주려 죽는구나', true],
      [20, 'He arose and came to his father. But while he was still far off, his father saw him and was moved with compassion, and ran, and fell on his neck, and kissed him.', '이에 일어나서 아버지께로 돌아가니라 아직도 상거가 먼데 아버지가 저를 보고 측은히 여겨 달려가 목을 안고 입을 맞추니', true],
      [22, 'But the father said to his servants, \'Bring out the best robe and put it on him. Put a ring on his hand and sandals on his feet.', '아버지는 종들에게 이르되 제일 좋은 옷을 내어다가 입히고 손에 가락지를 끼우고 발에 신을 신기라', true],
      [24, 'for this, my son, was dead and is alive again. He was lost and is found.\' Then they began to celebrate."', '이 내 아들은 죽었다가 다시 살아났으며 내가 잃었다가 다시 얻었노라 하니 저희가 즐거워하더라', true],
    ],
  },
  // John 1
  {
    bookId: 43, chapter: 1,
    verses: [
      [1, 'In the beginning was the Word, and the Word was with God, and the Word was God.', '태초에 말씀이 계시니라 이 말씀이 하나님과 함께 계셨으니 이 말씀은 곧 하나님이시니라', false, 'The Eternal Word Made Flesh', '태초에 계신 말씀이 육신이 되시다'],
      [2, 'The same was in the beginning with God.', '그가 태초에 하나님과 함께 계셨고'],
      [3, 'All things were made through him. Without him, nothing was made that has been made.', '만물이 그로 말미암아 지은 바 되었으니 지은 것이 하나도 그가 없이는 된 것이 없느니라'],
      [4, 'In him was life, and the life was the light of men.', '그 안에 생명이 있었으니 이 생명은 사람들의 빛이라'],
      [5, 'The light shines in the darkness, and the darkness hasn\'t overcome it.', '빛이 어두움에 비취되 어두움이 깨닫지 못하더라'],
      [9, 'The true light that enlightens everyone was coming into the world.', '참 빛 곧 세상에 와서 각 사람에게 비취는 빛이 있었나니'],
      [10, 'He was in the world, and the world was made through him, and the world didn\'t recognize him.', '그가 세상에 계셨으며 세상은 그로 말미암아 지은 바 되었으되 세상이 그를 알지 못하였고'],
      [11, 'He came to his own, and those who were his own didn\'t receive him.', '자기 땅에 오매 자기 백성이 영접지 아니하였으나'],
      [12, 'But as many as received him, to them he gave the right to become God\'s children, to those who believe in his name:', '영접하는 자 곧 그 이름을 믿는 자들에게는 하나님의 자녀가 되는 권세를 주셨으니'],
      [13, 'who were born, not of blood, nor of the will of the flesh, nor of the will of man, but of God.', '이는 혈통으로나 육정으로나 사람의 뜻으로 나지 아니하고 오직 하나님께로서 난 자들이니라'],
      [14, 'The Word became flesh and lived among us. We saw his glory, such glory as of the only born Son of the Father, full of grace and truth.', '말씀이 육신이 되어 우리 가운데 거하시매 우리가 그 영광을 보니 아버지의 독생자의 영광이요 은혜와 진리가 충만하더라'],
      [16, 'From his fullness we all received grace upon grace.', '우리가 다 그의 충만한 데서 받으니 은혜 위에 은혜러라'],
      [17, 'For the law was given through Moses. Grace and truth were realized through Jesus Christ.', '율법은 모세로 말미암아 주신 것이요 은혜와 진리는 예수 그리스도로 말미암아 온 것이라'],
      [29, 'The next day, he saw Jesus coming to him, and said, "Behold, the Lamb of God, who takes away the sin of the world!"', '이튿날 요한이 예수께서 자기에게 나아오심을 보고 가로되 보라 세상 죄를 지고 가는 하나님의 어린 양이로다'],
    ],
  },
  // John 3
  {
    bookId: 43, chapter: 3,
    verses: [
      [1, 'Now there was a man of the Pharisees named Nicodemus, a ruler of the Jews.', '바리새인 중에 니고데모라 하는 사람이 있으니 유대인의 관원이라', false, 'You Must Be Born Again', '거듭남과 하나님의 사랑'],
      [3, 'Jesus answered him, "Most certainly I tell you, unless one is born anew, he can\'t see God\'s Kingdom."', '예수께서 대답하여 가라사대 진실로 진실로 네게 이르노니 사람이 거듭나지 아니하면 하나님 나라를 볼 수 없느니라', true],
      [5, 'Jesus answered, "Most certainly I tell you, unless one is born of water and spirit, he can\'t enter into God\'s Kingdom.', '예수께서 대답하시되 진실로 진실로 네게 이르노니 사람이 물과 성령으로 나지 아니하면 하나님 나라에 들어갈 수 없느니라', true],
      [6, 'That which is born of the flesh is flesh. That which is born of the Spirit is spirit.', '육으로 난 것은 육이요 성령으로 난 것은 영이니', true],
      [7, 'Don\'t marvel that I said to you, \'You must be born anew.\'', '내가 네게 거듭나야 하겠다 하는 말을 기이히 여기지 말라', true],
      [8, 'The wind blows where it wants to, and you hear its sound, but don\'t know where it comes from and where it is going. So is everyone who is born of the Spirit."', '바람이 임의로 불매 네가 그 소리를 들어도 어디서 오며 어디로 가는지 알지 못하나니 성령으로 난 사람은 다 이러하니라', true],
      [14, '"As Moses lifted up the serpent in the wilderness, even so must the Son of Man be lifted up,', '모세가 광야에서 뱀을 든 것 같이 인자도 들려야 하리니', true],
      [15, 'that whoever believes in him should not perish, but have eternal life.', '이는 저를 믿는 자마다 영생을 얻게 하려 하심이니라', true],
      [16, 'For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.', '하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 저를 믿는 자마다 멸망치 않고 영생을 얻게 하려 하심이니라', true],
      [17, 'For God didn\'t send his Son into the world to judge the world, but that the world should be saved through him.', '하나님이 그 아들을 세상에 보내신 것은 세상을 심판하려 하심이 아니요 저로 말미암아 세상이 구원을 받게 하려 하심이라', true],
      [18, 'He who believes in him is not judged. He who doesn\'t believe has been judged already, because he has not believed in the name of the only born Son of God."', '저를 믿는 자는 심판을 받지 아니하는 것이요 믿지 아니하는 자는 하나님의 독생자의 이름을 믿지 아니하므로 벌써 심판을 받은 것이니라', true],
      [30, '"He must increase, but I must decrease."', '그는 흥하여야 하겠고 나는 쇠하여야 하리라 하니라'],
    ],
  },
  // John 4
  {
    bookId: 43, chapter: 4,
    verses: [
      [10, 'Jesus answered her, "If you knew the gift of God, and who it is who says to you, \'Give me a drink,\' you would have asked him, and he would have given you living water."', '예수께서 대답하여 가라사대 네가 만일 하나님의 선물과 또 네게 물 좀 달라 하는 이가 누구인 줄 알았더면 네가 그에게 구하였을 것이요 그가 생수를 네게 주었으리라', true, 'Living Water & Worship in Spirit and Truth', '영원한 생수와 영과 진리의 예배'],
      [13, 'Jesus answered her, "Everyone who drinks of this water will thirst again,', '예수께서 대답하여 가라사대 이 물을 먹는 자마다 다시 목마르려니와', true],
      [14, 'but whoever drinks of the water that I will give him will never thirst again; but the water that I will give him will become in him a well of water springing up to eternal life."', '내가 주는 물을 먹는 자는 영원히 목마르지 아니하리니 나의 주는 물은 그 속에서 영생하도록 솟아나는 샘물이 되리라', true],
      [23, '"But the hour comes, and now is, when the true worshipers will worship the Father in spirit and truth, for the Father seeks such to be his worshipers.', '아버지께 참으로 예배하는 자들은 신령과 진정으로 예배할 때가 오나니 곧 이 때라 아버지께서는 이렇게 자기에게 예배하는 자들을 찾으시느니라', true],
      [24, 'God is spirit, and those who worship him must worship in spirit and truth."', '하나님은 영이시니 예배하는 자가 신령과 진정으로 예배할지니라', true],
    ],
  },
  // John 14
  {
    bookId: 43, chapter: 14,
    verses: [
      [1, '"Don\'t let your heart be troubled. Believe in God. Believe also in me.', '너희는 마음에 근심하지 말라 하나님을 믿으니 또 나를 믿으라', true, 'The Way, the Truth, and the Life', '길과 진리와 생명, 보혜사 성령'],
      [2, 'In my Father\'s house are many homes. If it weren\'t so, I would have told you. I am going to prepare a place for you.', '내 아버지 집에 거할 곳이 많도다 그렇지 않으면 너희에게 일렀으리라 내가 너희를 위하여 처소를 예비하러 가노니', true],
      [3, 'If I go and prepare a place for you, I will come again and will receive you to myself; that where I am, you may be there also.', '가서 너희를 위하여 처소를 예비하면 내가 다시 와서 너희를 내게로 영접하여 나 있는 곳에 너희도 있게 하리라', true],
      [6, 'Jesus said to him, "I am the way, the truth, and the life. No one comes to the Father, except through me.', '예수께서 가라사대 내가 곧 길이요 진리요 생명이니 나로 말미암지 않고는 아버지께로 올 자가 없느니라', true],
      [13, 'Whatever you will ask in my name, I will do it, that the Father may be glorified in the Son.', '너희가 내 이름으로 무엇을 구하든지 내가 시행하리니 이는 아버지로 하여금 아들을 인하여 영광을 얻으시게 하려 함이라', true],
      [15, 'If you love me, keep my commandments.', '너희가 나를 사랑하면 나의 계명을 지키리라', true],
      [16, 'I will pray to the Father, and he will give you another Counselor, that he may be with you forever:', '내가 아버지께 구하겠으니 그가 또 다른 보혜사를 너희에게 주사 영원토록 너희와 함께 있게 하시리니', true],
      [18, 'I will not leave you orphans. I will come to you.', '내가 너희를 고아와 같이 버려두지 아니하고 너희에게로 오리라', true],
      [26, 'But the Counselor, the Holy Spirit, whom the Father will send in my name, will teach you all things, and will remind you of all that I said to you.', '보혜사 곧 아버지께서 내 이름으로 보내실 성령 그가 너희에게 모든 것을 가르치시고 내가 너희에게 말한 모든 것을 생각나게 하시리라', true],
      [27, 'Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don\'t let your heart be troubled, neither let it be fearful."', '평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 내가 너희에게 주는 것은 세상이 주는 것 같지 아니하니라 너희는 마음에 근심도 말고 두려워하지도 말라', true],
    ],
  },
  // John 15
  {
    bookId: 43, chapter: 15,
    verses: [
      [1, '"I am the true vine, and my Father is the farmer.', '내가 참 포도나무요 내 아버지는 그 농부라', true, 'The True Vine and the Branches', '참 포도나무와 가지'],
      [4, 'Remain in me, and I in you. As the branch can\'t bear fruit by itself unless it remains in the vine, so neither can you, unless you remain in me.', '내 안에 거하라 나도 너희 안에 거하리라 가지가 포도나무에 붙어 있지 아니하면 절로 과실을 맺을 수 없음 같이 너희도 내 안에 있지 아니하면 그러하리라', true],
      [5, 'I am the vine. You are the branches. He who remains in me and I in him bears much fruit, for apart from me you can do nothing.', '나는 포도나무요 너희는 가지니 저가 내 안에, 내가 저 안에 있으면 이 사람은 과실을 많이 맺나니 나를 떠나서는 너희가 아무 것도 할 수 없음이라', true],
      [7, 'If you remain in me, and my words remain in you, you will ask whatever you desire, and it will be done for you.', '너희가 내 안에 거하고 내 말이 너희 안에 거하면 무엇이든지 원하는 대로 구하라 그리하면 이루리라', true],
      [9, 'Even as the Father has loved me, I also have loved you. Remain in my love.', '아버지께서 나를 사랑하신 것 같이 나도 너희를 사랑하였으니 나의 사랑 안에 거하라', true],
      [12, 'This is my commandment, that you love one another, even as I have loved you.', '내 계명은 곧 내가 너희를 사랑한 것 같이 너희도 서로 사랑하라 하는 이것이니라', true],
      [13, 'Greater love has no one than this, that someone lay down his life for his friends.', '사람이 친구를 위하여 자기 목숨을 버리면 이에서 더 큰 사랑이 없나니', true],
      [16, 'You didn\'t choose me, but I chose you and appointed you, that you should go and bear fruit, and that your fruit should remain."', '너희가 나를 택한 것이 아니요 내가 너희를 택하여 세웠나니 이는 너희로 가서 과실을 맺게 하고 또 너희 과실이 항상 있게 하여', true],
    ],
  },
  // Acts 2
  {
    bookId: 44, chapter: 2,
    verses: [
      [1, 'Now when the day of Pentecost had come, they were all with one accord in one place.', '오순절 날이 이미 이르매 저희가 다 같이 한 곳에 모였더니', false, 'The Coming of the Holy Spirit at Pentecost', '오순절 성령 강림과 초대 교회'],
      [2, 'Suddenly there came from the sky a sound like the rushing of a mighty wind, and it filled all the house where they were sitting.', '홀연히 하늘로부터 급하고 강한 바람 같은 소리가 있어 저희 앉은 온 집에 가득하며'],
      [4, 'They were all filled with the Holy Spirit and began to speak with other languages, as the Spirit gave them the ability to speak.', '저희가 다 성령의 충만함을 받고 성령이 말하게 하심을 따라 다른 방언으로 말하기를 시작하니라'],
      [17, '"\'It will be in the last days,\' says God, \'that I will pour out my Spirit on all flesh. Your sons and your daughters will prophesy. Your young men will see visions. Your old men will dream dreams.\'"', '하나님이 가라사대 말세에 내가 내 영으로 모든 육체에게 부어 주리니 너희의 자녀들은 예언할 것이요 너희의 젊은이들은 환상을 보고 너희의 늙은이들은 꿈을 꾸리라'],
      [21, '"\'It will be that whoever will call on the name of the Lord will be saved.\'"', '누구든지 주의 이름을 부르는 자는 구원을 얻으리라 하였느니라'],
      [38, 'Peter said to them, "Repent and be baptized, every one of you, in the name of Jesus Christ for the forgiveness of sins, and you will receive the gift of the Holy Spirit."', '베드로가 가로되 너희가 회개하여 각각 예수 그리스도의 이름으로 세례를 받고 죄 사함을 얻으라 그리하면 성령을 선물로 받으리니'],
      [42, 'They continued steadfastly in the apostles\' teaching and fellowship, in the breaking of bread, and prayer.', '저희가 사도의 가르침을 받아 서로 교제하며 떡을 떼며 기도하기를 전혀 힘쓰니라'],
      [47, 'praising God and having favor with all the people. The Lord added to the assembly day by day those who were being saved.', '하나님을 찬미하며 또 온 백성에게 칭송을 받으니 주께서 구원 받는 사람을 날마다 더하게 하시니라'],
    ],
  },
  // Acts 16
  {
    bookId: 44, chapter: 16,
    verses: [
      [9, 'A vision appeared to Paul in the night. There was a man of Macedonia standing, begging him and saying, "Come over into Macedonia and help us."', '밤에 환상이 바울에게 보이니 마게도냐 사람 하나가 서서 그에게 청하여 가로되 마게도냐로 건너와서 우리를 도우라 하거늘', false, 'The Macedonian Call & the Philippian Jailer', '마게도냐 환상과 빌립보 감옥의 구원'],
      [14, 'A certain woman named Lydia, a seller of purple, of the city of Thyatira, one who worshiped God, heard us. The Lord opened her heart to listen to the things which were spoken by Paul.', '두아디라 성의 자주 장사로서 하나님을 공경하는 루디아라 하는 한 여자가 들었는데 주께서 그 마음을 열어 바울의 말을 청종하게 하신지라'],
      [25, 'But about midnight Paul and Silas were praying and singing hymns to God, and the prisoners were listening to them.', '밤중쯤 되어 바울과 실라가 기도하고 하나님을 찬미하매 죄수들이 듣더라'],
      [26, 'Suddenly there was a great earthquake, so that the foundations of the prison were shaken; and immediately all the doors were opened, and everyone\'s bonds were loosened.', '이에 홀연히 큰 지진이 나서 옥터가 움직이고 문이 곧 다 열리며 모든 사람의 매인 것이 다 벗어진지라'],
      [30, 'brought them out and said, "Sirs, what must I do to be saved?"', '저희를 데리고 나가 가로되 선생들아 내가 어떻게 하여야 구원을 얻으리이까 하거늘'],
      [31, 'They said, "Believe in the Lord Jesus Christ, and you will be saved, you and your household."', '가로되 주 예수를 믿으라 그리하면 너와 네 집이 구원을 얻으리라 하고'],
    ],
  },
];

const NT_EPISTLES_REV_CHAPTERS: OfflineChapterRecord[] = [
  // Romans 3
  {
    bookId: 45, chapter: 3,
    verses: [
      [21, 'But now apart from the law, a righteousness of God has been revealed, being testified by the law and the prophets;', '이제는 율법 외에 하나님의 한 의가 나타났으니 율법과 선지자들에게 증거를 받은 것이라', false, 'Righteousness Through Faith in Christ', '오직 믿음으로 말미암는 하나님의 의'],
      [22, 'even the righteousness of God through faith in Jesus Christ to all and on all those who believe. For there is no distinction,', '곧 예수 그리스도를 믿음으로 말미암아 모든 믿는 자에게 미치는 하나님의 의니 차별이 없느니라'],
      [23, 'for all have sinned, and fall short of the glory of God;', '모든 사람이 죄를 범하였으매 하나님의 영광에 이르지 못하더니'],
      [24, 'being justified freely by his grace through the redemption that is in Christ Jesus;', '그리스도 예수 안에 있는 구속으로 말미암아 하나님의 은혜로 값 없이 의롭다 하심을 얻은 자 되었느니라'],
      [25, 'whom God sent to be an atoning sacrifice, through faith in his blood, for a demonstration of his righteousness...', '이 예수를 하나님이 그의 피로 인하여 믿음으로 말미암는 화목 제물로 세우셨으니...'],
      [28, 'We maintain therefore that a man is justified by faith apart from the works of the law.', '그러므로 사람이 의롭다 하심을 얻는 것은 율법의 행위에 있지 않고 믿음으로 되는 줄 우리가 인정하노라'],
    ],
  },
  // Romans 5
  {
    bookId: 45, chapter: 5,
    verses: [
      [1, 'Being therefore justified by faith, we have peace with God through our Lord Jesus Christ;', '그러므로 우리가 믿음으로 의롭다 하심을 얻었은즉 우리 주 예수 그리스도로 말미암아 하나님으로 더불어 화평을 누리자', false, 'Peace with God & Christ’s Dying Love', '하나님과의 화평과 확증된 사랑'],
      [2, 'through whom we also have our access by faith into this grace in which we stand. We rejoice in hope of the glory of God.', '또한 그로 말미암아 우리가 믿음으로 서 있는 이 은혜에 들어감을 얻었으며 하나님의 영광을 바라고 즐거워하느니라'],
      [3, 'Not only this, but we also rejoice in our sufferings, knowing that suffering produces perseverance;', '다만 이뿐 아니라 우리가 환난 중에도 즐거워하나니 이는 환난은 인내를,'],
      [4, 'and perseverance, proven character; and proven character, hope:', '인내는 연단을, 연단은 소망을 이루는 줄 앎이로다'],
      [5, 'and hope doesn\'t disappoint us, because God\'s love has been poured into our hearts through the Holy Spirit who was given to us.', '소망이 부끄럽게 아니함은 우리에게 주신 성령으로 말미암아 하나님의 사랑이 우리 마음에 부은 바 됨이니'],
      [8, 'But God commends his own love toward us, in that while we were yet sinners, Christ died for us.', '우리가 아직 죄인 되었을 때에 그리스도께서 우리를 위하여 죽으심으로 하나님께서 우리에게 대한 자기의 사랑을 확증하셨느니라'],
      [20, 'But where sin abounded, grace abounded more exceedingly;', '죄가 더한 곳에 은혜가 더욱 넘쳤나니'],
    ],
  },
  // Romans 8
  {
    bookId: 45, chapter: 8,
    verses: [
      [1, 'There is therefore now no condemnation to those who are in Christ Jesus, who don\'t walk according to the flesh, but according to the Spirit.', '그러므로 이제 그리스도 예수 안에 있는 자에게는 결코 정죄함이 없나니', false, 'Life in the Spirit & More Than Conquerors', '성령 안의 생명과 끊을 수 없는 사랑'],
      [2, 'For the law of the Spirit of life in Christ Jesus made me free from the law of sin and of death.', '이는 그리스도 예수 안에 있는 생명의 성령의 법이 죄와 사망의 법에서 너를 해방하였음이라'],
      [11, 'But if the Spirit of him who raised up Jesus from the dead dwells in you, he who raised up Christ Jesus from the dead will also give life to your mortal bodies through his Spirit who dwells in you.', '예수를 죽은 자 가운데서 살리신 이의 영이 너희 안에 거하시면 그리스도 예수를 죽은 자 가운데서 살리신 이가 너희 안에 거하시는 그의 영으로 말미암아 너희 죽을 몸도 살리시리라'],
      [14, 'For as many as are led by the Spirit of God, these are children of God.', '무릇 하나님의 영으로 인도함을 받는 그들은 곧 하나님의 아들이라'],
      [15, 'For you didn\'t receive the spirit of bondage again to fear, but you received the Spirit of adoption, by whom we cry, "Abba! Father!"', '너희는 다시 무서워하는 종의 영을 받지 아니하였고 양자의 영을 받았으므로 아바 아버지라 부르짖느니라'],
      [16, 'The Spirit himself testifies with our spirit that we are children of God;', '성령이 친히 우리 영으로 더불어 우리가 하나님의 자녀인 것을 증거하시나니'],
      [18, 'For I consider that the sufferings of this present time are not worthy to be compared with the glory which will be revealed toward us.', '생각건대 현재의 고난은 장차 우리에게 나타날 영광과 족히 비교할 수 없도다'],
      [26, 'In the same way, the Spirit also helps our weaknesses, for we don\'t know how to pray as we ought. But the Spirit himself makes intercession for us with groanings which can\'t be uttered.', '이와 같이 성령도 우리 연약함을 도우시나니 우리가 마땅히 빌 바를 알지 못하나 오직 성령이 말할 수 없는 탄식으로 우리를 위하여 친히 간구하시느니라'],
      [28, 'We know that all things work together for good for those who love God, for those who are called according to his purpose.', '우리가 알거니와 하나님을 사랑하는 자 곧 그 뜻대로 부르심을 입은 자들에게는 모든 것이 합력하여 선을 이루느니라'],
      [31, 'What then shall we say about these things? If God is for us, who can be against us?', '그런즉 이 일에 대하여 우리가 무슨 말 하리요 만일 하나님이 우리를 위하시면 누가 우리를 대적하리요'],
      [32, 'He who didn\'t spare his own Son, but delivered him up for us all, how would he not also with him freely give us all things?', '자기 아들을 아끼지 아니하시고 우리 모든 사람을 위하여 내어 주신 이가 어찌 그 아들과 함께 모든 것을 우리에게 은사로 주지 아니하시겠느뇨'],
      [35, 'Who shall separate us from the love of Christ? Could oppression, or anguish, or persecution, or famine, or nakedness, or peril, or sword?', '누가 우리를 그리스도의 사랑에서 끊으리요 환난이나 곤고나 핍박이나 기근이나 적신이나 위험이나 칼이랴'],
      [37, 'No, in all these things, we are more than conquerors through him who loved us.', '그러나 이 모든 일에 우리를 사랑하시는 이로 말미암아 우리가 넉넉히 이기느니라'],
      [38, 'For I am persuaded that neither death, nor life, nor angels, nor principalities, nor things present, nor things to come, nor powers,', '내가 확신하노니 사망이나 생명이나 천사들이나 권세자들이나 현재 일이나 장래 일이나 능력이나'],
      [39, 'nor height, nor depth, nor any other created thing will be able to separate us from God\'s love which is in Christ Jesus our Lord.', '높음이나 깊음이나 다른 아무 피조물이라도 우리를 우리 주 그리스도 예수 안에 있는 하나님의 사랑에서 끊을 수 없으리라'],
    ],
  },
  // Romans 12
  {
    bookId: 45, chapter: 12,
    verses: [
      [1, 'Therefore I urge you, brothers, by the mercies of God, to present your bodies a living sacrifice, holy, acceptable to God, which is your spiritual service.', '그러므로 형제들아 내가 하나님의 모든 자비하심으로 너희를 권하노니 너희 몸을 하나님이 기뻐하시는 거룩한 산 제사로 드리라 이는 너희의 드릴 영적 예배니라', false, 'Living Sacrifices & Marks of True Love', '거룩한 산 제사와 사랑의 실천'],
      [2, 'Don\'t be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God.', '너희는 이 세대를 본받지 말고 오직 마음을 새롭게 함으로 변화를 받아 하나님의 선하시고 기뻐하시고 온전하신 뜻이 무엇인지 분별하도록 하라'],
      [9, 'Let love be without hypocrisy. Abhor that which is evil. Cling to that which is good.', '사랑엔 거짓이 없나니 악을 미워하고 선에 속하라'],
      [10, 'In love of the brothers be tenderly affectionate to one another; in honor preferring one another;', '형제를 사랑하여 서로 우애하고 존경하기를 서로 먼저 하며'],
      [12, 'rejoicing in hope; enduring in troubles; continuing steadfastly in prayer;', '소망 중에 즐거워하며 환난 중에 참으며 기도에 항상 힘쓰며'],
      [15, 'Rejoice with those who rejoice. Weep with those who weep.', '즐거워하는 자들로 함께 즐거워하고 우는 자들로 함께 울라'],
      [18, 'If it is possible, as much as it is up to you, be at peace with all men.', '할 수 있거든 너희로서는 모든 사람으로 더불어 평화하라'],
      [21, 'Don\'t be overcome by evil, but overcome evil with good.', '악에게 지지 말고 선으로 악을 이기라'],
    ],
  },
  // 1 Corinthians 13
  {
    bookId: 46, chapter: 13,
    verses: [
      [1, 'If I speak with the languages of men and of angels, but don\'t have love, I have become sounding brass or a clanging cymbal.', '내가 사람의 방언과 천사의 말을 할지라도 사랑이 없으면 소리 나는 구리와 울리는 꽹과리가 되고', false, 'The Supremacy of Agape Love', '가장 좋은 길, 사랑장'],
      [2, 'If I have the gift of prophecy, and know all mysteries and all knowledge; and if I have all faith, so as to remove mountains, but don\'t have love, I am nothing.', '내가 예언하는 능이 있어 모든 비밀과 모든 지식을 알고 또 산을 옮길 만한 모든 믿음이 있을지라도 사랑이 없으면 내가 아무 것도 아니요'],
      [3, 'If I dole out all my goods to feed the poor, and if I give my body to be burned, but don\'t have love, it profits me nothing.', '내가 내게 있는 모든 것으로 구제하고 또 내 몸을 불사르게 내어 줄지라도 사랑이 없으면 내게 아무 유익이 없느니라'],
      [4, 'Love is patient and is kind. Love doesn\'t envy. Love doesn\'t brag, is not proud,', '사랑은 오래 참고 사랑은 온유하며 투기하는 자가 되지 아니하며 사랑은 자랑하지 아니하며 교만하지 아니하며'],
      [5, 'doesn\'t behave itself inappropriately, doesn\'t seek its own way, is not provoked, takes no account of evil;', '무례히 행치 아니하며 자기의 유익을 구치 아니하며 성내지 아니하며 악한 것을 생각지 아니하며'],
      [6, 'doesn\'t rejoice in unrighteousness, but rejoices with the truth;', '불의를 기뻐하지 아니하며 진리와 함께 기뻐하고'],
      [7, 'bears all things, believes all things, hopes all things, endures all things.', '모든 것을 참으며 모든 것을 믿으며 모든 것을 바라며 모든 것을 견디느니라'],
      [8, 'Love never fails. But where there are prophecies, they will be done away with. Where there are various languages, they will cease. Where there is knowledge, it will be done away with.', '사랑은 언제까지든지 떨어지지 아니하나 예언도 폐하고 방언도 그치고 지식도 폐하리라'],
      [12, 'For now we see in a mirror, dimly, but then face to face. Now I know in part, but then I will know fully, even as I was also fully known.', '우리가 이제는 거울로 보는 것 같이 희미하나 그 때에는 얼굴과 얼굴을 대하여 볼 것이요 이제는 내가 부분적으로 아나 그 때에는 주께서 나를 아신 것 같이 내가 온전히 알리라'],
      [13, 'But now faith, hope, and love remain—these three. The greatest of these is love.', '그런즉 믿음, 소망, 사랑, 이 세 가지는 항상 있을 것인데 그 중에 제일은 사랑이라'],
    ],
  },
  // Galatians 5
  {
    bookId: 48, chapter: 5,
    verses: [
      [1, 'Stand firm therefore in the liberty by which Christ has made us free, and don\'t be entangled again with a yoke of bondage.', '그리스도께서 우리로 자유케 하려고 자유를 주셨으니 그러므로 굳세게 서서 다시는 종의 멍에를 메지 말라', false, 'Freedom in Christ & the Fruit of the Spirit', '그리스도 안의 자유와 성령의 열매'],
      [13, 'For you, brothers, were called for freedom. Only don\'t use your freedom for gain to the flesh, but through love be servants to one another.', '형제들아 너희가 자유를 위하여 부르심을 입었으나 그러나 그 자유로 육체의 기회를 삼지 말고 오직 사랑으로 서로 종 노릇 하라'],
      [14, 'For the whole law is fulfilled in one word, in this: "You shall love your neighbor as yourself."', '온 율법은 네 이웃 사랑하기를 네 몸 같이 하라 하신 한 말씀에 이루었나니'],
      [16, 'But I say, walk by the Spirit, and you won\'t fulfill the lust of the flesh.', '내가 이르노니 너희는 성령을 좇아 행하라 그리하면 육체의 욕심을 이루지 아니하리라'],
      [22, 'But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith,', '오직 성령의 열매는 사랑과 희락과 화평과 오래 참음과 자비와 양선과 충성과'],
      [23, 'gentleness, and self-control. Against such things there is no law.', '온유와 절제니 이 같은 것을 금지할 법이 없느니라'],
      [25, 'If we live by the Spirit, let\'s also walk by the Spirit.', '만일 우리가 성령으로 살면 또한 성령으로 행할지니'],
    ],
  },
  // Ephesians 2
  {
    bookId: 49, chapter: 2,
    verses: [
      [1, 'You were made alive when you were dead in transgressions and sins,', '너희의 허물과 죄로 죽었던 너희를 살리셨도다', false, 'Saved by Grace Through Faith', '은혜로 말미암은 구원과 하나님의 걸작'],
      [4, 'But God, being rich in mercy, for his great love with which he loved us,', '긍휼에 풍성하신 하나님이 우리를 사랑하신 그 큰 사랑을 인하여'],
      [5, 'even when we were dead through our trespasses, made us alive together with Christ—by grace you have been saved—', '허물로 죽은 우리를 그리스도와 함께 살리셨고 (너희가 은혜로 구원을 얻은 것이라)'],
      [8, 'for by grace you have been saved through faith, and that not of yourselves; it is the gift of God,', '너희가 그 은혜를 인하여 믿음으로 말미암아 구원을 얻었나니 이것이 너희에게서 난 것이 아니요 하나님의 선물이라'],
      [9, 'not of works, that no one would boast.', '행위에서 난 것이 아니니 이는 누구든지 자랑치 못하게 함이니라'],
      [10, 'For we are his workmanship, created in Christ Jesus for good works, which God prepared before that we would walk in them.', '우리는 그의 만드신 바라 그리스도 예수 안에서 선한 일을 위하여 지으심을 받은 자니 이 일은 하나님이 전에 예비하사 우리로 그 가운데서 행하게 하려 하심이니라'],
      [14, 'For he is our peace, who made both one, and broke down the middle wall of partition,', '그는 우리의 화평이신지라 둘로 하나를 만드사 중간에 막힌 담을 허시고'],
      [19, 'So then you are no longer strangers and foreigners, but you are fellow citizens with the saints and of the household of God,', '그러므로 이제부터 너희가 외인도 아니요 손도 아니요 오직 성도들과 동일한 시민이요 하나님의 권속이라'],
    ],
  },
  // Ephesians 6
  {
    bookId: 49, chapter: 6,
    verses: [
      [1, 'Children, obey your parents in the Lord, for this is right.', '자녀들아 너희 부모를 주 안에서 순종하라 이것이 옳으니라', false, 'The Whole Armor of God', '부모 공경과 하나님의 전신 갑주'],
      [10, 'Finally, be strong in the Lord, and in the strength of his might.', '종말로 너희가 주 안에서와 그 힘의 능력으로 강건하여지고'],
      [11, 'Put on the whole armor of God, that you may be able to stand against the wiles of the devil.', '마귀의 궤계를 능히 대적하기 위하여 하나님의 전신 갑주를 입으라'],
      [12, 'For our wrestling is not against flesh and blood, but against the principalities, against the powers, against the world\'s rulers of the darkness of this age, and against the spiritual forces of wickedness in the heavenly places.', '우리의 씨름은 혈과 육에 대한 것이 아니요 정사와 권세와 이 어두움의 세상 주관자들과 하늘에 있는 악의 영들에게 대함이라'],
      [13, 'Therefore put on the whole armor of God, that you may be able to withstand in the evil day, and having done all, to stand.', '그러므로 하나님의 전신 갑주를 취하라 이는 악한 날에 너희가 능히 대적하고 모든 일을 행한 후에 서기 위함이라'],
      [14, 'Stand therefore, having the utility belt of truth buckled around your waist, and having put on the breastplate of righteousness,', '그런즉 서서 진리로 너희 허리 띠를 띠고 의의 흉배를 붙이고'],
      [15, 'and having fitted your feet with the preparation of the Good News of peace,', '평안의 복음의 예비한 것으로 신을 신고'],
      [16, 'above all, taking up the shield of faith, with which you will be able to quench all the fiery darts of the evil one.', '모든 것 위에 믿음의 방패를 가지고 이로써 능히 악한 자의 모든 화전을 소멸하고'],
      [17, 'And take the helmet of salvation, and the sword of the Spirit, which is the word of God;', '구원의 투구와 성령의 검 곧 하나님의 말씀을 가지라'],
      [18, 'with all prayer and requests, praying at all times in the Spirit, and being watchful to this end in all perseverance and requests for all the saints:', '모든 기도와 간구로 하되 무시로 성령 안에서 기도하고 이를 위하여 깨어 구하기를 항상 힘쓰며 여러 성도를 위하여 구하고'],
    ],
  },
  // Philippians 4
  {
    bookId: 50, chapter: 4,
    verses: [
      [4, 'Rejoice in the Lord always! Again I will say, "Rejoice!"', '주 안에서 항상 기뻐하라 내가 다시 말하노니 기뻐하라', false, 'Rejoice Always & the Peace of God', '항상 기뻐하라, 모든 지각에 뛰어난 평강'],
      [6, 'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.', '아무 것도 염려하지 말고 오직 모든 일에 기도와 간구로, 너희 구할 것을 감사함으로 하나님께 아뢰라'],
      [7, 'And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus.', '그리하면 모든 지각에 뛰어난 하나님의 평강이 그리스도 예수 안에서 너희 마음과 생각을 지키시리라'],
      [8, 'Finally, brothers, whatever things are true, whatever things are honorable, whatever things are just, whatever things are pure, whatever things are lovely, whatever things are of good report: if there is any virtue and if there is any praise, think about these things.', '종말로 형제들아 무엇에든지 참되며 무엇에든지 경건하며 무엇에든지 옳으며 무엇에든지 정결하며 무엇에든지 사랑할 만하며 무엇에든지 칭찬할 만하며 무슨 덕이 있든지 무슨 기림이 있든지 이것들을 생각하라'],
      [11, 'Not that I speak because of lack, for I have learned in whatever state I am, to be content in it.', '내가 궁핍하므로 말하는 것이 아니라 어떠한 형편에든지 내가 자족하기를 배웠노니'],
      [12, 'I know how to be humbled, and I know also how to abound. In everything and in all things I have learned the secret both to be filled and to be hungry, both to abound and to be in need.', '내가 비천에 처할 줄도 알고 풍부에 처할 줄도 알아 모든 일에 배부르며 배고픔과 풍부와 궁핍에도 일체의 비결을 배웠노라'],
      [13, 'I can do all things through Christ, who strengthens me.', '내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라'],
      [19, 'My God will supply every need of yours according to his riches in glory in Christ Jesus.', '나의 하나님이 그리스도 예수 안에서 영광 가운데 그 풍성한 대로 너희 모든 쓸 것을 채우시리라'],
    ],
  },
  // Hebrews 11
  {
    bookId: 58, chapter: 11,
    verses: [
      [1, 'Now faith is assurance of things hoped for, proof of things not seen.', '믿음은 바라는 것들의 실상이요 보지 못하는 것들의 증거니', false, 'The Hall of Faith', '믿음의 정의와 믿음의 선진들'],
      [2, 'For by this, the elders obtained testimony.', '선진들이 이로써 증거를 얻었느니라'],
      [3, 'By faith, we understand that the universe has been framed by the word of God, so that what is seen has not been made out of things which are visible.', '믿음으로 모든 세계가 하나님의 말씀으로 지어진 줄을 우리가 아나니 보이는 것은 나타난 것으로 말미암아 된 것이 아니니라'],
      [6, 'Without faith it is impossible to be well pleasing to him, for he who comes to God must believe that he exists, and that he is a rewarder of those who seek him.', '믿음이 없이는 기쁘시게 못하나니 하나님께 나아가는 자는 반드시 그가 계신 것과 또한 그가 자기를 찾는 자들에게 상 주시는 이심을 믿어야 할지니라'],
      [8, 'By faith, Abraham, when he was called, obeyed to go out to the place which he was to receive for an inheritance. He went out, not knowing where he went.', '믿음으로 아브라함은 부르심을 받았을 때에 순종하여 장래 기업으로 받을 땅에 나갈새 갈 바를 알지 못하고 나갔으며'],
      [10, 'for he looked for the city which has the foundations, whose builder and maker is God.', '이는 하나님의 경영하시고 지으실 터가 있는 성을 바랐음이니라'],
      [13, 'These all died in faith, not having received the promises, but having seen them and embraced them from afar, and having confessed that they were strangers and pilgrims on the earth.', '이 사람들은 다 믿음을 따라 죽었으며 약속을 받지 못하였으되 그것들을 멀리서 보고 환영하며 또 땅에서는 외국인과 나그네로라 증거하였으니'],
      [16, 'But now they desire a better country, that is, a heavenly one. Therefore God is not ashamed of them, to be called their God, for he has prepared a city for them.', '저희가 이제는 더 나은 본향을 사모하니 곧 하늘에 있는 것이라 그러므로 하나님이 저희 하나님이라 일컬음 받으심을 부끄러워 아니하시고 저희를 위하여 한 성을 예비하셨느니라'],
      [17, 'By faith, Abraham, being tested, offered up Isaac. Yes, he who had gladly received the promises was offering up his one and only son,', '아브라함은 시험을 받을 때에 믿음으로 이삭을 드렸으니 저는 약속을 받은 자로되 그 독생자를 드렸느니라'],
    ],
  },
  // James 1
  {
    bookId: 59, chapter: 1,
    verses: [
      [2, 'Count it all joy, my brothers, when you fall into various temptations,', '내 형제들아 너희가 여러 가지 시험을 만나거든 온전히 기쁘게 여기라', false, 'Joy in Trials, Asking for Wisdom & Doing the Word', '시험 중의 기쁨과 지혜를 구함'],
      [3, 'knowing that the testing of your faith produces endurance.', '이는 너희 믿음의 시련이 인내를 만들어 내는 줄 너희가 앎이라'],
      [4, 'Let endurance have its perfect work, that you may be perfect and complete, lacking in nothing.', '인내를 온전히 이루라 이는 너희로 온전하고 구비하여 조금도 부족함이 없게 하려 함이라'],
      [5, 'But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.', '너희 중에 누구든지 지혜가 부족하거든 모든 사람에게 후히 주시고 꾸짖지 아니하시는 하나님께 구하라 그리하면 주시리라'],
      [12, 'Blessed is a person who endures temptation, for when he has been approved, he will receive the crown of life, which the Lord promised to those who love him.', '시험을 참는 자는 복이 있도다 이것에 옳다 인정하심을 받은 후에 주께서 자기를 사랑하는 자들에게 약속하신 생명의 면류관을 얻을 것임이니라'],
      [17, 'Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom can be no variation, nor turning shadow.', '각양 좋은 은사와 온전한 선물이 다 위로부터 빛들의 아버지께로서 내려오나니 그는 변함도 없으시고 회전하는 그림자도 없으시니라'],
      [19, 'So, then, my beloved brothers, let every man be swift to hear, slow to speak, and slow to anger;', '내 사랑하는 형제들아 너희가 알거니와 사람마다 듣기는 속히 하고 말하기는 더디 하며 성내기도 더디 하라'],
      [22, 'But be doers of the word, and not only hearers, deluding your own selves.', '너희는 도를 행하는 자가 되고 듣기만 하여 자신을 속이는 자가 되지 말라'],
      [27, 'Pure religion and undefiled before our God and Father is this: to visit the fatherless and widows in their affliction, and to keep oneself unstained by the world.', '하나님 아버지 앞에서 정결하고 더러움이 없는 경건은 곧 고아와 과부를 그 환난 중에 돌아보고 또 자기를 지켜 세속에 물들지 아니하는 이것이니라'],
    ],
  },
  // 1 John 4
  {
    bookId: 62, chapter: 4,
    verses: [
      [4, 'You are of God, little children, and have overcome them; because greater is he who is in you than he who is in the world.', '자녀들아 너희는 하나님께 속하였고 또 저희를 이기었나니 이는 너희 안에 계신 이가 세상에 있는 이보다 크심이라', false, 'God Is Love', '하나님은 사랑이시라'],
      [7, 'Beloved, let us love one another, for love is of God; and everyone who loves has been born of God, and knows God.', '사랑하는 자들아 우리가 서로 사랑하자 사랑은 하나님께 속한 것이니 사랑하는 자마다 하나님께로 나서 하나님을 알고'],
      [8, 'He who doesn\'t love doesn\'t know God, for God is love.', '사랑하지 아니하는 자는 하나님을 알지 못하나니 이는 하나님은 사랑이심이라'],
      [9, 'By this God\'s love was revealed in us, that God has sent his one and only Son into the world that we might live through him.', '하나님의 사랑이 우리에게 이렇게 나타난 바 되었으니 하나님이 자기의 독생자를 세상에 보내심은 저로 말미암아 우리를 살리려 하심이니라'],
      [10, 'In this is love, not that we loved God, but that he loved us, and sent his Son as the atoning sacrifice for our sins.', '사랑은 여기 있으니 우리가 하나님을 사랑한 것이 아니요 오직 하나님이 우리를 사랑하사 우리 죄를 위하여 화목제로 그 아들을 보내셨음이니라'],
      [11, 'Beloved, if God loved us in this way, we also ought to love one another.', '사랑하는 자들아 하나님이 이같이 우리를 사랑하셨은즉 우리도 서로 사랑하는 것이 마땅하도다'],
      [18, 'There is no fear in love; but perfect love casts out fear, because fear has punishment. He who fears is not made perfect in love.', '사랑 안에 두려움이 없고 온전한 사랑이 두려움을 내어 쫓나니 두려움에는 형벌이 있음이라 두려워하는 자는 사랑 안에서 온전히 이루지 못하였느니라'],
      [19, 'We love him, because he first loved us.', '우리가 사랑함은 그가 먼저 우리를 사랑하셨음이라'],
    ],
  },
  // Revelation 1
  {
    bookId: 66, chapter: 1,
    verses: [
      [3, 'Blessed is he who reads and those who hear the words of the prophecy, and keep the things that are written in it, for the time is at hand.', '이 예언의 말씀을 읽는 자와 듣는 자들과 그 가운데 기록한 것을 지키는 자들이 복이 있나니 때가 가까움이라', false, 'Vision of the Glorified Christ', '알파와 오메가, 영광의 그리스도'],
      [5, 'To him who loves us, and washed us from our sins by his blood—', '우리를 사랑하사 그의 피로 우리 죄에서 우리를 해방하시고'],
      [7, 'Behold, he is coming with the clouds, and every eye will see him, including those who pierced him.', '볼지어다 구름을 타고 오시리라 각인의 눈이 그를 보겠고 그를 찌른 자들도 볼 터이요'],
      [8, '"I am the Alpha and the Omega," says the Lord God, "who is and who was and who is to come, the Almighty."', '주 하나님이 가라사대 나는 알파와 오메가라 이제도 있고 전에도 있었고 장차 올 자요 전능한 자라 하시더라', true],
      [17, 'When I saw him, I fell at his feet like a dead man. He laid his right hand on me, saying, "Don\'t be afraid. I am the first and the last,', '내가 볼 때에 그 발 앞에 엎드러져 죽은 자 같이 되매 그가 오른손을 내게 얹고 가라사대 두려워 말라 나는 처음이요 나중이니', true],
      [18, 'and the Living one. I was dead, and behold, I am alive forever and ever. Amen. I have the keys of Death and of Hades."', '곧 산 자라 내가 전에 죽었었노라 볼지어다 이제 세세토록 살아 있어 사망과 음부의 열쇠를 가졌노니', true],
    ],
  },
  // Revelation 2
  {
    bookId: 66, chapter: 2,
    verses: [
      [4, '"But I have this against you, that you left your first love.', '그러나 너를 책망할 것이 있나니 너의 처음 사랑을 버렸느니라', true, 'Letters to Ephesus, Smyrna, Pergamum & Thyatira', '에베소·서머나·버가모·두아디라 교회에 주신 말씀'],
      [5, 'Remember therefore from where you have fallen, and repent and do the first works..."', '그러므로 어디서 떨어진 것을 생각하고 회개하여 처음 행위를 가지라...', true],
      [7, '"He who has an ear, let him hear what the Spirit says to the assemblies. To him who overcomes I will give to eat from the tree of life, which is in the Paradise of my God."', '귀 있는 자는 성령이 교회들에게 하시는 말씀을 들을지어다 이기는 그에게는 내가 하나님의 낙원에 있는 생명나무의 과실을 주어 먹게 하리라', true],
      [10, '"Don\'t be afraid of the things which you are about to suffer... Be faithful to death, and I will give you the crown of life."', '네가 장차 받을 고난을 두려워 말라... 네가 죽도록 충성하라 그리하면 내가 생명의 면류관을 네게 주리라', true],
      [17, '"To him who overcomes, to him I will give of the hidden manna, and I will give him a white stone, and on the stone a new name written..."', '이기는 그에게는 내가 감추었던 만나를 주고 또 흰 돌을 줄 터인데 그 돌 위에 새 이름을 기록한 것이 있나니...', true],
    ],
  },
  // Revelation 3
  {
    bookId: 66, chapter: 3,
    verses: [
      [8, '"I know your works (behold, I have set before you an open door, which no one can shut), that you have a little power, and kept my word, and didn\'t deny my name."', '볼지어다 내가 네 앞에 열린 문을 두었으되 능히 닫을 사람이 없으리라 내가 네 행위를 아노니 네가 적은 능력을 가지고도 내 말을 지키며 내 이름을 배반치 아니하였도다', true, 'Letters to Sardis, Philadelphia & Laodicea', '사데·빌라델비아·라오디게아 교회에 주신 말씀'],
      [11, '"I am coming quickly! Hold firmly that which you have, so that no one takes your crown."', '내가 속히 임하리니 네가 가진 것을 굳게 잡아 아무나 네 면류관을 빼앗지 못하게 하라', true],
      [19, '"As many as I love, I reprove and chasten. Be zealous therefore, and repent."', '무릇 내가 사랑하는 자를 책망하여 징계하노니 그러므로 네가 열심을 내라 회개하라', true],
      [20, '"Behold, I stand at the door and knock. If anyone hears my voice and opens the door, then I will come in to him, and will dine with him, and he with me."', '볼지어다 내가 문 밖에 서서 두드리노니 누구든지 내 음성을 듣고 문을 열면 내가 그에게로 들어가 그로 더불어 먹고 그는 나로 더불어 먹으리라', true],
    ],
  },
  // Revelation 21
  {
    bookId: 66, chapter: 21,
    verses: [
      [1, 'I saw a new heaven and a new earth: for the first heaven and the first earth have passed away, and the sea is no more.', '또 내가 새 하늘과 새 땅을 보니 처음 하늘과 처음 땅이 없어졌고 바다도 다시 있지 않더라', false, 'All Things Made New & the New Jerusalem', '새 하늘과 새 땅, 새 예루살렘'],
      [2, 'I saw the holy city, New Jerusalem, coming down out of heaven from God, prepared like a bride adorned for her husband.', '또 내가 보매 거룩한 성 새 예루살렘이 하나님께로부터 하늘에서 내려오니 그 예비한 것이 신부가 남편을 위하여 단장한 것 같더라'],
      [3, 'I heard a loud voice out of heaven saying, "Behold, God\'s dwelling is with people, and he will dwell with them, and they will be his people, and God himself will be with them as their God.', '내가 들으니 보좌에서 큰 음성이 나서 가로되 보라 하나님의 장막이 사람들과 함께 있으매 하나님이 저희와 함께 거하시리니 저희는 하나님의 백성이 되고 하나님은 친히 저희와 함께 계셔서'],
      [4, 'He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more. The first things have passed away."', '모든 눈물을 그 눈에서 씻기시매 다시 사망이 없고 애통하는 것이나 곡하는 것이나 아픈 것이 다시 있지 아니하리니 처음 것들이 다 지나갔음이러라'],
      [5, 'He who sits on the throne said, "Behold, I am making all things new." He said, "Write, for these words of God are faithful and true."', '보좌에 앉으신 이가 가라사대 보라 내가 만물을 새롭게 하노라 하시고 또 가라사대 이 말은 신실하고 참되니 기록하라 하시고', true],
      [6, 'He said to me, "I am the Alpha and the Omega, the Beginning and the End. I will give freely to him who is thirsty from the spring of the water of life."', '또 내게 말씀하시되 이루었도다 나는 알파와 오메가요 처음과 나중이라 내가 생명수 샘물로 목마른 자에게 값 없이 주리니', true],
      [22, 'I saw no temple in it, for the Lord God, the Almighty, and the Lamb, are its temple.', '성 안에 성전을 내가 보지 못하였으니 이는 주 하나님 곧 전능하신 이와 및 어린 양이 그 성전이심이라'],
      [23, 'The city has no need for the sun or moon to shine, for the very glory of God illuminated it, and its lamp is the Lamb.', '그 성은 해나 달의 비췸이 쓸 데 없으니 이는 하나님의 영광이 비취고 어린 양이 그 등이 되심이라'],
    ],
  },
  // Revelation 22
  {
    bookId: 66, chapter: 22,
    verses: [
      [1, 'He showed me a river of water of life, clear as crystal, proceeding out of the throne of God and of the Lamb,', '또 저가 수정 같이 맑은 생명수의 강을 내게 보이니 하나님과 및 어린 양의 보좌로부터 나서', false, 'The River of Life & “Come, Lord Jesus!”', '생명수의 강과 “아멘 주 예수여 오시옵소서”'],
      [2, 'in the middle of its street. On this side of the river and on that was the tree of life, bearing twelve kinds of fruits, yielding its fruit every month. The leaves of the tree were for the healing of the nations.', '길 가운데로 흐르더라 강 좌우에 생명나무가 있어 열두 가지 실과를 맺히되 달마다 그 실과를 맺히고 그 나무 잎사귀들은 만국을 소성하기 위하여 있더라'],
      [5, 'There will be no night, and they need no lamp light or sun light; for the Lord God will illuminate them. They will reign forever and ever.', '다시 밤이 없겠고 등불과 햇빛이 쓸 데 없으니 이는 주 하나님이 저희에게 비취심이라 저희가 세세토록 왕 노릇 하리로다'],
      [12, '"Behold, I come quickly. My reward is with me, to repay to each man according to his work.', '보라 내가 속히 오리니 내가 줄 상이 내게 있어 각 사람에게 그의 일한 대로 갚아 주리라', true],
      [13, 'I am the Alpha and the Omega, the First and the Last, the Beginning and the End."', '나는 알파와 오메가요 처음과 나중이요 시작과 끝이라', true],
      [17, 'The Spirit and the bride say, "Come!" He who hears, let him say, "Come!" He who is thirsty, let him come. He who desires, let him take the water of life freely.', '성령과 신부가 말씀하시기를 오라 하시는도다 듣는 자도 오라 할 것이요 목마른 자도 올 것이요 또 원하는 자는 값 없이 생명수를 받으라 하시더라'],
      [20, 'He who testifies these things says, "Yes, I come quickly." Amen! Yes, come, Lord Jesus.', '이것들을 증거하신 이가 가라사대 내가 진실로 속히 오리라 하시거늘 아멘 주 예수여 오시옵소서', true],
      [21, 'The grace of the Lord Jesus Christ be with all the saints. Amen.', '주 예수의 은혜가 모든 자들에게 있을지어다 아멘'],
    ],
  },
];

// Combine all bundled chapters into a fast lookup map
const ALL_BUNDLED_CHAPTERS: OfflineChapterRecord[] = [
  ...OT_CHAPTERS,
  ...NT_GOSPELS_ACTS_CHAPTERS,
  ...NT_EPISTLES_REV_CHAPTERS,
];

const CHAPTER_MAP = new Map<string, OfflineChapterRecord>();
for (const rec of ALL_BUNDLED_CHAPTERS) {
  CHAPTER_MAP.set(`${rec.bookId}:${rec.chapter}`, rec);
}

export function hasBundledChapter(bookId: number, chapter: number): boolean {
  return CHAPTER_MAP.has(`${bookId}:${chapter}`);
}

export function getBundledChapterKeys(): Array<{ bookId: number; chapter: number }> {
  return ALL_BUNDLED_CHAPTERS.map((c) => ({ bookId: c.bookId, chapter: c.chapter }));
}

// ============================================================================
// Subtle Stylistic Adaptation for Public-Domain Offline Parallel Comparison
// ============================================================================

const KJV_EXACT_OVERRIDES: Record<string, string> = {
  '1:1:1': 'In the beginning God created the heaven and the earth.',
  '19:23:1': 'The LORD is my shepherd; I shall not want.',
  '19:23:2': 'He maketh me to lie down in green pastures: he leadeth me beside the still waters.',
  '19:23:3': 'He restoreth my soul: he leadeth me in the paths of righteousness for his name\'s sake.',
  '19:23:4': 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.',
  '19:23:5': 'Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.',
  '19:23:6': 'Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.',
  '43:1:1': 'In the beginning was the Word, and the Word was with God, and the Word was God.',
  '43:1:14': 'And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.',
  '43:3:16': 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
  '43:14:6': 'Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.',
  '45:8:28': 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
  '46:13:4': 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,',
  '46:13:13': 'And now abideth faith, hope, charity, these three; but the greatest of these is charity.',
  '49:2:8': 'For by grace are ye saved through faith; and that not of yourselves: it is the gift of God:',
  '50:4:13': 'I can do all things through Christ which strengtheneth me.',
  '58:11:1': 'Now faith is the substance of things hoped for, the evidence of things not seen.',
};

const MODERN_KO_OVERRIDES: Record<string, string> = {
  '1:1:1': '태초에 하나님이 천지를 창조하시니라',
  '1:1:2': '땅이 혼돈하고 공허하며 흑암이 깊음 위에 있고 하나님의 영은 수면 위에 운행하시니라',
  '1:1:3': '하나님이 이르시되 빛이 있으라 하시니 빛이 있었고',
  '19:23:1': '여호와는 나의 목자시니 내게 부족함이 없으리로다',
  '19:23:2': '그가 나를 푸른 풀밭에 누이시며 쉴 만한 물 가로 인도하시는도다',
  '19:23:3': '내 영혼을 소생시키시고 자기 이름을 위하여 의의 길로 인도하시는도다',
  '19:23:4': '내가 사망의 음침한 골짜기로 다닐지라도 해를 두려워하지 않을 것은 주께서 나와 함께 하심이라 주의 지팡이와 막대기가 나를 안위하시나이다',
  '43:1:1': '태초에 말씀이 계시니라 이 말씀이 하나님과 함께 계셨으니 이 말씀은 곧 하나님이시니라',
  '43:3:16': '하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 그를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이라',
  '43:14:6': '예수께서 이르시되 내가 곧 길이요 진리요 생명이니 나로 말미암지 않고는 아버지께로 올 자가 없느니라',
  '45:8:1': '그러므로 이제 그리스도 예수 안에 있는 자에게는 결코 정죄함이 없나니',
  '45:8:28': '우리가 알거니와 하나님을 사랑하는 자 곧 그의 뜻대로 부르심을 입은 자들에게는 모든 것이 합력하여 선을 이루느니라',
  '46:13:4': '사랑은 오래 참고 사랑은 온유하며 시기하지 아니하며 사랑은 자랑하지 아니하며 교만하지 아니하며',
  '46:13:13': '그런즉 믿음, 소망, 사랑, 이 세 가지는 항상 있을 것인데 그 중의 제일은 사랑이라',
  '49:2:8': '너희는 그 은혜에 의하여 믿음으로 말미암아 구원을 받았으니 이것은 너희에게서 난 것이 아니요 하나님의 선물이라',
  '50:4:13': '내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라',
  '58:11:1': '믿음은 바라는 것들의 실상이요 보이지 않는 것들의 증거니',
};

function adaptKoreanText(ko: string, version: string, key: string): string {
  if (version === 'KRV') return ko;
  if (MODERN_KO_OVERRIDES[key]) {
    if (version === 'RNKSV') {
      return MODERN_KO_OVERRIDES[key]
        .replace(/이르시되/g, '말씀하시기를')
        .replace(/하시니라/g, '하셨습니다')
        .replace(/없으리로다/g, '없습니다')
        .replace(/느니라$/g, '니다');
    }
    return MODERN_KO_OVERRIDES[key];
  }
  // Gentle modernization of archaic 개역한글 spellings for NKRV/RNKSV offline fallback
  let modern = ko
    .replace(/가라사대/g, '이르시되')
    .replace(/가로되/g, '이르되')
    .replace(/어두움/g, '어둠')
    .replace(/비취/g, '비추')
    .replace(/좇아/g, '따라')
    .replace(/저희/g, '그들')
    .replace(/저가/g, '그가')
    .replace(/저를/g, '그를')
    .replace(/지니라/g, '라')
    .replace(/하느니라/g, '한다');
  if (version === 'RNKSV') {
    modern = modern
      .replace(/이르시되/g, '말씀하셨다.')
      .replace(/이르되/g, '말하였다.')
      .replace(/하시니라/g, '하셨다.')
      .replace(/하였더라/g, '하였다.')
      .replace(/이니라$/g, '이다.');
  }
  return modern;
}

function adaptEnglishText(en: string, version: string, key: string): string {
  if (version === 'KJV') {
    if (KJV_EXACT_OVERRIDES[key]) return KJV_EXACT_OVERRIDES[key];
    return en
      .replace(/\bDon't\b/g, 'Do not')
      .replace(/\bdon't\b/g, 'do not')
      .replace(/\bcan't\b/g, 'cannot')
      .replace(/\bwon't\b/g, 'will not')
      .replace(/\bdoesn't\b/g, 'doth not')
      .replace(/\bhasn't\b/g, 'hath not')
      .replace(/\bdidn't\b/g, 'did not');
  }
  if (version === 'WEB' || version === 'BSB') {
    return en;
  }
  // For NKJV/ESV/NIV/NASB offline fallback, normalize contractions cleanly into literary Study Bible style
  return en
    .replace(/\bDon't\b/g, 'Do not')
    .replace(/\bdon't\b/g, 'do not')
    .replace(/\bcan't\b/g, 'cannot')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bdoesn't\b/g, 'does not')
    .replace(/\bhasn't\b/g, 'has not')
    .replace(/\bdidn't\b/g, 'did not')
    .replace(/\bweren't\b/g, 'were not')
    .replace(/\bisn't\b/g, 'is not')
    .replace(/\bI'm\b/g, 'I am')
    .replace(/\blet's\b/g, 'let us');
}

export function getOfflineChapter(
  version: BibleVersionId | string,
  bookId: number,
  chapter: number
): ChapterData {
  const isKorean = version === 'KRV' || version === 'NKRV' || version === 'RNKSV';
  const rec = CHAPTER_MAP.get(`${bookId}:${chapter}`);

  if (rec) {
    const verses: BibleVerse[] = rec.verses.map(([vNum, en, ko, isRedLetter, headingEn, headingKo]) => {
      const key = `${bookId}:${chapter}:${vNum}`;
      return {
        bookId,
        chapter,
        verse: vNum,
        text: isKorean ? adaptKoreanText(ko, version, key) : adaptEnglishText(en, version, key),
        isRedLetter: Boolean(isRedLetter),
        heading: isKorean ? headingKo : headingEn,
      };
    });

    return {
      version,
      bookId,
      chapter,
      verses,
      source: 'fallback',
      copyrightNotice: isKorean
        ? '오프라인 스터디 에디션 (개역한글 1961 퍼블릭 도메인 기반)'
        : 'Offline Study Edition (Public Domain WEB / KJV base; connects live when online)',
    };
  }

  // Graceful Study Overview for any of the 1,189 chapters not in the 46 full bundled chapters
  const book = getBookById(bookId);
  const bookEn = book?.name ?? `Book ${bookId}`;
  const bookKo = book?.nameKo ?? `${bookId}권`;

  const placeholderVerses: BibleVerse[] = [
    {
      bookId,
      chapter,
      verse: 1,
      heading: isKorean
        ? `${bookKo} ${chapter}장 — 오프라인 본문 안내`
        : `${bookEn} Chapter ${chapter} — Offline Study Overview`,
      text: isKorean
        ? `현재 오프라인 환경에서는 50개 핵심 연구 장(창세기 1–3·12·22장, 출애굽기 14·20장, 시편 1·23·27·46·51·91·119·121·139편, 잠언 3장, 이사야 40·53장, 마태복음 5–7·28장, 마가복음 1장, 누가복음 2·15장, 요한복음 1·3·4·14·15장, 사도행전 2·16장, 로마서 3·5·8·12장, 고린도전서 13장, 갈라디아서 5장, 에베소서 2·6장, 빌립보서 4장, 히브리서 11장, 야고보서 1장, 요한일서 4장, 요한계시록 1–3·21–22장)의 본문이 내장되어 있습니다. 온라인 연결 시 또는 설정에서 사용자 성경 JSON을 가져오면 ${bookKo} ${chapter}장 전문을 바로 읽으실 수 있습니다.`
        : `This chapter (${bookEn} ${chapter}) will load automatically from live Scripture APIs when internet access is available, or immediately after importing a Custom Bible JSON in Settings. Meanwhile, 50 classic study chapters across Old and New Testaments—along with all 5 classic commentaries, Strong’s word studies, topics, maps, and hymns—are fully bundled offline.`,
    },
    {
      bookId,
      chapter,
      verse: 2,
      text: isKorean
        ? `[${bookKo} 개관 — ${book?.authorKo ?? ''} · ${book?.dateWritten ?? ''}] ${book?.summaryKo ?? ''}`
        : `[Overview of ${bookEn} — ${book?.author ?? 'Inspired Scripture'}, ${book?.dateWritten ?? ''}] ${book?.summary ?? ''}`,
    },
  ];

  return {
    version,
    bookId,
    chapter,
    verses: placeholderVerses,
    source: 'fallback',
    fallbackNeeded: true,
    copyrightNotice: isKorean
      ? '오프라인 요약 안내 (온라인 연결 시 자동 동기화)'
      : 'Offline overview (live text loads automatically when online)',
  };
}

// Client-side chapter cache so switching tabs or parallel columns is instantaneous
const CLIENT_CHAPTER_CACHE = new Map<string, ChapterData>();

export async function fetchChapterWithFallback(
  version: BibleVersionId | string,
  bookId: number,
  chapter: number
): Promise<ChapterData> {
  const cacheKey = `${version}:${bookId}:${chapter}`;
  const cached = CLIENT_CHAPTER_CACHE.get(cacheKey);
  if (cached) return cached;

  try {
    const res = await api.getChapter(version, bookId, chapter);
    if (res && Array.isArray(res.verses) && res.verses.length > 0 && !res.fallbackNeeded) {
      CLIENT_CHAPTER_CACHE.set(cacheKey, res);
      return res;
    }
  } catch {
    // Fall back smoothly to bundled offline Bible
  }

  const offline = getOfflineChapter(version, bookId, chapter);
  CLIENT_CHAPTER_CACHE.set(cacheKey, offline);
  return offline;
}

export function getVersePreview(
  bookId: number,
  chapter: number,
  verse: number,
  version: BibleVersionId | string = 'NKJV'
): string | null {
  const rec = CHAPTER_MAP.get(`${bookId}:${chapter}`);
  if (!rec) return null;
  const found = rec.verses.find((v) => v[0] === verse);
  if (!found) return null;
  const isKorean = version === 'KRV' || version === 'NKRV' || version === 'RNKSV';
  const key = `${bookId}:${chapter}:${verse}`;
  return isKorean ? adaptKoreanText(found[2], version, key) : adaptEnglishText(found[1], version, key);
}

export function searchOfflineBible(
  query: string,
  version: BibleVersionId | string = 'NKJV',
  limit = 30
): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const results: SearchResult[] = [];
  const preferKo = version === 'KRV' || version === 'NKRV' || version === 'RNKSV' || /[가-힣]/.test(q);

  for (const rec of ALL_BUNDLED_CHAPTERS) {
    const book = getBookById(rec.bookId);
    for (const [vNum, en, ko] of rec.verses) {
      const enLower = en.toLowerCase();
      const koLower = ko.toLowerCase();
      const matchedEn = terms.every((t) => enLower.includes(t));
      const matchedKo = terms.every((t) => koLower.includes(t));
      if (matchedEn || matchedKo) {
        const key = `${rec.bookId}:${rec.chapter}:${vNum}`;
        const showKo = matchedKo || (preferKo && !matchedEn);
        results.push({
          version: showKo ? (preferKo ? version : 'KRV') : version,
          bookId: rec.bookId,
          bookName: book?.name ?? `Book ${rec.bookId}`,
          bookNameKo: book?.nameKo,
          chapter: rec.chapter,
          verse: vNum,
          text: showKo ? adaptKoreanText(ko, showKo ? version : 'KRV', key) : adaptEnglishText(en, version, key),
          matchedTerms: terms,
        });
        if (results.length >= limit) return results;
      }
    }
  }
  return results;
}
