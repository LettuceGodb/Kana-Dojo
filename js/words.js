/* words.js
 * Una palabra de ejemplo por cada carácter (clave "script|kana", igual que
 * KanaData.ALL_CHARS). Para sonidos que casi no aparecen al inicio de una
 * palabra nativa (p. ej. myu, bya), rare:true y se muestra una nota en vez
 * de una palabra. Expone window.KanaWords.
 */
(function (global) {
  "use strict";

  var W = {};

  function add(script, kana, word, romaji, es, en) {
    W[script + "|" + kana] = { word: word, romaji: romaji, es: es, en: en };
  }
  function rare(script, kana, es, en) {
    W[script + "|" + kana] = { rare: true, es: es, en: en };
  }

  /* ---------- HIRAGANA: básico ---------- */
  add("hira", "あ", "あい", "ai", "amor", "love");
  add("hira", "い", "いぬ", "inu", "perro", "dog");
  add("hira", "う", "うみ", "umi", "mar", "sea");
  add("hira", "え", "えき", "eki", "estación (de tren)", "station");
  add("hira", "お", "おちゃ", "ocha", "té", "tea");

  add("hira", "か", "かさ", "kasa", "paraguas", "umbrella");
  add("hira", "き", "きつね", "kitsune", "zorro", "fox");
  add("hira", "く", "くも", "kumo", "nube", "cloud");
  add("hira", "け", "けむり", "kemuri", "humo", "smoke");
  add("hira", "こ", "こども", "kodomo", "niño, niña", "child");

  add("hira", "さ", "さかな", "sakana", "pez", "fish");
  add("hira", "し", "しお", "shio", "sal", "salt");
  add("hira", "す", "すし", "sushi", "sushi", "sushi");
  add("hira", "せ", "せかい", "sekai", "mundo", "world");
  add("hira", "そ", "そら", "sora", "cielo", "sky");

  add("hira", "た", "たまご", "tamago", "huevo", "egg");
  add("hira", "ち", "ちず", "chizu", "mapa", "map");
  add("hira", "つ", "つき", "tsuki", "luna", "moon");
  add("hira", "て", "てがみ", "tegami", "carta", "letter");
  add("hira", "と", "とり", "tori", "pájaro", "bird");

  add("hira", "な", "なつ", "natsu", "verano", "summer");
  add("hira", "に", "にく", "niku", "carne", "meat");
  add("hira", "ぬ", "ぬの", "nuno", "tela", "cloth");
  add("hira", "ね", "ねこ", "neko", "gato", "cat");
  add("hira", "の", "のみもの", "nomimono", "bebida", "drink");

  add("hira", "は", "はな", "hana", "flor", "flower");
  add("hira", "ひ", "ひと", "hito", "persona", "person");
  add("hira", "ふ", "ふゆ", "fuyu", "invierno", "winter");
  add("hira", "へ", "へや", "heya", "habitación", "room");
  add("hira", "ほ", "ほし", "hoshi", "estrella", "star");

  add("hira", "ま", "まど", "mado", "ventana", "window");
  add("hira", "み", "みず", "mizu", "agua", "water");
  add("hira", "む", "むし", "mushi", "insecto", "insect");
  add("hira", "め", "めがね", "megane", "lentes, gafas", "glasses");
  add("hira", "も", "もり", "mori", "bosque", "forest");

  add("hira", "や", "やま", "yama", "montaña", "mountain");
  add("hira", "ゆ", "ゆき", "yuki", "nieve", "snow");
  add("hira", "よ", "よる", "yoru", "noche", "night");

  add("hira", "ら", "らくだ", "rakuda", "camello", "camel");
  add("hira", "り", "りんご", "ringo", "manzana", "apple");
  add("hira", "る", "るす", "rusu", "estar fuera de casa", "not being home");
  add("hira", "れ", "れきし", "rekishi", "historia", "history");
  add("hira", "ろ", "ろうそく", "rousoku", "vela", "candle");

  add("hira", "わ", "わたし", "watashi", "yo", "I, me");
  W["hira|を"] = { note: true, es: "partícula de objeto directo: 本（ほん）を読（よ）む = “leo un libro”", en: "direct-object particle: 本を読む = “I read a book”" };
  add("hira", "ん", "ほん", "hon", "libro (termina en ん)", "book (ends in n)");

  /* ---------- HIRAGANA: dakuten / handakuten ---------- */
  add("hira", "が", "がっこう", "gakkou", "escuela", "school");
  add("hira", "ぎ", "ぎんこう", "ginkou", "banco", "bank");
  add("hira", "ぐ", "ぐあい", "guai", "estado (de salud)", "condition (health)");
  add("hira", "げ", "げんき", "genki", "energía, salud", "energetic, well");
  add("hira", "ご", "ごはん", "gohan", "arroz, comida", "rice, meal");

  add("hira", "ざ", "ざっし", "zasshi", "revista", "magazine");
  add("hira", "じ", "じかん", "jikan", "tiempo", "time");
  add("hira", "ず", "ずつう", "zutsuu", "dolor de cabeza", "headache");
  add("hira", "ぜ", "ぜんぶ", "zenbu", "todo", "all, everything");
  add("hira", "ぞ", "ぞう", "zou", "elefante", "elephant");

  add("hira", "だ", "だいがく", "daigaku", "universidad", "university");
  rare("hira", "ぢ", "muy poco común; aparece en compuestos como 鼻血（はなぢ）“sangrado nasal”", "rare; appears in compounds like 鼻血 (hanaji) “nosebleed”");
  rare("hira", "づ", "muy poco común; aparece en compuestos como 続く（つづく）“continuar”", "rare; appears in compounds like 続く (tsuzuku) “to continue”");
  add("hira", "で", "でんしゃ", "densha", "tren", "train");
  add("hira", "ど", "どようび", "doyoubi", "sábado", "Saturday");

  add("hira", "ば", "ばしょ", "basho", "lugar", "place");
  add("hira", "び", "びょういん", "byouin", "hospital", "hospital");
  add("hira", "ぶ", "ぶた", "buta", "cerdo", "pig");
  add("hira", "べ", "べんきょう", "benkyou", "estudio", "study");
  add("hira", "ぼ", "ぼうし", "boushi", "sombrero", "hat");

  add("hira", "ぱ", "いっぱい", "ippai", "lleno, mucho", "full, a lot");
  add("hira", "ぴ", "ぴかぴか", "pikapika", "brillante, reluciente", "shiny, sparkling");
  add("hira", "ぷ", "ぷりん", "purin", "flan, pudín", "pudding");
  add("hira", "ぺ", "ぺらぺら", "perapera", "con fluidez (al hablar)", "fluently (speaking)");
  add("hira", "ぽ", "ぽかぽか", "pokapoka", "cálido y agradable", "warm and cozy");

  /* ---------- HIRAGANA: yōon ---------- */
  add("hira", "きゃ", "きゃく", "kyaku", "cliente, invitado", "customer, guest");
  add("hira", "きゅ", "きゅうり", "kyuuri", "pepino", "cucumber");
  add("hira", "きょ", "きょう", "kyou", "hoy", "today");

  add("hira", "しゃ", "しゃしん", "shashin", "foto", "photo");
  add("hira", "しゅ", "しゅみ", "shumi", "afición, hobby", "hobby");
  add("hira", "しょ", "しょくじ", "shokuji", "comida (acto de comer)", "meal");

  add("hira", "ちゃ", "ちゃいろ", "chairo", "marrón, café", "brown");
  add("hira", "ちゅ", "ちゅうもん", "chuumon", "pedido, orden", "order (request)");
  add("hira", "ちょ", "ちょうど", "choudo", "justo, exactamente", "exactly");

  add("hira", "にゃ", "にゃあ", "nyaa", "miau (sonido de gato)", "meow (cat sound)");
  add("hira", "にゅ", "にゅうがく", "nyuugaku", "ingreso a la escuela", "school enrollment");
  add("hira", "にょ", "にょろにょろ", "nyoronyoro", "reptando, serpenteando", "wriggling, slithering");

  add("hira", "ひゃ", "ひゃく", "hyaku", "cien", "hundred");
  add("hira", "ひゅ", "ひゅう", "hyuu", "silbido del viento", "whistling wind sound");
  add("hira", "ひょ", "ひょう", "hyou", "leopardo", "leopard");

  add("hira", "みゃ", "みゃく", "myaku", "pulso (médico)", "pulse (medical)");
  rare("hira", "みゅ", "muy poco común; casi solo aparece en préstamos escritos en katakana", "very rare; mostly appears in loanwords written in katakana");
  add("hira", "みょ", "みょうじ", "myouji", "apellido", "surname");

  add("hira", "りゃ", "りゃく", "ryaku", "abreviación", "abbreviation");
  add("hira", "りゅ", "りゅう", "ryuu", "dragón", "dragon");
  add("hira", "りょ", "りょこう", "ryokou", "viaje", "trip, travel");

  add("hira", "ぎゃ", "ぎゃく", "gyaku", "contrario, inverso", "opposite, reverse");
  add("hira", "ぎゅ", "ぎゅうにゅう", "gyuunyuu", "leche", "milk");
  add("hira", "ぎょ", "ぎょうざ", "gyouza", "empanadillas japonesas", "gyoza dumplings");

  add("hira", "じゃ", "じゃがいも", "jagaimo", "papa, patata", "potato");
  add("hira", "じゅ", "じゅぎょう", "jugyou", "clase (lección)", "class (lesson)");
  add("hira", "じょ", "じょうず", "jouzu", "hábil, diestro", "skillful, good at");

  rare("hira", "びゃ", "muy poco común en palabras nativas", "very rare in native words");
  add("hira", "びゅ", "びゅうびゅう", "byuubyuu", "viento soplando fuerte", "sound of wind blowing hard");
  add("hira", "びょ", "びょうき", "byouki", "enfermedad", "illness, sickness");

  rare("hira", "ぴゃ", "muy poco común en palabras nativas", "very rare in native words");
  add("hira", "ぴゅ", "ぴゅう", "pyuu", "silbido del viento", "whistling wind sound");
  add("hira", "ぴょ", "ぴょんぴょん", "pyonpyon", "saltando (como un conejo)", "hopping (like a rabbit)");

  /* ---------- KATAKANA: básico ---------- */
  add("kata", "ア", "アイス", "aisu", "helado", "ice cream");
  add("kata", "イ", "イメージ", "imeeji", "imagen", "image");
  add("kata", "ウ", "ウイルス", "uirusu", "virus", "virus");
  add("kata", "エ", "エアコン", "eakon", "aire acondicionado", "air conditioner");
  add("kata", "オ", "オレンジ", "orenji", "naranja", "orange");

  add("kata", "カ", "カメラ", "kamera", "cámara", "camera");
  add("kata", "キ", "キッチン", "kicchin", "cocina", "kitchen");
  add("kata", "ク", "クラス", "kurasu", "clase", "class");
  add("kata", "ケ", "ケーキ", "keeki", "pastel", "cake");
  add("kata", "コ", "コーヒー", "koohii", "café", "coffee");

  add("kata", "サ", "サラダ", "sarada", "ensalada", "salad");
  add("kata", "シ", "シール", "shiiru", "calcomanía, sticker", "sticker");
  add("kata", "ス", "スープ", "suupu", "sopa", "soup");
  add("kata", "セ", "セーター", "seetaa", "suéter", "sweater");
  add("kata", "ソ", "ソース", "soosu", "salsa", "sauce");

  add("kata", "タ", "タクシー", "takushii", "taxi", "taxi");
  add("kata", "チ", "チーズ", "chiizu", "queso", "cheese");
  add("kata", "ツ", "ツアー", "tsuaa", "tour", "tour");
  add("kata", "テ", "テレビ", "terebi", "televisión", "television");
  add("kata", "ト", "トマト", "tomato", "tomate", "tomato");

  add("kata", "ナ", "ナイフ", "naifu", "cuchillo", "knife");
  add("kata", "ニ", "ニンジン", "ninjin", "zanahoria", "carrot");
  add("kata", "ヌ", "ヌードル", "nuudoru", "fideos instantáneos", "noodles");
  add("kata", "ネ", "ネクタイ", "nekutai", "corbata", "necktie");
  add("kata", "ノ", "ノート", "nooto", "cuaderno", "notebook");

  add("kata", "ハ", "ハム", "hamu", "jamón", "ham");
  add("kata", "ヒ", "ヒーター", "hiitaa", "calefactor", "heater");
  add("kata", "フ", "フォーク", "fooku", "tenedor", "fork");
  add("kata", "ヘ", "ヘア", "hea", "cabello, pelo", "hair");
  add("kata", "ホ", "ホテル", "hoteru", "hotel", "hotel");

  add("kata", "マ", "マスク", "masuku", "mascarilla", "mask");
  add("kata", "ミ", "ミルク", "miruku", "leche", "milk");
  add("kata", "ム", "ムービー", "muubii", "película", "movie");
  add("kata", "メ", "メニュー", "menyuu", "menú", "menu");
  add("kata", "モ", "モデル", "moderu", "modelo", "model");

  add("kata", "ヤ", "ヤード", "yaado", "yarda (unidad)", "yard (unit)");
  add("kata", "ユ", "ユーモア", "yuumoa", "humor", "humor");
  add("kata", "ヨ", "ヨーグルト", "yooguruto", "yogur", "yogurt");

  add("kata", "ラ", "ラジオ", "rajio", "radio", "radio");
  add("kata", "リ", "リボン", "ribon", "listón, cinta", "ribbon");
  add("kata", "ル", "ルール", "ruuru", "regla", "rule");
  add("kata", "レ", "レモン", "remon", "limón", "lemon");
  add("kata", "ロ", "ロボット", "robotto", "robot", "robot");

  add("kata", "ワ", "ワイン", "wain", "vino", "wine");
  rare("kata", "ヲ", "casi no se usa; aparece solo en textos antiguos", "almost unused; found mainly in old texts");
  add("kata", "ン", "コンビニ", "konbini", "tienda de conveniencia", "convenience store");

  add("kata", "ガ", "ガム", "gamu", "chicle", "gum");
  add("kata", "ギ", "ギター", "gitaa", "guitarra", "guitar");
  add("kata", "グ", "グラス", "gurasu", "vaso, copa", "glass (drinking)");
  add("kata", "ゲ", "ゲーム", "geemu", "juego", "game");
  add("kata", "ゴ", "ゴム", "gomu", "goma, hule", "rubber");

  add("kata", "ザ", "ザリガニ", "zarigani", "cangrejo de río", "crayfish");
  add("kata", "ジ", "ジム", "jimu", "gimnasio", "gym");
  add("kata", "ズ", "ズボン", "zubon", "pantalones", "pants, trousers");
  add("kata", "ゼ", "ゼロ", "zero", "cero", "zero");
  add("kata", "ゾ", "ゾンビ", "zonbi", "zombi", "zombie");

  add("kata", "ダ", "ダンス", "dansu", "baile", "dance");
  rare("kata", "ヂ", "casi no se usa en katakana moderno", "almost never used in modern katakana");
  rare("kata", "ヅ", "casi no se usa en katakana moderno", "almost never used in modern katakana");
  add("kata", "デ", "デザート", "dezaato", "postre", "dessert");
  add("kata", "ド", "ドア", "doa", "puerta", "door");

  add("kata", "バ", "バス", "basu", "autobús", "bus");
  add("kata", "ビ", "ビール", "biiru", "cerveza", "beer");
  add("kata", "ブ", "ブログ", "burogu", "blog", "blog");
  add("kata", "ベ", "ベッド", "beddo", "cama", "bed");
  add("kata", "ボ", "ボール", "booru", "pelota", "ball");

  add("kata", "パ", "パン", "pan", "pan", "bread");
  add("kata", "ピ", "ピアノ", "piano", "piano", "piano");
  add("kata", "プ", "プール", "puuru", "piscina", "pool");
  add("kata", "ペ", "ペン", "pen", "bolígrafo", "pen");
  add("kata", "ポ", "ポケット", "poketto", "bolsillo", "pocket");

  /* ---------- KATAKANA: yōon ---------- */
  add("kata", "キャ", "キャンプ", "kyanpu", "campamento", "camping");
  add("kata", "キュ", "キュート", "kyuuto", "lindo, tierno", "cute");
  add("kata", "キョ", "キョロキョロ", "kyorokyoro", "mirar alrededor con nerviosismo", "looking around restlessly");

  add("kata", "シャ", "シャツ", "shatsu", "camisa", "shirt");
  add("kata", "シュ", "シュート", "shuuto", "tiro (deportes)", "shot (sports)");
  add("kata", "ショ", "ショップ", "shoppu", "tienda", "shop");

  add("kata", "チャ", "チャンス", "chansu", "oportunidad", "chance");
  add("kata", "チュ", "チューリップ", "chuurippu", "tulipán", "tulip");
  add("kata", "チョ", "チョコレート", "chokoreeto", "chocolate", "chocolate");

  add("kata", "ニャ", "ニャンコ", "nyanko", "gatito (coloquial)", "kitty (informal)");
  add("kata", "ニュ", "ニュース", "nyuusu", "noticias", "news");
  add("kata", "ニョ", "ニョッキ", "nyokki", "ñoquis", "gnocchi");

  rare("kata", "ヒャ", "muy poco común en préstamos", "very rare in loanwords");
  add("kata", "ヒュ", "ヒューマン", "hyuuman", "humano (préstamo)", "human (loanword)");
  rare("kata", "ヒョ", "muy poco común en préstamos", "very rare in loanwords");

  add("kata", "ミャ", "ミャンマー", "myanmaa", "Myanmar (país)", "Myanmar (country)");
  add("kata", "ミュ", "ミュージック", "myuujikku", "música", "music");
  rare("kata", "ミョ", "muy poco común en préstamos", "very rare in loanwords");

  rare("kata", "リャ", "muy poco común en préstamos", "very rare in loanwords");
  add("kata", "リュ", "リュック", "ryukku", "mochila", "backpack");
  rare("kata", "リョ", "muy poco común en préstamos", "very rare in loanwords");

  add("kata", "ギャ", "ギャグ", "gyagu", "broma, chiste", "gag, joke");
  add("kata", "ギュ", "ギュウギュウ", "gyuugyuu", "apretado, abarrotado", "packed tight");
  rare("kata", "ギョ", "muy poco común en préstamos", "very rare in loanwords");

  add("kata", "ジャ", "ジャム", "jamu", "mermelada", "jam");
  add("kata", "ジュ", "ジュース", "juusu", "jugo", "juice");
  add("kata", "ジョ", "ジョギング", "jogingu", "trotar", "jogging");

  rare("kata", "ビャ", "muy poco común en préstamos", "very rare in loanwords");
  add("kata", "ビュ", "ビュッフェ", "byuffe", "buffet", "buffet");
  rare("kata", "ビョ", "muy poco común en préstamos", "very rare in loanwords");

  rare("kata", "ピャ", "muy poco común en préstamos", "very rare in loanwords");
  add("kata", "ピュ", "ピュア", "pyua", "puro (préstamo)", "pure (loanword)");
  rare("kata", "ピョ", "muy poco común en préstamos", "very rare in loanwords");

  global.KanaWords = W;
})(window);
