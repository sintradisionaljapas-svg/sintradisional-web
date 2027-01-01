# CHANGELOG & Konteks Lintas Proyek — Website Resmi Sin Tradisional (`sintradisional.com`)

Dokumen ini merangkum seluruh riwayat pembaruan, arsitektur teknis, kurasi aset visual, serta sinkronisasi aturan bisnis antara proyek **`POS_Sintra`** dan proyek website **`sintradisional-web`**. Setiap agen AI di sesi chat baru wajib membaca file ini beserta `.agents/skills/web-sintra-cloudflare/SKILL.md` sebelum melakukan modifikasi.

---

## 📋 Backlog Perbaikan Berikutnya (Audit Website, SEO/GEO & Ekosistem — 2026-11-17)

Daftar prioritas pekerjaan lanjutan untuk sesi berikutnya (disusun berdasarkan hasil audit kode repo, live site, dan sinkronisasi Google Sheets):

### 1. Aset Visual & Katalog Produk (`assets/app.js`, `assets/img/`)
- [ ] **Lengkapi 5 Foto Produk yang Masih Pakai Placeholder (`kombinasi-...-09.jpg`):**
  - Regular (1): `Ketimus` (`INT-KB-KTM-B2K`)
  - Spesial (1): `Kolak Pisang` (`INT-KB-KPG-B1`)
  - Kue (3): `Baso Goreng` (`KSN-KB-BSG-B1`), `Siomay Goreng` (`KSN-KB-SMG-B2`), `Ketan Bumbu` (`KSN-KB-KTB-B1`)
- [x] **Lengkapi Foto Keringan (7) & Singkong Bangkok:** Seluruh 7 produk `Keringan` dan `Singkong Bangkok` kini memakai foto produk resmi seri `produk-toko` (`261117`/`261119`, terkompresi ~215–262 KB, EXIF GPS Jl. Situ No. 41).
- [x] **Seragamkan Foto Gaya Lama:** Perbarui foto `Cantik Manis` (`KSN-KB-CTM-B1`) dan 17 produk lainnya ke seri pemotretan terbaru (`produk-toko`, EXIF GPS Jl. Situ No. 41).
- [ ] **Kurasi 15 Foto Belum Terpakai di `assets/img/Snack box/`:** Tampilkan ke `SNACKBOX_SHOWCASE` jika relevan, atau hapus file duplikat agar ukuran repo tetap ringkas.
- [ ] **Lengkapi Atribut `alt` Unik Per Produk:** Baru 2 dari 46 produk (`Kue Bugis`, `Kue Ijo`) yang memiliki `alt` khusus; sisanya masih memakai template fallback di `renderCatalog()`.

### 2. UI/UX, Keranjang & Fitur Transaksional (`index.html`, `assets/app.js`, `assets/styles.css`)
- [x] **Kalkulasi Otomatis Subsidi Ongkir (`PRM-06`) & Promo Flyer Ojol (`PRM-07`) di Keranjang:** Tampilkan status otomatis di `syncCartUI()` saat subtotal mencapai `>= Rp 100.000` (memenuhi syarat subsidi ongkir s/d Rp 15.000) dan info promo pelanggan baru Ojol (`?utm_source=ojol`, min. Rp 75.000).
- [x] **Perbesar Touch Target Mobile (`44px`):** Tingkatkan padding/tinggi minimum tombol `+ Pesan` (`~34px`) dan tab `.filter-btn` (`~36px`) di layar HP agar lebih nyaman untuk pengguna usia 40–60 tahun.
- [x] **Rapikan Dead Code & File Sampah Git:** Hapus fungsi/panggilan `renderFeatured()` di `assets/app.js` (karena `#featured-grid` sudah dihapus sejak `v3.0.1`), serta tambahkan `.DS_Store` ke `.gitignore` dan keluarkan dari tracking git.
- [ ] **Integrasi Webhook `DB_Pesanan_Website_WA` (Opsional):** Hubungkan form `#pesan-wa` agar otomatis mencatat pesanan website ke tab `DB_Pesanan_Website_WA` pada `04_DB_Master_Promo_Sin_Tradisional_2026` (saat ini masih berisi 5 data sampel Feb 2026).

### 3. SEO Teknis, Schema Markup & GEO (`index.html`, `sitemap.xml`, `robots.txt`)
- [x] **Seragamkan Domain Kanonikal (`non-www` vs `www`):** Saat ini `canonical`, `og:url`, dan JSON-LD `url` memakai `https://sintradisional.com/`, sedangkan JSON-LD `image`/`logo`, `sitemap.xml`, dan `robots.txt` memakai `https://www.sintradisional.com/`. Seragamkan ke satu URL kanonikal utama (`https://sintradisional.com/`).
- [x] **Perbarui `<lastmod>` pada `sitemap.xml`:** Saat ini masih tertanggal `2026-11-16`, ubah ke tanggal deploy terbaru setiap kali ada pembaruan konten utama.
- [x] **Tambah JSON-LD `FAQPage` & Lengkapi Properti `Bakery` + Meta Sosial:** Bungkus 4 FAQ di `#faq-pemesanan` ke dalam schema `FAQPage`, tambahkan `"hasMap"` & `"areaServed": "Bandung"` pada schema `Bakery`, serta tambahkan `og:locale`, `og:site_name`, dan `twitter:card`.
- [x] **Perkuat Kata Kunci Belum Tersitasi AI (`Riset_Keyword_GEO_Bandung`):** Fokuskan optimasi frasa **`kue tampah bandung` (`KW_003`)** dan **`snack box kantor bandung` (`KW_006`)** pada deskripsi katalog, `alt` gambar Tampah/Snack Box, dan FAQ.
- [ ] **Ganti Tautan Panjang Google Maps (`&authuser=0`):** Ubah tautan Google Search/GBP panjang pada tombol peta dan JSON-LD `sameAs` menjadi tautan pendek resmi Google Maps (`https://maps.app.goo.gl/...` atau `?cid=...`) yang bersih tanpa parameter sesi.

### 4. Ekosistem Luar Website (GBP, Search Console & Skill)
- [ ] **Ganti Referensi URL Lama `sintradisional.carrd.co`:** Perbarui link website pada Google Business Profile, Bio Instagram, dan tab `Checklist_Profil_100Pct` / `Kalender_Konten_SEO` (`04_DB_GBP_Auto_Review_Sin_Tradisional_2026`) ke `https://sintradisional.com/`.
- [ ] **Tutup Gap 30% Kelengkapan Profil GBP (`Checklist_Profil_100Pct`):** Lengkapi 6 item profil GBP (foto menu berkala, atribut layanan, jam subuh 04.30 WIB & hari libur, integrasi tautan web/ojol, deskripsi bisnis 750 karakter entity SEO, dan 6 produk di tab *Products* GBP) serta kejar target 20 ulasan organik.
- [ ] **Re-Submit `sitemap.xml` di Google Search Console & Sync Skill:** Setelah domain kanonikal rapi, kirim ulang sitemap di GSC dan perbarui URL ShopeeFood universal terbaru di skill `web-sintra-cloudflare`.

---

## [v3.3.0] — 2027-01-01
### Peluncuran Promo Spesial Januari 2027 (Konversi Ojol → Website, WA & Walk-in)
- **Promo Pengait Harian Terbuka Publik (`index.html`, `assets/app.js`):**
  - Menurunkan ambang Subsidi Ongkir Kirim Kurir (Web/WA) ke **Rp 75.000 (`Rp 10.000`)** dan **Rp 100.000 (`Rp 15.000 + Gratis 1 Kue Internal`)**, serta membuka **Bonus Walk-in / Ambil Sendiri Pagi–Siang** (**Gratis 1 Kue** mulai Rp 50.000 & **Gratis 2 Kue** mulai Rp 100.000, kumulatif dengan diskon 5%–10% mulai Rp 150.000).
  - Menambahkan **2 Paket Bundling Eksklusif Web, WA & Toko** di urutan teratas katalog (`Paket Teh Pagi Keluarga 12 Kue Rp 55.000` hemat Rp 23.000 vs Ojol & `Paket Tamu & Kantor 18 Item Rp 92.000` hemat Rp 45.000 vs Ojol).
  - Meng-upgrade **Kalkulator Hemat Keranjang (`calculateCartMetrics` & `syncCartUI`)** agar reaktif terhadap pilihan `#order-type` (*Kirim Instant Kurir* vs *Ambil Sendiri di Toko*) dan menghitung **Total Keuntungan Gabungan** (selisih harga menu + bebas biaya layanan app + subsidi ongkir + nilai bonus kue gratis).
  - Menambahkan dukungan `?utm_source=gbp` (`Profil Google Maps`) dan memperbarui `<lastmod>` `sitemap.xml` ke `2027-01-01` serta cache-buster `assets/app.js?v=3.3.0`.

## [v3.2.3] — 2026-12-28
### Penyeragaman Istilah Kemasan Produk (`mika` → `box`)
- Mengubah seluruh 14 penyebutan kemasan `mika` menjadi `box` pada data produk di `assets/app.js` (11 field `unit` dan 3 `desc`: `Putri Noong`, `Putu Mayang`, `Serabi Kinca`, `Kelepon`, `Ongol-Ongol`, `Ketimus`, `Dadar Gulung`, `Risoles Ragout`, `Soes Mini`, `Mochi Pandan Kacang`, dan `Siomay Goreng`).
- Kata kunci `mika` tetap dipertahankan pada filter domain Live Chat (`inDomainRx`) agar pelanggan yang mengetik `"mika"` tetap dikenali.
- Menaikkan cache-buster `assets/app.js?v=3.2.3`.

## [v3.2.2] — 2026-12-28
### Perbaikan Temuan Live QA Browser (Deduplikasi Chat AI & Label Swipe Mobile)
- **Live Chat (`assets/app.js`):** Menambahkan deduplikasi pesan AI lokal (`INSTANT-` / `GUARDRAIL-`) di `mergeIncomingChatMessages()` saat polling server agar balasan instan tidak tampil dobel.
- **UI Mobile (`assets/styles.css`):** Menambahkan `white-space: nowrap; flex-shrink: 0;` pada `.voucher-swipe-label` agar teks `Geser 5 promo →` tidak turun ke 2 baris di layar `390px`.
- Menaikkan cache-buster `assets/styles.css?v=3.2.2` dan `assets/app.js?v=3.2.2`.

## [v3.2.1] — 2026-12-28
### Promo Spotlight Langsung Terlihat di Layar Pertama HP (Above-the-Fold)
- **Tata Letak Layar Pertama Mobile (`index.html`, `assets/styles.css`):**
  - Memadatkan tinggi `.hero-banner` di HP (`210px → 152px`), merapikan header `.store-card` (logo `56px`, judul + status buka sejajar, badge ringkas), serta menaruh tombol **`WA Kasir Toko`** & **`WA Manager PO`** berdampingan **2 kolom** agar tidak mendorong promo ke bawah layar.
  - Menambahkan kotak **`.hero-promo-spotlight`** berbingkai hijau tua–emas langsung di layar pertama HP (*above-the-fold*, tanpa perlu scroll!) yang menampilkan 4 kartu angka besar:
    1. **`Rp 15rb`** — Subsidi Ongkir (min. 100rb)
    2. **`s.d. 10%`** — Diskon Toko (150rb–300rb)
    3. **`15%`** — Happy Hour (14–17 WIB)
    4. **`s.d. 40%`** — Lebih Hemat vs App Ojol
  - Menaikkan cache-buster CSS ke `assets/styles.css?v=3.2.1`.

## [v3.2.0] — 2026-12-27
### Promo Eye-Catching, Konversi WebP (-77%), Audit UX Mobile 5 Agen & Hybrid AI Chat Guardrail
- **Aset & Performa (`assets/img/`, `index.html`, `assets/styles.css`, `assets/app.js`):**
  - Menghapus **40 file gambar tak terpakai** (`3,74 MB`: foto lama `261113`/`261116` & 15 foto `Snack box/`).
  - Mengonversi **65 foto aktif** (katalog, paket, snack box, hero) ke **WebP** (`EXIF GPS Jl. Situ No. 41` tetap dipertahankan; `og:image` `.jpg` & logo tetap dipertahankan untuk kompatibilitas pratinjau WA/sosmed). Total `assets/img/` turun dari **`15,38 MB` → `3,56 MB` (-76,8%)**.
  - Menambahkan `<link rel="preload" as="image">`, `<link rel="preconnect" href="https://script.google.com">`, `decoding="async"`, `width`/`height` eksplisit, cache-buster `assets/styles.css?v=3.2.0`, `assets/app.js?v=3.2.0` + `defer`, menghapus `backdrop-filter: blur(8px)` di sticky nav, menghapus dead CSS `.featured-*` & dead JS (`posStockMap`, `activeModalVariantIdx`, `totalReady`), debounce `#search-input` (`150 ms`), serta *in-place* `patchCardQtyUI()` saat klik `+`/`−`.
  - Menambahkan cache stok POS `sessionStorage` (TTL 90 detik) dan menjaga stok terakhir saat refresh gagal agar tidak *wipe* ke status kosong.
- **Promo Eye-Catching & Konversi (`index.html`, `assets/styles.css`, `assets/app.js`):**
  - Hero top pill diperkuat angka nyata: **`Hemat s.d. 40% vs Ojol • Subsidi Ongkir Rp 15rb • Diskon s.d. 15%`** (dan menyeragamkan klaim matematis `Hemat s.d. 40% vs Ojol` / kenaikan Ojol `20%–67%`).
  - Banner promo dinamis real-time WIB (`#live-promo-banner`) untuk **Happy Hour 15% (14.00–17.00 WIB walk-in Jl. Situ No. 41)** dengan countdown menit, serta banner sambutan otomatis **Voucher Pelanggan Ojol (`PRM-07`, min. Rp 75.000)** bagi pengunjung `?utm_source=ojol`.
  - Mengurutkan ulang kartu promo mobile dengan **Subsidi Ongkir Rp 15rb** & **Happy Hour 15%** paling depan, *peek* kartu berikutnya, label `"Geser 5 promo →"`, titik indikator (`.voucher-dots`), dan ringkasan syarat `<details>` (dengan pengecualian lengkap: **`Keringan, Minuman & Dus`**).
  - Menambahkan **Progress Bar Promo Bertingkat** (`100rb Ongkir → 150rb 5% → 250rb 7,5% → 300rb 10%`) di `#sticky-cart-bar` dan `#cart-totals-box`, serta label micro-badge `Promo ✓` / `Harga Nett` di kartu produk.
- **Mobile UX, Aksesibilitas & Perbaikan Bug (`index.html`, `assets/styles.css`, `assets/app.js`):**
  - Memperbaiki `.cart-chip` → `.cart-row` / `.cart-row-controls` / `.cart-row-btn` (`42×42px`), memperbaiki overflow `.sticky-cart-bar` di layar `360px` (`Lanjut WA →`), memperjelas kontras tombol (`#15803d`, badge `#fef08a/#1c1917`, harga coret `#6b7280`), menaikkan input pencarian/form ke `1rem` (`16px`) agar tidak *auto-zoom* di iPhone Safari, memperbaiki padding header Modal Halal (`92px`), menambah tombol floating `↑ Menu`, tautan cepat `Lihat Menu & Cek Stok ↓`, `role="tab"`/`aria-selected`, `aria-pressed`, dukungan keyboard & restore fokus modal.
  - Memperbaiki bug `#order-notes` yang tidak kosong saat item terakhir dihapus, menambahkan kolom terpisah **`#order-custom-note`** agar catatan manual pelanggan tidak tertimpa, menampilkan label `(Isi 4)`/`(Isi 6)` pada `Bugis Mandi` di keranjang & pesan WA, menghapus `src=""` kosong pada `#modal-img`, memvalidasi `utm_source` di `captureUtmSource()`, memperbaiki tautan Google Maps bersih tanpa `&authuser=0`, dan memperbarui `<lastmod>` `sitemap.xml` ke `2026-12-27`.
- **Optimasi Live Chat AI Hybrid & Guardrail Topik (`assets/app.js` + `sin-tradisional-hq/gas_patches/POS_Sintra/`):**
  - Mode **Hybrid Instan (< 0,1 detik)** di frontend: menjawab seketika sapaan, terima kasih, promo/diskon/ongkir/Happy Hour live WIB, alamat/jam buka, Halal BPJPH, Snack Box/Tampah/PO/Grosir, kanal Ojol/WA, cek harga/stok produk spesifik, dan stok ready harian.
  - **Guardrail topik ketat** di frontend & backend GAS (`isOutOfScopeClientQuestion` & `isOutOfScopeSinTraQuestion_`): menolak sopan pertanyaan di luar layanan Sin Tradisional (politik, coding, cuaca, matematika umum, resep masakan lain, *prompt injection*, dll.) tanpa membuang waktu tunggu & kuota Gemini API.
  - Menambahkan indikator mengetik animasi (*dots*), memangkas timeout frontend `12s → 5,5s`, memperbaiki routing jam Kasir Toko (`06.30–17.00 WIB` di frontend & GAS), menambah endpoint `log_instant_chat` tanpa duplikasi balasan AI, serta mengoptimalkan backend GAS (`01_Config.gs`, `06_Chat_CS.gs`) ke model tercepat **`gemini-3.5-flash-lite` (`thinkingLevel: 'minimal'`)** dengan 1 fallback **`gemini-helium` (`low`)**.

## [v3.0.14] — 2026-11-19
### Koreksi Foto `Ketimus` vs `Lemper Ayam`
- Memindahkan `foto-produk-ketimus-kue-basah-bandung-sin-tradisional-261119-01.jpg` ke `assets/img/regular/` (sebelumnya keliru diidentifikasi sebagai `Lemper Ayam`), serta menyelaraskan nama file di Google Drive `Raw Foto` dan `/Users/hanshans/SinTradisional-HQ/produk-toko`.
- Memperbarui [assets/app.js](assets/app.js) sehingga `Ketimus` (`ketimus`) kini memakai foto baru seri `261119`, dan `Lemper Ayam` (`lemper-ayam`) dikembalikan ke foto Lemper asli (`261113-01.jpg`).
- Memperbarui *cache-buster* pada [index.html](index.html) menjadi `assets/app.js?v=3.0.14`.

## [v3.0.13] — 2026-11-19
### Penyeragaman 8 Foto Produk Tambahan Seri `261119` (`Raw Foto` -> `produk-toko` -> Website)
- **Aset Visual Baru (`assets/img/regular/`, `assets/img/Spesial/`, `assets/img/kue kue/`):**
  - Mengidentifikasi 9 foto baru dari `Raw Foto`, menyuntikkan metadata EXIF/IPTC/XMP & GPS **Jl. Situ No. 41, Bandung** (`-6.9214986, 107.5834971`), me-rename ke format SEO standar, dan mengompresi (`900px`, JPEG kualitas `70%`, ~264–287 KB/file) ke `/Users/hanshans/SinTradisional-HQ/produk-toko` serta repo website.
  - Memperbarui `assets/app.js` untuk **7 produk (8 slot foto)** dari seri `261113` ke seri `261119` berlatar seragam: `Talam Ubi`, `Talam Ebi (Asin)`, `Kue Lupis`, `Putu Mayang` (foto utama, varian `Hijau Pandan`, dan varian `Merah Muda`), `Serabi Oncom`, `Bugis Mandi` (isi 4), dan `Lemper Ayam`. (Foto `Putih Ori` pada `Putu Mayang` tetap dipertahankan memakai seri `261113` sambil menunggu foto seri baru).

## [v3.0.12] — 2026-11-19
### Penyeragaman 26 Foto Produk Seri `produk-toko` (SEO + EXIF Geo-Tagging + Kompresi Web)
- **Aset Visual Baru (`assets/img/keringan/`, `assets/img/regular/`, `assets/img/Spesial/`, `assets/img/kue kue/`):**
  - Mengompresi (`900px`, JPEG kualitas `70%`, ~176–262 KB/file) serta menyuntikkan metadata EXIF/IPTC/XMP & GPS **Jl. Situ No. 41, Bandung** (`-6.9214986, 107.5834971`) pada seluruh foto seri `produk-toko`.
  - Mengganti placeholder pada **7 produk Keringan** (`Peyek Kacang`, `Peyek Teri`, `Gabus Keju`, `Sale Pisang`, `Samosa Kering`, `Spring Roll Kering`, `Popcorn Caramel`) dan **`Singkong Bangkok`**, serta menyeragamkan **`Cantik Manis`** dari `.jpeg` lama ke seri terbaru.
  - Memperbarui **17 foto produk eksisting** (`Kue Bugis`, `Nagasari`, `Bubur Lolos`, `Talam Pandan`, `Putri Noong`, `Serabi Kinca`, `Kelepon`, `Ongol-Ongol`, `Kue Ijo`, `Bugis Mandi Isi 6`, `Lapis Hijau`, `Kue Pelita`, `Risoles Ragout`, `Soes Mini`, `Mochi Pandan Kacang`, `Bolu Pisang`, `Lapis Cianjur`) agar tampilan katalog seragam dengan foto untuk GoFood, GrabFood, ShopeeFood, dan POS Kasir.

---

## [v3.0.11] — 2026-11-17
### Paket 1 & 2: Penyeragaman Kanonikal `sintradisional.com`, Schema `FAQPage`, Kalkulasi `PRM-06`/`PRM-07`, & Touch Target Mobile
- **SEO Teknis, Kanonikal & Schema Markup (`index.html`, `sitemap.xml`, `robots.txt`):**
  - Menyeragamkan seluruh URL kanonikal ke domain apex **`https://sintradisional.com/`** (tanpa `www`) pada `<link rel="canonical">`, `og:url`, JSON-LD `Bakery`, `sitemap.xml` (`<lastmod>2026-11-17</lastmod>`), dan `robots.txt`.
  - Menambahkan meta `og:locale` (`id_ID`), `og:site_name`, dan `twitter:card` (`summary_large_image`), melengkapi properti `Bakery` (`areaServed: Bandung`, `currenciesAccepted: IDR`), serta menambahkan blok JSON-LD **`FAQPage`** untuk 4 FAQ transaksional.
  - Memperkuat frasa `kue tampah Bandung` dan `snack box kantor Bandung` pada schema FAQ serta deskripsi & `alt` produk paket.
- **UX Keranjang, Touch Target & Kebersihan Repo (`assets/app.js`, `assets/styles.css`, `.gitignore`):**
  - Menambahkan indikator otomatis **Subsidi Ongkir Kurir Lokal (`PRM-06`: min. Rp 100.000, s/d Rp 15.000)** dan **Promo Flyer Pelanggan Ojol (`PRM-07`: min. Rp 75.000)** di `syncCartUI()` serta rincian pesan WhatsApp.
  - Menetapkan `min-height: 44px` pada `.filter-btn` dan `.add-btn-plus` agar nyaman diketuk di layar HP.
  - Menghapus dead code `renderFeatured()` di `assets/app.js` serta menambahkan `.gitignore` untuk mengecualikan `.DS_Store`.

---

## [v3.0.10] — 2026-11-17
### Pembaruan Tautan Universal ShopeeFood
- **Tautan ShopeeFood (`index.html`):**
  - Memperbarui tautan ShopeeFood pada JSON-LD `sameAs` dan tombol kanal order menjadi `https://shopee.co.id/universal-link/now-food/shop/21756149?deep_and_deferred=1` (tanpa parameter `shareChannel`) agar langsung membuka toko Sin Tradisional di aplikasi Shopee maupun browser.

---

## [v3.0.9] — 2026-11-17
### Penambahan Promo Subsidi Ongkir (`PRM-06`) & Perbaikan Overflow UI Desktop/Mobile
- **Promo Subsidi Ongkir Kurir Lokal (`index.html`, `assets/styles.css`):**
  - Menambahkan kartu voucher **`PRM-06` (Subsidi Ongkir s/d Rp 15.000)** untuk minimum belanja Rp 100.000 via Website & WhatsApp Resmi pada `.voucher-strip`, serta memperjelas syarat pada `.promo-terms`.
- **Perbaikan Layout Responsive (`assets/styles.css`, `index.html`):**
  - Mengubah `.voucher-strip` pada viewport desktop (`min-width: 769px`) menjadi CSS Grid (`repeat(auto-fit, minmax(270px, 1fr))`) agar seluruh kartu promo tampil utuh tanpa terpotong horizontal di sisi kanan.
  - Menghapus `white-space: nowrap` pada `.btn-snackbox-wa` dan menambahkan `width: 100%` di mobile (`max-width: 640px`) agar tombol CTA Snack Box tidak melampaui batas kanan kartu di layar HP.
  - Mempersingkat placeholder `#search-input` menjadi `"Cari kue... (Bugis, Talam, Risoles)"` agar tidak terpotong di layar mobile 390px.

---

## [v3.0.8] — 2026-11-17
### Pembaruan Tautan Verifikasi Halal BPJPH
- **Tautan Portal Resmi BPJPH (`index.html`):**
  - Memperbarui tautan verifikasi sertifikat Halal di modal `#halal-modal` dari `https://halal.go.id` menjadi `https://bpjph.halal.go.id/` beserta label tombol `(bpjph.halal.go.id)`.

---

## [v3.0.7] — 2026-11-16
### Penjelasan Bahan Kue Ijo, Talam, Putu Mayang & Pelita
- **Penyempurnaan Deskripsi Produk (`assets/app.js`):**
  - Melengkapi penjelasan bahan utama, tekstur, dan cara penyajian untuk **`Kue Ijo`** (tepung beras, tapioka, sari pandan suji, tekstur kenyal legit + taburan kelapa parut gurih), seluruh varian **`Talam`** (Pandan, Ubi, Pisang, Ebi), **`Putu Mayang`** (untaian tepung beras + kuah kinca santan gula merah), dan **`Kue Pelita`** (tekstur lembut seperti puding dari tepung beras, santan kental, sari pandan & gula merah).

---

## [v3.0.6] — 2026-11-16
### Integrasi Info Sertifikat Halal BPJPH, Koreksi Foto Kue Ijo, Kategori Spesial & Update Deskripsi Lupis
- **Integrasi Halal Indonesia BPJPH Tanpa Ekspos Alamat Pribadi (`index.html`, `assets/styles.css`, `assets/app.js`, `assets/img/logo-halal-indonesia-sin-tradisional.jpg`):**
  - Menambahkan aset logo `assets/img/logo-halal-indonesia-sin-tradisional.jpg` (38 KB, EXIF GPS Jl. Situ No. 41) pada baris badge kartu toko (`.store-card-top`) bersebelahan dengan badge `Warisan Keluarga 1978`.
  - Menambahkan modal informasi sertifikat Halal resmi BPJPH (`#halal-modal`) yang menampilkan nomor sertifikat resmi Kue Basah (`ID32110018971160724`) dan Sari Daun Suji (`ID32110018360180724`) beserta tautan verifikasi ke `https://halal.go.id`, tanpa mempublikasikan file PDF yang memuat alamat rumah pribadi (`Jl. Aksan No. 60`).
- **Koreksi Foto Kue Ijo (`assets/app.js`, `assets/img/regular/foto-produk-kue-ijo-kue-basah-bandung-sin-tradisional-261116-01.jpg`):**
  - Mengganti foto `Kue Ijo` yang sebelumnya tertukar dengan foto Talam Pandan (`foto-produk-kue-basah-bandung-sin-tradisional-05.jpg`) menggunakan foto Kue Ijo terkompresi (206 KB, EXIF GPS Jl. Situ No. 41) sambil mempertahankan rasio `aspect-ratio: 4 / 5` dan fallback `onerror`.
- **Kategori Spesial & Deskripsi Kue Lupis (`assets/app.js`):**
  - Memindahkan `Dadar Gulung` (`KSN-KB-DDG-B2`) dan `Cantik Manis` (`KSN-KB-CTM-B1`) ke `category: 'spesial'` dan `posCat: 'Spesial'` agar tampil pada filter tab `Spesial` sambil tetap masuk kategori eligibel diskon toko.
  - Memperbarui deskripsi `Kue Lupis` (`INT-KB-LPS-B1`) agar menegaskan bentuk lupis Sin Tradisional adalah **persegi**, bukan segitiga.
- **Pembaruan SEO & Pemulihan Skill (`sitemap.xml`, `.agents/skills/web-sintra-cloudflare/SKILL.md`):**
  - Memulihkan file skill lokal `.agents/skills/web-sintra-cloudflare/SKILL.md` dan memperbarui `<lastmod>` pada `sitemap.xml` menjadi `2026-11-16`.

---

## [v3.0.5] — 2026-11-13
### Sinkronisasi Penuh Kategori Keringan, Produk Toko POS & Tier Kemitraan Grosir
- **Kategori `Keringan` & Promosi 13 Produk ke Katalog Utama (`index.html`, `assets/app.js`):**
  - Menambahkan tombol filter **`Keringan`** pada `#filter-bar` di `index.html` serta label kategori `keringan` di `CATEGORY_LABELS` (`assets/app.js`).
  - Memindahkan seluruh 13 item yang sebelumnya di `EXTRA_STORE_ITEMS` ke dalam `PRODUCTS` sesuai kategori POS (`Regular`: Ketimus; `Spesial`: Kolak Pisang, Singkong Bangkok; `Kue`: Baso Goreng, Siomay Goreng, Ketan Bumbu; `Keringan`: Peyek Kacang, Peyek Teri, Gabus Keju, Sale Pisang, Samosa Kering, Spring Roll Kering, Popcorn Caramel).
  - Menyembunyikan panel `#stok-lainnya` secara otomatis ketika tidak ada item dinamis tambahan dari API POS.
- **Informasi Tier Layanan Grosir B2B (`index.html`):**
  - Memperbarui FAQ kemitraan grosir pada `#faq-pemesanan` agar menjelaskan 2 tingkatan layanan grosir Agen Gang Luna: **Tier 1 (Agen)** dan **Tier 2 (Reseller)** tanpa menampilkan harga agen/reseller ke publik.

---

## [v3.0.4] — 2026-11-13
### Deteksi Parameter UTM Otomatis pada Alur Pemesanan WhatsApp
- **Pelacakan `utm_source` (`assets/app.js`):** Menambahkan `captureUtmSource()` yang membaca parameter URL `utm_source` (`ojol` / `toko`) saat halaman dibuka dan menyimpannya ke `sessionStorage` (`sintra_utm_source`).
- **Penyisipan Otomatis Keterangan Sumber Katalog:** Memperbarui `sendWhatsApp()`, `askKasirAboutProduct()`, `openSnackboxInfoModal()`, serta `decorateWaLinksWithUtm()` untuk menambahkan baris `Sumber Katalog: Kartu Sisipan Ojol` (jika `utm_source=ojol`) atau `Sumber Katalog: Stiker Kemasan Toko` (jika `utm_source=toko`) pada seluruh CTA WhatsApp tanpa mengubah format pesan standar untuk pengunjung langsung.

---

## [v3.0.3] — 2026-11-13
### FAQ Transaksional, Optimasi Core Web Vitals & Infrastruktur Indexing
- **Konten Transaksional (`#faq-pemesanan`):** Menambahkan section **Informasi Pemesanan & FAQ** di `index.html` dan `assets/styles.css` dengan kontras hijau tua `#14532d`, font ramah usia 40–60 tahun, mencakup aturan pemesanan H-1 Snack Box & Kue Tampah (100% tanpa pengawet), layanan grosir B2B Agen Gang Luna, serta Harga Asli Toko (0% komisi aplikasi) via WA Admin 1 & 2.
- **Core Web Vitals (`loading="lazy"` & CLS):** Menambahkan `fetchpriority="high"` pada foto Hero Banner agar termuat langsung, serta atribut `width` dan `height` eksplisit bersama `loading="lazy"` dan CSS `aspect-ratio: 4 / 5` pada gambar katalog di `assets/app.js` untuk mencegah layout shift.
- **Infrastruktur Pengindeksan:** Menyelaraskan `sitemap.xml` ke `<loc>https://www.sintradisional.com/</loc>` dengan `<lastmod>2026-11-13</lastmod>` serta `robots.txt` dengan `Sitemap: https://www.sintradisional.com/sitemap.xml`.

---

## [v3.0.2] — 2026-11-13
### Optimasi SEO Teknis, JSON-LD Bakery & GEO (`bio2`)
- **Meta Tags High-Intent (`index.html`):** Memperbarui `<title>` menjadi `Sin Tradisional - Kue Basah, Snack Box & Kue Tampah Bandung Tanpa Pengawet` serta `<meta name="description">` yang menonjolkan jajanan pasar segar tanpa pengawet kimia sejak 1978 di Jl. Situ No. 41.
- **JSON-LD Schema (`@type: "Bakery"`):** Menyelaraskan `image` ke `https://www.sintradisional.com/assets/img/logo-sin-tradisional.png`, `telephone` ke `+62895412228351`, serta menambahkan `servesCuisine: "Kue Basah Tradisional Indonesia"` bersama `streetAddress`, `addressLocality`, dan koordinat `geo`.
- **Audit Atribut `alt` Katalog & Privasi Lokasi:** Memperkaya atribut `alt` seluruh gambar katalog produk, sorotan, dan showcase Snack Box di `assets/app.js` dengan kata kunci deskriptif tanpa pengawet, memastikan seluruh aset dimuat lokal dari `assets/img/`, serta memvalidasi hanya alamat komersial `Jl. Situ No. 41` yang tercantum di HTML/CSS/JS.

---

## [v3.0.1] — 2026-11-13
### Perbaikan UI/UX Mobile, Tabel Komparasi Harga Kompak & Kartu Katalog
- **Tata Letak Kartu Profil Utama:** Memisahkan baris logo + badge status (`Toko Buka (06.30–17.00 WIB)`) di atas, serta memperlebar judul, deskripsi, dan tautan `Jl. Situ No. 41, Bandung` menjadi full-width sambil menghapus baris jam buka yang redundan.
- **Copywriting & Tombol Kanal Pemesanan:** Mengubah label `(Slow Respon)` pada WA Admin 1 Manager PO menjadi `(Layanan Pesanan Besar & H-1)`, serta mengganti ikon bulatan tombol `GoFood`/`GrabFood`/`ShopeeFood` dengan ikon SVG tas belanja putih kontras tinggi.
- **Pemangkasan Scroll Fatigue:** Meringkas perbandingan 3 item (`Kue Regular`, `Risoles`, `Otak-Otak`) menjadi 1 kartu horizontal kompak 3 kolom (`.compare-card`) dan menghapus slider produk duplikat di bawahnya.
- **Panel POS & Kartu Katalog:** Menjajarkan tombol `✓ Ready Hari Ini Saja` dan `↻ Segarkan Stok` berdampingan, menyeragamkan rasio foto katalog `4:5` di semua ukuran layar lengkap dengan fallback `onerror`, mengganti titik putih `Detail` menjadi ikon SVG kaca pembesar, menyesuaikan badge kategori `Gurih` pada `Otak-Otak`, `Risoles Ragout`, dan `Lemper Ayam`, serta menghapus pengulangan `(Isi X)` pada judul produk yang sudah tertulis di subjudul.

---

## [v3.0.0] — 2026-11-13
### Reorganisasi Katalog Foto Baru, Harga Toko vs Harga Online, & Integrasi Stok Live POS
- **Reorganisasi Kategori Foto & Optimasi Aset Web (`assets/img/`):**
  - Menggunakan 1 foto hero utama (`assets/img/kombinasi-kue-basah-bandung-sin-tradisional-09.jpg`) dengan fallback valid ke `assets/img/paket/foto-produk-tampah-kue-basah-bandung-sin-tradisional-261113-01.jpg`.
  - Memisahkan katalog jual harian & paket dari 4 folder aktif: `regular/` (17 menu + 3 varian warna Putu Mayang), `Spesial/` (6 menu cup), `kue kue/` (8 menu kue & gurih), dan `paket/` (Kue Tampah & Kue Tray Pre-Order).
  - Mengompres 50 file foto besar hingga `<= 239 KB/foto` (total folder `assets/img` turun dari `193 MB` menjadi `7,1 MB`) dengan tetap menjaga penuh metadata EXIF GPS Jl. Situ No. 41 Bandung dan IPTC/XMP GEO.
  - **Perlindungan Privasi Foto Paket:** Membersihkan kartu nama lama bertuliskan `Jl. Aksan no. 60` pada `paket/foto-produk-tampah-kue-basah-bandung-sin-tradisional-261113-01.jpg` dan `paket/foto-produk-tray-kue-basah-bandung-sin-tradisional-261113-01.jpg` sambil tetap mempertahankan kartu merek hijau Sin Tradisional.
- **Harga Asli Toko vs Harga Aplikasi Online (Fokus Pembeli Akhir / End-User):**
  - Menampilkan perbandingan **Harga Aplikasi Online (GoFood/GrabFood/ShopeeFood) coret** terhadap **Harga Asli Toko** beserta nominal & persentase penghematan (`Master_Produk`, sinkron 44 SKU).
  - Mengecualikan sepenuhnya harga agen, harga reseller, harga modal, maupun daftar harga snack box dari website dan API publik.
  - Menghitung otomatis subtotal Harga Toko, penghematan dibanding aplikasi online, dan diskon bertingkat toko (`>= Rp 150.000` 5%, `>= Rp 250.000` 7,5%, `>= Rp 300.000` 10%) khusus kategori `Regular`, `Spesial`, dan `Kue` (mengecualikan `Keringan`, disertai keterangan Happy Hour 15% walk-in `14.00–17.00 WIB`).
- **Integrasi Stok Toko Real-Time (`POS_Sintra` v2.5.0 <-> `sintradisional.com`):**
  - Menambahkan endpoint JSON publik read-only `?action=public_stok` pada `POS_Sintra/01_Config.gs` dan `getPublicStokTokoPayload()` di `02_Database.gs` (plus timestamp `WAKTU_STOK_TOKO_V2` & invalidasi cache 30 detik di `saveStokTokoHarian`) dengan whitelist ketat Jalur Toko.
  - Menambahkan panel status stok POS, toggle filter **"Ready Hari Ini Saja"**, tombol **"Segarkan Stok"**, badge status per produk (`Ready` / `Sisa X` / `Habis Hari Ini`), panel ringkas **Stok Keringan & Menu Toko Lainnya** untuk item Toko tanpa foto baru, serta fallback tenang mengarah ke WA Kasir Toko (`0895-3300-12673`).
- **Seksi Informasi Menu Tambahan Snack Box (`#snack-box`):**
  - Menampilkan 20 foto pilihan dari `assets/img/Snack box/` sebagai galeri inspirasi Pre-Order acara (tanpa harga dan tidak masuk keranjang kasir harian), terhubung 1 klik ke WhatsApp Admin 1 Manager PO (`0895-4122-28351`).

---

## [v2.0.0] — 2026-11-12
### Perombakan Tampilan Mobile-First Ala Aplikasi Kuliner (ShopeeFood / GrabFood)

#### 1. Perubahan UI/UX (`index.html` & `assets/styles.css`)
- **Hero Banner Kuliner & Kartu Identitas Toko Mengambang (`.hero-banner` & `.store-card`):**
  - Banner foto kuliner lebar penuh (`assets/img/kombinasi-kue-basah-bandung-sin-tradisional-09.jpg`, fallback ke `tampah-kue-basah-bandung-sin-tradisional-53.jpg`) dengan tinggi proporsional (`210px` di HP, `275px` di desktop) dan overlay gradasi gelap halus.
  - Kartu Profil Toko putih bersih (`border-radius: 18px`) menumpuk di bagian bawah Hero Banner, menampilkan logo bulat `assets/img/logo-sin-tradisional.png`, judul **Sin Tradisional**, badge **🏅 Warisan Keluarga 1978 • 🌿 100% Tanpa Pengawet**, indikator jam buka real-time WIB (`06.30 – 17.00 WIB`), serta tautan alamat publik **📍 Jl. Situ No. 41, Bandung** ke Google Business Profile.
- **Pemisahan Tegas Fungsi 2 Nomor WhatsApp Resmi:**
  - **WhatsApp Admin 2 (`0895-3300-12673` / `62895330012673`) — Kasir Toko (`Sin Tradisional Kasir`):** Ditandai sebagai **⚡ Fast Respon selama jam buka toko (06.30–17.00 WIB)** untuk pesanan harian, cek stok hari ini, dan pembelian langsung di toko.
  - **WhatsApp Admin 1 (`0895-4122-28351` / `62895412228351`) — Manager PO:** Ditandai sebagai **🍱 Slow Respon — Khusus Pre-Order (PO), Paket Snack Box Acara/Rapat, Kue Tampah, Hantaran, & Kemitraan Grosir B2B**.
  - Baris tombol pengiriman satuan instan via aplikasi ojol (**GoFood**, **GrabFood**, **ShopeeFood**).
- **Strip Kartu Voucher Diskon Geser Horizontal (`.voucher-strip`):**
  - 4 kartu voucher geser horizontal (`overflow-x: auto`, `scroll-snap-type: x mandatory`) dengan warna hijau tua daun (`#14532d`) dan emas (`#ca8a04`), sinkron 100% dengan aturan diskon `POS_Sintra`:
    1. **Diskon 5%** — Belanja > Rp 150.000
    2. **Diskon 7,5%** — Belanja > Rp 250.000
    3. **Diskon 10%** — Belanja > Rp 300.000
    4. **Happy Hour 15%** — Pemesanan pukul 14.00–17.00 WIB (khusus walk-in Toko Jl. Situ No. 41)
  - Keterangan syarat: *"Berlaku khusus pembelian langsung di Toko Jl. Situ No. 41 & WhatsApp Resmi untuk kategori Regular, Spesial, dan Kue (tidak berlaku untuk Keringan & Minuman)."*
- **Seksi Sorotan "Menu Andalan & Paket Acara" (`#featured-grid`):**
  - Menampilkan 3 kartu unggulan di atas katalog utama (**Paket Snack Box Acara & Rapat**, **Kue Tampah Tradisional Klasik**, dan **Paket Kombinasi Varian Terlaris**) dengan badge **"Terlaris"** & **"Hemat s.d. 40% via WA"**.
- **Navigasi Kategori Sticky & Pencarian Cepat (`#sticky-nav`):**
  - Kotak pencarian real-time (`#search-input`) dengan tombol hapus (`#clear-search`) serta pil filter kategori (`Semua Menu`, `Kue Basah`, `Gurih & Asin`, `Snack Box & Tampah`, `Keringan Toples`) yang menempel (`position: sticky; top: 0`) saat halaman digulir.
- **Katalog Mobile-First 2 Kolom, Modal Zoom & Sticky Bottom Cart Bar:**
  - Layar HP (`max-width: 768px`): Grid **2 kolom sejajar** (`grid-template-columns: repeat(2, 1fr); gap: 10px`) dengan rasio foto kompak `4 / 3`.
  - Layar Desktop (`min-width: 769px`): Grid multi-kolom dengan rasio foto potret `4 / 5`.
  - Tombol **`+ Pesan`** hijau kontras pada setiap kartu yang otomatis berubah menjadi pengatur kuantitas (`−` / `qty` / `+`) saat dipilih.
  - **Modal Detail Produk (`#product-modal`):** Popup gambar besar & teks jelas ramah usia 40–60 tahun saat foto atau judul kue diketuk.
  - **Sticky Bottom Cart Bar (`#sticky-cart-bar`):** Bar melayang di bagian bawah layar yang otomatis muncul saat minimal 1 kue dipilih, terhubung langsung ke form `#pesan-wa`.

#### 2. Kurasi Aset Foto & Audit Privasi (`assets/app.js` & `assets/img/`)
- **Perbaikan Foto Kue Bugis vs Bugis Mandi:**
  - Kartu **`Kue Bugis (Bungkus Daun)`** kini menggunakan `assets/img/foto_produk/foto-produk-kue-basah-bandung-sin-tradisional-12.jpg` (bungkus daun pisang hijau lipat persegi rapi), sehingga tidak lagi tertukar dengan foto Bugis Mandi berkuah santan.
  - **`Kue Bugis Mandi`** ditampilkan sebagai menu tersendiri menggunakan `assets/img/bugis-mandi-kue-basah-bandung-sin-tradisional-10.jpg`.
- **Perbaikan Path Foto yang Sebelumnya Tidak Sesuai:**
  - `Ketimus Singkong` -> `foto_produk/foto-produk-kue-basah-bandung-sin-tradisional-13.jpg`
  - `Serabi Oncom Pedas Gurih` -> `serabi-oncom-kue-basah-bandung-sin-tradisional-gmn-01.jpg`
  - `Serabi Kinca Gula Merah` -> `serabi-kinca-kue-basah-bandung-sin-tradisional-gmn-01.jpg`
  - `Lemper Ayam Spesial` -> `foto_produk/foto-produk-kue-basah-bandung-sin-tradisional-38.jpg`
  - `Risoles Ragout Ayam Sayur` -> `foto_produk/foto-produk-kue-basah-bandung-sin-tradisional-20.jpg`
  - `Paket Snack Box Acara & Rapat` -> `snack-box-kue-basah-bandung-sin-tradisional-09.jpg`
  - `Kue Tampah Tradisional Klasik` -> `tampah-kue-basah-bandung-sin-tradisional-53.jpg`
- **Penambahan File SEO & Skill Lokal:**
  - Menambahkan `robots.txt` dan `sitemap.xml` di root directory `/Users/hanshans/sintradisional-web/`.
  - Memasang `.agents/skills/web-sintra-cloudflare/SKILL.md` langsung di dalam repositori `sintradisional-web`.
- **Proteksi Privasi Lokasi (WAJIB DIPATUHI):**
  - Hanya menampilkan **Jl. Situ No. 41, Bandung** di seluruh kode HTML, JSON-LD, dan teks profil (`bio1` & `bio2`).
  - **Peringatan Aset:** Jangan pernah menampilkan file `assets/img/foto_produk/foto-produk-kue-basah-bandung-sin-tradisional-34.jpg` dan `35.jpg` di halaman web karena berisi foto kartu nama lama yang mencantumkan alamat rumah pribadi.

---

## Ringkasan Konteks Sinkronisasi dari Proyek `POS_Sintra` (V2.4.0)

1. **Perbandingan Harga Toko vs Aplikasi Online:**
   - Pembelian langsung di Toko Jl. Situ No. 41 atau melalui WhatsApp Resmi menggunakan **`Harga_Toko` / `Harga_Snackbox` (0% komisi aplikasi)** sehingga pelanggan hemat hingga **40%–60%** dibandingkan harga di GoFood/GrabFood/ShopeeFood (`Harga_Online`).
2. **Aturan Diskon Bertingkat Toko & Snack Box:**
   - Berlaku khusus kategori **Regular, Spesial, dan Kue** (mengecualikan **Keringan**, **Minuman**, dan **Dus**).
   - Tier Diskon: `>= Rp 150.000` (5%), `>= Rp 250.000` (7,5%), `>= Rp 300.000` (10%).
   - Diskon Sore **15%** (pukul 14.00–17.00 WIB) hanya berlaku untuk pembelian walk-in langsung di **Toko Jl. Situ No. 41** (tidak berlaku untuk Snack Box atau aplikasi online).
3. **Alur Deployment Cepat dari Mac Mini ke Cloudflare Pages:**
   ```bash
   cd /Users/hanshans/sintradisional-web
   git add .
   git commit -m "Deskripsi perubahan"
   git push origin main
   ```
   - URL Produksi: `https://sintradisional.com`
   - URL Pratinjau Instan (Bebas Cache DNS): `https://sintradisional-web.pages.dev`
