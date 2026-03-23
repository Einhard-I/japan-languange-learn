const toggleBtn = document.getElementById('kana-toggle');
const gridHiragana = document.getElementById('grid-hiragana');
const gridKatakana = document.getElementById('grid-katakana');
const labelHiragana = document.getElementById('label-hiragana');
const labelKatakana = document.getElementById('label-katakana');

// penamaan gif h_a for hiragana k_a for katakana

//  Database 
const hiraganaData = [
    // A - O
    { char: 'あ', romaji: 'a', wordJp: 'あか', wordMeaning: 'Aka - Merah', gif: 'assets/h_a.gif' },
    { char: 'い', romaji: 'i', wordJp: 'いぬ', wordMeaning: 'Inu - Anjing', gif: 'assets/h_i.gif' },
    { char: 'う', romaji: 'u', wordJp: 'うみ', wordMeaning: 'Umi - Laut', gif: 'assets/h_u.gif' },
    { char: 'え', romaji: 'e', wordJp: 'えき', wordMeaning: 'Eki - Stasiun', gif: 'assets/h_e.gif' },
    { char: 'お', romaji: 'o', wordJp: 'おにぎり', wordMeaning: 'Onigiri - Nasi Kepal', gif: 'assets/h_o.gif' },

    // Ka - Ko
    { char: 'か', romaji: 'ka', wordJp: 'かさ', wordMeaning: 'Kasa - Payung', gif: 'assets/h_ka.gif' },
    { char: 'き', romaji: 'ki', wordJp: 'き', wordMeaning: 'Ki - Pohon', gif: 'assets/h_ki.gif' },
    { char: 'く', romaji: 'ku', wordJp: 'くつ', wordMeaning: 'Kutsu - Sepatu', gif: 'assets/h_ku.gif' },
    { char: 'け', romaji: 'ke', wordJp: 'けさ', wordMeaning: 'Kesa - Pagi ini', gif: 'assets/h_ke.gif' },
    { char: 'こ', romaji: 'ko', wordJp: 'こえ', wordMeaning: 'Koe - Suara', gif: 'assets/h_ko.gif' },

    // Sa - So
    { char: 'さ', romaji: 'sa', wordJp: 'さかな', wordMeaning: 'Sakana - Ikan', gif: 'assets/h_sa.gif' },
    { char: 'し', romaji: 'shi', wordJp: 'しお', wordMeaning: 'Shio - Garam', gif: 'assets/h_shi.gif' },
    { char: 'す', romaji: 'su', wordJp: 'すいか', wordMeaning: 'Suika - Semangka', gif: 'assets/h_su.gif' },
    { char: 'せ', romaji: 'se', wordJp: 'せんせい', wordMeaning: 'Sensei - Guru', gif: 'assets/h_se.gif' },
    { char: 'そ', romaji: 'so', wordJp: 'そら', wordMeaning: 'Sora - Langit', gif: 'assets/h_so.gif' },

    // Ta - To
    { char: 'た', romaji: 'ta', wordJp: 'たまご', wordMeaning: 'Tamago - Telur', gif: 'assets/h_ta.gif' },
    { char: 'ち', romaji: 'chi', wordJp: 'ちず', wordMeaning: 'Chizu - Peta', gif: 'assets/h_chi.gif' },
    { char: 'つ', romaji: 'tsu', wordJp: 'つき', wordMeaning: 'Tsuki - Bulan', gif: 'assets/h_tsu.gif' },
    { char: 'て', romaji: 'te', wordJp: 'て', wordMeaning: 'Te - Tangan', gif: 'assets/h_te.gif' },
    { char: 'と', romaji: 'to', wordJp: 'とけい', wordMeaning: 'Tokei - Jam', gif: 'assets/h_to.gif' },

    // Na - No
    { char: 'な', romaji: 'na', wordJp: 'なつ', wordMeaning: 'Natsu - Musim panas', gif: 'assets/h_na.gif' },
    { char: 'に', romaji: 'ni', wordJp: 'にく', wordMeaning: 'Niku - Daging', gif: 'assets/h_ni.gif' },
    { char: 'ぬ', romaji: 'nu', wordJp: 'ぬいぐるみ', wordMeaning: 'Nuigurumi - Boneka', gif: 'assets/h_nu.gif' },
    { char: 'ね', romaji: 'ne', wordJp: 'ねこ', wordMeaning: 'Neko - Kucing', gif: 'assets/h_ne.gif' },
    { char: 'の', romaji: 'no', wordJp: 'のみもの', wordMeaning: 'Nomimono - Minuman', gif: 'assets/h_no.gif' },

    // Ha - Ho
    { char: 'は', romaji: 'ha', wordJp: 'はな', wordMeaning: 'Hana - Bunga', gif: 'assets/h_ha.gif' },
    { char: 'ひ', romaji: 'hi', wordJp: 'ひこうき', wordMeaning: 'Hikouki - Pesawat', gif: 'assets/h_hi.gif' },
    { char: 'ふ', romaji: 'fu', wordJp: 'ふね', wordMeaning: 'Fune - Kapal', gif: 'assets/h_fu.gif' },
    { char: 'へ', romaji: 'he', wordJp: 'へや', wordMeaning: 'Heya - Kamar', gif: 'assets/h_he.gif' },
    { char: 'ほ', romaji: 'ho', wordJp: 'ほし', wordMeaning: 'Hoshi - Bintang', gif: 'assets/h_ho.gif' },

    // Ma - Mo
    { char: 'ま', romaji: 'ma', wordJp: 'まど', wordMeaning: 'Mado - Jendela', gif: 'assets/h_ma.gif' },
    { char: 'み', romaji: 'mi', wordJp: 'みず', wordMeaning: 'Mizu - Air', gif: 'assets/h_mi.gif' },
    { char: 'む', romaji: 'mu', wordJp: 'むし', wordMeaning: 'Mushi - Serangga', gif: 'assets/h_mu.gif' },
    { char: 'め', romaji: 'me', wordJp: 'め', wordMeaning: 'Me - Mata', gif: 'assets/h_me.gif' },
    { char: 'も', romaji: 'mo', wordJp: 'もも', wordMeaning: 'Momo - Persik', gif: 'assets/h_mo.gif' },

    // Ya - Yo
    { char: 'や', romaji: 'ya', wordJp: 'やま', wordMeaning: 'Yama - Gunung', gif: 'assets/h_ya.gif' },
    { char: 'ゆ', romaji: 'yu', wordJp: 'ゆき', wordMeaning: 'Yuki - Salju', gif: 'assets/h_yu.gif' },
    { char: 'よ', romaji: 'yo', wordJp: 'よる', wordMeaning: 'Yoru - Malam', gif: 'assets/h_yo.gif' },

    // Ra - Ro
    { char: 'ら', romaji: 'ra', wordJp: 'らいしゅう', wordMeaning: 'Raishuu - Minggu depan', gif: 'assets/h_ra.gif' },
    { char: 'り', romaji: 'ri', wordJp: 'りんご', wordMeaning: 'Ringo - Apel', gif: 'assets/h_ri.gif' },
    { char: 'る', romaji: 'ru', wordJp: 'るす', wordMeaning: 'Rusu - Tidak ada di rumah', gif: 'assets/h_ru.gif' },
    { char: 'れ', romaji: 're', wordJp: 'れきし', wordMeaning: 'Rekishi - Sejarah', gif: 'assets/h_re.gif' },
    { char: 'ろ', romaji: 'ro', wordJp: 'ろうそく', wordMeaning: 'Rousoku - Lilin', gif: 'assets/h_ro.gif' },

    // Wa, Wo, N
    { char: 'わ', romaji: 'wa', wordJp: 'わに', wordMeaning: 'Wani - Buaya', gif: 'assets/h_wa.gif' },
    { char: 'を', romaji: 'wo', wordJp: 'を', wordMeaning: 'Wo - (Partikel Objek)', gif: 'assets/h_wo.gif' },
    { char: 'ん', romaji: 'n', wordJp: 'ほん', wordMeaning: 'Hon - Buku', gif: 'assets/h_n.gif' }
];

const katakanaData = [
    // A - O
    { char: 'ア', romaji: 'a', wordJp: 'アジア', wordMeaning: 'Ajia - Asia', gif: 'assets/k_a.gif' },
    { char: 'イ', romaji: 'i', wordJp: 'インド', wordMeaning: 'Indo - India', gif: 'assets/k_i.gif' },
    { char: 'ウ', romaji: 'u', wordJp: 'ウール', wordMeaning: 'Uuru - Wol', gif: 'assets/k_u.gif' },
    { char: 'エ', romaji: 'e', wordJp: 'エアコン', wordMeaning: 'Eakon - AC', gif: 'assets/k_e.gif' },
    { char: 'オ', romaji: 'o', wordJp: 'オレンジ', wordMeaning: 'Orenji - Jeruk', gif: 'assets/k_o.gif' },

    // Ka - Ko
    { char: 'カ', romaji: 'ka', wordJp: 'カメラ', wordMeaning: 'Kamera - Kamera', gif: 'assets/k_ka.gif' },
    { char: 'キ', romaji: 'ki', wordJp: 'キロ', wordMeaning: 'Kiro - Kilo', gif: 'assets/k_ki.gif' },
    { char: 'ク', romaji: 'ku', wordJp: 'クラス', wordMeaning: 'Kurasu - Kelas', gif: 'assets/k_ku.gif' },
    { char: 'ケ', romaji: 'ke', wordJp: 'ケーキ', wordMeaning: 'Keeki - Kue', gif: 'assets/k_ke.gif' },
    { char: 'コ', romaji: 'ko', wordJp: 'コーヒー', wordMeaning: 'Koohii - Kopi', gif: 'assets/k_ko.gif' },

    // Sa - So
    { char: 'サ', romaji: 'sa', wordJp: 'サラダ', wordMeaning: 'Sarada - Salad', gif: 'assets/k_sa.gif' },
    { char: 'シ', romaji: 'shi', wordJp: 'シャツ', wordMeaning: 'Shatsu - Kemeja', gif: 'assets/k_shi.gif' },
    { char: 'ス', romaji: 'su', wordJp: 'スポーツ', wordMeaning: 'Supootsu - Olahraga', gif: 'assets/k_su.gif' },
    { char: 'セ', romaji: 'se', wordJp: 'セーター', wordMeaning: 'Seetaa - Sweter', gif: 'assets/k_se.gif' },
    { char: 'ソ', romaji: 'so', wordJp: 'ソース', wordMeaning: 'Soosu - Saus', gif: 'assets/k_so.gif' },

    // Ta - To
    { char: 'タ', romaji: 'ta', wordJp: 'タクシー', wordMeaning: 'Takushii - Taksi', gif: 'assets/k_ta.gif' },
    { char: 'チ', romaji: 'chi', wordJp: 'チーズ', wordMeaning: 'Chiizu - Keju', gif: 'assets/k_chi.gif' },
    { char: 'ツ', romaji: 'tsu', wordJp: 'ツアー', wordMeaning: 'Tsuaa - Tur', gif: 'assets/k_tsu.gif' },
    { char: 'テ', romaji: 'te', wordJp: 'テレビ', wordMeaning: 'Terebi - TV', gif: 'assets/k_te.gif' },
    { char: 'ト', romaji: 'to', wordJp: 'トイレ', wordMeaning: 'Toire - Toilet', gif: 'assets/k_to.gif' },

    // Na - No
    { char: 'ナ', romaji: 'na', wordJp: 'ナイフ', wordMeaning: 'Naifu - Pisau', gif: 'assets/k_na.gif' },
    { char: 'ニ', romaji: 'ni', wordJp: 'ニュース', wordMeaning: 'Nyuusu - Berita', gif: 'assets/k_ni.gif' },
    { char: 'ヌ', romaji: 'nu', wordJp: 'ヌードル', wordMeaning: 'Nuudoru - Mi', gif: 'assets/k_nu.gif' },
    { char: 'ネ', romaji: 'ne', wordJp: 'ネクタイ', wordMeaning: 'Nekutai - Dasi', gif: 'assets/k_ne.gif' },
    { char: 'ノ', romaji: 'no', wordJp: 'ノート', wordMeaning: 'Nooto - Buku catatan', gif: 'assets/k_no.gif' },

    // Ha - Ho
    { char: 'ハ', romaji: 'ha', wordJp: 'ハンバーグ', wordMeaning: 'Hanbaagu - Hamburger', gif: 'assets/k_ha.gif' },
    { char: 'ヒ', romaji: 'hi', wordJp: 'ヒーター', wordMeaning: 'Hiitaa - Pemanas', gif: 'assets/k_hi.gif' },
    { char: 'フ', romaji: 'fu', wordJp: 'フォーク', wordMeaning: 'Fooku - Garpu', gif: 'assets/k_fu.gif' },
    { char: 'ヘ', romaji: 'he', wordJp: 'ヘリコプター', wordMeaning: 'Herikoputaa - Helikopter', gif: 'assets/k_he.gif' },
    { char: 'ホ', romaji: 'ho', wordJp: 'ホテル', wordMeaning: 'Hoteru - Hotel', gif: 'assets/k_ho.gif' },

    // Ma - Mo
    { char: 'マ', romaji: 'ma', wordJp: 'マッチ', wordMeaning: 'Matchi - Korek api', gif: 'assets/k_ma.gif' },
    { char: 'ミ', romaji: 'mi', wordJp: 'ミルク', wordMeaning: 'Miruku - Susu', gif: 'assets/k_mi.gif' },
    { char: 'ム', romaji: 'mu', wordJp: 'ムスリム', wordMeaning: 'Musurimu - Muslim', gif: 'assets/k_mu.gif' },
    { char: 'メ', romaji: 'me', wordJp: 'メートル', wordMeaning: 'Meetoru - Meter', gif: 'assets/k_me.gif' },
    { char: 'モ', romaji: 'mo', wordJp: 'モーター', wordMeaning: 'Mootaa - Motor', gif: 'assets/k_mo.gif' },

    // Ya - Yo
    { char: 'ヤ', romaji: 'ya', wordJp: 'ヤンキー', wordMeaning: 'Yankii - Berandalan', gif: 'assets/k_ya.gif' },
    { char: 'ユ', romaji: 'yu', wordJp: 'ユーロ', wordMeaning: 'Yuuro - Euro', gif: 'assets/k_yu.gif' },
    { char: 'ヨ', romaji: 'yo', wordJp: 'ヨーロッパ', wordMeaning: 'Yooroppa - Eropa', gif: 'assets/k_yo.gif' },

    // Ra - Ro
    { char: 'ラ', romaji: 'ra', wordJp: 'ラジオ', wordMeaning: 'Rajio - Radio', gif: 'assets/k_ra.gif' },
    { char: 'リ', romaji: 'ri', wordJp: 'リボン', wordMeaning: 'Ribon - Pita', gif: 'assets/k_ri.gif' },
    { char: 'ル', romaji: 'ru', wordJp: 'ルール', wordMeaning: 'Ruuru - Aturan', gif: 'assets/k_ru.gif' },
    { char: 'レ', romaji: 're', wordJp: 'レストラン', wordMeaning: 'Resutoran - Restoran', gif: 'assets/k_re.gif' },
    { char: 'ロ', romaji: 'ro', wordJp: 'ロボット', wordMeaning: 'Robotto - Robot', gif: 'assets/k_ro.gif' },

    // Wa, Wo, N
    { char: 'ワ', romaji: 'wa', wordJp: 'ワイン', wordMeaning: 'Wain - Anggur (Minuman)', gif: 'assets/k_wa.gif' },
    { char: 'ヲ', romaji: 'wo', wordJp: 'ヲ', wordMeaning: 'Wo - (Jarang digunakan)', gif: 'assets/k_wo.gif' },
    { char: 'ン', romaji: 'n', wordJp: 'パン', wordMeaning: 'Pan - Roti', gif: 'assets/k_n.gif' }
];




// vocab data
const vocabData = [
    { romaji: 'inu', meaning: 'Anjing' },
    { romaji: 'neko', meaning: 'Kucing' },
    { romaji: 'taberu', meaning: 'Makan' },
    { romaji: 'nomu', meaning: 'Minum' },
    { romaji: 'mizu', meaning: 'Air' },
    { romaji: 'hon', meaning: 'Buku' },
    { romaji: 'gakkou', meaning: 'Sekolah' },
    { romaji: 'sensei', meaning: 'Guru' },
    { romaji: 'gakusei', meaning: 'Siswa' },
    { romaji: 'kyou', meaning: 'Hari ini' }
];