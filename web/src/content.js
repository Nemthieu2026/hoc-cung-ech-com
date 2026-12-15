// Nội dung học: chữ cái, con vật, 6 chủ đề khác, truyện, câu nói của ếch.
// img: 'noto:<tên>' (Noto Emoji, Apache 2.0) | 'draw:<tên>' (tự vẽ) | mảng nhiều hình ghép.

export const COLORS = {
  red: { vi: 'màu đỏ', hex: '#e53935' },
  blue: { vi: 'màu xanh dương', hex: '#1e88e5' },
  yellow: { vi: 'màu vàng', hex: '#fdd835' },
  green: { vi: 'màu xanh lá', hex: '#43a047' },
  orange: { vi: 'màu cam', hex: '#fb8c00' },
  purple: { vi: 'màu tím', hex: '#8e24aa' },
  pink: { vi: 'màu hồng', hex: '#f06292' },
  white: { vi: 'màu trắng', hex: '#ffffff' },
  black: { vi: 'màu đen', hex: '#212121' },
  brown: { vi: 'màu nâu', hex: '#795548' },
};

export const SHAPES = {
  circle: 'hình tròn', square: 'hình vuông', triangle: 'hình tam giác', rectangle: 'hình chữ nhật',
  star: 'ngôi sao', heart: 'trái tim', oval: 'hình bầu dục', diamond: 'hình thoi',
};

const w = (en, vi, img, extra = {}) => ({ en, vi, img, ...extra });

export const TOPICS = [
  {
    id: 'letters', en: 'ABC', vi: 'Chữ cái ABC', icon: 'letter:A', color: '#f48fb1',
    words: [
      ['A', 'ant', 'con kiến', 'noto:ant'], ['B', 'bear', 'con gấu', 'noto:bear'], ['C', 'cat', 'con mèo', 'noto:cat-face'],
      ['D', 'dog', 'con chó', 'noto:dog-face'], ['E', 'elephant', 'con voi', 'noto:elephant'], ['F', 'frog', 'con ếch', 'noto:frog'],
      ['G', 'giraffe', 'hươu cao cổ', 'noto:giraffe'], ['H', 'horse', 'con ngựa', 'noto:horse-face'], ['I', 'ice cream', 'que kem', 'noto:ice-cream'],
      ['J', 'jellyfish', 'con sứa', 'noto:jellyfish'], ['K', 'kangaroo', 'chuột túi', 'noto:kangaroo'], ['L', 'lion', 'sư tử', 'noto:lion'],
      ['M', 'monkey', 'con khỉ', 'noto:monkey-face'], ['N', 'nest', 'tổ chim', 'noto:nest-with-eggs'], ['O', 'octopus', 'bạch tuộc', 'noto:octopus'],
      ['P', 'penguin', 'chim cánh cụt', 'noto:penguin'], ['Q', 'queen', 'nữ hoàng', 'noto:princess'], ['R', 'rabbit', 'con thỏ', 'noto:rabbit-face'],
      ['S', 'shark', 'cá mập', 'noto:shark'], ['T', 'turtle', 'con rùa', 'noto:turtle'], ['U', 'umbrella', 'cái ô', 'noto:umbrella'],
      ['V', 'violin', 'đàn vi-ô-lông', 'noto:violin'], ['W', 'whale', 'cá voi', 'noto:spouting-whale'], ['X', 'fox', 'con cáo', 'noto:fox'],
      ['Y', 'yo-yo', 'đồ chơi yo-yo', 'noto:yo-yo'], ['Z', 'zebra', 'ngựa vằn', 'noto:zebra'],
    ].map(([L, en, vi, img]) => w(en, vi, img, {
      letter: L, say: `${L}. ${en[0].toUpperCase() + en.slice(1)}.`, q: `Find the letter ${L}.`, qvi: `Tìm chữ ${L}`, qimg: `letter:${L}`,
    })),
  },
  {
    id: 'animals', en: 'Animals', vi: 'Con vật', icon: 'noto:spouting-whale', color: '#90caf9',
    words: [
      w('shark', 'cá mập', 'noto:shark'), w('whale', 'cá voi', 'noto:spouting-whale'), w('frog', 'con ếch', 'noto:frog'),
      w('crab', 'con cua', 'noto:crab'), w('dog', 'con chó', 'noto:dog-face'), w('cat', 'con mèo', 'noto:cat-face'),
      w('elephant', 'con voi', 'noto:elephant'), w('fish', 'con cá', 'noto:tropical-fish'), w('bird', 'con chim', 'noto:bird'),
      w('duck', 'con vịt', 'noto:duck'), w('chicken', 'con gà', 'noto:chicken'), w('cow', 'con bò', 'noto:cow-face'),
      w('pig', 'con lợn', 'noto:pig-face'), w('monkey', 'con khỉ', 'noto:monkey-face'), w('lion', 'sư tử', 'noto:lion'),
      w('tiger', 'con hổ', 'noto:tiger-face'), w('rabbit', 'con thỏ', 'noto:rabbit-face'), w('bear', 'con gấu', 'noto:bear'),
      w('butterfly', 'con bướm', 'noto:butterfly'), w('turtle', 'con rùa', 'noto:turtle'),
    ],
  },
  {
    id: 'fruits', en: 'Fruits', vi: 'Trái cây', icon: 'noto:red-apple', color: '#ff8a80',
    words: [
      w('apple', 'quả táo', 'noto:red-apple'),
      w('pear', 'quả lê', 'noto:pear'),
      w('grapes', 'chùm nho', 'noto:grapes', { plural: true }),
      w('pomelo', 'quả bưởi', 'draw:pomelo'),
      w('lychee', 'quả vải', 'draw:lychee'),
      w('mango', 'quả xoài', 'noto:mango'),
      w('banana', 'quả chuối', 'noto:banana'),
      w('orange', 'quả cam', 'noto:tangerine'),
      w('watermelon', 'quả dưa hấu', 'noto:watermelon'),
      w('strawberry', 'quả dâu tây', 'noto:strawberry'),
      w('pineapple', 'quả dứa', 'noto:pineapple'),
      w('coconut', 'quả dừa', 'noto:coconut'),
      w('papaya', 'quả đu đủ', 'draw:papaya'),
      w('dragon fruit', 'quả thanh long', 'draw:dragonfruit'),
      w('lemon', 'quả chanh', 'noto:lemon'),
    ],
  },
  {
    id: 'colors', en: 'Colors', vi: 'Màu sắc', icon: 'draw:palette', color: '#ffd54f',
    words: Object.entries(COLORS).map(([en, c]) => w(en, c.vi, 'color:' + en, { q: `Which one is ${en}?` })),
  },
  {
    id: 'shapes', en: 'Shapes', vi: 'Hình dạng', icon: 'shape:star:yellow', color: '#81d4fa',
    words: [
      ...Object.entries(SHAPES).map(([en, vi]) => w(en, vi, `shape:${en}:${({ circle: 'red', square: 'blue', triangle: 'green', rectangle: 'orange', star: 'yellow', heart: 'pink', oval: 'purple', diamond: 'blue' })[en]}`)),
      ...[['red', 'circle'], ['blue', 'square'], ['yellow', 'star'], ['green', 'triangle'], ['pink', 'heart'], ['purple', 'oval'], ['orange', 'rectangle'], ['brown', 'diamond']].map(([c, s]) =>
        w(`${c} ${s}`, `${SHAPES[s]} ${COLORS[c].vi}`, `shape:${s}:${c}`, { combo: true })),
    ],
  },
  {
    id: 'people', en: 'Family & Friends', vi: 'Gia đình, bạn bè', icon: 'noto:family-man-woman-girl-boy', color: '#ce93d8',
    words: [
      w('family', 'gia đình', 'noto:family-man-woman-girl-boy', { q: 'Where is the family?' }),
      w('father', 'bố', 'noto:man', { q: 'Where is Father?' }),
      w('mother', 'mẹ', 'noto:woman', { q: 'Where is Mother?' }),
      w('brother', 'anh trai, em trai', 'noto:boy', { q: 'Where is the brother?' }),
      w('sister', 'chị gái, em gái', 'noto:girl', { q: 'Where is the sister?' }),
      w('grandfather', 'ông', 'noto:old-man', { q: 'Where is Grandfather?' }),
      w('grandmother', 'bà', 'noto:old-woman', { q: 'Where is Grandmother?' }),
      w('baby', 'em bé', 'noto:baby', { q: 'Where is the baby?' }),
      w('teacher', 'cô giáo', 'noto:woman-teacher', { q: 'Where is the teacher?' }),
      w('friend', 'bạn', 'noto:people-hugging', { q: 'Where is my friend?' }),
      w('classmate', 'bạn cùng lớp', 'noto:student', { q: 'Where is the classmate?' }),
    ],
  },
  {
    id: 'body', en: 'My Body', vi: 'Cơ thể bé', icon: 'draw:kid', color: '#ffcc80',
    words: [
      w('hair', 'tóc', 'body:hair'), w('head', 'đầu', 'body:head'),
      w('eyes', 'mắt', 'body:eyes', { plural: true }), w('ears', 'tai', 'body:ears', { plural: true }),
      w('nose', 'mũi', 'body:nose'), w('mouth', 'miệng', 'body:mouth'),
      w('shoulders', 'vai', 'body:shoulders', { plural: true }), w('arms', 'cánh tay', 'body:arms', { plural: true }),
      w('hands', 'bàn tay', 'body:hands', { plural: true }), w('tummy', 'bụng', 'body:tummy'),
      w('legs', 'chân', 'body:legs', { plural: true }), w('knees', 'đầu gối', 'body:knees', { plural: true }),
      w('feet', 'bàn chân', 'body:feet', { plural: true }), w('toes', 'ngón chân', 'body:toes', { plural: true }),
    ].map((x) => ({ ...x, q: `Touch the ${x.en}!` })),
  },
  {
    id: 'greetings', en: 'Hello & Thank you', vi: 'Chào hỏi, cảm ơn', icon: 'noto:waving-hand', color: '#a5d6a7',
    words: [
      w('Hello!', 'Xin chào!', 'noto:waving-hand'),
      w('Good morning!', 'Chào buổi sáng!', 'noto:sunrise'),
      w('Good afternoon!', 'Chào buổi chiều!', 'noto:sun-with-face'),
      w('Good night!', 'Chúc ngủ ngon!', 'noto:night-with-stars'),
      w('Goodbye!', 'Tạm biệt!', ['noto:house', 'noto:waving-hand']),
      w('See you later!', 'Hẹn gặp lại!', ['noto:school', 'noto:smiling-face-with-smiling-eyes']),
      w('Thank you!', 'Cảm ơn!', 'noto:folded-hands'),
      w("You're welcome!", 'Không có gì!', 'noto:smiling-face-with-open-hands'),
      w("I'm sorry.", 'Con xin lỗi.', 'noto:person-bowing'),
      w('Please.', 'Làm ơn, vui lòng.', 'noto:heart-hands'),
      w('How are you?', 'Bạn có khỏe không?', ['noto:speech-balloon', 'noto:slightly-smiling-face']),
      w("I'm fine, thank you.", 'Mình khỏe, cảm ơn bạn.', 'noto:grinning-face'),
      w("What's your name?", 'Bạn tên là gì?', ['noto:speech-balloon', 'noto:identification-card']),
      w('My name is Froggy.', 'Tên mình là Ếch Cốm.', 'noto:frog'),
    ].map((x) => ({ ...x, phrase: true, q: `Which one is "${x.en.replace(/[.!]$/, '')}"?`, qSay: `Which one means: ${x.en}` })),
  },
];

// Bài hát mẫu giáo thuộc phạm vi công cộng. Nốt: tên nốt + quãng tám, d = số phách.
// Mỗi dòng: lời (để hiện) + danh sách [âm tiết, nốt, phách].
export const SONGS = [
  {
    id: 'twinkle', en: 'Twinkle, Twinkle, Little Star', vi: 'Ngôi sao lấp lánh', icon: 'noto:glowing-star', bpm: 100,
    note: 'Lời: Jane Taylor (1806). Nhạc dân gian Pháp. Phạm vi công cộng.',
    lines: [
      ['Twin-kle twin-kle lit-tle star', 'C4 C4 G4 G4 A4 A4 G4:2'],
      ['How I won-der what you are', 'F4 F4 E4 E4 D4 D4 C4:2'],
      ['Up a-bove the world so high', 'G4 G4 F4 F4 E4 E4 D4:2'],
      ['Like a dia-mond in the sky', 'G4 G4 F4 F4 E4 E4 D4:2'],
      ['Twin-kle twin-kle lit-tle star', 'C4 C4 G4 G4 A4 A4 G4:2'],
      ['How I won-der what you are', 'F4 F4 E4 E4 D4 D4 C4:2'],
    ],
    vi_lyrics: 'Lấp lánh, lấp lánh ngôi sao nhỏ / Tớ tự hỏi bạn là gì / Ở trên cao giữa bầu trời / Như viên kim cương lung linh',
  },
  {
    id: 'head', en: 'Head, Shoulders, Knees and Toes', vi: 'Đầu, vai, đầu gối, ngón chân', icon: 'draw:kid', bpm: 112,
    note: 'Bài hát thiếu nhi dân gian, giai điệu "London Bridge". Phạm vi công cộng.',
    lines: [
      ['Head, shoul-ders, knees and toes, knees and toes', 'G4:1.5 A4:0.5 G4 ~F4 E4 F4 G4:2 D4 E4 F4:2'],
      ['Head, shoul-ders, knees and toes, knees and toes', 'G4:1.5 A4:0.5 G4 ~F4 E4 F4 G4:2 D4 E4 F4:2'],
      ['And eyes and ears and mouth and nose', 'G4:0.5 G4 A4:0.5 G4 F4 E4 F4 G4:2'],
      ['Head, shoul-ders, knees and toes, knees and toes', 'G4:1.5 A4:0.5 G4 ~F4 E4 F4 G4:2 D4:2 G4 E4 ~C4:2'],
    ],
    vi_lyrics: 'Đầu, vai, đầu gối, ngón chân / Và mắt, và tai, và miệng, và mũi',
  },
  {
    id: 'macdonald', en: 'Old MacDonald Had a Farm', vi: 'Ông MacDonald có nông trại', icon: 'noto:cow', bpm: 116,
    note: 'Bài hát dân gian Mỹ. Phạm vi công cộng.',
    lines: [
      ['Old Mac-Don-ald had a farm', 'G4 G4 G4 D4 E4 E4 D4:2'],
      ['E-I-E-I-O', 'B4 B4 A4 A4 G4:3'],
      ['And on his farm he had a cow', 'D4 G4 G4 G4 D4 E4 E4 D4:2'],
      ['E-I-E-I-O', 'B4 B4 A4 A4 G4:3'],
      ['With a moo moo here and a moo moo there', 'D4:0.5 D4:0.5 G4 G4 G4:2 D4:0.5 D4:0.5 G4 G4 G4:2'],
      ['Here a moo, there a moo, ev-ery-where a moo moo', 'G4:0.5 G4:0.5 G4 G4:0.5 G4:0.5 G4 G4:0.5 G4:0.5 G4:0.5 G4:0.5 G4 G4'],
      ['Old Mac-Don-ald had a farm', 'G4 G4 G4 D4 E4 E4 D4:2'],
      ['E-I-E-I-O', 'B4 B4 A4 A4 G4:3'],
    ],
    vi_lyrics: 'Ông MacDonald có một nông trại / Trong nông trại ông có một chú bò / Bò kêu "ụm bò" chỗ này, "ụm bò" chỗ kia',
  },
  {
    id: 'rowboat', en: 'Row, Row, Row Your Boat', vi: 'Chèo thuyền', icon: 'noto:canoe', bpm: 96,
    note: 'Bài hát thiếu nhi Mỹ (1852). Phạm vi công cộng.',
    lines: [
      ['Row, row, row your boat', 'C4:1.5 C4:1.5 C4 D4:0.5 E4:1.5'],
      ['Gent-ly down the stream', 'E4 D4:0.5 E4 F4:0.5 G4:3'],
      ['Mer-ri-ly, mer-ri-ly, mer-ri-ly, mer-ri-ly', 'C5:0.5 C5:0.5 C5:0.5 G4:0.5 G4:0.5 G4:0.5 E4:0.5 E4:0.5 E4:0.5 C4:0.5 C4:0.5 C4:0.5'],
      ['Life is but a dream', 'G4 F4:0.5 E4 D4:0.5 C4:3'],
    ],
    vi_lyrics: 'Chèo, chèo, chèo thuyền đi / Nhẹ nhàng xuôi dòng suối / Vui vẻ, vui vẻ / Cuộc đời như giấc mơ',
  },
  {
    id: 'sleeping', en: 'Are You Sleeping?', vi: 'Bạn còn ngủ không?', icon: 'noto:bell', bpm: 104,
    note: 'Giai điệu "Frère Jacques" (dân gian Pháp). Phạm vi công cộng.',
    lines: [
      ['Are you sleep-ing? Are you sleep-ing?', 'C4 D4 E4 C4 C4 D4 E4 C4'],
      ['Bro-ther John, Bro-ther John', 'E4 F4 G4:2 E4 F4 G4:2'],
      ['Morn-ing bells are ring-ing, morn-ing bells are ring-ing', 'G4:0.75 A4:0.25 G4:0.5 F4:0.5 E4 C4 G4:0.75 A4:0.25 G4:0.5 F4:0.5 E4 C4'],
      ['Ding, dang, dong. Ding, dang, dong.', 'C4 G3 C4:2 C4 G3 C4:2'],
    ],
    vi_lyrics: 'Bạn còn ngủ không? Anh John ơi / Chuông buổi sáng đang reo / Đinh, đang, đong',
  },
  {
    id: 'lamb', en: 'Mary Had a Little Lamb', vi: 'Mary có chú cừu nhỏ', icon: 'noto:ewe', bpm: 108,
    note: 'Lời: Sarah J. Hale (1830). Phạm vi công cộng.',
    lines: [
      ['Ma-ry had a lit-tle lamb', 'E4:1.5 D4:0.5 C4 D4 E4 E4 E4:2'],
      ['Lit-tle lamb, lit-tle lamb', 'D4 D4 D4:2 E4 G4 G4:2'],
      ['Ma-ry had a lit-tle lamb', 'E4:1.5 D4:0.5 C4 D4 E4 E4 E4'],
      ['Its fleece was white as snow', 'E4 D4 D4 E4 D4 C4:4'],
    ],
    vi_lyrics: 'Mary có một chú cừu nhỏ / Lông cừu trắng như tuyết',
  },
];

// Truyện tự viết cho app. Mỗi trang: câu tiếng Anh, nghĩa tiếng Việt, cảnh vẽ.
export const STORIES = [
  {
    id: 'basket', en: "Froggy's Fruit Basket", vi: 'Giỏ trái cây của Ếch Cốm', cover: 'basket',
    pages: [
      ['This is Froggy.', 'Đây là Ếch Cốm.', { bg: 'garden', frog: 'wave' }],
      ['Froggy has a big basket.', 'Ếch Cốm có một cái giỏ to.', { bg: 'garden', frog: 'stand', items: ['basket'] }],
      ['A red apple. One!', 'Một quả táo đỏ. Một!', { bg: 'garden', frog: 'stand', items: ['basket', 'red-apple'] }],
      ['A yellow banana. Two!', 'Một quả chuối vàng. Hai!', { bg: 'garden', frog: 'stand', items: ['basket', 'red-apple', 'banana'] }],
      ['Purple grapes. Three!', 'Chùm nho tím. Ba!', { bg: 'garden', frog: 'stand', items: ['basket', 'red-apple', 'banana', 'grapes'] }],
      ['Froggy gives the basket to Mother.', 'Ếch Cốm tặng giỏ cho mẹ.', { bg: 'house', frog: 'stand', friend: 'mom', items: ['basket'] }],
      ['"Thank you, Froggy!" "You\'re welcome, Mother!"', '"Cảm ơn Ếch Cốm!" "Không có gì ạ, mẹ ơi!"', { bg: 'house', frog: 'happy', friend: 'mom', items: ['red-heart'] }],
    ],
  },
  {
    id: 'hello', en: 'Hello, Friends!', vi: 'Xin chào các bạn!', cover: 'hello',
    pages: [
      ['Good morning, sun!', 'Chào buổi sáng, ông mặt trời!', { bg: 'morning', frog: 'wave', items: ['sun-with-face'] }],
      ['Froggy goes to school.', 'Ếch Cốm đi học.', { bg: 'road', frog: 'hop', items: ['school'] }],
      ['"Hello, Duck!" "Hello, Froggy!"', '"Chào bạn Vịt!" "Chào Ếch Cốm!"', { bg: 'pond', frog: 'wave', friend: 'duck' }],
      ['"How are you?" "I\'m fine, thank you."', '"Bạn khỏe không?" "Mình khỏe, cảm ơn bạn."', { bg: 'pond', frog: 'happy', friend: 'duck' }],
      ['"Good morning, teacher!"', '"Chúng em chào cô ạ!"', { bg: 'class', frog: 'wave', friend: 'teacher' }],
      ['"Goodbye, friends! See you later!"', '"Tạm biệt các bạn! Hẹn gặp lại!"', { bg: 'road', frog: 'wave', friend: 'duck', items: ['school'] }],
    ],
  },
  {
    id: 'ball', en: 'Where Is My Ball?', vi: 'Quả bóng của tớ đâu rồi?', cover: 'ball',
    pages: [
      ['Froggy has a red ball.', 'Ếch Cốm có một quả bóng đỏ.', { bg: 'room', frog: 'happy', items: ['ball'] }],
      ['Oh no! Where is my ball?', 'Ôi không! Quả bóng của tớ đâu rồi?', { bg: 'room', frog: 'think' }],
      ['Is it in the blue box? No!', 'Nó ở trong hộp xanh à? Không phải!', { bg: 'room', frog: 'think', items: ['bluebox'] }],
      ['Is it under the green bed? No!', 'Nó ở dưới giường xanh lá à? Không phải!', { bg: 'room', frog: 'think', items: ['bed'] }],
      ['Is it behind the yellow star? Yes!', 'Nó ở sau ngôi sao vàng à? Đúng rồi!', { bg: 'room', frog: 'happy', items: ['bigstar', 'ball'] }],
      ['Hooray! Let\'s play!', 'Hoan hô! Mình chơi nào!', { bg: 'garden', frog: 'hop', items: ['ball'] }],
    ],
  },
  {
    id: 'night', en: 'Good Night, Froggy', vi: 'Chúc Ếch Cốm ngủ ngon', cover: 'night',
    pages: [
      ['It is night. The moon is up.', 'Trời tối rồi. Ông trăng đã lên.', { bg: 'night', frog: 'stand', items: ['crescent-moon'] }],
      ['Froggy washes his hands.', 'Ếch Cốm rửa tay.', { bg: 'bath', frog: 'stand', items: ['soap'] }],
      ['Froggy brushes his teeth.', 'Ếch Cốm đánh răng.', { bg: 'bath', frog: 'happy', items: ['toothbrush'] }],
      ['Mother reads a book. Father gives a hug.', 'Mẹ đọc truyện. Bố ôm Ếch Cốm.', { bg: 'bedroom', frog: 'happy', friend: 'mom', items: ['open-book'] }],
      ['Close your eyes, Froggy.', 'Nhắm mắt lại nào, Ếch Cốm.', { bg: 'bedroom', frog: 'sleep', items: ['bed'] }],
      ['Good night, Froggy!', 'Chúc Ếch Cốm ngủ ngon!', { bg: 'night', frog: 'sleep', items: ['crescent-moon', 'star'] }],
    ],
  },
  {
    // truyện tự viết cho app
    id: 'caterpillar', en: 'The Little Caterpillar', vi: 'Chú sâu nhỏ', cover: 3,
    pages: [
      ['Hello! I am a little caterpillar.', 'Xin chào! Tớ là một chú sâu nhỏ.', { bg: 'leafy', frog: 'none', friend: 'cat' }],
      ['I am small and green.', 'Tớ nhỏ xíu và màu xanh lá.', { bg: 'leafy', frog: 'none', friend: 'cat', items: ['herb'] }],
      ['I eat green leaves. Yum, yum!', 'Tớ ăn lá xanh. Ngon quá!', { bg: 'leafy', frog: 'none', friend: 'cat', items: ['herb', 'leaf-fluttering-in-wind'] }],
      ['"Hello, Caterpillar! Let\'s play!" says Froggy.', '"Chào bạn Sâu! Mình chơi nhé!" Ếch Cốm nói.', { bg: 'garden', frog: 'wave', friend: 'cat' }],
      ['"I am so sleepy, Froggy."', '"Tớ buồn ngủ quá, Ếch Cốm ơi."', { bg: 'garden', frog: 'think', friend: 'cat-sleep' }],
      ['The caterpillar makes a cocoon.', 'Chú sâu làm một cái kén.', { bg: 'leafy', frog: 'stand', items: ['cocoon'] }],
      ['Froggy waits and waits.', 'Ếch Cốm đợi mãi, đợi mãi.', { bg: 'leafy', frog: 'sleep', items: ['cocoon'] }],
      ['Look! A beautiful butterfly!', 'Nhìn kìa! Một con bướm thật đẹp!', { bg: 'garden', frog: 'happy', friend: 'bfly', items: ['sparkles'] }],
      ['"It\'s me, Froggy! I can fly!"', '"Là tớ đây, Ếch Cốm! Tớ biết bay rồi!"', { bg: 'garden', frog: 'hop', friend: 'bfly' }],
    ],
  },
  {
    id: 'egg', en: 'From Egg to Frog', vi: 'Từ trứng thành ếch', cover: 5,
    pages: [
      ['Look in the pond. Little eggs!', 'Nhìn xuống ao. Những quả trứng nhỏ!', { bg: 'pond', frog: 'none', items: ['eggs'] }],
      ['Out comes a tadpole! Swim, swim!', 'Một chú nòng nọc chui ra! Bơi, bơi!', { bg: 'pond', frog: 'none', items: ['tadpole'] }],
      ['The tadpole grows two legs.', 'Nòng nọc mọc ra hai cái chân.', { bg: 'pond', frog: 'none', items: ['tadpole2'] }],
      ['Now four legs! The tail is small.', 'Giờ có bốn cái chân! Cái đuôi nhỏ lại.', { bg: 'pond', frog: 'none', items: ['froglet'] }],
      ['Hop! Out of the water!', 'Nhảy! Lên khỏi mặt nước!', { bg: 'pond', frog: 'hop' }],
      ['It is Froggy! Ribbit, ribbit!', 'Đó là Ếch Cốm! Ộp ộp!', { bg: 'pond', frog: 'happy', items: ['sparkles'] }],
    ],
  },
  {
    // kể lại nhẹ nhàng theo truyện cổ Grimm (phạm vi công cộng)
    id: 'prince', en: 'The Frog Prince', vi: 'Hoàng tử ếch', cover: 3,
    pages: [
      ['A princess plays with a golden ball.', 'Một nàng công chúa chơi quả bóng vàng.', { bg: 'castle', frog: 'none', friend: 'princess', items: ['goldball', 'well'] }],
      ['Oh no! The ball falls into the well.', 'Ôi không! Quả bóng rơi xuống giếng.', { bg: 'castle', frog: 'none', friend: 'princess', items: ['well'] }],
      ['A little frog says, "I can help you!"', 'Một chú ếch nhỏ nói: "Tớ giúp bạn nhé!"', { bg: 'castle', frog: 'wave', friend: 'princess', items: ['well'] }],
      ['The frog brings back the golden ball.', 'Chú ếch mang quả bóng vàng trở về.', { bg: 'castle', frog: 'happy', friend: 'princess', items: ['goldball'] }],
      ['"Thank you, Frog! Let\'s be friends."', '"Cảm ơn bạn Ếch! Chúng mình làm bạn nhé."', { bg: 'castle', frog: 'happy', friend: 'princess', items: ['red-heart'] }],
      ['Sparkle, sparkle! What is this?', 'Lấp lánh, lấp lánh! Gì thế này?', { bg: 'castle', frog: 'think', friend: 'princess', items: ['sparkles'] }],
      ['The frog is a prince!', 'Chú ếch là một hoàng tử!', { bg: 'castle', frog: 'none', friend: 'royal', items: ['crown'] }],
      ['The prince and the princess are happy friends.', 'Hoàng tử và công chúa là đôi bạn vui vẻ.', { bg: 'castle', frog: 'none', friend: 'royal', items: ['red-heart'] }],
    ],
  },
  {
    // truyện đếm số tự viết (không phải bài hát cũ về ếch trên khúc gỗ)
    id: 'tenfrogs', en: 'Ten Little Frogs', vi: 'Mười chú ếch con', cover: 7,
    pages: [
      ['Froggy has a party today!', 'Hôm nay Ếch Cốm mở tiệc!', { bg: 'party', frog: 'happy', items: ['birthday-cake'] }],
      ['One little frog comes. Hop!', 'Một chú ếch con đến. Nhảy!', { bg: 'party', frogs: 1 }],
      ['Two little frogs. Hop, hop!', 'Hai chú ếch con. Nhảy, nhảy!', { bg: 'party', frogs: 2 }],
      ['Three little frogs.', 'Ba chú ếch con.', { bg: 'party', frogs: 3 }],
      ['Four little frogs.', 'Bốn chú ếch con.', { bg: 'party', frogs: 4 }],
      ['Five little frogs.', 'Năm chú ếch con.', { bg: 'party', frogs: 5 }],
      ['Six, seven, eight little frogs!', 'Sáu, bảy, tám chú ếch con!', { bg: 'party', frogs: 8 }],
      ['Nine, ten! Ten little frogs!', 'Chín, mười! Mười chú ếch con!', { bg: 'party', frogs: 10 }],
      ['Ten little frogs dance. Hooray!', 'Mười chú ếch con nhảy múa. Hoan hô!', { bg: 'party', frogs: 10, items: ['musical-notes', 'party-popper'] }],
    ],
  },
];

export const PRAISE_EN = ['Great job!', 'Well done!', 'Excellent!', 'You did it!', 'Super!', "Wow! You're so smart!"];
export const PRAISE_VI = ['Giỏi quá!', 'Đúng rồi! Bé giỏi lắm!', 'Hoan hô bé!', 'Tuyệt vời!', 'Bé thông minh quá!'];
export const RETRY_EN = ['Oops! Try again!', 'Not this one. Try again!'];
export const RETRY_VI = ['Chưa đúng rồi, bé thử lại nhé!', 'Bé chọn lại nhé!'];

export const LINES = {
  hi: "Hi! I'm Froggy! Let's learn English!",
  tap: 'Hee hee! That tickles!',
  hop: 'Hop, hop, hop!',
  whatIsThis: 'What is this?',
  sayIt: 'Can you say it?',
  listen: 'Listen and choose.',
  finish: 'Yay! You finished!',
  timeUpEn: "Time's up! Let's go outside and play!",
  bye: 'Goodbye! See you tomorrow!',
};
export const LINES_VI = {
  fiveLeft: 'Còn năm phút nữa là hết giờ học rồi nhé!',
  timeUp: 'Hết giờ học rồi! Bé tắt máy, ra ngoài chơi thôi nào!',
  bye: 'Tạm biệt bé! Hẹn gặp lại bé ngày mai nhé!',
};

// Tất cả câu tiếng Anh cần đọc sẵn (dùng khi tạo giọng đọc)
export function allEnglishTexts() {
  const s = new Set();
  for (const t of TOPICS) for (const x of t.words) {
    s.add(x.en);
    s.add(questionFor(x));
    if (x.qSay) s.add(x.qSay);
    if (x.say) s.add(x.say);
  }
  for (const c of Object.keys(COLORS)) for (const sh of ['circle', 'square', 'triangle', 'star', 'heart']) s.add(`Find the ${c} ${sh}.`);
  for (const st of STORIES) { s.add(st.en); for (const p of st.pages) s.add(p[0]); }
  for (const so of SONGS) { s.add(so.en); for (const l of so.lines) s.add(l[0].replace(/-/g, '')); }
  for (const t of TOPICS) s.add(t.en);
  [...PRAISE_EN, ...RETRY_EN, ...Object.values(LINES)].forEach((x) => s.add(x));
  return [...s];
}

export function questionFor(x) {
  if (x.q) return x.q;
  return `Where ${x.plural ? 'are' : 'is'} the ${x.en}?`;
}
