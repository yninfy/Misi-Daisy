const T = (id, t, after, w, b) => ({ id, t, after, w, b });

export const NM = [
  ['Pusat Kawalan', '🛰️', 'Leraian'],
  ['Jambatan Data', '🌉', 'Langkah tertib'],
  ['Menara Komunikasi', '📡', 'Semak pelan'],
  ['Portal Pulang', '🌀', 'Gabungan'],
];

export const STORY = [
  ['worry', 'Hah? Di mana ini? Tadi saya baru menekan butang “Main” pada permainan baharu…'],
  ['surprise', 'Dunia ini penuh glitch! Jambatan hilang, menara senyap dan portal untuk pulang sudah terpadam.'],
  ['think', 'Ada suara misteri berbisik: “Kumpulkan tiga serpihan kod portal…” Saya tidak boleh buat seorang diri.'],
  ['determined', 'Kamu pasukan bantuan saya, bukan? Kita pulihkan satu kawasan demi satu kawasan. Jom!'],
];

const M1 = [
  ['Memeriksa sumber tenaga', 0], ['Menyambungkan kabel kuasa', 0], ['Menguji bekalan kuasa', 0],
  ['Memeriksa antena', 1], ['Menyambungkan pemancar', 1], ['Menguji penghantaran mesej', 1],
  ['Mengumpulkan serpihan kod', 2], ['Memasang serpihan kod pada panel portal', 2], ['Menguji portal', 2],
  ['Mewarna dinding pusat kawalan', 3], ['Memilih lagu latar permainan', 3],
];
export const M1I = [0, 3, 9, 6, 1, 4, 10, 7, 2, 5, 8].map((i) => ({ id: 'a' + i, t: M1[i][0], b: M1[i][1] }));

export const M2 = [
  T('a', 'Memeriksa sambungan kabel jambatan'),
  T('b', 'Menyambungkan kabel yang terputus', ['a'], { a: 'Kabel perlu diperiksa dahulu supaya kita tahu kabel mana yang terputus.' }),
  T('c', 'Menghidupkan bekalan kuasa jambatan', ['b'], { b: 'Bekalan kuasa tidak boleh dihidupkan sebelum kabel disambung kerana arus tidak dapat mengalir.' }),
  T('d', 'Menjalankan ujian kestabilan jambatan', ['c'], { c: 'Ujian kestabilan memerlukan jambatan yang sudah berkuasa.' }),
  T('e', 'Membenarkan Daisy menyeberang selepas ujian berjaya', ['d'], { d: 'Jambatan perlu diuji sebelum Daisy dibenarkan menyeberang. Cuba semak dua langkah terakhir.' }),
];
export const M2_INIT = ['d', 'b', 'e', 'a', 'c'];

export const M3 = [
  T('a', 'Menyambungkan antena kepada pemancar'),
  T('k', 'Menghidupkan bekalan kuasa menara', ['a'], { a: 'Komponen perlu disambungkan dahulu sebelum kuasa dihidupkan, sama seperti kabel jambatan dalam Misi 2.' }),
  T('p', 'Menghidupkan pemancar', ['k'], { k: 'Pemancar memerlukan kuasa; tanpa bekalan kuasa ia tidak boleh dihidupkan.' }),
  T('h', 'Menghantar mesej ujian', ['p'], { p: 'Menghantar mesej sebelum pemancar dihidupkan tidak berjaya kerana tiada alat yang menghantarnya.' }),
  T('s', 'Menyemak penerimaan mesej', ['h'], { h: 'Penerimaan tidak boleh disemak sebelum mesej dihantar.' }),
];
export const M3_INIT = ['k', 'h', 'p', 's', 'a'];
export const M3_OPT = [
  ['Menyambungkan antena kepada pemancar', 'Betul! Antena mesti disambung kepada pemancar supaya isyarat dapat dihantar.', true],
  ['Mengecat menara', 'Mengecat menara tidak membantu menara menghantar mesej.'],
  ['Menukar nama menara', 'Menukar nama tidak mengubah fungsi menara.'],
  ['Memadam semua mesej lama', 'Memadam mesej menghapuskan data, bukan menyambungkan sistem.'],
];

export const M4 = [
  T('c1', 'Mengecas teras tenaga portal', [], {}, 0),
  T('c2', 'Menyambungkan teras tenaga kepada portal', ['c1'], { c1: 'Teras perlu dicas sebelum disambungkan kepada portal.' }, 0),
  T('d1', 'Memilih dunia sebenar sebagai destinasi', [], {}, 1),
  T('d2', 'Memasukkan koordinat rumah Daisy', ['d1'], { d1: 'Koordinat hanya boleh dimasukkan selepas destinasi dipilih.' }, 1),
  T('t1', 'Menjalankan ujian portal', ['c2', 'd2'], {
    c2: 'Portal belum bertenaga, jadi ujian tidak boleh dijalankan.',
    d2: 'Portal belum mempunyai koordinat, jadi ujian tidak bermakna.',
  }, 2),
  T('t2', 'Membenarkan Daisy masuk ke portal', ['t1'], { t1: 'Portal perlu diuji sebelum Daisy masuk. Jika tidak, Daisy mungkin tersesat!' }, 2),
];
export const M4A_ORDER = [3, 0, 5, 2, 1, 4];
export const M4_INIT = ['t2', 'd2', 't1', 'c2', 'c1', 'd1'];

export const RC = [
  { big: 'Memulihkan pusat kawalan portal', k: ['Bekalan kuasa', 'Sistem komunikasi', 'Sistem portal'], ex: 'Tadi kita pecahkan tugasan memulihkan pusat kawalan kepada bekalan kuasa, komunikasi dan portal. Inilah teknik leraian. Kita baru mengelaskan pelan; pelan portal akan dilaksanakan dalam Misi 4.', q: 'Mengapa tugasan kecil lebih mudah diselesaikan daripada tugasan besar?', tree: true, m: 'proud' },
  { big: 'Mengaktifkan jambatan data', k: ['Periksa kabel', 'Sambung kabel', 'Hidupkan kuasa', 'Uji jambatan', 'Daisy menyeberang'], ex: 'Kita menguji jambatan sebelum menyeberang. Langkah yang tertib membantu tugasan dilaksanakan dengan betul.', q: 'Apakah akibatnya jika Daisy menyeberang sebelum jambatan diuji?', m: 'happy' },
  { big: 'Mengaktifkan menara komunikasi', k: ['Sambung antena', 'Hidupkan kuasa', 'Hidupkan pemancar', 'Hantar mesej', 'Semak penerimaan'], ex: 'Pelan yang baik tidak mempunyai tugasan tertinggal dan urutannya logik. Tadi kamu menyemak leraian dan urutan sekali gus.', q: 'Bagaimanakah kamu boleh menyemak sama ada sesuatu pelan sudah lengkap?', m: 'think' },
  { big: 'Menyediakan portal untuk perjalanan pulang', k: ['Menyediakan tenaga portal', 'Menetapkan destinasi', 'Menguji dan menggunakan portal'], ex: 'Kali ini kita gabungkan dua kemahiran: pecahkan tugasan besar dahulu, kemudian susun langkahnya secara tertib.', q: 'Berikan satu tugasan harian yang perlu dileraikan dan disusun langkahnya.', tree: true, m: 'proud' },
];

export const RW = [
  ['🛰️', 'Pusat kawalan pulih!', 'Lampu menyala dan kawasan pusat kawalan kembali berwarna. Serpihan kod pertama diperoleh.'],
  ['🌉', 'Jambatan data terbina!', 'Jambatan digital bersinar dan Daisy menyeberang dengan selamat. Serpihan kod kedua diperoleh.'],
  ['📡', 'Menara berfungsi!', 'Menara menghantar isyarat ke seluruh dunia. Serpihan kod ketiga diperoleh.'],
  ['🌀', 'Portal terbuka!', 'Daisy melangkah masuk ke portal dan pulang ke dunia sebenar. Tahniah, pasukan bantuan!'],
];

export const BADGES = [
  ['🛰️', 'Pemulih Pusat Kawalan', (g) => g.done.includes(1)],
  ['🌉', 'Pembina Jambatan', (g) => g.done.includes(2)],
  ['📡', 'Juruteknik Menara', (g) => g.done.includes(3)],
  ['🧩', 'Pakar Leraian', (g) => g.done.includes(1) && g.done.includes(4)],
  ['🔢', 'Pakar Langkah Tertib', (g) => g.done.includes(2) && g.done.includes(3)],
  ['💡', 'Tanpa Petunjuk', (g) => g.done.length === 4 && !Object.keys(g.hn).length],
  ['🏆', 'Daisy Pulang!', (g) => g.done.includes(4)],
];

export const RATE = {
  faham: ['😄', 'Faham', 'Hebat! Kamu sudah bersedia untuk misi seterusnya.', 'proud'],
  hampir: ['🙂', 'Hampir faham', 'Tidak mengapa! Kamu boleh mengulang misi ini untuk mengukuhkan kefahaman.', 'think'],
  ulang: ['🤔', 'Perlu ulang', 'Tiada masalah. Baca semula taklimat, kemudian cuba misi ini sekali lagi bersama saya.', 'determined'],
};

export const BEZA = {
  q: 'Apakah perbezaan antara meleraikan tugasan dengan menyusun langkah?',
  o: [
    'Leraian ialah menyusun langkah, manakala langkah tertib ialah memecahkan tugasan.',
    'Leraian ialah memecahkan tugasan kepada bahagian kecil, manakala langkah tertib ialah menentukan urutan melaksanakannya.',
    'Kedua-duanya sama sahaja; hanya namanya yang berbeza.',
  ],
  ok: 1,
  yes: 'Tepat! Leraian memecahkan tugasan, manakala langkah tertib menentukan urutan pelaksanaannya.',
  no: 'Belum tepat. Ingat: leraian memecahkan tugasan kepada bahagian, dan langkah tertib menentukan urutannya. Cuba lagi.',
};
