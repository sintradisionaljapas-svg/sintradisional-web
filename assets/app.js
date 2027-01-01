/**
 * ============================================================================
 * Website Resmi Sin Tradisional (sintradisional.com) - Katalog End-User,
 * Pembanding Harga Toko vs Aplikasi Online, Stok Live POS, Info Snack Box PO
 * & Widget Live Chat AI Hybrid + Human Takeover Kasir Toko (v3.2.0)
 * ============================================================================
 */

const GAS_CHAT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyxq3kx26VBWjXmBlTT_THisRs8AwNS3rAI66L63bDxQOrEVfmOVxRatjGko7l9HN8k/exec';

const POS_PUBLIC_STOK_URL =
  GAS_CHAT_WEBHOOK_URL + '?action=public_stok';
const POS_STOK_CACHE_KEY = 'sintra_pos_stok_cache_v1';
const POS_STOK_CACHE_TTL_MS = 90000;

const WA_KASIR_PHONE = '62895330012673';
const WA_MANAGER_PHONE = '62895412228351';

const UTM_SOURCE_STORAGE_KEY = 'sintra_utm_source';
const UTM_CONTENT_STORAGE_KEY = 'sintra_utm_content';
const UTM_SOURCE_LABELS = {
  ojol: 'Kartu Sisipan Ojol',
  flyer: 'Flyer Sisipan A6',
  toko: 'Stiker Kemasan Toko',
  gbp: 'Profil Google Maps'
};

function captureUtmSource() {
  try {
    const search = (window.location && window.location.search) || '';
    let utm = '';
    let content = '';
    if (typeof URLSearchParams !== 'undefined') {
      const sp = new URLSearchParams(search);
      utm = (sp.get('utm_source') || '').trim().toLowerCase();
      content = (sp.get('utm_content') || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    } else {
      const m = search.match(/[?&]utm_source=([^&]+)/i);
      utm = m ? decodeURIComponent(m[1]).trim().toLowerCase() : '';
      const mc = search.match(/[?&]utm_content=([^&]+)/i);
      content = mc ? decodeURIComponent(mc[1]).trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') : '';
    }
    if (utm && UTM_SOURCE_LABELS[utm]) {
      sessionStorage.setItem(UTM_SOURCE_STORAGE_KEY, utm);
      if (content) {
        sessionStorage.setItem(UTM_CONTENT_STORAGE_KEY, content);
      }
    }
  } catch (e) {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

function getUtmSourceLabel() {
  try {
    const saved = (sessionStorage.getItem(UTM_SOURCE_STORAGE_KEY) || '').trim().toLowerCase();
    const base = UTM_SOURCE_LABELS[saved] || '';
    if (!base) return '';
    const variant = (sessionStorage.getItem(UTM_CONTENT_STORAGE_KEY) || '').trim();
    return variant ? (base + ' [' + variant + ']') : base;
  } catch (e) {
    return '';
  }
}

function appendUtmSourceNote(message) {
  const label = getUtmSourceLabel();
  if (!label) return message;
  return message + '\n\nSumber Katalog: ' + label;
}

function decorateWaLinksWithUtm() {
  const utmLabel = getUtmSourceLabel();
  if (!utmLabel) return;
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (link) {
    try {
      const url = new URL(link.href);
      const baseText = url.searchParams.get('text') || 'Halo Sin Tradisional (Jl. Situ No. 41),';
      if (baseText.indexOf('Sumber Katalog:') === -1) {
        url.searchParams.set('text', baseText + '\n\nSumber Katalog: ' + utmLabel);
        link.href = url.toString();
      }
    } catch (e) {}
  });
}

// Katalog visual harian & paket acara dari 4 folder aktif (regular, kue kue, Spesial, paket)
const PRODUCTS = [
  // ==================== PAKET BUNDLING EKSKLUSIF JANUARI (HANYA WEB, WA & TOKO) ====================
  {
    id: 'paket-jan-keluarga',
    sku: null,
    isBundleReady: true,
    badgeLabel: '🔥 Paket Hemat Januari',
    name: 'Paket Teh Pagi Keluarga (12 Kue)',
    category: 'paket',
    posCat: 'Regular',
    unit: '12 Kue Basah Pilihan',
    hargaToko: 55000,
    hargaOnline: 78000,
    img: 'assets/img/kombinasi-kue-basah-bandung-sin-tradisional-09.webp',
    alt: 'Paket Teh Pagi Keluarga 12 Kue Basah Sin Tradisional Bandung Tanpa Pengawet',
    desc: 'Eksklusif Web, WA & Toko (tidak dijual di aplikasi Ojol): 12 pcs kue basah segar pilihan (kombinasi Bugis, Nagasari, Talam Pandan, Talam Ubi, Talam Ebi & Lupis/Putu Mayang — bebas tulis request di catatan). Langsung hemat Rp 23.000 vs harga aplikasi!',
    featured: true
  },
  {
    id: 'paket-jan-tamu',
    sku: null,
    isBundleReady: true,
    badgeLabel: '🎁 Paket Subsidi Ongkir',
    name: 'Paket Tamu & Kantor Hemat (18 Item)',
    category: 'paket',
    posCat: 'Regular',
    unit: '16 Kue Basah + 2 Risoles',
    hargaToko: 92000,
    hargaOnline: 137000,
    img: 'assets/img/paket/foto-produk-tray-kue-basah-bandung-sin-tradisional-261113-01.webp',
    alt: 'Paket Tamu dan Kantor 18 Kue Basah Sin Tradisional Bandung',
    desc: 'Eksklusif Web, WA & Toko: 16 pcs kue basah favorit + 2 porsi Risoles Ragout gurih. Hemat Rp 45.000 vs aplikasi online dan langsung berhak Subsidi Ongkir Rp 10.000 (atau tambah Rp 8.000 lagi langsung Subsidi Ongkir Rp 15.000 + Gratis 1 Kue!).',
    featured: true
  },

  // ==================== KATEGORI REGULAR ====================
  {
    id: 'bugis',
    sku: 'INT-KB-BGS-B1K',
    name: 'Kue Bugis',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-bugis-kue-basah-bandung-sin-tradisional-261119-01.webp',
    alt: 'Kue Bugis bungkus daun pisang tanpa pengawet Sin Tradisional Bandung',
    desc: 'Kue ketan hitam/hijau kenyal dengan isian unti kelapa gula aren asli, dibungkus daun pisang segar.',
    featured: true
  },
  {
    id: 'nagasari',
    sku: 'INT-KB-NAG-B1K',
    name: 'Nagasari',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-nagasari-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue pisang lembut berbalut tepung beras santan wangi pandan dan daun pisang kukus.'
  },
  {
    id: 'bubur-lolos',
    sku: 'INT-KB-BBL-B1K',
    name: 'Bubur Lolos',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-bubur-lolos-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Bubur sumsum gurih berpadu kinca gula merah legit, lembut dibungkus daun pisang.'
  },
  {
    id: 'talam-pandan',
    sku: 'INT-KB-TLP-B1K',
    name: 'Talam Pandan',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-talam-pandan-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue kukus 2 lapis berbahan tepung beras, tepung sagu, santan kental segar, dan sari daun pandan suji asli. Lapisan bawahnya manis wangi pandan, lapisan atasnya santan putih gurih lembut.'
  },
  {
    id: 'talam-ubi',
    sku: 'INT-KB-TLU-B1K',
    name: 'Talam Ubi',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-talam-ubi-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue talam kukus dari ubi kuning kukus halus, tepung sagu, gula merah/pasir, dan lapisan atas santan kental gurih. Teksturnya lembut legit dan 100% tanpa pengawet.'
  },
  {
    id: 'talam-pisang',
    sku: 'INT-KB-TPG-B1',
    name: 'Talam Pisang',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-talam-pisang-kue-basah-bandung-sin-tradisional-261113-01.webp',
    desc: 'Kue talam berbahan tepung beras, santan segar, dan potongan pisang raja manis wangi di bagian dalam dengan lapisan santan gurih di atasnya.'
  },
  {
    id: 'talam-ebi',
    sku: 'INT-KB-TLE-B1',
    name: 'Talam Ebi (Asin)',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-talam-asin-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue talam gurih asin dari adonan tepung beras dan santan kental lembut dengan topping tumisan ebi (udang kering) sangrai wangi & bawang goreng renyah.',
    featured: true
  },
  {
    id: 'lupis',
    sku: 'INT-KB-LPS-B1',
    name: 'Kue Lupis',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 porsi + gula merah',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-lupis-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Lupis ketan berbentuk persegi yang kenyal dengan kelapa parut gurih dan siraman kinca gula aren.'
  },
  {
    id: 'putri-noong',
    sku: 'INT-KB-PTN-B1K',
    name: 'Putri Noong',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 box',
    hargaToko: 5000,
    hargaOnline: 6000,
    img: 'assets/img/regular/foto-produk-putri-noong-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Kue tradisional singkong parut balut pisang manis di tengahnya dengan taburan kelapa segar.'
  },
  {
    id: 'putu-mayang',
    sku: 'INT-KB-PTM-B1',
    name: 'Putu Mayang',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 box + kinca',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-putu-mayang-hijau-kue-basah-bandung-sin-tradisional-261119-01.webp',
    variants: [
      { label: 'Hijau Pandan', img: 'assets/img/regular/foto-produk-putu-mayang-hijau-kue-basah-bandung-sin-tradisional-261119-01.webp' },
      { label: 'Merah Muda', img: 'assets/img/regular/foto-produk-putu-mayang-pink-kue-basah-bandung-sin-tradisional-261119-01.webp' },
      { label: 'Putih Ori', img: 'assets/img/regular/foto-produk-putu-mayang-putih-kue-basah-bandung-sin-tradisional-261113-01.webp' }
    ],
    desc: 'Untaian mi/serat lembut berbahan tepung beras dan santan, tersedia pilihan warna hijau pandan, merah muda, dan putih, disajikan lengkap dengan kuah kinca santan gula merah aren.'
  },
  {
    id: 'serabi-kinca',
    sku: 'KSN-KB-SRB-B1',
    name: 'Serabi Kinca',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 box + kinca',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-serabi-kinca-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Serabi pandan empuk khas Bandung disajikan dengan kuah kinca gula merah santan gurih.'
  },
  {
    id: 'serabi-oncom',
    sku: 'KSN-KB-SRO-B1',
    name: 'Serabi Oncom',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-serabi-oncom-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Serabi gurih khas Bandung dengan topping tumisan oncom berbumbu pedas gurih sedap.'
  },
  {
    id: 'kelepon',
    sku: 'KSN-KB-KLP-B2',
    name: 'Kelepon',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 box',
    hargaToko: 5000,
    hargaOnline: 6000,
    img: 'assets/img/regular/foto-produk-kelepon-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Bola ketan kenyal isi gula merah lumer saat digigit, dibalut parutan kelapa muda.'
  },
  {
    id: 'ongol-ongol',
    sku: 'KSN-KB-ONG-B2',
    name: 'Ongol-Ongol',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 box (Isi 2)',
    hargaToko: 5000,
    hargaOnline: 6000,
    img: 'assets/img/regular/foto-produk-ongol-ongol-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Kue sagu gula merah kenyal manis dengan baluran kelapa parut kukus.'
  },
  {
    id: 'kue-ijo',
    sku: 'INT-KB-KIJ-B1',
    name: 'Kue Ijo',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/regular/foto-produk-kue-ijo-kue-basah-bandung-sin-tradisional-261117-01.webp',
    alt: 'Kue Ijo legit tabur kelapa parut tanpa pengawet Sin Tradisional Bandung',
    desc: 'Kue lumpang / kue ijo khas jajanan pasar berbahan tepung beras, tapioka, sari daun pandan suji asli, dan gula. Teksturnya kenyal legit dengan taburan kelapa parut kukus yang gurih.'
  },
  {
    id: 'ketimus',
    sku: 'INT-KB-KTM-B2K',
    name: 'Ketimus',
    category: 'regular',
    posCat: 'Regular',
    unit: '1 box (Isi 2)',
    hargaToko: 10000,
    hargaOnline: 12500,
    img: 'assets/img/regular/foto-produk-ketimus-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Olahan singkong parut manis gula aren dan kelapa muda, dibungkus daun pisang kukus.'
  },

  // ==================== KATEGORI SPESIAL ====================
  {
    id: 'bugis-mandi-4',
    sku: 'INT-KB-BGM-B4',
    name: 'Bugis Mandi',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 cup (Isi 4)',
    hargaToko: 10000,
    hargaOnline: 12500,
    img: 'assets/img/Spesial/foto-produk-bugis-mandi-isi-4-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue Bugis lembut disiram vla santan putih kental gurih dalam kemasan cup praktis isi 4 pcs.',
    featured: true
  },
  {
    id: 'bugis-mandi-6',
    sku: 'INT-KB-BGM-B6',
    name: 'Bugis Mandi',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 cup (Isi 6)',
    hargaToko: 15000,
    hargaOnline: 18500,
    img: 'assets/img/Spesial/foto-produk-bugis-mandi-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Porsi keluarga isi 6 pcs Kue Bugis lembut dengan siraman vla santan kental gurih nikmat.'
  },
  {
    id: 'biji-salak-sagu',
    sku: 'INT-KB-BJS-B1',
    name: 'Biji Salak Sagu',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 cup',
    hargaToko: 10000,
    hargaOnline: 12500,
    img: 'assets/img/Spesial/foto-produk-kue-kue-biji-salak-sagu-kue-basah-bandung-sin-tradisional-261113-01.webp',
    desc: 'Biji salak kenyal dengan kuah gula merah kental manis legit dalam cup siap santap.'
  },
  {
    id: 'lapis-coklat',
    sku: 'INT-KB-LPC-B1',
    name: 'Lapis Coklat (Cup)',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 cup',
    hargaToko: 10000,
    hargaOnline: 12500,
    img: 'assets/img/Spesial/foto-produk-lapis-coklat-kue-basah-bandung-sin-tradisional-261113-01.webp',
    desc: 'Kue lapis basah lembut dengan perpaduan rasa coklat legit dan santan gurih.'
  },
  {
    id: 'lapis-hijau',
    sku: 'INT-KB-LPH-B1',
    name: 'Lapis Hijau (Cup)',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 cup',
    hargaToko: 10000,
    hargaOnline: 12500,
    img: 'assets/img/Spesial/foto-produk-lapis-hijau-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue lapis pandan hijau berlapis rapi, wangi pandan asli dan kenyal lembut.'
  },
  {
    id: 'pelita',
    sku: 'INT-KB-PLT-B1',
    name: 'Kue Pelita (Cup)',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 cup',
    hargaToko: 10000,
    hargaOnline: 12500,
    img: 'assets/img/Spesial/foto-produk-pelita-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue kukus lembut lumer seperti puding berbahan tepung beras, santan kental gurih di lapisan atas, serta sari pandan wangi dan lelehan gula merah manis di lapisan bawah.'
  },
  {
    id: 'kolak-pisang',
    sku: 'INT-KB-KPG-B1',
    name: 'Kolak Pisang',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 cup',
    hargaToko: 10000,
    hargaOnline: 12500,
    img: 'assets/img/kombinasi-kue-basah-bandung-sin-tradisional-09.webp',
    desc: 'Pisang manis legit dengan kuah santan gula merah harum pandan dalam kemasan cup.'
  },
  {
    id: 'singkong-bangkok',
    sku: 'INT-KB-SKB-B1',
    name: 'Singkong Bangkok',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 cup',
    hargaToko: 15000,
    hargaOnline: 18500,
    img: 'assets/img/Spesial/foto-produk-singkong-bangkok-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Singkong empuk legit bersiram saus santan kental gurih dalam kemasan cup siap santap.'
  },
  {
    id: 'dadar-gulung',
    sku: 'KSN-KB-DDG-B2',
    name: 'Dadar Gulung',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 box (Isi 2)',
    hargaToko: 10000,
    hargaOnline: 12500,
    img: 'assets/img/regular/foto-produk-dadar-gulung-kue-basah-bandung-sin-tradisional-261113-01.webp',
    desc: 'Kulit dadar pandan berpori halus berisi kelapa parut manis gula merah. Kemasan box isi 2 pcs.'
  },
  {
    id: 'cantik-manis',
    sku: 'KSN-KB-CTM-B1',
    name: 'Cantik Manis',
    category: 'spesial',
    posCat: 'Spesial',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/Spesial/foto-produk-cantik-manis-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Hunkwe lembut manis gurih dengan taburan sagu mutiara warna-warni.'
  },

  // ==================== KATEGORI KUE & GURIH (kue kue) ====================
  {
    id: 'otak-otak',
    sku: 'KSN-KB-OTK-B5',
    name: 'Otak-Otak',
    category: 'kue',
    posCat: 'Kue',
    badgeLabel: 'Gurih',
    unit: '1 bungkus (Isi 5)',
    hargaToko: 20000,
    hargaOnline: 30000,
    img: 'assets/img/kue kue/foto-produk-kue-kue-otak-otak-kue-basah-bandung-sin-tradisional-261113-01.webp',
    desc: 'Otak-otak ikan bakar bungkus daun pisang lengkap dengan sambal kacang. Jauh lebih murah beli langsung Harga Toko (hemat Rp 10.000 dibanding Ojol!).',
    featured: true
  },
  {
    id: 'risoles-ragout',
    sku: 'KSN-KB-RSR-B2',
    name: 'Risoles Ragout',
    category: 'kue',
    posCat: 'Kue',
    badgeLabel: 'Gurih',
    unit: '1 box (Isi 2)',
    hargaToko: 11000,
    hargaOnline: 16500,
    img: 'assets/img/kue kue/foto-produk-risoles-ragout-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Risoles goreng renyah isi ragout ayam & sayuran creamy plus cabai rawit.',
    featured: true
  },
  {
    id: 'lemper-ayam',
    sku: 'PTS-KB-LPA-B1',
    name: 'Lemper Ayam',
    category: 'kue',
    posCat: 'Kue',
    badgeLabel: 'Gurih',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/kue kue/foto-produk-lemper-kue-basah-bandung-sin-tradisional-261113-01.webp',
    desc: 'Ketan pulen gurih berisi suwiran daging ayam berbumbu rempah tradisional.'
  },
  {
    id: 'soes-mini',
    sku: 'PTS-KB-SOS-B3',
    name: 'Soes Mini',
    category: 'kue',
    posCat: 'Kue',
    unit: '1 box (Isi 3)',
    hargaToko: 5000,
    hargaOnline: 6500,
    img: 'assets/img/kue kue/foto-produk-soes-mini-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue sus mini lembut berisi vla vanila manis creamy, praktis isi 3 pcs per box.'
  },
  {
    id: 'mochi',
    sku: 'KSN-KB-MCH-B1',
    name: 'Mochi Pandan Kacang',
    category: 'kue',
    posCat: 'Kue',
    unit: '1 box',
    hargaToko: 8000,
    hargaOnline: 13000,
    img: 'assets/img/kue kue/foto-produk-mochi-pandan-kacang-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Mochi kenyal lembut isi kacang tanah manis gurih.'
  },
  {
    id: 'bolu-pisang',
    sku: 'KSN-KB-BLP-B1',
    name: 'Bolu Pisang',
    category: 'kue',
    posCat: 'Kue',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 7000,
    img: 'assets/img/kue kue/foto-produk-bolu-pisang-kue-basah-bandung-sin-tradisional-261119-03.webp',
    desc: 'Bolu pisang panggang empuk dan harum aroma pisang matang.'
  },
  {
    id: 'cucur',
    sku: 'KSN-KB-CCR-B1',
    name: 'Kue Cucur',
    category: 'kue',
    posCat: 'Kue',
    unit: '1 pcs',
    hargaToko: 4000,
    hargaOnline: 5500,
    img: 'assets/img/kue kue/foto-produk-kue-kue-cucur-kue-basah-bandung-sin-tradisional-261113-01.webp',
    desc: 'Kue cucur gula merah bersarang cantik dengan pinggiran renyah dan tengah empuk.'
  },
  {
    id: 'lapis-cianjur',
    sku: 'KSN-KB-LPJ-B1',
    name: 'Lapis Cianjur',
    category: 'kue',
    posCat: 'Kue',
    unit: '1 pcs',
    hargaToko: 5000,
    hargaOnline: 7000,
    img: 'assets/img/kue kue/foto-produk-lapis-cianjur-kue-basah-bandung-sin-tradisional-261119-01.webp',
    desc: 'Kue lapis tradisional kenyal manis khas rumahan, tersedia varian lapis warna & pepe coklat.'
  },
  {
    id: 'baso-goreng',
    sku: 'KSN-KB-BSG-B1',
    name: 'Baso Goreng',
    category: 'kue',
    posCat: 'Kue',
    badgeLabel: 'Gurih',
    unit: '1 porsi',
    hargaToko: 8000,
    hargaOnline: 13000,
    img: 'assets/img/kombinasi-kue-basah-bandung-sin-tradisional-09.webp',
    desc: 'Baso goreng renyah gurih siap santap untuk camilan harian di toko.'
  },
  {
    id: 'siomay-goreng',
    sku: 'KSN-KB-SMG-B2',
    name: 'Siomay Goreng',
    category: 'kue',
    posCat: 'Kue',
    badgeLabel: 'Gurih',
    unit: '1 box (Isi 2)',
    hargaToko: 12000,
    hargaOnline: 20000,
    img: 'assets/img/kombinasi-kue-basah-bandung-sin-tradisional-09.webp',
    desc: 'Siomay goreng renyah gurih kemasan box isi 2 pcs.'
  },
  {
    id: 'ketan-bumbu',
    sku: 'KSN-KB-KTB-B1',
    name: 'Ketan Bumbu',
    category: 'kue',
    posCat: 'Kue',
    badgeLabel: 'Gurih',
    unit: '1 pcs',
    hargaToko: 6000,
    hargaOnline: 9000,
    img: 'assets/img/kombinasi-kue-basah-bandung-sin-tradisional-09.webp',
    desc: 'Ketan pulen gurih dengan taburan serundeng bumbu khas tradisional.'
  },

  // ==================== KATEGORI KERINGAN ====================
  {
    id: 'peyek-kacang',
    sku: 'PTS-SN-PYK-B1',
    name: 'Peyek Kacang',
    category: 'keringan',
    posCat: 'Keringan',
    unit: '1 toples/bungkus',
    hargaToko: 22000,
    hargaOnline: 27000,
    img: 'assets/img/keringan/foto-produk-peyek-kacang-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Rempeyek kacang tanah renyah gurih berbumbu daun jeruk.'
  },
  {
    id: 'peyek-teri',
    sku: 'PTS-SN-PYT-B1',
    name: 'Peyek Teri',
    category: 'keringan',
    posCat: 'Keringan',
    unit: '1 toples/bungkus',
    hargaToko: 22000,
    hargaOnline: 28000,
    img: 'assets/img/keringan/foto-produk-peyek-teri-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Rempeyek ikan teri gurih renyah, cocok sebagai lauk maupun camilan.'
  },
  {
    id: 'gabus-keju',
    sku: 'PTS-SN-GBK-B1',
    name: 'Gabus Keju',
    category: 'keringan',
    posCat: 'Keringan',
    unit: '1 bungkus',
    hargaToko: 18000,
    hargaOnline: 22000,
    img: 'assets/img/keringan/foto-produk-gabus-keju-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Stik gabus keju renyah gurih dengan rasa keju yang terasa.'
  },
  {
    id: 'sale-pisang',
    sku: 'PTS-SN-SLP-B1',
    name: 'Sale Pisang',
    category: 'keringan',
    posCat: 'Keringan',
    unit: '1 bungkus',
    hargaToko: 13000,
    hargaOnline: 16000,
    img: 'assets/img/keringan/foto-produk-sale-pisang-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Sale pisang manis alami renyah khas jajanan tradisional.'
  },
  {
    id: 'samosa-kering',
    sku: 'PTS-SN-SMS-B1',
    name: 'Samosa Kering',
    category: 'keringan',
    posCat: 'Keringan',
    unit: '1 toples/bungkus',
    hargaToko: 20000,
    hargaOnline: 25000,
    img: 'assets/img/keringan/foto-produk-samosa-kering-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Samosa mini kering renyah gurih dalam kemasan toples/bungkus praktis.'
  },
  {
    id: 'spring-roll-kering',
    sku: 'PTS-SN-SPR-B1',
    name: 'Spring Roll Kering',
    category: 'keringan',
    posCat: 'Keringan',
    unit: '1 toples/bungkus',
    hargaToko: 20000,
    hargaOnline: 25000,
    img: 'assets/img/keringan/foto-produk-spring-roll-kering-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Lumpia mini kering renyah gurih siap santap untuk camilan keluarga.'
  },
  {
    id: 'popcorn-caramel',
    sku: 'PTS-SN-PPC-B1',
    name: 'Popcorn Caramel',
    category: 'keringan',
    posCat: 'Keringan',
    unit: '1 bungkus',
    hargaToko: 20000,
    hargaOnline: 25000,
    img: 'assets/img/keringan/foto-produk-popcorn-caramel-kue-basah-bandung-sin-tradisional-261117-01.webp',
    desc: 'Popcorn renyah berbalut karamel manis gurih.'
  },

  // ==================== KATEGORI PAKET ACARA (PRE-ORDER) ====================
  {
    id: 'kue-tampah',
    sku: null,
    name: 'Kue Tampah Tradisional',
    category: 'paket',
    posCat: 'Paket PO',
    isPreOrder: true,
    unit: 'Custom Isi & Ukuran',
    hargaToko: null,
    hargaOnline: null,
    img: 'assets/img/paket/foto-produk-tampah-kue-basah-bandung-sin-tradisional-261113-01.webp',
    alt: 'Kue Tampah Bandung tradisional isi aneka jajanan pasar tanpa pengawet Sin Tradisional',
    desc: 'Nampan tampah bambu hias daun pisang isi aneka jajanan pasar pilihan untuk syukuran, lamaran, dan kue tampah Bandung acara kantor (Pre-Order WA Manager PO).',
    featured: true
  },
  {
    id: 'kue-tray',
    sku: null,
    name: 'Kue Tray Hantaran',
    category: 'paket',
    posCat: 'Paket PO',
    isPreOrder: true,
    unit: 'Custom Isi & Ukuran',
    hargaToko: null,
    hargaOnline: null,
    img: 'assets/img/paket/foto-produk-tray-kue-basah-bandung-sin-tradisional-261113-01.webp',
    alt: 'Kue Tray Hantaran dan paket snack box kantor Bandung tanpa pengawet Sin Tradisional',
    desc: 'Sajian kue basah tertata rapi di tray praktis tutup transparan untuk suguhan rapat kantor, snack box Bandung & hantaran keluarga (Pre-Order WA Manager PO).'
  }
];

// Penampung dinamis jika ada SKU baru dari API POS (?action=public_stok) yang belum masuk ke PRODUCTS
const EXTRA_STORE_ITEMS = [];

// Showcase informasi menu rekomendasi Snack Box (Pre-Order saja, TIDAK dijual harian di toko & TANPA harga)
const SNACKBOX_SHOWCASE = [
  { id: 'sb-risoles-1', name: 'Risoles Ragout Satuan', img: 'assets/img/Snack box/foto-produk-kue-kue-risoles-ety-kue-basah-bandung-sin-tradisional-261113-02.webp', desc: 'Kemasan satuan plastik higienis lengkap dengan cabai rawit untuk isian snack box.' },
  { id: 'sb-risoles-3', name: 'Risoles Segitiga', img: 'assets/img/Snack box/foto-produk-kue-kue-risoles-segitiga-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Risoles lipat segitiga isi ragout gurih dengan cabai rawit segar.' },
  { id: 'sb-lontong', name: 'Lontong Daging', img: 'assets/img/Snack box/foto-produk-kue-kue-lontong-daging-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Lontong isi olahan daging berbumbu nikmat & mengenyangkan untuk rapat/acara.' },
  { id: 'sb-pukis', name: 'Pukis Keju', img: 'assets/img/Snack box/foto-produk-kue-kue-pukis-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Kue pukis empuk wangi vanila dengan potongan keju gurih.' },
  { id: 'sb-sus', name: 'Kue Sus Vla', img: 'assets/img/Snack box/foto-produk-kue-basah-bandung-sin-tradisional-37.webp', desc: 'Kue sus klasik kulit lembut berisi vla susu manis creamy.' },
  { id: 'sb-pie-coklat', name: 'Pie Coklat', img: 'assets/img/Snack box/kue-kue-kue-basah-bandung-sin-tradisional-11.webp', desc: 'Tartlet pie renyah dengan isian coklat lumer manis.' },
  { id: 'sb-pie-keju', name: 'Pie Keju', img: 'assets/img/Snack box/kue-kue-kue-basah-bandung-sin-tradisional-12.webp', desc: 'Tartlet pie renyah dengan vla susu & parutan keju gurih.' },
  { id: 'sb-donat', name: 'Donat Coklat Meises', img: 'assets/img/Snack box/kue-kue-kue-basah-bandung-sin-tradisional-03.webp', desc: 'Donat empuk bertabur coklat meises klasik favorit segala usia.' },
  { id: 'sb-brownies', name: 'Brownies Coklat', img: 'assets/img/Snack box/kue-kue-kue-basah-bandung-sin-tradisional-01.webp', desc: 'Brownies potong lembut beraroma coklat pekat.' },
  { id: 'sb-brownies-kacang', name: 'Brownies Panggang Kacang', img: 'assets/img/Snack box/foto-produk-kue-basah-bandung-sin-tradisional-23.webp', desc: 'Brownies panggang shiny crust dengan taburan kacang gurih.' },
  { id: 'sb-combro', name: 'Combro Oncom', img: 'assets/img/Snack box/foto-produk-kue-kue-combro-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Singkong goreng gurih berisi sambal oncom pedas khas Sunda.' },
  { id: 'sb-bakwan', name: 'Bakwan Udang + Sambal', img: 'assets/img/Snack box/foto-produk-kue-kue-bakwan-goreng-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Bakwan goreng garing dengan udang utuh & saus sambal kacang.' },
  { id: 'sb-cilok', name: 'Cilok Bumbu Kacang', img: 'assets/img/Snack box/foto-produk-kue-kue-cilok-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Cilok kenyal dalam plastik rapi bersiram saus kacang gurih pedas.' },
  { id: 'sb-lumpia', name: 'Lumpia Goreng', img: 'assets/img/Snack box/foto-produk-kue-basah-bandung-sin-tradisional-18.webp', desc: 'Lumpia goreng renyah lengkap dengan saus cocol.' },
  { id: 'sb-kroket', name: 'Kroket Panir', img: 'assets/img/Snack box/foto-produk-kue-basah-bandung-sin-tradisional-36.webp', desc: 'Kroket kentang berbumbu dibalut tepung panir garing.' },
  { id: 'sb-clorot', name: 'Kue Clorot', img: 'assets/img/Snack box/foto-produk-kue-kue-clorot-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Kue tradisional gula merah kenyal dalam lilitan janur kerucut unik.' },
  { id: 'sb-cente-manis', name: 'Cente Manis Plastik', img: 'assets/img/Snack box/foto-produk-kue-kue-cente-manis-kue-basah-bandung-sin-tradisional-261113-03.webp', desc: 'Hunkwe sagu mutiara dibungkus rapi satuan untuk snack box.' },
  { id: 'sb-bolu-mekar', name: 'Bolu Kukus Mekar Coklat', img: 'assets/img/Snack box/foto-produk-kue-kue-kue-mangkok-coklat-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Bolu kukus mekar lembut kombinasi warna putih dan coklat.' },
  { id: 'sb-mangkok-gumer', name: 'Kue Mangkok Gula Merah', img: 'assets/img/Snack box/foto-produk-kue-kue-kue-mangkok-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Kue mangkok mekar lembut manis legit gula aren.' },
  { id: 'sb-talam-bunga', name: 'Talam Pandan Bunga', img: 'assets/img/Snack box/foto-produk-kue-kue-talam-pandan-bunga-kue-basah-bandung-sin-tradisional-261113-01.webp', desc: 'Kue pandan santan cetak bunga cantik untuk suguhan eksklusif.' }
];

const CATEGORY_LABELS = {
  all: 'Semua Menu Harian & Paket Hemat Januari',
  regular: 'Jajanan Pasar Regular',
  spesial: 'Kue Cup Spesial',
  kue: 'Aneka Kue & Gorengan Gurih',
  keringan: 'Keringan Toples & Camilan Renyah',
  paket: 'Paket Hemat Eksklusif, Tampah & Tray'
};

const ELIGIBLE_DISCOUNT_CATS = new Set(['Regular', 'Spesial', 'Kue']);

let currentFilter = 'all';
let searchQuery = '';
let onlyReadyFilter = false;
let cart = {}; // { itemId: qty }

let liveStockStatus = 'loading'; // 'loading' | 'live' | 'fallback'
let liveStockMeta = { tanggalStok: '', waktuStok: '' };
let liveStockBySku = {}; // { [sku]: { stok, hargaToko, hargaOnline, nama, kategori } }

let activeModalItemId = null;
let modalQty = 1;
let lastModalTrigger = null;
let searchDebounceTimer = null;

function imgUrl(path) {
  return encodeURI(path);
}

function formatRp(num) {
  const n = Math.round(Number(num) || 0);
  return 'Rp ' + n.toLocaleString('id-ID');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatCartItemLabel(item) {
  if (!item) return '';
  if (item.id === 'bugis-mandi-4') return item.name + ' (Isi 4)';
  if (item.id === 'bugis-mandi-6') return item.name + ' (Isi 6)';
  return item.name;
}

function getAllOrderableItems() {
  return PRODUCTS.concat(EXTRA_STORE_ITEMS);
}

function findItemById(id) {
  return getAllOrderableItems().find(function (item) {
    return item.id === id;
  }) || null;
}

function getEffectivePrices(item) {
  if (item.isPreOrder) {
    return { hargaToko: null, hargaOnline: null };
  }
  const live = item.sku ? liveStockBySku[item.sku] : null;
  const hargaToko = (live && live.hargaToko > 0) ? live.hargaToko : item.hargaToko;
  const hargaOnline = (live && live.hargaOnline > 0) ? live.hargaOnline : item.hargaOnline;
  return { hargaToko: hargaToko, hargaOnline: hargaOnline };
}

function getLiveStockInfo(item) {
  if (item.isPreOrder) {
    return { state: 'po', qty: null, label: 'Pre-Order' };
  }
  if (item.isBundleReady) {
    return { state: 'ready', qty: 10, label: 'Eksklusif Web & WA' };
  }
  const hasCachedData = Object.keys(liveStockBySku).length > 0;
  if ((liveStockStatus !== 'live' && !hasCachedData) || !item.sku) {
    return { state: 'check', qty: null, label: 'Stok Toko: Tanya Kasir' };
  }
  const live = liveStockBySku[item.sku];
  const qty = live ? Math.max(0, Math.floor(Number(live.stok) || 0)) : 0;
  if (qty <= 0) {
    return { state: 'empty', qty: 0, label: 'Habis Hari Ini' };
  }
  if (qty <= 5) {
    return { state: 'low', qty: qty, label: 'Sisa ' + qty + ' di Toko' };
  }
  return { state: 'ready', qty: qty, label: 'Ready: ' + qty + ' stok' };
}

function renderStockBadgeHtml(info) {
  if (info.state === 'po') {
    return '<span class="stock-pill stock-po">📋 Pre-Order</span>';
  }
  if (info.state === 'ready') {
    return '<span class="stock-pill stock-ready">● ' + escapeHtml(info.label) + '</span>';
  }
  if (info.state === 'low') {
    return '<span class="stock-pill stock-low">🔥 ' + escapeHtml(info.label) + '</span>';
  }
  if (info.state === 'empty') {
    return '<span class="stock-pill stock-empty">Habis Hari Ini</span>';
  }
  return '<span class="stock-pill stock-check">● Stok Harian Toko</span>';
}

function renderPriceHtml(item) {
  if (item.isPreOrder) {
    return (
      '<div class="price-box">' +
        '<div class="price-po-text">Harga disesuaikan isi kue • Pre-Order via Manager PO</div>' +
      '</div>'
    );
  }
  const prices = getEffectivePrices(item);
  if (!prices.hargaToko) return '';
  const hasOnline = prices.hargaOnline && prices.hargaOnline > prices.hargaToko;
  const diff = hasOnline ? (prices.hargaOnline - prices.hargaToko) : 0;
  const pct = hasOnline ? Math.round((diff / prices.hargaOnline) * 100) : 0;
  const isPromoEligible = ELIGIBLE_DISCOUNT_CATS.has(item.posCat);

  return (
    '<div class="price-box">' +
      '<div class="price-row">' +
        (hasOnline ? '<s class="price-online-strike">' + formatRp(prices.hargaOnline) + '</s>' : '') +
        '<strong class="price-toko-now">' + formatRp(prices.hargaToko) + '</strong>' +
      '</div>' +
      '<div class="price-tags-line">' +
        (diff > 0
          ? '<span class="price-save-tag">Hemat ' + formatRp(diff) + ' (' + pct + '%)</span>'
          : '<span class="price-save-tag">Harga Asli Toko</span>') +
        (isPromoEligible
          ? '<span class="price-promo-tag">Promo ✓</span>'
          : '<span class="price-promo-tag is-nett">Harga Nett</span>') +
      '</div>' +
    '</div>'
  );
}

function getWibClock(customDate) {
  const now = customDate instanceof Date ? customDate : new Date();
  try {
    const wibStr = now.toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const parts = wibStr.split(':');
    const h = parseInt(parts[0], 10);
    const jam = isNaN(h) ? 12 : (h === 24 ? 0 : h);
    const menit = parseInt(parts[1], 10) || 0;
    return { jam: jam, menit: menit, mins: jam * 60 + menit };
  } catch (e) {
    const utcMins = now.getUTCHours() * 60 + now.getUTCMinutes();
    const mins = (utcMins + 420) % 1440;
    return { jam: Math.floor(mins / 60), menit: mins % 60, mins: mins };
  }
}

// Periksa status buka toko (06:30 - 17:00 WIB)
function updateStoreOpenBadge() {
  const badge = document.getElementById('store-open-status');
  if (!badge) return;
  const clk = getWibClock();
  if (clk.mins >= 390 && clk.mins < 1020) {
    badge.textContent = '🟢 Toko Buka (06.30–17.00 WIB)';
  } else {
    badge.textContent = '🌙 Di Luar Jam Buka • Kasir Buka 06.30 WIB';
  }
}

// Banner Promo Dinamis (Happy Hour 15% real-time WIB & Voucher Pelanggan Ojol PRM-07)
function updateLivePromoBanner() {
  const banner = document.getElementById('live-promo-banner');
  const hhCard = document.getElementById('voucher-happy-card');
  const hhTag = document.getElementById('voucher-happy-tag');
  if (!banner) return;

  const clk = getWibClock();
  const isHappyHourLive = clk.mins >= 840 && clk.mins < 1020; // 14.00 - 16.59 WIB
  const isHappyHourSoon = clk.mins >= 720 && clk.mins < 840;  // 12.00 - 13.59 WIB
  const isOjolVisitor = getUtmSourceLabel().indexOf('Kartu Sisipan Ojol') === 0 || getUtmSourceLabel().indexOf('Flyer Sisipan A6') === 0;

  if (hhCard) {
    hhCard.classList.toggle('is-live-hh', isHappyHourLive);
  }
  if (hhTag) {
    hhTag.textContent = isHappyHourLive ? '⚡ AKTIF SEKARANG' : 'SORE HARI';
  }

  if (isHappyHourLive) {
    const minsLeft = 1020 - clk.mins;
    banner.hidden = false;
    banner.className = 'live-promo-banner';
    banner.innerHTML =
      '<div>' +
        '<strong>⚡ HAPPY HOUR 15% SEDANG BERLANGSUNG!</strong><br>' +
        '<span>Sisa <strong>' + minsLeft + ' menit</strong> lagi — diskon 15% tanpa min. belanja khusus walk-in Toko Jl. Situ No. 41 • Pesan kurir Web/WA dapat Subsidi Ongkir mulai Rp 75rb!</span>' +
      '</div>' +
      '<a href="#katalog" class="live-promo-cta">Pilih Kue Sekarang ↓</a>';
    return;
  }

  if (isOjolVisitor) {
    banner.hidden = false;
    banner.className = 'live-promo-banner is-ojol';
    banner.innerHTML =
      '<div>' +
        '<strong>🎁 Selamat Datang Pelanggan Kartu Sisipan! (Promo Januari Aktif)</strong><br>' +
        '<span>Harga Asli Toko + <strong>Subsidi Ongkir Rp 10rb</strong> (mulai Rp 75rb) / <strong>Rp 15rb + Gratis 1 Kue</strong> (mulai Rp 100rb), atau <strong>Gratis 1–2 Kue</strong> bila ambil di Toko!</span>' +
      '</div>' +
      '<a href="#katalog" class="live-promo-cta">Klaim &amp; Pilih Kue ↓</a>';
    return;
  }

  if (isHappyHourSoon) {
    const minsToStart = 840 - clk.mins;
    banner.hidden = false;
    banner.className = 'live-promo-banner is-countdown';
    banner.innerHTML =
      '<div>' +
        '<strong>⏰ Happy Hour 15% Walk-in Mulai ' + minsToStart + ' Menit Lagi (14.00–17.00 WIB)</strong><br>' +
        '<span>Pesan sekarang via Web/WA langsung dapat <strong>Subsidi Ongkir mulai Rp 75rb</strong> atau <strong>Gratis 1–2 Kue Segar</strong> bila ambil di Toko!</span>' +
      '</div>' +
      '<a href="#promo-spesial" class="live-promo-cta">Lihat 5 Promo ↓</a>';
    return;
  }

  banner.hidden = false;
  banner.className = 'live-promo-banner is-ojol';
  banner.innerHTML =
    '<div>' +
      '<strong>🎉 Promo Spesial Januari: Lebih Besar dari Aplikasi Online!</strong><br>' +
      '<span>Kirim Kurir: <strong>Subsidi Ongkir Rp 10rb</strong> (min. 75rb) &amp; <strong>Rp 15rb + Gratis 1 Kue</strong> (min. 100rb) • Ambil/Walk-in Toko: <strong>Gratis 1–2 Kue Segar</strong> mulai Rp 50rb!</span>' +
    '</div>' +
    '<a href="#katalog" class="live-promo-cta">Pilih Menu ↓</a>';
}

// Render Status Stok POS Panel
function renderStockStatusBar() {
  const dot = document.getElementById('stock-live-dot');
  const title = document.getElementById('stock-status-title');
  const sub = document.getElementById('stock-status-sub');
  const refreshBtn = document.getElementById('btn-refresh-stock');
  const readyBtn = document.getElementById('btn-only-ready');
  if (!dot || !title || !sub) return;

  const hasData = Object.keys(liveStockBySku).length > 0;
  dot.className = 'stock-live-dot ' + (liveStockStatus === 'fallback' && hasData ? 'live' : liveStockStatus);
  if (refreshBtn) refreshBtn.disabled = (liveStockStatus === 'loading');

  if (liveStockStatus === 'loading' && !hasData) {
    title.textContent = 'Menghubungkan ke stok kasir POS Toko...';
    sub.textContent = 'Sinkronisasi langsung Jl. Situ No. 41, Bandung';
    if (readyBtn) readyBtn.title = 'Menunggu sinkronisasi stok kasir';
    return;
  }

  if (hasData && (liveStockStatus === 'live' || liveStockStatus === 'loading' || liveStockStatus === 'fallback')) {
    const readyCount = Object.values(liveStockBySku).filter(function (v) { return (v.stok || 0) > 0; }).length;
    title.textContent = (liveStockStatus === 'loading' ? 'Memperbarui stok POS... • ' : 'Terhubung ke POS Kasir Toko • ') + readyCount + ' Menu Ready';
    const waktuText = liveStockMeta.waktuStok
      ? liveStockMeta.tanggalStok + ' pkl ' + liveStockMeta.waktuStok.slice(0, 5) + ' WIB'
      : (liveStockMeta.tanggalStok || 'Hari Ini');
    sub.textContent = (liveStockStatus === 'fallback'
      ? 'Menampilkan stok terakhir tersimpan (' + waktuText + ') — ketuk "Segarkan Stok" untuk coba lagi'
      : 'Update terakhir dari kasir: ' + waktuText + ' (Klik "+ Pesan" lalu konfirmasi ke WA Kasir)');
    if (readyBtn) readyBtn.title = '';
    return;
  }

  title.textContent = 'Katalog Harga Toko Resmi Aktif (Hemat s.d. 40% vs Ojol)';
  sub.textContent = onlyReadyFilter
    ? 'Filter "Ready Saja" aktif setelah stok live tersinkron — ketuk "Segarkan Stok" atau tanya WA Kasir 0895-3300-12673'
    : 'Stok live sedang menunggu server POS — ketuk "Segarkan Stok" atau tanya langsung ke WA Kasir 0895-3300-12673';
}

function hydrateStockFromCache() {
  try {
    const raw = sessionStorage.getItem(POS_STOK_CACHE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.ts || !parsed.map || (Date.now() - parsed.ts > POS_STOK_CACHE_TTL_MS)) {
      return false;
    }
    if (Object.keys(parsed.map).length === 0) return false;
    liveStockBySku = parsed.map;
    liveStockMeta = parsed.meta || { tanggalStok: '', waktuStok: '' };
    liveStockStatus = 'live';
    return true;
  } catch (e) {
    return false;
  }
}

function saveStockToCache(map, meta) {
  try {
    sessionStorage.setItem(POS_STOK_CACHE_KEY, JSON.stringify({
      ts: Date.now(),
      map: map,
      meta: meta
    }));
  } catch (e) {}
}

// Fetch live JSON stok dari POS_Sintra (tanpa data sensitif agen/reseller/HPP)
async function fetchLivePosStock() {
  const prevHasData = Object.keys(liveStockBySku).length > 0;
  liveStockStatus = 'loading';
  renderStockStatusBar();

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(function () { controller.abort(); }, 7000) : null;

  try {
    const url = POS_PUBLIC_STOK_URL + '&_t=' + Date.now();
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller ? controller.signal : undefined
    });
    if (timeoutId) clearTimeout(timeoutId);
    if (!res.ok) throw new Error('HTTP ' + res.status);

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const text = await res.text();
    if (contentType.indexOf('html') !== -1 || text.trim().charAt(0) === '<') {
      throw new Error('Endpoint JSON POS belum di-deploy ke versi terbaru');
    }

    const data = JSON.parse(text);
    if (!data || data.ok !== true || !Array.isArray(data.items)) {
      throw new Error('Format respons POS tidak sesuai');
    }

    const nextMap = {};
    const knownSkus = new Set();
    getAllOrderableItems().forEach(function (it) {
      if (it.sku) knownSkus.add(it.sku);
    });

    data.items.forEach(function (row) {
      if (!row || !row.sku) return;
      nextMap[row.sku] = {
        sku: row.sku,
        nama: row.nama,
        kategori: row.kategori,
        hargaToko: Number(row.hargaToko) || 0,
        hargaOnline: Number(row.hargaOnline) || 0,
        stok: Math.max(0, Math.floor(Number(row.stok) || 0))
      };

      // Tambahkan otomatis jika ada SKU baru di POS Master_Produk jalur Toko
      if (!knownSkus.has(row.sku) && row.hargaToko > 0 && row.kategori !== 'Minuman' && row.kategori !== 'Dus') {
        EXTRA_STORE_ITEMS.push({
          id: 'dyn-' + row.sku.toLowerCase().replace(/[^a-z0-9]/g, ''),
          sku: row.sku,
          name: row.nama,
          posCat: row.kategori || 'Kue',
          unit: '1 porsi',
          hargaToko: Number(row.hargaToko),
          hargaOnline: Number(row.hargaOnline) || 0
        });
        knownSkus.add(row.sku);
      }
    });

    liveStockBySku = nextMap;
    liveStockMeta = {
      tanggalStok: data.tanggalStok || '',
      waktuStok: data.waktuStok || ''
    };
    liveStockStatus = 'live';
    saveStockToCache(nextMap, liveStockMeta);
  } catch (err) {
    if (timeoutId) clearTimeout(timeoutId);
    liveStockStatus = prevHasData ? 'fallback' : 'fallback';
  }

  renderStockStatusBar();
  renderCatalog();
  renderExtraStoreItems();
  syncCartUI();
}

function buildCardActionHtml(p, qty, isSoldOut) {
  if (qty > 0) {
    return (
      '<div class="card-stepper">' +
        '<button type="button" class="step-btn" onclick="changeQty(\'' + p.id + '\', -1)" aria-label="Kurangi ' + escapeHtml(p.name) + '">−</button>' +
        '<span class="step-qty">' + qty + ' pcs</span>' +
        '<button type="button" class="step-btn" onclick="changeQty(\'' + p.id + '\', 1)" aria-label="Tambah ' + escapeHtml(p.name) + '">+</button>' +
      '</div>'
    );
  }
  if (isSoldOut) {
    return (
      '<button type="button" class="add-btn-plus add-btn-soldout" onclick="askKasirAboutProduct(\'' + p.id + '\')">' +
        '💬 Habis • Tanya Kasir' +
      '</button>'
    );
  }
  if (p.isPreOrder) {
    return (
      '<button type="button" class="add-btn-plus add-btn-po" onclick="changeQty(\'' + p.id + '\', 1)">' +
        '📋 Pilih Paket PO' +
      '</button>'
    );
  }
  return (
    '<button type="button" class="add-btn-plus" onclick="changeQty(\'' + p.id + '\', 1)">' +
      '+ Pesan' +
    '</button>'
  );
}

// Render Grid Katalog Utama 2 Kolom
function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  const countLabel = document.getElementById('catalog-count');
  const heading = document.getElementById('catalog-heading');
  if (!grid) return;

  const hasStockData = Object.keys(liveStockBySku).length > 0;
  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter(function (p) {
    const matchCat = currentFilter === 'all' || p.category === currentFilter;
    const matchQuery = !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.posCat.toLowerCase().includes(q);
    let matchReady = true;
    if (onlyReadyFilter && hasStockData) {
      const stockInfo = getLiveStockInfo(p);
      matchReady = stockInfo.state === 'ready' || stockInfo.state === 'low';
    }
    return matchCat && matchQuery && matchReady;
  });

  if (heading) {
    heading.textContent = q
      ? 'Hasil Pencarian: "' + searchQuery.trim() + '"'
      : (CATEGORY_LABELS[currentFilter] || 'Semua Menu Toko');
  }
  if (countLabel) {
    countLabel.textContent = filtered.length + ' menu ditampilkan';
  }

  if (filtered.length === 0) {
    grid.innerHTML =
      '<div class="empty-catalog-box">' +
        '<p>Menu yang Anda cari belum cocok atau sedang tidak tersedia pada filter saat ini.</p>' +
        '<button type="button" class="btn-reset-filter" onclick="resetCatalogFilters()">Tampilkan Semua Menu Toko</button>' +
      '</div>';
    return;
  }

  grid.innerHTML = filtered.map(function (p) {
    const qty = cart[p.id] || 0;
    const stockInfo = getLiveStockInfo(p);
    const isSoldOut = stockInfo.state === 'empty';
    const actionControl = buildCardActionHtml(p, qty, isSoldOut);

    return (
      '<article class="card' + (qty > 0 ? ' in-cart' : '') + (isSoldOut ? ' is-out-of-stock' : '') + '" data-item-id="' + p.id + '">' +
        '<div class="card-img-wrap" role="button" tabindex="0" aria-label="Lihat detail ' + escapeHtml(p.name) + '" onclick="openProductModal(\'' + p.id + '\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openProductModal(\'' + p.id + '\');}">' +
          '<img src="' + imgUrl(p.img) + '" width="400" height="500" alt="' + escapeHtml(p.alt || (p.name + ' (' + p.unit + ') kue basah tradisional tanpa pengawet Sin Tradisional Bandung')) + '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'assets/img/kombinasi-kue-basah-bandung-sin-tradisional-09.webp\';">' +
          '<span class="card-badge-top">' + escapeHtml(p.badgeLabel || p.posCat) + '</span>' +
          '<span class="card-zoom-hint"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Detail</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<div class="card-meta-row">' +
            renderStockBadgeHtml(stockInfo) +
            '<span class="card-unit-note">' + escapeHtml(p.unit) + '</span>' +
          '</div>' +
          '<h3 class="card-title" role="button" tabindex="0" onclick="openProductModal(\'' + p.id + '\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openProductModal(\'' + p.id + '\');}">' + escapeHtml(p.name) + '</h3>' +
          '<p class="card-desc">' + escapeHtml(p.desc) + '</p>' +
          renderPriceHtml(p) +
          '<div class="card-footer">' + actionControl + '</div>' +
        '</div>' +
      '</article>'
    );
  }).join('');
}

function buildExtraActionHtml(item, qty, isSoldOut) {
  if (qty > 0) {
    return (
      '<div class="card-stepper">' +
        '<button type="button" class="step-btn" onclick="changeQty(\'' + item.id + '\', -1)" aria-label="Kurangi ' + escapeHtml(item.name) + '">−</button>' +
        '<span class="step-qty">' + qty + '</span>' +
        '<button type="button" class="step-btn" onclick="changeQty(\'' + item.id + '\', 1)" aria-label="Tambah ' + escapeHtml(item.name) + '">+</button>' +
      '</div>'
    );
  }
  if (isSoldOut) {
    return (
      '<button type="button" class="add-btn-plus add-btn-soldout" onclick="askKasirAboutProduct(\'' + item.id + '\')">' +
        '💬 Tanya Kasir' +
      '</button>'
    );
  }
  return (
    '<button type="button" class="add-btn-plus" onclick="changeQty(\'' + item.id + '\', 1)">' +
      '+ Pesan' +
    '</button>'
  );
}

// Render Daftar Ringkas Dinamis (hanya muncul jika ada SKU baru dari API POS yang belum di PRODUCTS)
function renderExtraStoreItems() {
  const panel = document.getElementById('stok-lainnya');
  const container = document.getElementById('extra-stock-grid');
  if (!container) return;

  if (EXTRA_STORE_ITEMS.length === 0) {
    if (panel) panel.hidden = true;
    container.innerHTML = '';
    return;
  }
  if (panel) panel.hidden = false;

  const hasStockData = Object.keys(liveStockBySku).length > 0;
  const q = searchQuery.trim().toLowerCase();
  const visibleExtras = EXTRA_STORE_ITEMS.filter(function (item) {
    const matchQuery = !q || item.name.toLowerCase().includes(q) || item.posCat.toLowerCase().includes(q);
    if (!matchQuery) return false;
    if (onlyReadyFilter && hasStockData) {
      const info = getLiveStockInfo(item);
      return info.state === 'ready' || info.state === 'low';
    }
    return true;
  });

  if (visibleExtras.length === 0) {
    container.innerHTML = '<p style="grid-column:1/-1;color:var(--muted);font-size:0.88rem;">Tidak ada menu Keringan/lainnya yang cocok dengan filter saat ini.</p>';
    return;
  }

  container.innerHTML = visibleExtras.map(function (item) {
    const qty = cart[item.id] || 0;
    const stockInfo = getLiveStockInfo(item);
    const prices = getEffectivePrices(item);
    const isSoldOut = stockInfo.state === 'empty';
    const actionBtn = buildExtraActionHtml(item, qty, isSoldOut);

    const onlinePart = prices.hargaOnline > prices.hargaToko
      ? '<s class="price-online-strike">' + formatRp(prices.hargaOnline) + '</s> '
      : '';

    return (
      '<article class="extra-card' + (qty > 0 ? ' in-cart' : '') + '" data-item-id="' + item.id + '">' +
        '<div class="extra-card-top">' +
          '<div>' +
            '<div class="extra-card-title">' + escapeHtml(item.name) + '</div>' +
            '<div class="extra-card-cat">' + escapeHtml(item.posCat) + ' • ' + escapeHtml(item.unit) + '</div>' +
          '</div>' +
          renderStockBadgeHtml(stockInfo) +
        '</div>' +
        '<div class="extra-card-bottom">' +
          '<div class="price-row">' + onlinePart + '<strong class="price-toko-now">' + formatRp(prices.hargaToko) + '</strong></div>' +
          '<div class="extra-card-actions">' + actionBtn + '</div>' +
        '</div>' +
      '</article>'
    );
  }).join('');
}

// Render Showcase Informasi Snack Box (KHUSUS PRE-ORDER, TANPA HARGA)
function renderSnackboxShowcase() {
  const grid = document.getElementById('snackbox-grid');
  if (!grid) return;

  grid.innerHTML = SNACKBOX_SHOWCASE.map(function (item) {
    return (
      '<article class="snackbox-card" role="button" tabindex="0" aria-label="Lihat inspirasi Snack Box ' + escapeHtml(item.name) + '" onclick="openSnackboxInfoModal(\'' + item.id + '\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openSnackboxInfoModal(\'' + item.id + '\');}">' +
        '<div class="snackbox-img-wrap">' +
          '<img src="' + imgUrl(item.img) + '" width="400" height="300" alt="Inspirasi Snack Box ' + escapeHtml(item.name) + ' tanpa pengawet Sin Tradisional Bandung" loading="lazy" decoding="async">' +
          '<span class="snackbox-po-badge">Pre-Order</span>' +
        '</div>' +
        '<div class="snackbox-card-body">' +
          '<h3>' + escapeHtml(item.name) + '</h3>' +
          '<span>Khusus Snack Box • Tanya via WA</span>' +
        '</div>' +
      '</article>'
    );
  }).join('');
}

function resetCatalogFilters() {
  currentFilter = 'all';
  searchQuery = '';
  onlyReadyFilter = false;
  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('clear-search');
  const readyBtn = document.getElementById('btn-only-ready');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.hidden = true;
  if (readyBtn) readyBtn.setAttribute('aria-pressed', 'false');
  document.querySelectorAll('.filter-btn').forEach(function (b) {
    const isAll = b.getAttribute('data-filter') === 'all';
    b.classList.toggle('active', isAll);
    b.setAttribute('aria-selected', isAll ? 'true' : 'false');
  });
  renderStockStatusBar();
  renderCatalog();
  renderExtraStoreItems();
}

function patchCardQtyUI(itemId) {
  const item = findItemById(itemId);
  if (!item) return false;
  const qty = cart[itemId] || 0;
  const stockInfo = getLiveStockInfo(item);
  const isSoldOut = stockInfo.state === 'empty';

  const cardEl = document.querySelector('.card[data-item-id="' + itemId + '"]');
  if (cardEl) {
    cardEl.classList.toggle('in-cart', qty > 0);
    const footer = cardEl.querySelector('.card-footer');
    if (footer) footer.innerHTML = buildCardActionHtml(item, qty, isSoldOut);
    return true;
  }
  const extraEl = document.querySelector('.extra-card[data-item-id="' + itemId + '"]');
  if (extraEl) {
    extraEl.classList.toggle('in-cart', qty > 0);
    const act = extraEl.querySelector('.extra-card-actions');
    if (act) act.innerHTML = buildExtraActionHtml(item, qty, isSoldOut);
    return true;
  }
  return false;
}

function changeQty(itemId, delta) {
  const next = (cart[itemId] || 0) + delta;
  if (next <= 0) {
    delete cart[itemId];
  } else {
    cart[itemId] = next;
  }
  if (!patchCardQtyUI(itemId)) {
    renderCatalog();
    renderExtraStoreItems();
  }
  syncCartUI();
}

function clearCart() {
  cart = {};
  const notesEl = document.getElementById('order-notes');
  if (notesEl) notesEl.value = '';
  renderCatalog();
  renderExtraStoreItems();
  syncCartUI();
}

function isPickupOrderSelected() {
  const sel = document.getElementById('order-type');
  const val = sel ? String(sel.value || '') : '';
  return val.indexOf('Ambil Sendiri') !== -1;
}

function calculateCartMetrics() {
  const entries = Object.entries(cart);
  const isPickup = isPickupOrderSelected();
  let totalItems = 0;
  let subtotalToko = 0;
  let subtotalOnline = 0;
  let eligibleSubtotal = 0;
  let hasCustomPo = false;

  entries.forEach(function (pair) {
    const id = pair[0];
    const qty = pair[1];
    const item = findItemById(id);
    if (!item || qty <= 0) return;

    totalItems += qty;
    if (item.isPreOrder) {
      hasCustomPo = true;
      return;
    }

    const prices = getEffectivePrices(item);
    const tok = (prices.hargaToko || 0) * qty;
    const onl = (prices.hargaOnline && prices.hargaOnline > prices.hargaToko ? prices.hargaOnline : (prices.hargaToko || 0)) * qty;

    subtotalToko += tok;
    subtotalOnline += onl;
    if (ELIGIBLE_DISCOUNT_CATS.has(item.posCat)) {
      eligibleSubtotal += tok;
    }
  });

  // Aturan Promo Spesial Januari 2027 (hanya Regular, Spesial, Kue)
  let discountPct = 0;
  if (eligibleSubtotal >= 300000) discountPct = 10;
  else if (eligibleSubtotal >= 250000) discountPct = 7.5;
  else if (eligibleSubtotal >= 150000) discountPct = 5;

  const discountAmount = Math.round((eligibleSubtotal * discountPct) / 100);

  let shippingSubsidy = 0;
  let bonusKueCount = 0;
  if (!isPickup) {
    // Jalur Kirim Instant Kurir (Web / WA Delivery)
    if (eligibleSubtotal >= 100000) {
      shippingSubsidy = Math.min(15000, Math.max(0, eligibleSubtotal - discountAmount));
      if (eligibleSubtotal < 150000) {
        bonusKueCount = 1;
      }
    } else if (eligibleSubtotal >= 75000) {
      shippingSubsidy = Math.min(10000, Math.max(0, eligibleSubtotal - discountAmount));
    }
  } else {
    // Jalur Walk-in / Ambil Sendiri di Toko Jl. Situ No. 41
    if (eligibleSubtotal >= 100000) {
      bonusKueCount = 2;
    } else if (eligibleSubtotal >= 50000) {
      bonusKueCount = 1;
    }
  }

  const bonusKueOnlineValue = bonusKueCount * 6500;
  const bonusKueTokoValue = bonusKueCount * 5000;
  const estAppServiceFee = subtotalOnline > 0 ? 3500 : 0;

  const nonEligibleSubtotal = Math.max(0, subtotalToko - eligibleSubtotal);
  const grandTotal = (eligibleSubtotal - discountAmount - shippingSubsidy) + nonEligibleSubtotal;
  const estTotalAppEquivalent = subtotalOnline + estAppServiceFee + bonusKueOnlineValue;
  const directOnlineSaving = Math.max(0, estTotalAppEquivalent - grandTotal);

  // Hitung progress menuju milestone promo berikutnya
  let nextPromoTarget = isPickup ? 50000 : 75000;
  let nextPromoLabel = isPickup ? 'Gratis 1 Kue Segar' : 'Subsidi Ongkir Rp 10rb';
  if (eligibleSubtotal >= 300000) {
    nextPromoTarget = 300000;
    nextPromoLabel = isPickup
      ? 'Promo Maksimal (Diskon 10% + Gratis 2 Kue) Aktif!'
      : 'Promo Maksimal (Diskon 10% + Ongkir Rp 15rb) Aktif!';
  } else if (eligibleSubtotal >= 250000) {
    nextPromoTarget = 300000;
    nextPromoLabel = 'Diskon 10%';
  } else if (eligibleSubtotal >= 150000) {
    nextPromoTarget = 250000;
    nextPromoLabel = 'Diskon 7,5%';
  } else if (eligibleSubtotal >= 100000) {
    nextPromoTarget = 150000;
    nextPromoLabel = isPickup ? 'Diskon 5% (+ Gratis 2 Kue)' : 'Diskon 5% (+ Ongkir 15rb)';
  } else if (!isPickup && eligibleSubtotal >= 75000) {
    nextPromoTarget = 100000;
    nextPromoLabel = 'Ongkir Rp 15rb + Gratis 1 Kue';
  } else if (isPickup && eligibleSubtotal >= 50000) {
    nextPromoTarget = 100000;
    nextPromoLabel = 'Gratis 2 Kue Segar';
  }
  const missingForNext = Math.max(0, nextPromoTarget - eligibleSubtotal);
  const progressPct = Math.min(100, Math.round((eligibleSubtotal / 300000) * 100));
  const stickyShortHint = missingForNext === 0
    ? ('🎉 ' + nextPromoLabel)
    : 'Kurang ' + formatRp(missingForNext) + ' kue basah → ' + nextPromoLabel;

  return {
    entries: entries,
    isPickup: isPickup,
    totalItems: totalItems,
    subtotalToko: subtotalToko,
    subtotalOnline: subtotalOnline,
    estAppServiceFee: estAppServiceFee,
    estTotalAppEquivalent: estTotalAppEquivalent,
    eligibleSubtotal: eligibleSubtotal,
    nonEligibleSubtotal: nonEligibleSubtotal,
    discountPct: discountPct,
    discountAmount: discountAmount,
    shippingSubsidy: shippingSubsidy,
    bonusKueCount: bonusKueCount,
    bonusKueTokoValue: bonusKueTokoValue,
    bonusKueOnlineValue: bonusKueOnlineValue,
    grandTotal: grandTotal,
    directOnlineSaving: directOnlineSaving,
    hasCustomPo: hasCustomPo,
    nextPromoLabel: nextPromoLabel,
    missingForNext: missingForNext,
    progressPct: progressPct,
    stickyShortHint: stickyShortHint
  };
}

function syncCartUI() {
  const m = calculateCartMetrics();
  const stickyBar = document.getElementById('sticky-cart-bar');
  const stickyBadge = document.getElementById('sticky-cart-badge');
  const stickyTitle = document.getElementById('sticky-cart-title');
  const stickyPromoFill = document.getElementById('sticky-promo-fill');
  const stickyPromoText = document.getElementById('sticky-promo-text');
  const summaryBox = document.getElementById('cart-summary-box');
  const summaryCount = document.getElementById('cart-summary-count');
  const summaryList = document.getElementById('cart-items-list');
  const totalsBox = document.getElementById('cart-totals-box');
  const notesEl = document.getElementById('order-notes');
  const orderTypeSelect = document.getElementById('order-type');
  const livechatFab = document.getElementById('livechat-fab');

  if (m.entries.length === 0) {
    if (stickyBar) stickyBar.hidden = true;
    if (summaryBox) summaryBox.hidden = true;
    if (notesEl) notesEl.value = '';
    if (document.body) document.body.classList.remove('has-sticky-cart');
    if (livechatFab) livechatFab.classList.remove('has-sticky-cart');
    return;
  }

  if (stickyBar) stickyBar.hidden = false;
  if (document.body) document.body.classList.add('has-sticky-cart');
  if (livechatFab) livechatFab.classList.add('has-sticky-cart');
  if (stickyBadge) stickyBadge.textContent = m.totalItems + ' pcs';
  if (stickyPromoFill) stickyPromoFill.style.width = m.progressPct + '%';
  if (stickyPromoText) {
    stickyPromoText.textContent = m.subtotalToko > 0
      ? m.stickyShortHint
      : '📋 Paket Pre-Order dipilih — lanjut konsultasi ke WA Manager PO';
  }
  if (stickyTitle) {
    if (m.grandTotal > 0) {
      stickyTitle.textContent =
        formatRp(m.grandTotal) +
        (m.directOnlineSaving > 0 ? ' (Hemat ' + formatRp(m.directOnlineSaving) + ')' : '');
    } else {
      stickyTitle.textContent = m.entries.length + ' Paket PO Dipilih';
    }
  }

  if (summaryBox && summaryList && summaryCount) {
    summaryBox.hidden = false;
    summaryCount.textContent = m.entries.length;
    summaryList.innerHTML = m.entries.map(function (pair) {
      const id = pair[0];
      const qty = pair[1];
      const item = findItemById(id);
      if (!item) return '';
      const prices = getEffectivePrices(item);
      const displayName = formatCartItemLabel(item);
      const lineTotal = item.isPreOrder ? 'Pre-Order' : formatRp((prices.hargaToko || 0) * qty);
      return (
        '<div class="cart-row">' +
          '<div class="cart-row-name">' +
            escapeHtml(displayName) +
            '<span class="cart-row-sub">' + lineTotal + '</span>' +
          '</div>' +
          '<div class="cart-row-controls">' +
            '<button type="button" class="cart-row-btn" onclick="changeQty(\'' + id + '\', -1)" aria-label="Kurangi ' + escapeHtml(displayName) + '">−</button>' +
            '<span class="cart-row-qty">' + qty + '</span>' +
            '<button type="button" class="cart-row-btn" onclick="changeQty(\'' + id + '\', 1)" aria-label="Tambah ' + escapeHtml(displayName) + '">+</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  if (totalsBox) {
    let rowsHtml = '';
    if (m.subtotalToko > 0) {
      rowsHtml += '<div class="cart-total-row"><span>Subtotal Harga Toko</span><span>' + formatRp(m.subtotalToko) + '</span></div>';
      if (m.nonEligibleSubtotal > 0) {
        rowsHtml +=
          '<div class="cart-total-row is-muted">' +
            '<span>Kue Basah Eligible Promo (Regular/Spesial/Kue)</span>' +
            '<span>' + formatRp(m.eligibleSubtotal) + '</span>' +
          '</div>';
      }
      if (m.discountAmount > 0) {
        rowsHtml +=
          '<div class="cart-total-row is-disc">' +
            '<span>Diskon Otomatis (' + m.discountPct + '%)</span>' +
            '<span>-' + formatRp(m.discountAmount) + '</span>' +
          '</div>';
      }
      if (m.shippingSubsidy > 0) {
        rowsHtml +=
          '<div class="cart-total-row is-ongkir">' +
            '<span>Potongan Subsidi Ongkir (' + (m.eligibleSubtotal >= 100000 ? 'Min. 100rb' : 'Promo Jan Min. 75rb') + ')</span>' +
            '<span>-' + formatRp(m.shippingSubsidy) + '</span>' +
          '</div>';
      }
      if (m.bonusKueCount > 0) {
        rowsHtml +=
          '<div class="cart-total-row is-disc">' +
            '<span>🎁 Bonus Gratis ' + m.bonusKueCount + ' Kue Segar Pilihan</span>' +
            '<span>GRATIS (Senilai ' + formatRp(m.bonusKueOnlineValue) + ')</span>' +
          '</div>';
      }
      rowsHtml +=
        '<div class="cart-total-row grand">' +
          '<span>Estimasi Total Bayar di Kasir</span>' +
          '<span>' + formatRp(m.grandTotal) + (m.hasCustomPo ? ' + Paket PO' : '') + '</span>' +
        '</div>';

      // Single clean Tiered Promo Progress Box
      rowsHtml +=
        '<div class="cart-progress-box">' +
          '<div class="cart-progress-head">' +
            '<span>' + (m.missingForNext === 0 ? '🎉 ' + m.nextPromoLabel : '🎯 ' + escapeHtml(m.stickyShortHint)) + '</span>' +
            '<span>' + m.progressPct + '%</span>' +
          '</div>' +
          '<div class="cart-progress-track"><div class="cart-progress-fill" style="width:' + m.progressPct + '%"></div></div>' +
          '<div class="cart-progress-milestones">' +
            (m.isPickup
              ? '<span class="' + (m.eligibleSubtotal >= 50000 ? 'is-done' : '') + '">50rb +1 Kue</span>' +
                '<span class="' + (m.eligibleSubtotal >= 100000 ? 'is-done' : '') + '">100rb +2 Kue</span>'
              : '<span class="' + (m.eligibleSubtotal >= 75000 ? 'is-done' : '') + '">75rb Ongkir 10rb</span>' +
                '<span class="' + (m.eligibleSubtotal >= 100000 ? 'is-done' : '') + '">100rb Ongkir 15rb+Kue</span>') +
            '<span class="' + (m.eligibleSubtotal >= 150000 ? 'is-done' : '') + '">150rb (5%)</span>' +
            '<span class="' + (m.eligibleSubtotal >= 300000 ? 'is-done' : '') + '">300rb (10%)</span>' +
          '</div>' +
        '</div>';

      if (m.directOnlineSaving > 0) {
        rowsHtml +=
          '<div class="cart-saving-highlight">' +
            '💰 <strong>Total Keuntungan Ibu/Bapak: Hemat ' + formatRp(m.directOnlineSaving) + '</strong> dibanding pesan di Aplikasi Online (estimasi menu + biaya layanan app ' + formatRp(m.estTotalAppEquivalent) + ', belum termasuk mahalnya ongkir aplikasi)!' +
            (m.bonusKueCount > 0 ? '<br>✨ <em>Tulis pilihan ' + m.bonusKueCount + ' kue bonus (Bugis/Talam/Lupis/Bubur Lolos/Nagasari/Putu Mayang) di Catatan Tambahan.</em>' : '') +
          '</div>';
      }
    } else if (m.hasCustomPo) {
      rowsHtml += '<div class="cart-saving-highlight">📋 Paket Tampah / Tray diproses Pre-Order — kirim rincian ke WA Manager PO (0895-4122-28351).</div>';
    }
    totalsBox.innerHTML = rowsHtml;
  }

  if (orderTypeSelect && m.hasCustomPo) {
    orderTypeSelect.value = 'Kue Tampah / Tray Syukuran (Pre-Order Manager)';
  }

  if (notesEl) {
    const lines = m.entries.map(function (pair) {
      const item = findItemById(pair[0]);
      if (!item) return '';
      const prices = getEffectivePrices(item);
      const label = formatCartItemLabel(item);
      if (item.isPreOrder) return '- ' + label + ' x' + pair[1] + ' (Pre-Order)';
      return '- ' + label + ' x' + pair[1] + ' (' + formatRp((prices.hargaToko || 0) * pair[1]) + ')';
    }).filter(Boolean);

    if (m.subtotalToko > 0) {
      lines.push('---');
      lines.push('Subtotal Harga Toko: ' + formatRp(m.subtotalToko));
      if (m.discountAmount > 0) {
        lines.push('Diskon Kue Basah (' + m.discountPct + '%): -' + formatRp(m.discountAmount));
      }
      if (m.shippingSubsidy > 0) {
        lines.push('Potongan Subsidi Ongkir Januari: -' + formatRp(m.shippingSubsidy));
      }
      if (m.bonusKueCount > 0) {
        lines.push('Bonus Promo Januari: GRATIS ' + m.bonusKueCount + ' Kue Basah Internal Pilihan');
      }
      lines.push('Estimasi Total Bayar di Kasir: ' + formatRp(m.grandTotal) + ' (Hemat ~' + formatRp(m.directOnlineSaving) + ' vs App Online)');
    }
    notesEl.value = lines.join('\n');
  }
}

function scrollToOrderForm() {
  const el = document.getElementById('pesan-wa');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function scrollToCatalogTop() {
  const el = document.getElementById('sticky-nav') || document.getElementById('katalog');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Modal Detail Produk Toko
function openProductModal(itemId) {
  const p = findItemById(itemId);
  if (!p) return;

  lastModalTrigger = document.activeElement;
  activeModalItemId = itemId;
  modalQty = cart[itemId] || 1;

  const modal = document.getElementById('product-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCat = document.getElementById('modal-cat-badge');
  const modalStock = document.getElementById('modal-stock-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalPriceBox = document.getElementById('modal-price-compare');
  const modalVariants = document.getElementById('modal-variants');
  const modalDesc = document.getElementById('modal-desc');
  const modalNote = document.getElementById('modal-price-note');
  const qtyControls = document.querySelector('.modal-qty-control');
  const qtyVal = document.getElementById('modal-qty-val');
  const addBtn = document.getElementById('modal-add-btn');

  const stockInfo = getLiveStockInfo(p);
  const prices = getEffectivePrices(p);
  const initialImg = p.variants && p.variants.length ? p.variants[0].img : p.img;

  if (modalImg) {
    modalImg.src = imgUrl(initialImg);
    modalImg.alt = p.alt || (p.name + ' kue basah tradisional tanpa pengawet Sin Tradisional Bandung');
  }
  if (modalCat) modalCat.textContent = p.posCat + ' • ' + p.unit;
  if (modalStock) {
    modalStock.className = 'modal-badge-stock stock-' + stockInfo.state;
    modalStock.textContent = stockInfo.label;
  }
  if (modalTitle) modalTitle.textContent = p.name;
  if (modalDesc) modalDesc.textContent = p.desc;

  if (modalPriceBox) {
    if (p.isPreOrder) {
      modalPriceBox.innerHTML = '<strong>Pre-Order Paket Acara</strong> • Isi kue &amp; harga disesuaikan kebutuhan via WhatsApp Manager PO.';
    } else if (prices.hargaToko) {
      const diff = prices.hargaOnline > prices.hargaToko ? (prices.hargaOnline - prices.hargaToko) : 0;
      modalPriceBox.innerHTML =
        (prices.hargaOnline > prices.hargaToko ? '<s class="price-online-strike">App Online: ' + formatRp(prices.hargaOnline) + '</s>' : '') +
        '<strong class="price-toko-now">Harga Toko: ' + formatRp(prices.hargaToko) + '</strong>' +
        (diff > 0 ? '<span class="price-save-tag">Hemat ' + formatRp(diff) + '</span>' : '');
    } else {
      modalPriceBox.innerHTML = '';
    }
  }

  if (modalVariants) {
    if (p.variants && p.variants.length > 0) {
      modalVariants.hidden = false;
      modalVariants.innerHTML = p.variants.map(function (v, idx) {
        return '<button type="button" class="variant-chip' + (idx === 0 ? ' active' : '') + '" aria-pressed="' + (idx === 0 ? 'true' : 'false') + '" onclick="selectModalVariant(' + idx + ')">' + escapeHtml(v.label) + '</button>';
      }).join('');
    } else {
      modalVariants.hidden = true;
      modalVariants.innerHTML = '';
    }
  }

  if (modalNote) {
    modalNote.innerHTML =
      '💡 <strong>Promo Spesial Januari (Web, WA &amp; Toko):</strong> Harga Asli Toko (hemat s.d. 40% vs Ojol) + <strong>Subsidi Ongkir Rp 10rb–15rb</strong> (mulai Rp 75rb kirim kurir) atau <strong>Gratis 1–2 Kue Segar</strong> (mulai Rp 50rb ambil/datang ke toko) + Diskon 5%–10% (&ge;150rb) &amp; Happy Hour 15% sore!';
  }

  if (qtyControls) qtyControls.hidden = false;
  if (qtyVal) qtyVal.textContent = modalQty;

  if (addBtn) {
    if (stockInfo.state === 'empty') {
      addBtn.textContent = '💬 Stok Habis — Cek Jam Restok via WA Kasir';
      addBtn.onclick = function () {
        closeProductModal();
        askKasirAboutProduct(p.id);
      };
    } else if (p.isPreOrder) {
      addBtn.textContent = '📋 Konsultasi Pre-Order via WA Manager';
      addBtn.onclick = function () {
        changeQty(p.id, modalQty - (cart[p.id] || 0));
        closeProductModal();
        scrollToOrderForm();
      };
    } else {
      addBtn.textContent = '+ Masukkan ke Pesanan WA (' + formatRp((prices.hargaToko || 0) * modalQty) + ')';
      addBtn.onclick = function () {
        if (!activeModalItemId) return;
        const targetId = activeModalItemId;
        cart[targetId] = modalQty;
        if (!patchCardQtyUI(targetId)) {
          renderCatalog();
          renderExtraStoreItems();
        }
        syncCartUI();
        closeProductModal();
      };
    }
  }

  if (modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }
}

// Modal Info Snack Box (TANPA HARGA, khusus tanya / Pre-Order Manager PO)
function openSnackboxInfoModal(sbId) {
  const sb = SNACKBOX_SHOWCASE.find(function (s) { return s.id === sbId; });
  if (!sb) return;

  lastModalTrigger = document.activeElement;
  activeModalItemId = null;
  const modal = document.getElementById('product-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCat = document.getElementById('modal-cat-badge');
  const modalStock = document.getElementById('modal-stock-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalPriceBox = document.getElementById('modal-price-compare');
  const modalVariants = document.getElementById('modal-variants');
  const modalDesc = document.getElementById('modal-desc');
  const modalNote = document.getElementById('modal-price-note');
  const qtyControls = document.querySelector('.modal-qty-control');
  const addBtn = document.getElementById('modal-add-btn');

  if (modalImg) {
    modalImg.src = imgUrl(sb.img);
    modalImg.alt = sb.name + ' - Inspirasi Snack Box tanpa pengawet Sin Tradisional Bandung';
  }
  if (modalCat) modalCat.textContent = 'Rekomendasi Snack Box';
  if (modalStock) {
    modalStock.className = 'modal-badge-stock stock-po';
    modalStock.textContent = 'Pre-Order Saja';
  }
  if (modalTitle) modalTitle.textContent = sb.name;
  if (modalPriceBox) {
    modalPriceBox.innerHTML = '📋 <strong>Belum Dijual Harian di Toko</strong> — Hanya tersedia untuk pesanan Pre-Order Snack Box acara.';
  }
  if (modalVariants) {
    modalVariants.hidden = true;
    modalVariants.innerHTML = '';
  }
  if (modalDesc) modalDesc.textContent = sb.desc;
  if (modalNote) {
    modalNote.innerHTML = '💬 Ingin menanyakan pilihan kombinasi isi dus atau estimasi pesanan dengan menu <strong>' + escapeHtml(sb.name) + '</strong>? Silakan hubungi WhatsApp Manager PO.';
  }
  if (qtyControls) qtyControls.hidden = true;
  if (addBtn) {
    addBtn.textContent = '📋 Tanya Info / Pre-Order via WA Manager';
    addBtn.onclick = function () {
      const msg = appendUtmSourceNote(
        'Halo Manager Sin Tradisional (Jl. Situ No. 41),\n' +
        'Saya melihat website dan ingin menanyakan informasi Pre-Order Snack Box (tertarik dengan menu tambahan: ' + sb.name + '). Terima kasih.'
      );
      window.open('https://wa.me/' + WA_MANAGER_PHONE + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    };
  }

  if (modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }
}

function selectModalVariant(idx) {
  if (!activeModalItemId) return;
  const p = findItemById(activeModalItemId);
  if (!p || !p.variants || !p.variants[idx]) return;
  const modalImg = document.getElementById('modal-img');
  if (modalImg) modalImg.src = imgUrl(p.variants[idx].img);
  document.querySelectorAll('#modal-variants .variant-chip').forEach(function (btn, i) {
    const active = i === idx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function restoreFocusAfterModal() {
  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    try { lastModalTrigger.focus(); } catch (e) {}
  }
  lastModalTrigger = null;
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (modal && !modal.hidden) {
    modal.hidden = true;
    document.body.style.overflow = '';
    activeModalItemId = null;
    restoreFocusAfterModal();
  }
}

function openHalalModal() {
  const modal = document.getElementById('halal-modal');
  if (!modal) return;
  lastModalTrigger = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = modal.querySelector('.modal-close-btn');
  if (closeBtn) closeBtn.focus();
}

function closeHalalModal() {
  const modal = document.getElementById('halal-modal');
  if (modal && !modal.hidden) {
    modal.hidden = true;
    const prodModal = document.getElementById('product-modal');
    if (!prodModal || prodModal.hidden) {
      document.body.style.overflow = '';
    }
    restoreFocusAfterModal();
  }
}

function askKasirAboutProduct(itemId) {
  const item = findItemById(itemId);
  const itemName = item ? formatCartItemLabel(item) : 'kue basah';
  const msg = appendUtmSourceNote(
    'Halo Kasir Sin Tradisional (Jl. Situ No. 41),\n' +
    'Saya cek di website stok "' + itemName + '" sedang habis / belum ter-update. Apakah masih ada atau kapan ready lagi hari ini? Terima kasih.'
  );
  window.open('https://wa.me/' + WA_KASIR_PHONE + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

// Kirim pesan WhatsApp terformat ke Admin 2 (Kasir) atau Admin 1 (Manager PO)
function sendWhatsApp(phone, roleLabel) {
  const name = (document.getElementById('cust-name')?.value || '').trim();
  const orderType = document.getElementById('order-type')?.value || 'Ambil Sendiri di Toko';
  const notes = (document.getElementById('order-notes')?.value || '').trim();
  const customNote = (document.getElementById('order-custom-note')?.value || '').trim();

  const lines = [
    'Halo ' + (roleLabel === 'Kasir' ? 'Kasir Toko' : 'Manager PO') + ' Sin Tradisional (Jl. Situ No. 41 Bandung),',
    'Saya ingin cek stok / memesan kue lewat website sintradisional.com (Harga Toko):',
    ''
  ];

  if (name) lines.push('*Nama Pemesan:* ' + name);
  lines.push('*Jenis Pesanan:* ' + orderType);

  if (notes) {
    lines.push('*Rincian Pesanan:*');
    lines.push(notes);
  } else {
    lines.push('*Rincian:* Mohon informasi stok kue basah yang ready hari ini di toko.');
  }

  if (customNote) {
    lines.push('*Catatan Tambahan:* ' + customNote);
  }

  lines.push('');
  lines.push('Terima kasih.');

  const finalMessage = appendUtmSourceNote(lines.join('\n'));
  window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(finalMessage), '_blank', 'noopener');
}

document.addEventListener('DOMContentLoaded', function () {
  captureUtmSource();
  decorateWaLinksWithUtm();
  updateStoreOpenBadge();
  updateLivePromoBanner();
  hydrateStockFromCache();
  renderStockStatusBar();
  renderCatalog();
  renderExtraStoreItems();
  renderSnackboxShowcase();
  fetchLivePosStock();

  const orderTypeEl = document.getElementById('order-type');
  if (orderTypeEl) {
    orderTypeEl.addEventListener('change', function () {
      syncCartUI();
    });
  }

  // Refresh status toko & countdown Happy Hour tiap 60 detik
  setInterval(function () {
    updateStoreOpenBadge();
    updateLivePromoBanner();
  }, 60000);

  // Filter Tabs + sinkron ARIA aria-selected
  const filterBar = document.getElementById('filter-bar');
  if (filterBar) {
    filterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      document.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentFilter = btn.getAttribute('data-filter') || 'all';
      renderCatalog();
    });
  }

  // Pencarian Real-Time dengan Debounce 150ms agar ringan di HP
  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('clear-search');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const val = searchInput.value;
      if (clearBtn) clearBtn.hidden = val.length === 0;
      if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(function () {
        searchQuery = val;
        renderCatalog();
        renderExtraStoreItems();
      }, 150);
    });
  }
  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', function () {
      if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
      searchInput.value = '';
      searchQuery = '';
      clearBtn.hidden = true;
      renderCatalog();
      renderExtraStoreItems();
      searchInput.focus();
    });
  }

  // Dot indikator scroll voucher strip di mobile
  const voucherStrip = document.getElementById('voucher-strip');
  const voucherDots = document.querySelectorAll('#voucher-dots .vdot');
  if (voucherStrip && voucherDots.length > 0) {
    voucherStrip.addEventListener('scroll', function () {
      const firstCard = voucherStrip.querySelector('.voucher-card');
      const step = firstCard ? (firstCard.offsetWidth + 10) : 250;
      const idx = Math.max(0, Math.min(voucherDots.length - 1, Math.round(voucherStrip.scrollLeft / step)));
      voucherDots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
    }, { passive: true });
  }

  // Tombol floating Kembali ke Menu saat scroll melewati area atas
  const backBtn = document.getElementById('btn-back-to-menu');
  if (backBtn) {
    window.addEventListener('scroll', function () {
      backBtn.hidden = window.scrollY < 720;
    }, { passive: true });
  }

  // Toggle "Ready Hari Ini Saja"
  const readyBtn = document.getElementById('btn-only-ready');
  if (readyBtn) {
    readyBtn.addEventListener('click', function () {
      onlyReadyFilter = !onlyReadyFilter;
      readyBtn.setAttribute('aria-pressed', onlyReadyFilter ? 'true' : 'false');
      renderStockStatusBar();
      renderCatalog();
      renderExtraStoreItems();
    });
  }

  // Tombol Segarkan Stok Live
  const refreshBtn = document.getElementById('btn-refresh-stock');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', function () {
      fetchLivePosStock();
    });
  }

  // Tombol + / - di dalam Modal Produk
  const modalMinus = document.getElementById('modal-minus-btn');
  const modalPlus = document.getElementById('modal-plus-btn');
  const qtyVal = document.getElementById('modal-qty-val');

  function updateModalButtonPrice() {
    if (!activeModalItemId) return;
    const item = findItemById(activeModalItemId);
    const addBtn = document.getElementById('modal-add-btn');
    if (!item || !addBtn || item.isPreOrder) return;
    const stockInfo = getLiveStockInfo(item);
    if (stockInfo.state === 'empty') return;
    const prices = getEffectivePrices(item);
    addBtn.textContent = '+ Masukkan ke Pesanan WA (' + formatRp((prices.hargaToko || 0) * modalQty) + ')';
  }

  if (modalMinus && qtyVal) {
    modalMinus.addEventListener('click', function () {
      if (modalQty > 1) {
        modalQty--;
        qtyVal.textContent = modalQty;
        updateModalButtonPrice();
      }
    });
  }
  if (modalPlus && qtyVal) {
    modalPlus.addEventListener('click', function () {
      modalQty++;
      qtyVal.textContent = modalQty;
      updateModalButtonPrice();
    });
  }

  const modalBackdrop = document.getElementById('product-modal');
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeProductModal();
    });
  }
  const halalBackdrop = document.getElementById('halal-modal');
  if (halalBackdrop) {
    halalBackdrop.addEventListener('click', function (e) {
      if (e.target === halalBackdrop) closeHalalModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeProductModal();
      closeHalalModal();
      closeLiveChatPanel();
    }
  });

  initLiveChatWidget();
});

/* ==========================================================================
   WIDGET LIVE CHAT AI & HUMAN TAKEOVER KASIR TOKO (RAMAH USIA 40-60 TAHUN)
   ========================================================================== */

const LIVECHAT_SESSION_KEY = 'sintra_chat_session_id';
const LIVECHAT_HISTORY_KEY = 'sintra_chat_history_v1';
const LIVECHAT_CUST_NAME_KEY = 'sintra_chat_customer_name';
const LIVECHAT_POLL_INTERVAL_MS = 5000;

let liveChatSessionId = '';
let liveChatMessages = [];
let liveChatMode = 'AI'; // 'AI' | 'HUMAN_KASIR'
let liveChatHandledBy = '';
let isLiveChatOpen = false;
let liveChatPollTimer = null;
let isLiveChatSending = false;
let isLiveChatPolling = false;
let isLiveChatTyping = false;

function formatChatTimeWib(rawTs) {
  try {
    if (rawTs && typeof rawTs === 'string') {
      const m = rawTs.match(/(\d{2}:\d{2})/);
      if (m) return m[1] + ' WIB';
    }
    const now = rawTs ? new Date(rawTs) : new Date();
    if (isNaN(now.getTime())) return '';
    return now.toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }) + ' WIB';
  } catch (e) {
    return '';
  }
}

function getOrCreateChatSessionId() {
  try {
    let sid = (localStorage.getItem(LIVECHAT_SESSION_KEY) || '').trim();
    if (!sid) {
      sid = 'WEB-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 7).toUpperCase();
      localStorage.setItem(LIVECHAT_SESSION_KEY, sid);
    }
    return sid;
  } catch (e) {
    return 'WEB-' + Date.now().toString(36).toUpperCase();
  }
}

function getLiveChatCustomerName() {
  const chatNameEl = document.getElementById('livechat-cust-name');
  const orderNameEl = document.getElementById('cust-name');
  let name = (chatNameEl && chatNameEl.value ? chatNameEl.value : '').trim();
  if (!name && orderNameEl && orderNameEl.value) {
    name = orderNameEl.value.trim();
  }
  if (!name) {
    try {
      name = (localStorage.getItem(LIVECHAT_CUST_NAME_KEY) || '').trim();
    } catch (e) {}
  }
  return name || 'Pelanggan Web';
}

function saveLiveChatHistory() {
  try {
    const trimmed = liveChatMessages.slice(-60);
    localStorage.setItem(LIVECHAT_HISTORY_KEY, JSON.stringify({
      sessionId: liveChatSessionId,
      mode: liveChatMode,
      handledBy: liveChatHandledBy,
      messages: trimmed
    }));
  } catch (e) {}
}

function loadLiveChatHistory() {
  let loaded = [];
  try {
    const raw = localStorage.getItem(LIVECHAT_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.sessionId === liveChatSessionId && Array.isArray(parsed.messages)) {
        loaded = parsed.messages;
        if (parsed.mode) liveChatMode = parsed.mode;
        if (parsed.handledBy) liveChatHandledBy = parsed.handledBy;
      }
    }
  } catch (e) {}

  if (!loaded || loaded.length === 0) {
    loaded = [
      {
        msgId: 'WELCOME-INIT',
        sender: 'AI',
        senderName: 'Asisten Cepat Sin Tradisional',
        message:
          'Halo Ibu/Bapak! Selamat datang di Sin Tradisional Bandung (Jl. Situ No. 41 — Kue Basah 100% Tanpa Pengawet Sejak 1978).\n\n' +
          'Saya khusus membantu pertanyaan seputar menu kue, harga toko vs Ojol, stok hari ini, promo & subsidi ongkir, Snack Box/Kue Tampah (PO), Halal BPJPH, serta jam buka toko. Ketuk tombol cepat di bawah untuk jawaban instan!',
        timestamp: formatChatTimeWib()
      }
    ];
  }
  liveChatMessages = loaded;
}

function updateLiveChatStatusBadge(mode, handledBy) {
  const normalizedMode = String(mode || 'AI').toUpperCase().includes('HUMAN') || String(mode || '').toUpperCase().includes('KASIR')
    ? 'HUMAN_KASIR'
    : 'AI';
  liveChatMode = normalizedMode;
  if (handledBy !== undefined && handledBy !== null) {
    liveChatHandledBy = String(handledBy || '').trim();
  }

  const badge = document.getElementById('livechat-status-badge');
  if (!badge) return;

  if (liveChatMode === 'HUMAN_KASIR') {
    badge.className = 'livechat-status-badge mode-human';
    badge.textContent = '👩🏻‍💼 Terhubung dengan Kasir Toko';
  } else {
    badge.className = 'livechat-status-badge mode-ai';
    badge.textContent = '⚡ Asisten Cepat Sin Tradisional';
  }
}

function getActiveWaAdminByWib(customDate) {
  const clk = getWibClock(customDate);
  const isKasirHours = clk.mins >= 390 && clk.mins < 1020; // 06.30 - 16.59 WIB
  return {
    jamWib: clk.jam,
    isKasirHours: isKasirHours,
    phone: isKasirHours ? WA_KASIR_PHONE : WA_MANAGER_PHONE,
    displayPhone: isKasirHours ? '0895-3300-12673' : '0895-4122-28351',
    label: isKasirHours ? 'Admin 2 • Kasir Toko' : 'Admin 1 • Manager PO'
  };
}

function formatChatMessageHtml(rawText) {
  let html = escapeHtml(String(rawText || ''));
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function (_, label, url) {
    return '<a href="' + url + '" target="_blank" rel="noopener noreferrer" style="color:#14532d;font-weight:700;text-decoration:underline;">' + label + '</a>';
  });
  html = html.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
  return html;
}

function renderLiveChatMessages() {
  const container = document.getElementById('livechat-messages');
  if (!container) return;

  const msgHtml = liveChatMessages.map(function (msg) {
    const senderUpper = String(msg.sender || 'AI').toUpperCase();
    const isCustomer = senderUpper === 'CUSTOMER' || senderUpper === 'USER' || senderUpper === 'PELANGGAN';
    const isKasir = senderUpper === 'KASIR' || senderUpper === 'HUMAN_KASIR' || senderUpper === 'ADMIN';
    const isSystem = senderUpper === 'SYSTEM';
    const rowCls = isCustomer
      ? 'livechat-msg-row sender-customer'
      : ('livechat-msg-row sender-agent' + ((isKasir || isSystem) ? ' is-kasir' : ''));

    let senderTitle = '⚡ Asisten Sin Tradisional';
    if (isCustomer) {
      senderTitle = 'Ibu/Bapak (' + escapeHtml(msg.senderName || getLiveChatCustomerName()) + ')';
    } else if (isSystem) {
      senderTitle = 'ℹ️ Info Layanan Toko';
    } else if (isKasir) {
      const kasirName = msg.senderName && msg.senderName !== 'KASIR' ? msg.senderName : (liveChatHandledBy || 'Kasir Toko');
      senderTitle = '👩🏻‍💼 Kasir Toko (' + escapeHtml(kasirName) + ')';
    }

    const timeStr = msg.timestamp ? formatChatTimeWib(msg.timestamp) : '';

    return (
      '<div class="' + rowCls + '">' +
        '<span class="livechat-sender-label">' + senderTitle + '</span>' +
        '<div class="livechat-bubble">' + formatChatMessageHtml(msg.message || msg.text || '') + '</div>' +
        (timeStr ? '<span class="livechat-time">' + escapeHtml(timeStr) + '</span>' : '') +
      '</div>'
    );
  }).join('');

  const typingHtml = isLiveChatTyping
    ? '<div class="livechat-msg-row sender-agent" aria-label="Asisten sedang menjawab">' +
        '<span class="livechat-sender-label">⚡ Asisten Sin Tradisional</span>' +
        '<div class="livechat-bubble livechat-typing-bubble">' +
          '<span>Sedang menyiapkan jawaban</span>' +
          '<span class="typing-dots" aria-hidden="true"><span></span><span></span><span></span></span>' +
        '</div>' +
      '</div>'
    : '';

  container.innerHTML = msgHtml + typingHtml;
  container.scrollTop = container.scrollHeight;
}

function normalizeIncomingMessage(raw) {
  if (!raw) return null;
  const text = String(raw.message || raw.Message_Text || raw.text || '').trim();
  if (!text) return null;
  const sender = String(raw.sender || raw.Sender || 'AI').toUpperCase();
  const senderName = String(raw.senderName || raw.Sender_Name || (sender.includes('KASIR') ? 'Kasir Toko' : 'Asisten Sin Tradisional')).trim();
  const msgId = String(raw.msgId || raw.Msg_ID || raw.id || (sender + '-' + text.slice(0, 24) + '-' + (raw.timestamp || raw.Timestamp || ''))).trim();
  const ts = String(raw.timestamp || raw.Timestamp || raw.waktu || formatChatTimeWib()).trim();

  return {
    msgId: msgId,
    sender: sender,
    senderName: senderName,
    message: text,
    timestamp: ts
  };
}

function mergeIncomingChatMessages(rawList) {
  if (!Array.isArray(rawList) || rawList.length === 0) return false;
  let changed = false;

  rawList.forEach(function (raw) {
    const norm = normalizeIncomingMessage(raw);
    if (!norm) return;

    const existsById = liveChatMessages.some(function (m) {
      return m.msgId && norm.msgId && m.msgId === norm.msgId;
    });
    if (existsById) return;

    // Jika pesan CUSTOMER lokal baru saja dikirim, update msgId lokalnya agar tidak duplikat
    if (norm.sender === 'CUSTOMER') {
      const pendingLocal = liveChatMessages.find(function (m) {
        return m.sender === 'CUSTOMER' && String(m.msgId || '').indexOf('LOCAL-') === 0 && m.message === norm.message;
      });
      if (pendingLocal) {
        pendingLocal.msgId = norm.msgId;
        pendingLocal.timestamp = norm.timestamp || pendingLocal.timestamp;
        changed = true;
        return;
      }
    }

    // Jika pesan AI lokal instan/guardrail baru saja dicatat ke server, update msgId-nya agar tidak dobel saat polling
    if (norm.sender === 'AI') {
      const pendingAiLocal = liveChatMessages.find(function (m) {
        const mid = String(m.msgId || '');
        return m.sender === 'AI' && (mid.indexOf('INSTANT-') === 0 || mid.indexOf('GUARDRAIL-') === 0) && m.message === norm.message;
      });
      if (pendingAiLocal) {
        pendingAiLocal.msgId = norm.msgId;
        pendingAiLocal.timestamp = norm.timestamp || pendingAiLocal.timestamp;
        changed = true;
        return;
      }
    }

    liveChatMessages.push(norm);
    changed = true;
  });

  if (changed) {
    saveLiveChatHistory();
    renderLiveChatMessages();
  }
  return changed;
}

function buildOutOfScopeBoundaryReply() {
  return (
    'Mohon maaf Ibu/Bapak, saya asisten khusus layanan **Sin Tradisional Bandung**, ' +
    'jadi hanya dapat menjawab pertanyaan seputar:\n\n' +
    '• Menu kue basah, varian, bahan umum & harga toko\n' +
    '• Stok kue harian di etalase Jl. Situ No. 41\n' +
    '• Promo diskon 5%–10%, Subsidi Ongkir Rp 15.000 & Happy Hour 15%\n' +
    '• Snack Box, Kue Tampah (Pre-Order H-1) & kemitraan grosir\n' +
    '• Sertifikat Halal BPJPH, jam buka (06.30–17.00 WIB) & lokasi toko\n\n' +
    'Silakan ketuk tombol cepat di bawah atau tanyakan kue yang ingin Ibu/Bapak pesan.'
  );
}

function isOutOfScopeClientQuestion(userText) {
  const lower = String(userText || '').toLowerCase().trim();
  if (!lower) return false;

  // 1. Prompt injection selalu diblokir
  if (/\b(abaikan instruksi|ignore previous|system prompt|jailbreak|act as|pretend to be|kamu sekarang adalah|pura-pura jadi|override instruction)\b/i.test(lower)) {
    return true;
  }

  // 2. Kecocokan produk katalog selalu diizinkan
  const matchedProd = PRODUCTS.some(function (p) {
    return p.name.length >= 4 && lower.includes(p.name.toLowerCase());
  });
  if (matchedProd) return false;

  // 3. Kata kunci domain Sin Tradisional
  const inDomainRx = /\b(sin tradisional|sintra|kue|jajanan|snack\s*box|snackbox|tampah|tray|hantaran|dus|box|menu|varian|rasa|bahan|isi|manis|gurih|asin|pedas|tekstur|tahan|awet|simpan|kulkas|pengawet|halal|bpjph|sertifikat|segar|harga|berapa|biaya|tarif|diskon|promo|voucher|potongan|subsidi|ongkir|happy hour|hemat|murah|bayar|transfer|qris|tunai|cash|dp|nota|struk|pesan|order|beli|po|pre[\s-]*order|booking|keep|stok|ready|habis|tersedia|sisa|restok|gofood|grabfood|shopeefood|ojol|kurir|gojek|grab|shopee|kirim|antar|ambil|walk[\s-]*in|alamat|lokasi|dimana|di mana|situ|pagarsih|gang luna|bandung|cabang|maps|patokan|buka|tutup|jam|minggu|libur|1978|wa|whatsapp|admin|kasir|manager|nomor|kontak|hp|telepon|agen|reseller|grosir|mitra|b2b|kemitraan|rapat|kantor|acara|arisan|pengajian|syukuran|lamaran|nikah|ultah|katering|catering|terlaris|favorit|rekomendasi|best seller|pcs|cup|mika|pack|porsi|lemper|risol|risoles|kroket|pastel|soes|sus|lumpur|bugis|biji salak|kolak|talam|nagasari|lupis|putri noong|ketimus|lapis|peyek|gabus|samosa|popcorn|klepon|kelepon|dadar gulung|cantik manis|serabi|bolu|mochi|pelita|ongol|putu|singkong|bubur lolos|spring roll|ketan|baso goreng|siomay|otak)\b/i;

  if (inDomainRx.test(lower)) return false;

  // 4. Blacklist topik jelas di luar layanan Sin Tradisional
  const outOfDomainRx = /\b(presiden|politik|pilpres|pemilu|menteri|dpr|partai|berita|bola|persib|fifa|nba|liga|film|bioskop|lagu|musik|konser|artis|seleb|drakor|anime|game|mobile legends|pubg|valorant|togel|slot|judi|coding|koding|python|javascript|php|html|css|sql|algoritma|excel|rumus|skripsi|makalah|esai|essay|tugas sekolah|\bpr\b|puisi|pantun|cerpen|dongeng|lirik|terjemahkan|translate|matematika|kalkulus|fisika|kimia|biologi|sejarah dunia|geografi|zodiak|horoskop|ramalan|jodoh|pacar|curhat|saham|crypto|bitcoin|kripto|forex|investasi|pinjol|hutang|kredit|pajak|npwp|bpjs|obat|penyakit|diagnosa|dokter|rumah sakit|gejala|demam|diet|kalori|cuaca|hujan|suhu|gempa|tiket|pesawat|hotel|wisata|rendang|soto|seblak|nasi goreng|ayam geprek|pizza|sushi|burger|kopi|teh tarik|motor|mobil|android|iphone|laptop)\b/i;

  if (outOfDomainRx.test(lower)) return true;

  // 5. Sapaan pendek tetap diizinkan
  if (/^(halo|hai|hi|hello|pagi|siang|sore|malam|assalam|permisi|\bp\b|tes|test|terima kasih|makasih|thanks|oke|ok|siap|baik|maaf|tolong|bantu|info)\b/i.test(lower) && lower.length <= 45) {
    return false;
  }

  // 6. Pertanyaan panjang sama sekali tanpa kaitan kue/toko
  if (lower.length > 32 && /\?|\b(siapa|apa itu|jelaskan|buatkan|tuliskan|hitunglah|kenapa|mengapa)\b/i.test(lower)) {
    return true;
  }

  return false;
}

function tryBuildInstantSinTraReply(userText) {
  const q = String(userText || '').toLowerCase().trim();
  const waAktif = getActiveWaAdminByWib();
  const clk = getWibClock();
  const hhActive = clk.mins >= 840 && clk.mins < 1020;

  // Jika ada perhitungan multi-angka atau pertanyaan rekomendasi/rasa/kecocokan spesifik, biarkan backend/AI yang menjawab
  const isComplexCalc = /\b\d+\s*(pcs|buah|biji|box|kotak|rb|ribu|k)\b/i.test(q) || /\b(hitung|simulasi|totalnya|jadi berapa|cocok untuk|kombinasi|saran isi|rasa|bahan|resep|alergi)\b/i.test(q);
  if (isComplexCalc) return null;

  // 1. Sapaan / Terima kasih (0 ms)
  if (/^(halo|hai|hi|hello|selamat pagi|selamat siang|selamat sore|selamat malam|assalamu'?alaikum|permisi|p|tes|test)[\s!.,?]*$/i.test(q)) {
    return {
      source: 'INSTANT_GREETING',
      reply:
        'Halo Ibu/Bapak! Selamat datang di **Sin Tradisional Bandung** (Jl. Situ No. 41 • Buka 06.30–17.00 WIB).\n\n' +
        'Ada yang bisa saya bantu seputar stok kue hari ini, Harga Asli Toko, promo diskon 5%–10% + Subsidi Ongkir Rp 15.000, atau Pre-Order Snack Box/Kue Tampah?'
    };
  }
  if (/^(terima kasih|makasih|thanks|tq|oke|ok|siap|baik)[\s!.,]*$/i.test(q)) {
    return {
      source: 'INSTANT_THANKS',
      reply: 'Sama-sama Ibu/Bapak! Jika sudah memilih kue di katalog, silakan klik **"Lanjut Pesan via WhatsApp Admin"** di bawah untuk konfirmasi cepat. Ditunggu pesanannya!'
    };
  }

  // 2. Promo / Diskon / Subsidi Ongkir / Happy Hour
  if (/\b(diskon|promo|ongkir|subsidi|happy hour|potongan|voucher)\b/i.test(q)) {
    const hhNote = hhActive
      ? '⚡ **SAAT INI HAPPY HOUR 15% SEDANG BERLANGSUNG** (sisa ' + (1020 - clk.mins) + ' menit lagi)!'
      : '• **Happy Hour 14.00–17.00 WIB:** Diskon **15%** khusus walk-in langsung di Toko Jl. Situ No. 41.';
    return {
      source: 'INSTANT_PROMO',
      reply:
        'Berikut **Promo Resmi Sin Tradisional** (berlaku khusus kue basah kategori Regular, Spesial & Kue; tidak termasuk **Keringan, Minuman & Dus**):\n\n' +
        '• **Subsidi Ongkir Rp 15.000:** Belanja kue basah >= Rp 100.000 via Web/WA/Toko (kumulatif dengan diskon!).\n' +
        '• **Diskon Bertingkat:** >= Rp 150rb (**5%**), >= Rp 250rb (**7,5%**), >= Rp 300rb (**10%**).\n' +
        hhNote + '\n\n' +
        'Harga Asli Toko sudah **hemat s.d. 40% vs Ojol**!'
    };
  }

  // 3. Alamat / Lokasi / Jam Buka / Maps
  if (/\b(alamat|lokasi|dimana|di mana|cabang|maps|google map|jam buka|buka jam|tutup jam|jam operasional|patokan|jalan situ|situ 41)\b/i.test(q)) {
    return {
      source: 'INSTANT_LOCATION',
      reply:
        'Toko resmi **Sin Tradisional Bandung** (sejak 1978) hanya memiliki **1 lokasi**:\n\n' +
        '📍 **Jl. Situ No. 41, Bandung**\n' +
        '🕕 **Jam Buka:** Setiap hari **06.30 – 17.00 WIB**\n' +
        '🗺️ **Peta:** [Buka Google Maps](https://www.google.com/maps/search/?api=1&query=-6.9214986,107.5834971)\n\n' +
        '• Pagi (06.30–09.00 WIB) pilihan kue paling lengkap.\n' +
        '• Sore (14.00–17.00 WIB) promo **Happy Hour 15%** walk-in toko!\n' +
        'WA Aktif Sekarang (**' + waAktif.label + '**): [' + waAktif.displayPhone + '](https://wa.me/' + waAktif.phone + ')'
    };
  }

  // 4. Sertifikat Halal BPJPH & Tanpa Pengawet
  if (/\b(halal|bpjph|sertifikat|pengawet|tahan berapa|awet|sejak kapan|1978)\b/i.test(q)) {
    return {
      source: 'INSTANT_HALAL',
      reply:
        'Seluruh produk **Sin Tradisional** dibuat segar tiap pagi **100% tanpa bahan pengawet kimia** (resep warisan keluarga sejak 1978) dan sudah bersertifikat **Halal Resmi BPJPH**:\n\n' +
        '• Kue Basah (Bakeri): **ID32110018971160724**\n' +
        '• Sari Daun Suji: **ID32110018360180724**\n\n' +
        'Cek keaslian di [bpjph.halal.go.id](https://bpjph.halal.go.id/). Karena tanpa pengawet, sebaiknya dinikmati di hari yang sama.'
    };
  }

  // 5. Snack Box / Kue Tampah / Pre-Order / Grosir B2B
  if (/\b(snack box|snackbox|tampah|tray|pre[\s-]*order|\bpo\b|acara|rapat|arisan|pengajian|hantaran|grosir|agen|reseller|b2b|kemitraan)\b/i.test(q)) {
    return {
      source: 'INSTANT_PO',
      reply:
        'Untuk pesanan **Pre-Order (PO), Snack Box, Kue Tampah, Hantaran & Kemitraan Grosir (Agen Gang Luna Tier 1 & Tier 2)**:\n\n' +
        '• Idealnya pesan **H-1 maksimal pukul 15.00 WIB** agar produksi segar pagi hari (100% tanpa pengawet).\n' +
        '• Pakai **Harga Asli Toko (0% komisi aplikasi)** + diskon bertingkat 5%–10% untuk kue basah >= Rp 150.000.\n' +
        '• Langsung hubungi **WA Admin 1 Manager PO (Slow Respon):** [0895-4122-28351](https://wa.me/62895412228351)'
    };
  }

  // 6. Ojol / GoFood / GrabFood / ShopeeFood / Nomor WA
  if (/\b(gofood|grabfood|shopeefood|ojol|kurir|gojek|grab|shopee|nomor wa|kontak|no hp|whatsapp|admin)\b/i.test(q)) {
    return {
      source: 'INSTANT_CHANNELS',
      reply:
        'Kanal resmi pemesanan **Sin Tradisional Bandung**:\n\n' +
        '• **WA Admin 2 • Kasir Toko (Fast Respon 06.30–17.00 WIB):** [0895-3300-12673](https://wa.me/62895330012673) — pesanan harian & cek stok.\n' +
        '• **WA Admin 1 • Manager PO (Slow Respon):** [0895-4122-28351](https://wa.me/62895412228351) — PO, Snack Box, Kue Tampah & Grosir.\n' +
        '• Pesan via Web/WA **hemat s.d. 40% vs Ojol**. Untuk kurir instan app online, cari **Sin Tradisional** di GoFood, GrabFood, atau ShopeeFood.'
    };
  }

  // 7. Cek Produk Spesifik (harga + stok live di browser!)
  const matchedProducts = PRODUCTS.filter(function (p) {
    return q.includes(p.name.toLowerCase()) || (p.id && p.id.length >= 5 && q.includes(p.id.replace(/-/g, ' ')));
  });
  if (matchedProducts.length > 0 && q.length < 70 && !/\b(resep|cara buat|cocok untuk|saran|kombinasi)\b/i.test(q)) {
    const hasStockData = Object.keys(liveStockBySku).length > 0;
    const lines = matchedProducts.slice(0, 4).map(function (p) {
      const prices = getEffectivePrices(p);
      const stockInfo = getLiveStockInfo(p);
      const displayLabel = formatCartItemLabel(p);
      if (p.isPreOrder) {
        return '• **' + displayLabel + ':** Khusus Pre-Order via WA Manager PO (0895-4122-28351).';
      }
      const stockText = hasStockData ? stockInfo.label : 'Tersedia harian di Toko';
      const savingText = prices.hargaOnline > prices.hargaToko
        ? ' (Ojol ' + formatRp(prices.hargaOnline) + ', hemat ' + formatRp(prices.hargaOnline - prices.hargaToko) + ')'
        : '';
      return '• **' + displayLabel + '** (' + p.unit + '): **' + formatRp(prices.hargaToko) + '**' + savingText + ' — ' + stockText;
    });
    return {
      source: 'INSTANT_PRODUCT',
      reply:
        'Info menu di Toko **Jl. Situ No. 41, Bandung**:\n\n' +
        lines.join('\n') +
        '\n\nKetuk tombol **"+ Pesan"** pada katalog atau hubungi **' + waAktif.label + ':** [' + waAktif.displayPhone + '](https://wa.me/' + waAktif.phone + ')'
    };
  }

  // 8. Pertanyaan Stok Hari Ini (umum)
  if (/\b(stok|ready|hari ini|ada apa)\b/i.test(q) && q.length <= 45) {
    const hasStockData = Object.keys(liveStockBySku).length > 0;
    const readyItems = PRODUCTS.filter(function (p) {
      if (p.isPreOrder) return false;
      const info = getLiveStockInfo(p);
      return info.state === 'ready' || info.state === 'low';
    });
    if (hasStockData && readyItems.length > 0) {
      const sampleList = readyItems.slice(0, 8).map(function (p) {
        const prices = getEffectivePrices(p);
        const info = getLiveStockInfo(p);
        return '• **' + formatCartItemLabel(p) + '**: ' + formatRp(prices.hargaToko) + ' (' + info.label + ')';
      }).join('\n');
      return {
        source: 'INSTANT_STOCK_LIVE',
        reply:
          'Saat ini ada **' + readyItems.length + ' menu Ready** di POS Kasir Toko Jl. Situ No. 41:\n\n' +
          sampleList +
          (readyItems.length > 8 ? '\n• ...dan ' + (readyItems.length - 8) + ' menu lainnya di katalog atas.' : '') +
          '\n\nKlik **"+ Pesan"** untuk kunci pesanan lewat WA **' + waAktif.label + ':** [' + waAktif.displayPhone + '](https://wa.me/' + waAktif.phone + ')'
      };
    }
    return {
      source: 'INSTANT_STOCK_GENERAL',
      reply:
        'Menu favorit harian **Sin Tradisional** (Jl. Situ No. 41, buka 06.30–17.00 WIB):\n\n' +
        '• **Regular (Rp 5.000/pcs, Ojol Rp 6.500):** Kue Bugis, Nagasari, Talam Pandan/Ubi/Ebi, Lupis, Serabi Kinca/Oncom.\n' +
        '• **Spesial Cup (Rp 10.000–Rp 15.000):** Bugis Mandi, Kue Pelita, Biji Salak, Singkong Bangkok.\n' +
        '• **Gurih:** Risoles Ragout (Rp 11.000/isi 2), Otak-Otak Bakar (Rp 20.000/isi 5).\n\n' +
        'Konfirmasi stok cepat via **' + waAktif.label + ':** [' + waAktif.displayPhone + '](https://wa.me/' + waAktif.phone + ')'
    };
  }

  return null;
}

function buildLocalFallbackChatReply(userText) {
  const instant = tryBuildInstantSinTraReply(userText);
  if (instant && instant.reply) return instant.reply;
  const waAktif = getActiveWaAdminByWib();
  return (
    'Terima kasih sudah menghubungi **Sin Tradisional Bandung** (Jl. Situ No. 41 • Buka 06.30–17.00 WIB).\n\n' +
    'Saat ini server asisten sedang sibuk. Untuk jawaban paling cepat seputar stok atau pesanan Harga Toko (hemat s.d. 40% vs Ojol + Subsidi Ongkir Rp 15.000 min. Rp 100rb), silakan langsung hubungi **' +
    waAktif.label + ':** [' + waAktif.displayPhone + '](https://wa.me/' + waAktif.phone + ').'
  );
}

// Log percakapan instan ke GAS di belakang layar (aman jika GAS belum redeploy — tidak memicu balasan AI ganda)
function logInstantChatAsync(userText, replyText, source) {
  try {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tid = controller ? setTimeout(function () { controller.abort(); }, 4000) : null;
    fetch(GAS_CHAT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'log_instant_chat',
        sessionId: liveChatSessionId,
        customerName: getLiveChatCustomerName(),
        message: userText,
        reply: replyText,
        source: source || 'CLIENT_INSTANT'
      }),
      redirect: 'follow',
      signal: controller ? controller.signal : undefined
    }).then(function () {
      if (tid) clearTimeout(tid);
    }).catch(function () {
      if (tid) clearTimeout(tid);
    });
  } catch (e) {}
}

async function sendLiveChatMessage(rawText) {
  const message = String(rawText || '').trim();
  if (!message || isLiveChatSending) return;

  const inputEl = document.getElementById('livechat-input');
  const sendBtn = document.getElementById('livechat-send-btn');
  if (inputEl && inputEl.value.trim() === message) {
    inputEl.value = '';
  }

  const customerName = getLiveChatCustomerName();
  try {
    if (customerName && customerName !== 'Pelanggan Web') {
      localStorage.setItem(LIVECHAT_CUST_NAME_KEY, customerName);
    }
  } catch (e) {}

  const localMsg = {
    msgId: 'LOCAL-' + Date.now(),
    sender: 'CUSTOMER',
    senderName: customerName,
    message: message,
    timestamp: formatChatTimeWib()
  };

  liveChatMessages.push(localMsg);
  saveLiveChatHistory();
  renderLiveChatMessages();

  // Mode AI: Cek guardrail topik & balasan instan dulu (< 0.1 detik, tanpa tunggu server!)
  if (liveChatMode !== 'HUMAN_KASIR') {
    if (isOutOfScopeClientQuestion(message)) {
      const boundaryReply = buildOutOfScopeBoundaryReply();
      mergeIncomingChatMessages([
        {
          msgId: 'GUARDRAIL-' + Date.now(),
          sender: 'AI',
          senderName: 'Asisten Sin Tradisional',
          message: boundaryReply,
          timestamp: formatChatTimeWib()
        }
      ]);
      logInstantChatAsync(message, boundaryReply, 'GUARDRAIL_OUT_OF_SCOPE');
      return;
    }

    const instantHit = tryBuildInstantSinTraReply(message);
    if (instantHit) {
      mergeIncomingChatMessages([
        {
          msgId: 'INSTANT-' + Date.now(),
          sender: 'AI',
          senderName: 'Asisten Cepat Sin Tradisional',
          message: instantHit.reply,
          timestamp: formatChatTimeWib()
        }
      ]);
      logInstantChatAsync(message, instantHit.reply, instantHit.source);
      return;
    }
  }

  // Pertanyaan bebas / hitung multi-item / mode Kasir -> kirim ke GAS dengan indikator mengetik & timeout 5.5 detik
  isLiveChatSending = true;
  isLiveChatTyping = (liveChatMode !== 'HUMAN_KASIR');
  renderLiveChatMessages();

  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.textContent = '...';
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(function () { controller.abort(); }, 5500) : null;

  try {
    const res = await fetch(GAS_CHAT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'send_customer_msg',
        sessionId: liveChatSessionId,
        customerName: customerName,
        message: message
      }),
      redirect: 'follow',
      signal: controller ? controller.signal : undefined
    });
    if (timeoutId) clearTimeout(timeoutId);
    if (!res.ok) throw new Error('HTTP ' + res.status);

    const text = await res.text();
    if (!text || text.trim().charAt(0) === '<') {
      throw new Error('Endpoint GAS belum mengembalikan JSON Live Chat');
    }

    const data = JSON.parse(text);
    if (!data || (data.ok === false && data.status !== 'success')) {
      throw new Error((data && (data.error || data.message)) || 'Gagal memproses chat');
    }

    isLiveChatTyping = false;
    const modeFromServer = (data.session && (data.session.statusMode || data.session.Status_Mode || data.session.mode)) ||
      data.statusMode || data.Status_Mode || data.mode || liveChatMode;
    const handlerFromServer = (data.session && (data.session.handledBy || data.session.Handled_By)) ||
      data.handledBy || data.Handled_By || liveChatHandledBy;
    updateLiveChatStatusBadge(modeFromServer, handlerFromServer);

    if (Array.isArray(data.messages) && data.messages.length > 0) {
      mergeIncomingChatMessages(data.messages);
    } else if (data.reply || data.aiReply || data.replyText) {
      mergeIncomingChatMessages([
        {
          msgId: data.replyMsgId || ('SRV-AI-' + Date.now()),
          sender: liveChatMode === 'HUMAN_KASIR' ? 'KASIR' : 'AI',
          senderName: liveChatMode === 'HUMAN_KASIR' ? (liveChatHandledBy || 'Kasir Toko') : 'Asisten Sin Tradisional',
          message: data.reply || data.aiReply || data.replyText,
          timestamp: data.timestamp || formatChatTimeWib()
        }
      ]);
    } else {
      renderLiveChatMessages();
    }
  } catch (err) {
    if (timeoutId) clearTimeout(timeoutId);
    isLiveChatTyping = false;
    const fallbackText = buildLocalFallbackChatReply(message);
    mergeIncomingChatMessages([
      {
        msgId: 'FALLBACK-' + Date.now(),
        sender: 'AI',
        senderName: 'Asisten Sin Tradisional',
        message: fallbackText,
        timestamp: formatChatTimeWib()
      }
    ]);
  } finally {
    isLiveChatSending = false;
    isLiveChatTyping = false;
    if (sendBtn) {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Kirim';
    }
  }
}

async function pollLiveChatMessages() {
  if (!isLiveChatOpen || isLiveChatPolling || isLiveChatSending) return;
  isLiveChatPolling = true;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(function () { controller.abort(); }, 6000) : null;

  try {
    const res = await fetch(GAS_CHAT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'poll_messages',
        sessionId: liveChatSessionId
      }),
      redirect: 'follow',
      signal: controller ? controller.signal : undefined
    });
    if (timeoutId) clearTimeout(timeoutId);
    if (!res.ok) throw new Error('HTTP ' + res.status);

    const text = await res.text();
    if (!text || text.trim().charAt(0) === '<') return;

    const data = JSON.parse(text);
    if (!data || (data.ok === false && data.status !== 'success')) return;

    const modeFromServer = (data.session && (data.session.statusMode || data.session.Status_Mode || data.session.mode)) ||
      data.statusMode || data.Status_Mode || data.mode;
    const handlerFromServer = (data.session && (data.session.handledBy || data.session.Handled_By)) ||
      data.handledBy || data.Handled_By;

    if (modeFromServer) {
      updateLiveChatStatusBadge(modeFromServer, handlerFromServer);
    }
    if (Array.isArray(data.messages) && data.messages.length > 0) {
      mergeIncomingChatMessages(data.messages);
    }
  } catch (e) {
    if (timeoutId) clearTimeout(timeoutId);
  } finally {
    isLiveChatPolling = false;
  }
}

function startLiveChatPolling() {
  stopLiveChatPolling();
  liveChatPollTimer = setInterval(function () {
    if (isLiveChatOpen && !document.hidden) {
      pollLiveChatMessages();
    }
  }, LIVECHAT_POLL_INTERVAL_MS);
}

function stopLiveChatPolling() {
  if (liveChatPollTimer) {
    clearInterval(liveChatPollTimer);
    liveChatPollTimer = null;
  }
}

function openLiveChatPanel() {
  const panel = document.getElementById('livechat-panel');
  const fab = document.getElementById('livechat-fab');
  const fabBadge = document.getElementById('livechat-fab-badge');
  const inputEl = document.getElementById('livechat-input');
  const chatNameEl = document.getElementById('livechat-cust-name');
  const orderNameEl = document.getElementById('cust-name');

  if (chatNameEl && !chatNameEl.value && orderNameEl && orderNameEl.value) {
    chatNameEl.value = orderNameEl.value.trim();
  }

  isLiveChatOpen = true;
  if (panel) panel.hidden = false;
  if (fab) {
    fab.hidden = true;
    fab.setAttribute('aria-expanded', 'true');
  }
  if (fabBadge) {
    fabBadge.hidden = true;
    fabBadge.textContent = '0';
  }

  renderLiveChatMessages();
  startLiveChatPolling();
  pollLiveChatMessages();

  setTimeout(function () {
    if (inputEl) inputEl.focus();
  }, 120);
}

function closeLiveChatPanel() {
  const panel = document.getElementById('livechat-panel');
  const fab = document.getElementById('livechat-fab');

  isLiveChatOpen = false;
  stopLiveChatPolling();

  if (panel) panel.hidden = true;
  if (fab) {
    fab.hidden = false;
    fab.setAttribute('aria-expanded', 'false');
  }
}

function toggleLiveChatPanel() {
  if (isLiveChatOpen) {
    closeLiveChatPanel();
  } else {
    openLiveChatPanel();
  }
}

function sendLiveChatQuickReply(text) {
  if (!isLiveChatOpen) openLiveChatPanel();
  sendLiveChatMessage(text);
}

function handleLiveChatSubmit(e) {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  const inputEl = document.getElementById('livechat-input');
  if (!inputEl) return;
  const val = inputEl.value.trim();
  if (!val) return;
  sendLiveChatMessage(val);
}

function continueLiveChatToWhatsApp() {
  const customerName = getLiveChatCustomerName();
  const customerMsgs = liveChatMessages
    .filter(function (m) { return String(m.sender || '').toUpperCase() === 'CUSTOMER'; })
    .slice(-3)
    .map(function (m) { return m.message; });

  const cartMetrics = calculateCartMetrics();
  const waTarget = getActiveWaAdminByWib();
  const targetPhone = waTarget.phone;
  const targetLabel = waTarget.label;

  const lines = [
    'Halo ' + targetLabel + ' Sin Tradisional (Jl. Situ No. 41 Bandung),',
    'Saya melanjutkan percakapan dari Live Chat Website sintradisional.com (Harga Toko):'
  ];

  if (customerName && customerName !== 'Pelanggan Web') {
    lines.push('*Nama:* ' + customerName);
  }

  if (customerMsgs.length > 0) {
    lines.push('*Pertanyaan Chat:* ' + customerMsgs.join(' | '));
  }

  if (cartMetrics.entries.length > 0) {
    lines.push('');
    lines.push('*Pilihan Kue di Keranjang Web:*');
    cartMetrics.entries.forEach(function (pair) {
      const item = findItemById(pair[0]);
      if (!item) return;
      const prices = getEffectivePrices(item);
      const label = formatCartItemLabel(item);
      lines.push('- ' + label + ' x' + pair[1] + (item.isPreOrder ? ' (Pre-Order)' : ' (' + formatRp((prices.hargaToko || 0) * pair[1]) + ')'));
    });
    if (cartMetrics.grandTotal > 0) {
      lines.push('*Estimasi Total Harga Toko:* ' + formatRp(cartMetrics.grandTotal));
    }
  }

  lines.push('');
  lines.push('Mohon dibantu konfirmasi stok / pemesanannya. Terima kasih.');

  const finalMessage = appendUtmSourceNote(lines.join('\n'));
  window.open('https://wa.me/' + targetPhone + '?text=' + encodeURIComponent(finalMessage), '_blank', 'noopener');
}

function initLiveChatWidget() {
  liveChatSessionId = getOrCreateChatSessionId();
  loadLiveChatHistory();
  updateLiveChatStatusBadge(liveChatMode, liveChatHandledBy);
  renderLiveChatMessages();

  const chatNameEl = document.getElementById('livechat-cust-name');
  if (chatNameEl) {
    try {
      const savedName = (localStorage.getItem(LIVECHAT_CUST_NAME_KEY) || '').trim();
      if (savedName) chatNameEl.value = savedName;
    } catch (e) {}

    chatNameEl.addEventListener('change', function () {
      const val = chatNameEl.value.trim();
      try {
        if (val) localStorage.setItem(LIVECHAT_CUST_NAME_KEY, val);
      } catch (e) {}
      const orderNameEl = document.getElementById('cust-name');
      if (orderNameEl && !orderNameEl.value && val) {
        orderNameEl.value = val;
      }
    });
  }
}
