/**
 * Japanese Kana Data
 * @typedef {Object} Kana
 * @property {string} char - The kana character
 * @property {string[]} romaji - Array of valid romaji inputs
 * @property {'hira'|'kata'} type - Hiragana or Katakana
 */

export const KANA_DATA = [
    // Seion (Clear Sounds)
    { char: 'あ', romaji: ['a'], type: 'hira' },
    { char: 'い', romaji: ['i'], type: 'hira' },
    { char: 'う', romaji: ['u'], type: 'hira' },
    { char: 'え', romaji: ['e'], type: 'hira' },
    { char: 'お', romaji: ['o'], type: 'hira' },

    { char: 'か', romaji: ['ka'], type: 'hira' },
    { char: 'き', romaji: ['ki'], type: 'hira' },
    { char: 'く', romaji: ['ku'], type: 'hira' },
    { char: 'け', romaji: ['ke'], type: 'hira' },
    { char: 'こ', romaji: ['ko'], type: 'hira' },

    { char: 'さ', romaji: ['sa'], type: 'hira' },
    { char: 'し', romaji: ['shi', 'si'], type: 'hira' },
    { char: 'す', romaji: ['su'], type: 'hira' },
    { char: 'せ', romaji: ['se'], type: 'hira' },
    { char: 'そ', romaji: ['so'], type: 'hira' },

    { char: 'た', romaji: ['ta'], type: 'hira' },
    { char: 'ち', romaji: ['chi', 'ti'], type: 'hira' },
    { char: 'つ', romaji: ['tsu', 'tu'], type: 'hira' },
    { char: 'て', romaji: ['te'], type: 'hira' },
    { char: 'と', romaji: ['to'], type: 'hira' },

    { char: 'な', romaji: ['na'], type: 'hira' },
    { char: 'に', romaji: ['ni'], type: 'hira' },
    { char: 'ぬ', romaji: ['nu'], type: 'hira' },
    { char: 'ね', romaji: ['ne'], type: 'hira' },
    { char: 'の', romaji: ['no'], type: 'hira' },

    { char: 'は', romaji: ['ha'], type: 'hira' },
    { char: 'ひ', romaji: ['hi'], type: 'hira' },
    { char: 'ふ', romaji: ['fu', 'hu'], type: 'hira' },
    { char: 'へ', romaji: ['he'], type: 'hira' },
    { char: 'ほ', romaji: ['ho'], type: 'hira' },

    { char: 'ま', romaji: ['ma'], type: 'hira' },
    { char: 'み', romaji: ['mi'], type: 'hira' },
    { char: 'む', romaji: ['mu'], type: 'hira' },
    { char: 'め', romaji: ['me'], type: 'hira' },
    { char: 'も', romaji: ['mo'], type: 'hira' },

    { char: 'や', romaji: ['ya'], type: 'hira' },
    { char: 'ゆ', romaji: ['yu'], type: 'hira' },
    { char: 'よ', romaji: ['yo'], type: 'hira' },

    { char: 'ら', romaji: ['ra'], type: 'hira' },
    { char: 'り', romaji: ['ri'], type: 'hira' },
    { char: 'る', romaji: ['ru'], type: 'hira' },
    { char: 'れ', romaji: ['re'], type: 'hira' },
    { char: 'ろ', romaji: ['ro'], type: 'hira' },

    { char: 'わ', romaji: ['wa'], type: 'hira' },
    { char: 'を', romaji: ['wo', 'o'], type: 'hira' },
    { char: 'ん', romaji: ['n', 'nn'], type: 'hira' },
];
