/* kana-data.js
 * Estructura base de hiragana y katakana: filas (columnas de estudio),
 * glifos por script y la lista plana de todos los caracteres.
 * Expone window.KanaData.
 */
(function (global) {
  "use strict";

  var ROWS = [
    { id: "vowels", group: "basico", label: "Vocales", romaji: ["a", "i", "u", "e", "o"] },
    { id: "ka", group: "basico", label: "Ka", romaji: ["ka", "ki", "ku", "ke", "ko"] },
    { id: "sa", group: "basico", label: "Sa", romaji: ["sa", "shi", "su", "se", "so"] },
    { id: "ta", group: "basico", label: "Ta", romaji: ["ta", "chi", "tsu", "te", "to"] },
    { id: "na", group: "basico", label: "Na", romaji: ["na", "ni", "nu", "ne", "no"] },
    { id: "ha", group: "basico", label: "Ha", romaji: ["ha", "hi", "fu", "he", "ho"] },
    { id: "ma", group: "basico", label: "Ma", romaji: ["ma", "mi", "mu", "me", "mo"] },
    { id: "ya", group: "basico", label: "Ya", romaji: ["ya", "yu", "yo"] },
    { id: "ra", group: "basico", label: "Ra", romaji: ["ra", "ri", "ru", "re", "ro"] },
    { id: "wa", group: "basico", label: "Wa · Wo · N", romaji: ["wa", "wo", "n"] },
    { id: "ga", group: "sonoro", label: "Ga", romaji: ["ga", "gi", "gu", "ge", "go"] },
    { id: "za", group: "sonoro", label: "Za", romaji: ["za", "ji", "zu", "ze", "zo"] },
    { id: "da", group: "sonoro", label: "Da", romaji: ["da", "ji", "zu", "de", "do"] },
    { id: "ba", group: "sonoro", label: "Ba", romaji: ["ba", "bi", "bu", "be", "bo"] },
    { id: "pa", group: "sonoro", label: "Pa", romaji: ["pa", "pi", "pu", "pe", "po"] },
    { id: "yoon_k", group: "combinado", label: "Kya", romaji: ["kya", "kyu", "kyo"] },
    { id: "yoon_s", group: "combinado", label: "Sha", romaji: ["sha", "shu", "sho"] },
    { id: "yoon_t", group: "combinado", label: "Cha", romaji: ["cha", "chu", "cho"] },
    { id: "yoon_n", group: "combinado", label: "Nya", romaji: ["nya", "nyu", "nyo"] },
    { id: "yoon_h", group: "combinado", label: "Hya", romaji: ["hya", "hyu", "hyo"] },
    { id: "yoon_m", group: "combinado", label: "Mya", romaji: ["mya", "myu", "myo"] },
    { id: "yoon_r", group: "combinado", label: "Rya", romaji: ["rya", "ryu", "ryo"] },
    { id: "yoon_g", group: "combinado", label: "Gya", romaji: ["gya", "gyu", "gyo"] },
    { id: "yoon_j", group: "combinado", label: "Ja", romaji: ["ja", "ju", "jo"] },
    { id: "yoon_b", group: "combinado", label: "Bya", romaji: ["bya", "byu", "byo"] },
    { id: "yoon_p", group: "combinado", label: "Pya", romaji: ["pya", "pyu", "pyo"] }
  ];

  var HIRA = {
    vowels: ["あ", "い", "う", "え", "お"], ka: ["か", "き", "く", "け", "こ"], sa: ["さ", "し", "す", "せ", "そ"],
    ta: ["た", "ち", "つ", "て", "と"], na: ["な", "に", "ぬ", "ね", "の"], ha: ["は", "ひ", "ふ", "へ", "ほ"],
    ma: ["ま", "み", "む", "め", "も"], ya: ["や", "ゆ", "よ"], ra: ["ら", "り", "る", "れ", "ろ"], wa: ["わ", "を", "ん"],
    ga: ["が", "ぎ", "ぐ", "げ", "ご"], za: ["ざ", "じ", "ず", "ぜ", "ぞ"], da: ["だ", "ぢ", "づ", "で", "ど"],
    ba: ["ば", "び", "ぶ", "べ", "ぼ"], pa: ["ぱ", "ぴ", "ぷ", "ぺ", "ぽ"],
    yoon_k: ["きゃ", "きゅ", "きょ"], yoon_s: ["しゃ", "しゅ", "しょ"], yoon_t: ["ちゃ", "ちゅ", "ちょ"],
    yoon_n: ["にゃ", "にゅ", "にょ"], yoon_h: ["ひゃ", "ひゅ", "ひょ"], yoon_m: ["みゃ", "みゅ", "みょ"],
    yoon_r: ["りゃ", "りゅ", "りょ"], yoon_g: ["ぎゃ", "ぎゅ", "ぎょ"], yoon_j: ["じゃ", "じゅ", "じょ"],
    yoon_b: ["びゃ", "びゅ", "びょ"], yoon_p: ["ぴゃ", "ぴゅ", "ぴょ"]
  };
  var KATA = {
    vowels: ["ア", "イ", "ウ", "エ", "オ"], ka: ["カ", "キ", "ク", "ケ", "コ"], sa: ["サ", "シ", "ス", "セ", "ソ"],
    ta: ["タ", "チ", "ツ", "テ", "ト"], na: ["ナ", "ニ", "ヌ", "ネ", "ノ"], ha: ["ハ", "ヒ", "フ", "ヘ", "ホ"],
    ma: ["マ", "ミ", "ム", "メ", "モ"], ya: ["ヤ", "ユ", "ヨ"], ra: ["ラ", "リ", "ル", "レ", "ロ"], wa: ["ワ", "ヲ", "ン"],
    ga: ["ガ", "ギ", "グ", "ゲ", "ゴ"], za: ["ザ", "ジ", "ズ", "ゼ", "ゾ"], da: ["ダ", "ヂ", "ヅ", "デ", "ド"],
    ba: ["バ", "ビ", "ブ", "ベ", "ボ"], pa: ["パ", "ピ", "プ", "ペ", "ポ"],
    yoon_k: ["キャ", "キュ", "キョ"], yoon_s: ["シャ", "シュ", "ショ"], yoon_t: ["チャ", "チュ", "チョ"],
    yoon_n: ["ニャ", "ニュ", "ニョ"], yoon_h: ["ヒャ", "ヒュ", "ヒョ"], yoon_m: ["ミャ", "ミュ", "ミョ"],
    yoon_r: ["リャ", "リュ", "リョ"], yoon_g: ["ギャ", "ギュ", "ギョ"], yoon_j: ["ジャ", "ジュ", "ジョ"],
    yoon_b: ["ビャ", "ビュ", "ビョ"], yoon_p: ["ピャ", "ピュ", "ピョ"]
  };

  var GLYPHS = { hira: HIRA, kata: KATA };
  var SCRIPT_LABEL = { hira: "Hiragana", kata: "Katakana" };

  var ALL_CHARS = [];
  ["hira", "kata"].forEach(function (script) {
    ROWS.forEach(function (row) {
      GLYPHS[script][row.id].forEach(function (kana, i) {
        ALL_CHARS.push({
          script: script, rowId: row.id, group: row.group,
          kana: kana, romaji: row.romaji[i], key: script + "|" + kana
        });
      });
    });
  });

  global.KanaData = { ROWS: ROWS, GLYPHS: GLYPHS, SCRIPT_LABEL: SCRIPT_LABEL, ALL_CHARS: ALL_CHARS };
})(window);
