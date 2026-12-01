# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# Coffee Brewing Lab

**Personal Coffee Brewing Platform**

| Informasi | Detail |
|---|---|
| Nama Produk | Coffee Brewing Lab |
| Product URL | https://kopi.susilofajar.my.id |
| Main Website | https://susilofajar.my.id |
| Dokumen | Product Requirements Document |
| Status | Updated Specification |
| Platform | Responsive Web Application / PWA |
| Framework | Astro + TypeScript |
| Deployment | Vercel |
| Database | Neon PostgreSQL (Optional / Future Phase) |
| Data Source MVP | JSON + Browser Storage |

---

# 1. PRODUCT OVERVIEW

## 1.1. Latar Belakang

Coffee Brewing Lab merupakan aplikasi web interaktif yang dikembangkan sebagai bagian dari ekosistem digital personal portfolio Susilo Fajar.

Aplikasi ini berfokus pada eksplorasi metode penyeduhan kopi, pengelolaan resep, kalkulasi kebutuhan bahan, panduan brewing, serta dokumentasi eksperimen penyeduhan.

Saat ini, informasi mengenai metode penyeduhan kopi sering ditemukan dalam berbagai sumber dengan format yang berbeda-beda. Pengguna perlu menghitung sendiri rasio kopi dan air, membagi volume air untuk setiap tahapan pouring, mengatur waktu penyeduhan, serta menyesuaikan komposisi bahan ketika mengubah dosis kopi.

Coffee Brewing Lab dirancang untuk menyederhanakan proses tersebut melalui sistem kalkulasi yang terstruktur dan dapat digunakan secara interaktif.

Pengguna cukup memilih resep, menentukan berat kopi, dan aplikasi akan menghasilkan instruksi penyeduhan yang telah disesuaikan dengan parameter resep.

## 1.2. Product Vision

Menjadi platform digital untuk mempelajari, mengeksplorasi, menghitung, dan mendokumentasikan metode penyeduhan kopi secara praktis, terukur, dan fleksibel.

## 1.3. Product Mission

1. Menyediakan katalog resep kopi dari berbagai metode brewing.
2. Menyediakan kalkulator yang mampu menyesuaikan komposisi resep berdasarkan berat kopi.
3. Menampilkan instruksi penyeduhan dalam format tahapan yang mudah diikuti.
4. Menyediakan timer interaktif untuk membantu proses brewing.
5. Memungkinkan pengguna menyimpan resep favorit dan konfigurasi penyeduhan.
6. Menyediakan panduan edukatif mengenai teknik penyeduhan kopi.
7. Menghadirkan pengalaman aplikasi yang ringan, responsif, dan dapat digunakan secara offline.

## 1.4. Product Positioning

Coffee Brewing Lab bukan website company profile, website toko kopi, atau platform marketplace.

Produk ini merupakan standalone web application yang menjadi bagian dari ekosistem personal portfolio.

Hubungan produk:

- `susilofajar.my.id`: personal portfolio.
- `kopi.susilofajar.my.id`: aplikasi Coffee Brewing Lab.
- `qr.susilofajar.my.id`: QR Code Generator dalam ekosistem produk digital yang sama.

Coffee Brewing Lab harus menggunakan design language yang konsisten dengan kedua website tersebut: identitas personal, gaya visual, sistem tema, tipografi, komponen, pola navigasi, dan kualitas interaksi. Aplikasi tetap memiliki struktur navigasi, konten, dan fungsi tersendiri; bukan menyalin halaman portfolio atau QR Generator.

## 1.5. Target Pengguna

### Primary Users

Pengguna yang memiliki ketertarikan terhadap aktivitas menyeduh kopi dan membutuhkan kalkulator resep yang praktis.

### Secondary Users

Pengguna yang ingin mempelajari berbagai metode penyeduhan kopi, mulai dari pemula hingga pengguna yang sudah memiliki pengalaman brewing.

### Product Access

MVP dapat digunakan tanpa registrasi akun.

---

# 2. PRODUCT OBJECTIVES

## 2.1. Business and Product Objectives

Walaupun aplikasi bukan produk komersial, keberhasilannya dapat diukur melalui tujuan produk berikut:

| ID | Objective | Indikator |
|---|---|---|
| OBJ-01 | Mempermudah kalkulasi resep | Hasil kalkulasi otomatis dan konsisten |
| OBJ-02 | Menyediakan katalog resep | Resep dapat ditemukan berdasarkan metode dan kategori |
| OBJ-03 | Mempermudah proses brewing | Instruksi penyeduhan ditampilkan secara sistematis |
| OBJ-04 | Meningkatkan pengalaman pengguna | UI responsif dan navigasi intuitif |
| OBJ-05 | Mendukung penggunaan offline | Fitur inti dapat digunakan tanpa koneksi internet setelah aset tersimpan |
| OBJ-06 | Mendukung pengembangan jangka panjang | Resep baru dapat ditambahkan melalui konfigurasi |
| OBJ-07 | Mempermudah dokumentasi eksperimen | Pengguna dapat menyimpan konfigurasi dan riwayat lokal |
| OBJ-08 | Mendukung resep kopi panas dan es | Kalkulator memisahkan kebutuhan air seduh, air dingin, dan es batu secara akurat |
| OBJ-09 | Menjaga konsistensi ekosistem visual | UI selaras dengan susilofajar.my.id dan qr.susilofajar.my.id |
| OBJ-10 | Memberikan pengalaman lintas perangkat | Seluruh fitur utama usable pada mobile, tablet, laptop, desktop, dan layar besar |

## 2.2. Success Metrics

Target awal untuk validasi MVP:

- Semua resep bawaan dapat dihitung tanpa error.
- Resep iced coffee menghasilkan alokasi air dan es yang sesuai konfigurasi serta tidak mengalami double counting.
- Kalkulasi mengikuti parameter dan formula resep.
- Penambahan resep tidak membutuhkan perubahan pada core calculation engine.
- Tidak terdapat horizontal overflow pada rentang viewport 320px hingga 1920px+.
- Layout dan fitur utama tetap usable pada mobile, tablet, laptop, desktop, serta orientasi portrait dan landscape.
- Seluruh halaman utama memiliki navigasi yang berfungsi.
- Favorite dan pengaturan lokal tetap tersedia setelah halaman dimuat ulang.
- Aplikasi dapat dibuka kembali dalam kondisi offline setelah aset terkait berhasil di-cache.
- Tidak ada kesalahan kritis pada proses build dan deployment.

---

# 3. SCOPE DEFINITION

## 3.1. MVP Scope

Fitur yang wajib tersedia pada rilis pertama:

| ID | Feature | Priority |
|---|---|---|
| F-001 | Home Dashboard | Must Have |
| F-002 | Recipe Explorer | Must Have |
| F-003 | Recipe Detail | Must Have |
| F-004 | Smart Brewing Calculator | Must Have |
| F-005 | Dynamic Ingredient Calculator | Must Have |
| F-006 | Brewing Timeline | Must Have |
| F-007 | Brewing Timer | Must Have |
| F-008 | Recipe Search and Filter | Must Have |
| F-009 | Favorite Recipes | Must Have |
| F-010 | Brewing Guides | Must Have |
| F-011 | Local Persistence | Must Have |
| F-012 | Responsive UI | Must Have |
| F-013 | PWA Installation | Should Have |
| F-014 | Offline Support | Should Have |
| F-015 | Accessibility Improvements | Should Have |
| F-016 | Iced Brewing / Ice Calculator | Must Have |
| F-017 | Cross-device Responsive Experience | Must Have |
| F-018 | Shared Ecosystem Design System | Must Have |

## 3.2. Future Development Scope

Fitur berikut tidak wajib tersedia pada MVP:

- User authentication.
- Cloud synchronization.
- Admin dashboard.
- Database-driven recipe management.
- Community recipe sharing.
- Public user profiles.
- Social interactions.
- Rating and review system.
- Advanced brewing analytics.
- AI-based recipe recommendations.
- Integration with smart coffee scales.

Fitur tersebut hanya dapat dikembangkan setelah kebutuhan dan prioritasnya ditentukan.

## 3.3. Out of Scope

Hal-hal berikut bukan bagian dari produk:

- Company profile.
- Coffee shop profile.
- Online store.
- Payment gateway.
- E-commerce functionality.
- Product inventory.
- Order management.
- Cafe POS system.

---

# 4. USER ROLES AND PERMISSIONS

## 4.1. MVP User Roles

MVP hanya memiliki satu jenis pengguna, yaitu Guest User.

Guest User dapat:

- Membuka seluruh halaman publik.
- Menjelajahi katalog resep.
- Menggunakan kalkulator brewing.
- Menjalankan timer.
- Membaca panduan.
- Menyimpan resep favorit di browser.
- Menyimpan konfigurasi brewing di browser.

## 4.2. Future Roles

Jika aplikasi berkembang menjadi platform dengan backend:

| Role | Permission |
|---|---|
| Guest | Melihat resep dan menggunakan kalkulator |
| Registered User | Menyimpan data dan sinkronisasi lintas perangkat |
| Administrator | Mengelola resep, kategori, dan konten panduan |

Role tersebut belum perlu diimplementasikan pada MVP.

---

# 5. INFORMATION ARCHITECTURE

## 5.1. Sitemap

```text
Coffee Brewing Lab
│
├── /
│   └── Home Dashboard
│
├── /recipes
│   ├── Recipe Explorer
│   ├── Search
│   ├── Category Filter
│   └── /recipes/[slug]
│       ├── Recipe Information
│       ├── Recipe Parameters
│       ├── Brewing Calculator
│       ├── Brewing Timeline
│       └── Brewing Timer
│
├── /guides
│   ├── Brewing Basics
│   ├── Coffee-to-Water Ratio
│   ├── Grind Size
│   ├── Water Temperature
│   └── Brewing Techniques
│
├── /favorites
│   └── Saved Recipes
│
└── /about
    └── Optional Product Information
```

Catatan: halaman `/about` bersifat opsional dan bukan company profile. Jika tidak memberikan nilai fungsional, halaman ini tidak perlu dibuat pada MVP.

## 5.2. Main Navigation

Navigasi utama:

1. Home
2. Recipes
3. Guides
4. Favorites
5. Back to Portfolio

Back to Portfolio mengarah ke `https://susilofajar.my.id`.

Pada tampilan mobile, navigasi harus disesuaikan agar tetap mudah digunakan.

---

# 6. FUNCTIONAL REQUIREMENTS

# 6.1. Home Dashboard

**Requirement ID:** F-001

### Description

Dashboard merupakan halaman utama ketika pengguna mengakses aplikasi.

### Required Components

- Application navigation.
- Welcome section.
- Featured recipes.
- Brewing method shortcuts.
- Recently accessed recipes.
- Quick access to calculator.
- Favorite recipes shortcut.
- Footer.

### Functional Behavior

1. Sistem menampilkan informasi aplikasi.
2. Sistem menampilkan beberapa resep unggulan.
3. Sistem menyediakan akses cepat menuju katalog resep.
4. Sistem dapat menampilkan resep terakhir yang diakses jika tersedia di browser storage.
5. Sistem menampilkan shortcut menuju halaman favorit.

### Acceptance Criteria

- Dashboard dapat dibuka tanpa autentikasi.
- Semua shortcut mengarah ke halaman yang sesuai.
- Konten tidak mengalami layout overflow pada mobile.
- Jika belum ada riwayat resep, sistem menampilkan empty state yang sesuai.

# 6.2. Recipe Explorer

**Requirement ID:** F-002

### Description

Recipe Explorer merupakan halaman katalog seluruh resep yang tersedia.

### Initial Recipe Categories

| Category | Examples |
|---|---|
| Pour Over | V60, Kalita Wave, Chemex |
| Immersion | French Press, Kopi Tubruk |
| Pressure | AeroPress, Moka Pot |
| Traditional | Kopi Tubruk, Kopi Kapal Api |

Kategori tersebut merupakan klasifikasi awal dan dapat diperluas.

### Functional Requirements

- Menampilkan seluruh resep aktif.
- Menampilkan nama resep.
- Menampilkan gambar atau ilustrasi.
- Menampilkan metode brewing.
- Menampilkan rasio kopi dan air.
- Menampilkan deskripsi singkat.
- Menampilkan tombol detail.
- Menyediakan pencarian berdasarkan nama resep.
- Menyediakan filter berdasarkan metode.
- Menyediakan filter berdasarkan kategori.
- Menyediakan filter favorit.
- Menyediakan sorting yang relevan.

### Search Behavior

Pencarian dilakukan berdasarkan:

- Recipe name.
- Brewing method.
- Category.
- Tags.

### Acceptance Criteria

- Pencarian dapat dilakukan tanpa reload halaman yang tidak diperlukan.
- Filter dapat dikombinasikan.
- Sistem menampilkan empty state ketika tidak ada hasil.
- Resep yang dipilih dapat dibuka berdasarkan slug.

# 6.3. Recipe Detail

**Requirement ID:** F-003

### Description

Halaman detail menampilkan seluruh informasi resep yang diperlukan sebelum pengguna memulai proses brewing.

### Recipe Information

Setiap detail resep dapat memiliki:

- Recipe name.
- Recipe slug.
- Description.
- Brewing method.
- Category.
- Difficulty.
- Coffee dose.
- Water ratio.
- Water temperature.
- Grind size.
- Equipment.
- Estimated brewing time.
- Ingredients.
- Brewing instructions.
- Notes.
- Recipe image.

### Functional Requirements

1. Pengguna dapat melihat informasi resep.
2. Pengguna dapat mengubah jumlah kopi pada kalkulator.
3. Pengguna dapat melihat perubahan komposisi bahan secara langsung.
4. Pengguna dapat memulai timer.
5. Pengguna dapat menyimpan resep ke favorit.
6. Pengguna dapat membagikan URL resep melalui browser share API jika tersedia.

### Acceptance Criteria

- Informasi sesuai dengan konfigurasi resep.
- Perubahan gramasi memperbarui hasil kalkulasi.
- Tombol favorit bekerja sesuai kondisi tersimpan.
- URL dapat diakses langsung melalui slug.

# 6.4. Smart Brewing Calculator

**Requirement ID:** F-004

### Description

Kalkulator merupakan fitur utama Coffee Brewing Lab.

Sistem harus mampu menghitung kebutuhan bahan dan tahapan penyeduhan berdasarkan parameter resep.

### Input Parameters

Parameter umum:

- Coffee dose (gram).
- Coffee-to-water ratio.
- Water temperature.
- Optional ingredients.
- Recipe-specific parameters.

### Example Calculation

Input:

```text
Coffee: 15 grams
Ratio: 1:15
```

Formula:

```text
Total Water = Coffee Dose × Water Ratio

Total Water = 15 × 15

Total Water = 225 ml
```

### Expected Output

```text
Coffee Dose: 15 g
Total Water: 225 ml
Ratio: 1:15
```

### Functional Requirements

- Perhitungan dilakukan secara real-time.
- Validasi input harus dilakukan.
- Hasil kalkulasi diperbarui ketika input berubah.
- Kalkulasi tidak boleh menghasilkan nilai NaN atau Infinity.
- Pembulatan angka harus konsisten.
- Sistem harus mendukung parameter resep yang berbeda.
- Sistem harus dapat menghitung bahan tambahan secara independen.

### Input Validation

| Condition | Expected Behavior |
|---|---|
| Empty input | Menggunakan default dose atau meminta input |
| Zero | Menolak nilai jika dosis harus positif |
| Negative value | Menolak input |
| Non-numeric | Menampilkan validasi |
| Excessive value | Menerapkan batas maksimum yang ditentukan |
| Decimal value | Mengizinkan angka desimal sesuai presisi |

### Acceptance Criteria

- Hasil perhitungan sesuai formula.
- Input tidak valid tidak merusak aplikasi.
- Perubahan dosis langsung memperbarui output.
- Perhitungan dilakukan tanpa reload halaman.

# 6.5. Iced Brewing & Ice Calculator

**Requirement ID:** F-016

### Description

Aplikasi wajib mendukung resep kopi yang disajikan menggunakan es batu. Dukungan ini tidak boleh sekadar menambahkan es sebagai bahan opsional; kalkulator harus memahami perbedaan antara air panas untuk ekstraksi, air dingin, es batu, dan target volume minuman akhir.

### Supported Iced Brewing Modes

| Mode | Description | Calculation Behavior |
|---|---|---|
| Hot Brew | Kopi diseduh dan disajikan panas tanpa es | Menggunakan total air sesuai rasio resep |
| Hot Brew Over Ice / Japanese Iced Coffee | Air panas digunakan untuk ekstraksi, hasil seduhan langsung dituang ke es | Membagi target air menjadi air seduh panas dan es berdasarkan konfigurasi resep |
| Iced Serving | Kopi diseduh terlebih dahulu, kemudian didinginkan/disajikan dengan es | Menghitung air seduh dan es secara terpisah; tahap penambahan es dapat berada setelah brewing |
| Cold Brew | Ekstraksi menggunakan air dingin/suhu ruang dalam durasi panjang | Menggunakan parameter cold brew tersendiri; es penyajian dihitung terpisah dan tidak otomatis menjadi air ekstraksi |

### Input Parameters

- Coffee dose (gram).
- Coffee-to-water ratio.
- Brewing mode.
- Hot brew water (ml), jika digunakan.
- Cold water (ml), jika digunakan.
- Ice mass (gram).
- Ice-to-water allocation atau ice percentage sesuai konfigurasi resep.
- Optional serving ice (gram), jika es penyajian berbeda dari es untuk pendinginan.
- Water temperature dan parameter resep lainnya.

### Calculation Rules

1. Semua nilai air dan es harus memiliki peran yang eksplisit di schema resep: `extractionWater`, `dilutionWater`, `coolingIce`, atau `servingIce`.
2. Untuk resep hot-over-ice, target air resep dibagi menjadi air panas untuk ekstraksi dan es pendingin sesuai rasio atau faktor konfigurasi resep.
3. Es yang digunakan untuk mendinginkan hasil seduhan dihitung sebagai bagian dari total cairan target ketika resep mendefinisikan es sebagai pengganti sebagian air.
4. Es tambahan untuk penyajian boleh dihitung terpisah dan tidak boleh diam-diam mengubah rasio ekstraksi.
5. Untuk cold brew, air ekstraksi dan es penyajian harus dipisahkan.
6. Sistem tidak boleh menganggap seluruh massa es langsung setara dengan volume air cair dalam semua konteks. Untuk kalkulasi volume perkiraan, gunakan konversi yang terdokumentasi dan tampilkan bahwa hasil akhir dipengaruhi ukuran es, waktu leleh, serta suhu.
7. Jangan menghitung air yang sama dua kali. Total target harus mengikuti definisi resep: total air ekstraksi, total air pengencer, serta kontribusi es yang memang dimaksudkan mencair ke minuman.
8. Bila parameter pembagian air/es belum ditentukan oleh konfigurasi, tampilkan validasi atau gunakan default resep yang eksplisit; jangan menebak komposisi.

### Example Calculation

Contoh ilustratif resep Japanese Iced Coffee: dosis kopi 20 g, rasio 1:15, target air total 300 ml. Konfigurasi resep menetapkan 60% air panas dan 40% es.

```text
Coffee dose       = 20 g
Target water      = 20 × 15 = 300 ml
Hot brew water    = 300 × 0.60 = 180 ml
Cooling ice       = 300 × 0.40 ≈ 120 g

Target recipe allocation = 180 ml hot water + 120 g ice
```

Angka ini hanya contoh formula konfigurasi, bukan rasio universal untuk semua resep. Sistem harus membulatkan hasil sesuai presisi resep dan tetap menampilkan satuan gram/ml secara eksplisit.

### UI Requirements

- Pengguna dapat memilih mode Hot, Iced, atau Cold Brew bila resep mendukungnya.
- Kalkulator menampilkan dosis kopi, total target, air panas, air dingin, dan es secara terpisah sesuai mode.
- Brewing timeline menampilkan tahap menambahkan es dan instruksi terkait.
- Tampilkan catatan kapan es dimasukkan: sebelum brewing, setelah ekstraksi, atau saat penyajian.
- Perubahan dosis kopi memperbarui semua komponen kalkulasi secara real-time.
- Jika resep tidak mendukung mode tertentu, pilihan tersebut dinonaktifkan atau tidak ditampilkan.

### Acceptance Criteria

- Kalkulator iced coffee menghasilkan pembagian air dan es sesuai konfigurasi resep.
- Penambahan es tidak mengubah total air ekstraksi secara tidak sengaja.
- Es pendingin dan es penyajian dapat dibedakan.
- Timeline menampilkan instruksi penambahan es pada tahap yang benar.
- Perhitungan hot brew, iced brew, dan cold brew diuji terpisah.

# 6.6. Recipe Calculation Engine

**Requirement ID:** F-005

### Architectural Requirement

Calculation engine harus bersifat generic, modular, dan data-driven.

Setiap metode brewing tidak boleh memiliki implementasi kalkulator terpisah yang menduplikasi logika utama.

Perbedaan metode harus ditentukan melalui konfigurasi resep.

### Supported Stage Types

| Stage Type | Description |
|---|---|
| Pour | Menambahkan air |
| Bloom | Tahap blooming |
| Wait | Menunggu durasi tertentu |
| Action | Instruksi tanpa penambahan bahan |
| Immersion | Proses perendaman |
| Press | Proses pressing |
| Finish | Tahap penyelesaian |
| AddIce | Menambahkan es untuk pendinginan atau penyajian |
| Chill | Proses pendinginan sesuai instruksi resep |
| Dilute | Menambahkan air dingin sebagai pengencer |

Jenis tahap dapat diperluas sesuai kebutuhan.

### Calculation Principles

#### A. Water Calculation

```text
totalWaterMl = coffeeDose × waterRatio
```

#### B. Ingredient Calculation

```text
ingredientAmount = coffeeDose × ingredientFactor
```

#### C. Pour Calculation

Setiap tahap pouring memiliki faktor air berdasarkan dosis kopi.

```text
stageWater = coffeeDose × stageWaterFactor
```

#### D. Cumulative Water

```text
cumulativeWater = sum(all previous water pours)
```

#### E. Remaining Water

```text
remainingWater = totalWater - cumulativeWater
```

#### F. Duration

```text
totalDuration = sum(stage durations)
```

Duration merupakan estimasi durasi instruksi. Untuk metode yang memiliki waktu tunggu paralel atau aktivitas manual, konfigurasi resep harus menentukan durasi tahapan secara eksplisit.

### Important Rules

1. Engine tidak boleh bergantung pada nama resep.
2. Engine tidak boleh memiliki conditional khusus seperti `if recipe === "v60"`.
3. Semua formula harus berasal dari konfigurasi resep.
4. Setiap resep harus divalidasi sebelum digunakan.
5. Total pouring water harus konsisten dengan target air.
6. Tahap tanpa pouring tidak boleh menambah volume air.
7. Optional ingredients harus dihitung secara terpisah.
8. Air ekstraksi, air pengencer, es pendingin, dan es penyajian harus dibedakan secara eksplisit.
9. Stage `AddIce`, `Chill`, dan `Dilute` tidak boleh menambah volume air ekstraksi kecuali konfigurasi menyatakannya.
10. Total cairan akhir harus mengikuti definisi resep dan tidak boleh menghitung kontribusi es dua kali.
11. Perhitungan harus deterministic.
12. Unit harus dinyatakan secara eksplisit.
13. Tidak boleh mengasumsikan seluruh metode menggunakan rasio atau tahapan yang sama.

### Recipe Extensibility

Menambahkan resep baru harus cukup melalui pembuatan konfigurasi resep baru.

Penambahan resep tidak boleh memerlukan perubahan pada core calculation engine selama resep masih menggunakan kemampuan konfigurasi yang tersedia.

Jika muncul kebutuhan perhitungan baru yang belum didukung, engine boleh diperluas melalui mekanisme yang modular dan backward-compatible.

# 6.7. Brewing Timeline

**Requirement ID:** F-006

### Description

Timeline menampilkan tahapan penyeduhan berdasarkan konfigurasi resep.

### Required Information

- Stage number.
- Stage name.
- Start time.
- Duration.
- Water amount.
- Cumulative water.
- Instruction.
- Stage status.

### Example

V60 dengan dosis 15 gram dan rasio 1:15:

| Stage | Time | Water | Cumulative |
|---|---|---:|---:|
| Bloom | 00:00 | 45 ml | 45 ml |
| First Pour | 00:45 | 90 ml | 135 ml |
| Second Pour | 01:30 | 90 ml | 225 ml |
| Finish | 02:30 | - | 225 ml |

Angka tersebut merupakan contoh konfigurasi, bukan ketentuan universal.

### Acceptance Criteria

- Timeline dibentuk berdasarkan konfigurasi.
- Volume air ditampilkan secara akurat.
- Cumulative water dihitung dengan benar.
- Tahapan non-pouring tidak mengubah total air.

# 6.8. Brewing Timer

**Requirement ID:** F-007

### Description

Timer digunakan untuk membantu pengguna mengikuti tahapan penyeduhan secara real-time.

### Required Features

- Start.
- Pause.
- Resume.
- Reset.
- Countdown atau stopwatch sesuai kebutuhan.
- Current stage indicator.
- Next stage indicator.
- Sound notification jika browser mengizinkan.
- Visual notification.
- Progress indicator.

### Functional Behavior

1. Timer dimulai ketika pengguna menekan Start.
2. Sistem menghitung waktu berdasarkan timestamp agar tidak bergantung sepenuhnya pada interval JavaScript.
3. Ketika tahap selesai, sistem berpindah ke tahap berikutnya sesuai konfigurasi.
4. Pengguna dapat pause dan resume.
5. Pengguna dapat reset seluruh sesi.
6. Pengguna dapat menyelesaikan sesi lebih awal.

### Technical Requirement

Timer harus tetap akurat ketika tab mengalami throttling atau browser melakukan optimasi background.

Gunakan pendekatan timestamp-based timer, bukan hanya mengandalkan penambahan satu detik menggunakan `setInterval`.

### Acceptance Criteria

- Start, pause, resume, dan reset berfungsi.
- Timer tidak berjalan ganda akibat multiple event listeners.
- Perpindahan tahap berjalan sesuai konfigurasi.
- Timer dapat digunakan pada browser desktop dan mobile.

# 6.9. Brewing Guides

**Requirement ID:** F-010

### Description

Halaman edukasi berisi panduan teknik penyeduhan kopi.

### Initial Guide Topics

1. Coffee-to-water ratio.
2. Grind size.
3. Water temperature.
4. Blooming technique.
5. Pouring technique.
6. Extraction basics.
7. Immersion brewing.
8. Brewing equipment.

### Requirements

- Guide memiliki judul dan slug.
- Guide memiliki konten.
- Guide dapat dikelompokkan berdasarkan kategori.
- Konten dapat dibaca dengan nyaman di mobile.
- Internal link dapat mengarahkan pengguna ke resep terkait.

Konten panduan harus disimpan secara terstruktur agar mudah dikembangkan.

# 6.10. Favorite Recipes

**Requirement ID:** F-009

### Description

Pengguna dapat menyimpan resep favorit tanpa membuat akun.

### Storage

Gunakan browser storage, dengan LocalStorage sebagai implementasi awal.

### Data

- Recipe slug.
- Saved timestamp.

### Functional Requirements

- Add favorite.
- Remove favorite.
- View favorites.
- Favorite status tetap tersimpan setelah reload.
- Menampilkan empty state.

### Acceptance Criteria

- Favorite dapat ditambahkan dan dihapus.
- Data tetap tersimpan pada browser yang sama.
- Jika storage tidak tersedia, aplikasi tetap dapat digunakan.

# 6.11. Local Persistence

**Requirement ID:** F-011

Data yang dapat disimpan secara lokal:

- Favorite recipes.
- Recently viewed recipes.
- Last used coffee dose.
- User preferences.
- Custom brewing configurations.
- Brewing history.

Gunakan LocalStorage untuk data kecil dan sederhana.

Gunakan IndexedDB jika nantinya terdapat data yang lebih kompleks, seperti riwayat eksperimen dalam jumlah besar.

Storage layer harus dibungkus dalam service agar tidak membuat komponen UI bergantung langsung pada implementasi browser storage.

---

# 7. RECIPE DATA ARCHITECTURE

## 7.1. Data-Driven Recipe System

Seluruh resep bawaan disimpan sebagai konfigurasi terstruktur.

Direkomendasikan menggunakan JSON dan TypeScript untuk mendefinisikan struktur serta melakukan validasi.

## 7.2. Example Recipe Configuration

Contoh konfigurasi V60:

```json
{
  "id": "v60-classic",
  "slug": "v60-classic",
  "name": "V60 Classic",
  "method": "pour-over",
  "category": "manual-brew",
  "description": "A balanced V60 brewing recipe.",
  "defaultDose": 15,
  "ratio": 15,
  "temperature": 93,
  "grindSize": "Medium Fine",
  "estimatedDuration": 150,
  "ingredients": [
    {
      "id": "coffee",
      "name": "Coffee",
      "unit": "g",
      "factor": 1
    },
    {
      "id": "water",
      "name": "Water",
      "unit": "ml",
      "factor": 15
    }
  ],
  "stages": [
    {
      "id": "bloom",
      "name": "Bloom",
      "type": "pour",
      "startTime": 0,
      "duration": 45,
      "waterFactor": 3,
      "instruction": "Pour water evenly over the coffee bed."
    },
    {
      "id": "first-pour",
      "name": "First Pour",
      "type": "pour",
      "startTime": 45,
      "duration": 45,
      "waterFactor": 6,
      "instruction": "Continue pouring slowly."
    },
    {
      "id": "second-pour",
      "name": "Second Pour",
      "type": "pour",
      "startTime": 90,
      "duration": 60,
      "waterFactor": 6,
      "instruction": "Complete the remaining water."
    }
  ]
}
```

Konfigurasi ini merupakan contoh awal. Schema final harus menentukan secara konsisten apakah `waterFactor` merupakan volume tambahan atau target kumulatif.

Dalam contoh tersebut, `waterFactor` berarti volume tambahan pada setiap tahapan.

## 7.3. Example Tubruk Configuration

```json
{
  "id": "kopi-tubruk",
  "slug": "kopi-tubruk",
  "name": "Kopi Tubruk",
  "method": "immersion",
  "category": "traditional",
  "description": "Traditional Indonesian coffee brewing.",
  "defaultDose": 15,
  "ratio": 15,
  "temperature": 95,
  "grindSize": "Medium Coarse",
  "estimatedDuration": 240,
  "ingredients": [
    {
      "id": "coffee",
      "name": "Coffee",
      "unit": "g",
      "factor": 1
    },
    {
      "id": "water",
      "name": "Water",
      "unit": "ml",
      "factor": 15
    },
    {
      "id": "sugar",
      "name": "Sugar",
      "unit": "g",
      "factor": 0.5,
      "optional": true
    }
  ],
  "stages": [
    {
      "id": "add-water",
      "name": "Add Water",
      "type": "action",
      "startTime": 0,
      "duration": 30,
      "instruction": "Pour hot water into the coffee."
    },
    {
      "id": "immersion",
      "name": "Immersion",
      "type": "immersion",
      "startTime": 30,
      "duration": 180,
      "instruction": "Allow the coffee to steep."
    },
    {
      "id": "finish",
      "name": "Finish",
      "type": "finish",
      "startTime": 210,
      "duration": 30,
      "instruction": "Allow the coffee grounds to settle."
    }
  ]
}
```

Catatan: konfigurasi Tubruk di atas merupakan ilustrasi. Implementasi harus memastikan tahapan instruksi sesuai dengan formula resep yang ditetapkan. Bahan opsional seperti gula harus dapat diaktifkan atau dinonaktifkan.

## 7.4. Iced Brewing Configuration Schema

Schema resep perlu mendukung properti `brewingModes` atau struktur ekuivalen yang tervalidasi. Rekomendasi struktur konseptual:

```json
{
  "brewingModes": {
    "hot": {
      "enabled": true,
      "targetWaterFactor": 15
    },
    "iced": {
      "enabled": true,
      "method": "hot-over-ice",
      "targetWaterFactor": 15,
      "hotWaterRatio": 0.6,
      "iceRatio": 0.4,
      "icePurpose": "cooling",
      "iceAdditionStage": "serve-over-ice"
    },
    "coldBrew": {
      "enabled": false
    }
  }
}
```

Contoh tersebut merupakan rancangan konseptual, bukan schema final yang harus disalin tanpa validasi. Implementasi harus menetapkan satu kontrak TypeScript yang konsisten, memvalidasi rasio pembagian (misalnya `hotWaterRatio + iceRatio = 1` untuk mode hot-over-ice), menghindari nilai negatif, dan membedakan es untuk pendinginan dari es tambahan saat penyajian.

Tambahkan metadata tahap yang diperlukan, misalnya `waterRole`, `iceAmountFactor`, atau referensi ke mode brewing. Engine tetap data-driven dan tidak boleh membuat conditional berdasarkan nama resep.

## 7.5. Recipe Validation

Setiap konfigurasi resep wajib melalui validasi.

Validasi mencakup:

- ID unik.
- Slug unik.
- Nama resep tidak kosong.
- Default dose lebih besar dari nol.
- Ratio valid.
- Ingredient unit valid.
- Ingredient factor valid.
- Stage ID unik.
- Stage duration tidak negatif.
- Stage start time valid.
- Water allocation sesuai target total air.
- Brewing mode yang diaktifkan memiliki konfigurasi lengkap.
- Pembagian air panas, air dingin, dan es valid serta tidak menghasilkan alokasi ganda.
- Stage penambahan es memiliki instruksi dan waktu yang valid.
- Stage type dikenali.
- Required field tersedia.

Resep yang tidak valid tidak boleh digunakan oleh calculator.

## 7.6. Recipe Versioning

Setiap konfigurasi resep sebaiknya memiliki:

- `schemaVersion`
- `version`
- `createdAt`
- `updatedAt`

Tujuannya untuk menjaga kompatibilitas ketika struktur konfigurasi berkembang.

---

# 8. UI/UX REQUIREMENTS

## 8.1. Design Direction

Desain aplikasi wajib mengikuti identitas visual website utama:

`https://susilofajar.my.id`

Prinsip desain:

- Minimalist.
- Modern.
- Clean.
- Professional.
- Functional.
- Responsive.
- Consistent.

Aplikasi tidak boleh menciptakan identitas visual yang bertentangan dengan website utama.

## 8.2. Design System Consistency

Elemen yang harus konsisten:

1. Color palette.
2. Typography.
3. Font weights.
4. Spacing scale.
5. Border radius.
6. Shadows.
7. Button styles.
8. Input styles.
9. Card styles.
10. Navigation patterns.
11. Icon styles.
12. Responsive breakpoints.

Warna aksen bertema kopi diperbolehkan selama tidak merusak konsistensi desain utama.

### Important Design Constraint

Jangan mengarang warna, font, atau ukuran spacing website utama jika belum tersedia referensi yang valid.

Jika source CSS atau screenshot website utama tersedia, gunakan sebagai acuan.

Jika tidak tersedia, gunakan design tokens sementara yang mudah disesuaikan.

## 8.3. Responsive Design

Aplikasi **wajib** berfungsi optimal di tiga kategori device: **mobile, tablet, desktop**, termasuk small mobile (320px). Gunakan satu set breakpoint yang sama di seluruh proyek (single source of truth).

### 8.3.1. Breakpoint System (Single Source of Truth)

| Device | Width | Tailwind Prefix | CSS Media Query | Grid Columns |
|--------|-------|-----------------|-----------------|--------------|
| Small Mobile | 320–374 px | (base) | `@media (max-width: 374px)` | 1 |
| Mobile | 375–767 px | (base) | `@media (min-width: 375px)` | 1 |
| Tablet | 768–1023 px | `md:` | `@media (min-width: 768px)` | 2 |
| Desktop | 1024–1439 px | `lg:` | `@media (min-width: 1024px)` | 3 |
| Large Desktop | ≥ 1440 px | `xl:` | `@media (min-width: 1440px)` | 3–4 |

**Rule:** Gunakan mobile-first approach. Base style untuk mobile, lalu override dengan `md:`, `lg:`, `xl:`. Hindari `@media (max-width: ...)` kecuali untuk penyesuaian kecil di small mobile.

### 8.3.2. Layout Behavior per Halaman

| Halaman | Mobile (375px) | Tablet (768px) | Desktop (1024px+) |
|---------|----------------|----------------|-------------------|
| **Dashboard** | Stack: hero → featured recipes (1 col) → quick tools (2 col grid) | Hero side-by-side, featured 2 col, quick tools 3 col | Hero + sidebar, featured 3 col, quick tools 4 col |
| **Recipe Explorer** | Filter collapses into toggle drawer; recipe list 1 col | Filter sidebar visible, list 2 col | Filter sidebar + list 3 col, sticky filter |
| **Recipe Detail** | Single column: header → calculator → timeline → timer | Header full-width, calculator + timeline 2 col, timer full-width | Header + info sidebar, calculator 2 col, timeline horizontal, timer sticky |
| **Guides** | Article 1 col, TOC collapse | Article + TOC side-by-side | Article max 720px + sticky TOC + related guides sidebar |
| **Favorites** | 1 col grid, empty state full-width | 2 col grid | 3 col grid |
| **Feedback Modal** | Full-screen bottom sheet | Centered modal (max 500px) | Centered modal (max 500px) |

### 8.3.3. Komponen Responsif

| Komponen | Mobile | Tablet | Desktop |
|----------|--------|--------|---------|
| **Navbar** | Logo + hamburger menu (drawer) | Logo + inline links + theme switcher | Logo + full nav + theme switcher + CTA |
| **Theme Switcher** | Dropdown di dalam drawer | Inline dropdown di navbar | Inline dropdown di navbar |
| **Recipe Card** | Full-width, image top, text below | Card 2 col, image aspect 16:9 | Card 3 col, image aspect 4:3, hover overlay |
| **Calculator Form** | Input stack vertikal, label di atas | Input 2 col, label di atas | Input 2 col, label inline, result panel sticky |
| **Timeline** | Vertikal list, step number bulat | Vertikal list dengan connector line | Horizontal stepper dengan connector |
| **Timer** | Full-width, font besar, tombol full-width | Centered, max 400px | Sidebar sticky, max 320px |
| **Filter Panel** | Bottom sheet / collapsible | Sidebar (non-sticky) | Sidebar sticky |
| **Empty State** | Centered, illustration max 200px | Centered, illustration max 240px | Centered, illustration max 280px |
| **Footer** | Stack, links wrap | 2 col | 4 col + feedback button |

### 8.3.4. Responsive Rules & Constraints

- **Touch targets:** Minimum `44×44px` untuk semua tombol/link di mobile & tablet (WCAG 2.5.5).
- **Typography:** Gunakan `rem` (bukan `px`) agar user browser zoom bekerja. Base font 16px.
- **Spacing:** Skala spacing konsisten: `4, 8, 12, 16, 24, 32, 48, 64px`.
- **No horizontal overflow:** Konten tidak boleh melebar dari viewport di breakpoint manapun. Verifikasi di 320px.
- **Images:** `max-width: 100%; height: auto;` + `srcset` untuk responsive images.
- **Tables:** Jika ada tabel (mis. nutrisi), wrap dengan `overflow-x: auto` di mobile.
- **Fixed elements:** Hindari `position: fixed` header di mobile (mengurangi viewport). Gunakan sticky hanya di desktop.
- **Orientation:** Support both portrait & landscape. Tidak ada orientation lock.

### 8.3.5. Breakpoint Testing Checklist

- [ ] 320px (iPhone SE, small Android): tidak ada horizontal scroll
- [ ] 375px (iPhone 12/13): layout 1 kolom, touch target ≥ 44px
- [ ] 768px (iPad portrait): layout 2 kolom, filter sidebar muncul
- [ ] 1024px (iPad landscape / small laptop): layout 3 kolom
- [ ] 1440px (desktop): layout 3–4 kolom, max-width container 1280px centered
- [ ] 1920px (large desktop): container tetap centered, tidak terlalu renggang
- [ ] Rotate device portrait ↔ landscape: tidak ada layout break
- [ ] Browser zoom 200%: konten tetap accessible (WCAG 1.4.4)

## 8.3.6. Cross-Device Responsive Acceptance

Responsive design merupakan requirement wajib untuk seluruh halaman, bukan hanya dashboard atau katalog. Implementasi harus diuji pada rentang viewport yang berkelanjutan, bukan hanya pada lima ukuran breakpoint contoh.

- Mendukung lebar viewport mulai 320px hingga 1920px dan lebih besar melalui fluid layout serta max-width container.
- Menggunakan CSS Grid/Flexbox, fluid sizing (`clamp`, `%`, `minmax`) dan breakpoint mobile-first.
- Tidak boleh ada horizontal page scroll, teks terpotong, tombol saling menimpa, atau elemen penting keluar viewport.
- Konten utama harus tetap dapat digunakan pada portrait maupun landscape.
- Kalkulator dan timer harus mudah digunakan dengan satu tangan pada mobile; kontrol utama tidak boleh tertutup keyboard virtual atau safe-area inset.
- Gunakan `env(safe-area-inset-*)` bila diperlukan untuk perangkat dengan notch/home indicator.
- Hindari interaksi yang hanya tersedia melalui hover.
- Navigasi mobile harus menyediakan akses yang jelas ke seluruh halaman utama; drawer dapat ditutup dengan Escape dan setelah navigasi.
- Pada tablet, manfaatkan ruang layar secara proporsional; jangan sekadar memperbesar layout mobile.
- Pada desktop/large desktop, batasi lebar konten baca dan gunakan whitespace yang konsisten agar baris teks tidak terlalu panjang.

### Required Device Test Matrix

| Category | Viewport examples | Verification |
|---|---|---|
| Small mobile | 320×568, 360×800 | No overflow; readable form; touch controls usable |
| Standard mobile | 375×812, 390×844, 430×932 | Single-column flow; calculator and timer fit |
| Tablet portrait | 768×1024, 820×1180 | Balanced 2-column layouts where appropriate |
| Tablet landscape | 1024×768, 1180×820 | Navigation and panels adapt without clipping |
| Laptop | 1280×720, 1366×768 | Content hierarchy and sticky panels usable |
| Desktop | 1440×900, 1600×900 | Centered container and balanced grid |
| Large desktop | 1920×1080 | Content max-width maintained; no excessive stretching |

Ukuran tersebut adalah test viewport representatif. Pengujian juga harus mencakup ukuran di antaranya untuk menemukan breakpoint collision.

## 8.3.7. Iced Brewing Responsive Behavior

- Mobile: input dose, mode, hot water, dan ice ditampilkan bertumpuk; hasil kalkulasi menjadi ringkasan yang mudah dipindai.
- Tablet: input dan hasil dapat menggunakan dua kolom jika ruang mencukupi.
- Desktop: kalkulator dapat menampilkan panel parameter dan hasil secara berdampingan.
- Timeline penambahan es harus tetap terbaca pada seluruh ukuran; gunakan timeline vertikal di mobile dan layout horizontal hanya bila ruang cukup.
- Unit `g` dan `ml` harus selalu terlihat dan tidak boleh hanya dibedakan melalui warna.

## 8.4. UI States

Setiap halaman dan komponen interaktif harus memiliki state yang jelas:

- Default.
- Loading.
- Empty.
- Success.
- Error.
- Disabled.
- Active.
- Hover.
- Focus.

## 8.5. Accessibility

Implementasi harus memperhatikan:

- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Form labels.
- Accessible button names.
- Sufficient color contrast.
- Appropriate image alt text.
- Reduced motion preferences.

---

# 9. TECHNICAL ARCHITECTURE

## 9.1. Technology Stack

| Layer | Technology |
|---|---|
| Framework | Astro |
| Language | TypeScript |
| UI | Astro Components |
| Styling | CSS / Tailwind CSS |
| Recipe Storage | JSON |
| Validation | TypeScript + Schema Validation |
| Client State | Lightweight State Management |
| Browser Persistence | LocalStorage / IndexedDB |
| PWA | Web App Manifest + Service Worker |
| Deployment | Vercel |
| Database | Neon PostgreSQL (Future) |
| Version Control | Git + GitHub |

Gunakan library tambahan hanya ketika benar-benar dibutuhkan.

Hindari menambahkan dependency besar untuk kebutuhan yang dapat ditangani dengan implementasi sederhana.

## 9.2. Architecture Principles

1. Modular architecture.
2. Separation of concerns.
3. Data-driven configuration.
4. Reusable components.
5. Type safety.
6. Testable calculation logic.
7. Progressive enhancement.
8. Static-first rendering.
9. Minimal client-side JavaScript.
10. Backward-compatible recipe schema.

## 9.3. Rendering Strategy

Gunakan pendekatan static-first.

Halaman katalog dan detail resep dapat dirender secara statis karena data resep bawaan tidak membutuhkan database.

Interaksi seperti calculator dan timer dijalankan di client-side.

Jika nantinya terdapat fitur yang memerlukan database, gunakan server-side endpoint atau server-side rendering hanya untuk kebutuhan tersebut.

## 9.4. Suggested Folder Structure

```text
coffee-brewing-lab/
│
├── public/
│   ├── icons/
│   ├── images/
│   │   ├── recipes/
│   │   ├── methods/
│   │   └── guides/
│   ├── manifest.webmanifest
│   └── sw.js
│
├── src/
│   ├── assets/
│   │   └── styles/
│   │       ├── global.css
│   │       ├── tokens.css
│   │       └── utilities.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── recipe/
│   │   ├── calculator/
│   │   ├── timer/
│   │   ├── guides/
│   │   └── common/
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── recipes/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── guides/
│   │   │   └── index.astro
│   │   └── favorites.astro
│   │
│   ├── data/
│   │   ├── recipes/
│   │   ├── guides/
│   │   └── categories/
│   │
│   ├── engine/
│   │   ├── calculator.ts
│   │   ├── ingredient-engine.ts
│   │   ├── stage-engine.ts
│   │   └── validator.ts
│   │
│   ├── services/
│   │   ├── recipe.service.ts
│   │   ├── favorite.service.ts
│   │   ├── history.service.ts
│   │   └── storage.service.ts
│   │
│   ├── types/
│   │   ├── recipe.ts
│   │   ├── brewing.ts
│   │   └── storage.ts
│   │
│   ├── utils/
│   │   ├── formatting.ts
│   │   ├── calculations.ts
│   │   └── validation.ts
│   │
│   └── config/
│       └── app.config.ts
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── fixtures/
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── RECIPE_SCHEMA.md
│   └── DEVELOPMENT.md
│
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── .gitignore
├── .env.example
└── README.md
```

Struktur tersebut merupakan rekomendasi awal. Developer dapat menyesuaikannya tanpa menghilangkan pemisahan tanggung jawab antar-layer.

## 9.5. Component Architecture

Komponen harus memiliki tanggung jawab yang jelas.

Contoh:

| Component | Responsibility |
|---|---|
| AppLayout | Layout utama |
| Navbar | Navigasi |
| RecipeCard | Menampilkan ringkasan resep |
| RecipeGrid | Menampilkan koleksi resep |
| RecipeFilter | Filter dan pencarian |
| RecipeDetail | Informasi resep |
| GramInput | Input dosis kopi |
| CalculatorResult | Hasil kalkulasi |
| IngredientList | Daftar bahan |
| BrewingTimeline | Tahapan brewing |
| BrewingTimer | Timer interaktif |
| FavoriteButton | Pengelolaan favorit |

Hindari komponen yang terlalu besar dan memiliki banyak tanggung jawab.

---

# 10. DATABASE STRATEGY

## 10.1. MVP Strategy

MVP tidak membutuhkan database.

Gunakan:

- JSON untuk resep bawaan.
- LocalStorage untuk favorit dan preferensi.
- IndexedDB jika diperlukan untuk riwayat dan konfigurasi yang lebih kompleks.

## 10.2. Future Database Strategy

Jika aplikasi membutuhkan autentikasi, sinkronisasi lintas perangkat, atau pengelolaan data dinamis, gunakan Neon PostgreSQL.

Calon tabel:

### users

| Column | Type |
|---|---|
| id | UUID |
| email | TEXT |
| name | TEXT |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

### recipes

| Column | Type |
|---|---|
| id | UUID |
| slug | TEXT |
| name | TEXT |
| method | TEXT |
| description | TEXT |
| configuration | JSONB |
| is_published | BOOLEAN |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

### user_favorites

| Column | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| recipe_id | UUID |
| created_at | TIMESTAMP |

### brewing_sessions

| Column | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| recipe_id | UUID |
| coffee_dose | DECIMAL |
| water_amount | DECIMAL |
| configuration_snapshot | JSONB |
| notes | TEXT |
| rating | INTEGER |
| created_at | TIMESTAMP |

### user_custom_recipes

| Column | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| name | TEXT |
| slug | TEXT |
| configuration | JSONB |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

Database schema tersebut merupakan rancangan masa depan dan tidak perlu dibuat pada tahap MVP.

## 10.3. Database Security

Jika Neon digunakan:

- Jangan mengekspos database connection string di client-side.
- Gunakan environment variables.
- Seluruh operasi database harus melalui server-side layer.
- Validasi input pada server.
- Terapkan authorization berdasarkan user ID.
- Gunakan parameterized queries atau ORM yang aman.
- Jangan mempercayai data dari browser.
- Terapkan migration dan backup strategy.

---

# 11. DEPLOYMENT AND INFRASTRUCTURE

## 11.1. Hosting

Platform deployment: Vercel.

Production domain:

```text
kopi.susilofajar.my.id
```

Main portfolio:

```text
susilofajar.my.id
```

## 11.2. Environment

Minimal environment:

- Local Development.
- Preview Deployment.
- Production Deployment.

## 11.3. Git Workflow

Branch strategy yang disarankan:

```text
main
├── develop
├── feature/*
├── fix/*
└── refactor/*
```

Untuk MVP sederhana, workflow dapat dimulai dari `main` dan feature branches.

## 11.4. Deployment Requirements

- Build harus berhasil sebelum deployment.
- Type checking harus dijalankan.
- Unit test harus dijalankan.
- Environment variable tidak boleh disimpan di repository.
- Production harus menggunakan HTTPS.
- Preview deployment digunakan untuk validasi fitur.
- Domain harus dikonfigurasi melalui Vercel.

## 11.5. Environment Variables

MVP:

```env
PUBLIC_APP_URL=https://kopi.susilofajar.my.id
```

Future database integration:

```env
DATABASE_URL=
```

Jangan menyimpan nilai rahasia di file yang di-commit ke repository.

---

# 12. PWA AND OFFLINE REQUIREMENTS

## 12.1. PWA Objectives

Aplikasi dapat di-install pada perangkat yang mendukung PWA.

## 12.2. Requirements

- Web app manifest.
- Application icons.
- Service worker.
- Offline fallback.
- Static asset caching.
- Recipe data caching.
- Cache versioning.
- Update strategy.

## 12.3. Offline Capabilities

Fitur yang ditargetkan tetap dapat digunakan secara offline:

- Membuka halaman yang sudah tersimpan.
- Membaca resep yang sudah di-cache.
- Menggunakan calculator.
- Menjalankan timer.
- Mengakses favorit yang tersimpan secara lokal.

Fitur yang memerlukan internet tidak boleh ditampilkan seolah-olah tersedia ketika offline.

## 12.4. Cache Strategy

Gunakan strategi caching yang sesuai:

| Resource | Strategy |
|---|---|
| Static assets | Cache-first |
| Recipe JSON | Cache-first with update strategy |
| Images | Cache-first |
| Navigation | Network-first with offline fallback |
| Dynamic API | Network-first |

Implementasi service worker harus memperhatikan cache invalidation dan update lifecycle.

---

# 13. PERFORMANCE REQUIREMENTS

Target kualitas performa:

- Lighthouse Performance: target 90+.
- Lighthouse Accessibility: target 90+.
- Lighthouse Best Practices: target 90+.
- Lighthouse SEO: target 90+.

Angka tersebut merupakan target optimasi, bukan jaminan pada semua perangkat dan kondisi jaringan.

Prinsip optimasi:

- Hindari JavaScript berlebihan.
- Gunakan gambar yang telah dioptimalkan.
- Gunakan lazy loading untuk gambar non-critical.
- Hindari layout shift.
- Gunakan font loading yang efisien.
- Minimalkan dependency.
- Prioritaskan static rendering.
- Gunakan responsive images jika diperlukan.

---

# 14. SECURITY REQUIREMENTS

Walaupun MVP belum menggunakan backend, aplikasi tetap harus memperhatikan keamanan.

- Hindari menyimpan data sensitif.
- Validasi seluruh input pengguna.
- Hindari penggunaan `eval`.
- Jangan memasukkan secret ke client bundle.
- Hindari rendering HTML tidak tepercaya.
- Jangan mengandalkan data browser sebagai sumber otoritatif.
- Terapkan Content Security Policy jika sesuai.
- Gunakan dependency yang terawat.
- Periksa kerentanan dependency secara berkala.

---

# 15. ERROR HANDLING & RECOVERY STRATEGY

## 15.1. Error Categories

### Browser Storage Errors

| Error | Trigger | User Message | Recovery |
|-------|---------|--------------|----------|
| StorageQuotaExceededError | LocalStorage penuh | "Penyimpanan penuh. Hapus beberapa resep favorit." | Clear oldest favorites, retry save |
| SecurityError | Storage disabled (private mode) | "Favorit tidak dapat disimpan di browser ini." | Show explanation, allow guest mode |
| NotSupportedError | Storage API not available | "Browser Anda tidak mendukung penyimpanan lokal." | Use in-memory storage, show warning |

### Calculation Errors

| Error | Trigger | User Message | Recovery |
|-------|---------|--------------|----------|
| Invalid dosis (negative/zero) | User input < 0 | "Dosis harus lebih dari 0 gram." | Focus input, clear field, show constraint |
| Invalid ratio | Dosis * ratio > 10000ml | "Rasio terlalu tinggi untuk dosis ini." | Suggest reasonable ratio, cap max |
| NaN/Infinity result | Arithmetic overflow | "Perhitungan tidak valid. Coba dosis lain." | Log error, show safe fallback value |

### Timer Errors

| Error | Trigger | User Message | Recovery |
|-------|---------|--------------|----------|
| Tab background throttling | Timer tidak akurat saat tab background | "Timer dijeda karena tab background." | Resume when tab active, show elapsed time |
| Timer interrupted | Browser closed/refreshed | "Sesi timer hilang. Mulai ulang?" | Show last state, allow restart |

### Network & Asset Errors

| Error | Trigger | User Message | Recovery |
|-------|---------|--------------|----------|
| Recipe JSON fail to load | Network error or corrupt file | "Resep tidak dapat dimuat. Coba refresh." | Fallback to cached version, offer offline mode |
| Image fail to load | Broken image URL or network | Show placeholder | Lazy load with retry, use srcset |
| Service worker registration failed | SW script error or quota | Silent (no error shown) | Log, fallback to online-only mode |

## 15.2. Error Logging & Monitoring

- Catch errors dengan try-catch di calculation engine
- Log ke browser console (dev mode)
- Optional: Send error analytics ke endpoint (future, ga di MVP)
- Create error boundary untuk React-like behavior di Astro components

## 15.3. Recovery & Fallback

| Component | Fallback |
|-----------|----------|
| Favorit storage | In-memory Map (data hilang saat reload) |
| Recipe JSON | Hardcoded backup recipes di code |
| Images | Placeholder SVG/PNG |
| PWA offline | Static HTML cache fallback |
| Service Worker | Graceful degrade ke online-only |

---

# 16. OFFLINE-FIRST STRATEGY & PWA IMPLEMENTATION

## 16.1. Cache Strategy

### Cache-First (Recipes, Guides, Static Assets)

```
Request:
  1. Check Service Worker cache
  2. If found, return cached version
  3. If not found, fetch from network
  4. Store in cache
  5. Return to user
```

Aset yang di-cache:
- Recipe JSON files
- Guide markdown/HTML
- Static images
- CSS/JS bundles

Cache expiration: Never expire (unless manual clear)

### Network-First (Timer, Real-time Features)

```
Request:
  1. Try network fetch with timeout (3s)
  2. If success, cache and return
  3. If timeout/error, fallback to cache
  4. If no cache, show offline message
```

Cocok untuk: Analytics, feedback form (future)

### Stale-While-Revalidate (Guides, Recipes)

```
Request:
  1. Return cached version immediately
  2. Meanwhile, fetch fresh version in background
  3. Update cache when fresh arrives
```

## 16.2. Offline UI Indicators

| State | Indicator | Behavior |
|-------|-----------|----------|
| Online | Green dot / no indicator | Full functionality |
| Offline | Red dot + "Offline Mode" badge | Cache-only, no sync |
| Syncing | Yellow dot | Waiting for network |

Indicator placed: Top-right navbar

## 16.3. Offline Limitations (Must Communicate)

- Tidak bisa akses resep baru (belum di-cache)
- Favorit baru hanya disimpan lokal (tidak sync ke cloud)
- Tidak bisa send feedback/bug report
- Search terbatas pada cached recipes

UI banner: "Mode Offline: Resep terbatas pada yang sudah diakses sebelumnya."

## 16.4. Service Worker Lifecycle

```
1. Install event: Cache critical assets
2. Activate event: Clean old caches
3. Fetch event: Intercept requests, apply strategy
4. Message event: Handle manual cache clear
```

## 16.5. Offline Data Persistence

```js
// Favorit disimpan di IndexedDB (lebih reliable dari localStorage)
// Fallback: localStorage untuk browser lama
// Recovery: Check both on startup
```

---

# 17. USER FEEDBACK MECHANISM

## 17.1. Feedback Channel (MVP)

### In-App Feedback Button

- Lokasi: Footer atau help icon
- Label: "Usul / Laporkan Bug"
- Action: Buka modal form

### Feedback Form Fields

```
- Tipe: Dropdown [Bug Report, Feature Request, General Feedback]
- Judul: Text input (required)
- Deskripsi: Textarea (required)
- Email: Text input (optional, untuk follow-up)
- Browser info: Auto-captured (user-agent, resolution)
- Timestamp: Auto-captured
```

### Submission Handling (MVP)

**Option A (Simplest):** Form kirim ke GitHub issues via GitHub API
- Butuh: GitHub token (di env var)
- Workflow: Form → API route → GitHub API → Create issue

**Option B:** Email via Vercel Function
- Butuh: Email service (SendGrid, Resend)
- Workflow: Form → Email endpoint → Send

**Option C:** Database (Future, Phase 7)
- Neon PostgreSQL table: `feedback` dengan field tipe, judul, desc, email, metadata

### MVP Approach
Gunakan GitHub issues (Option A) → paling praktis tanpa biaya

## 17.2. Feedback Notifications

- Success: "Terima kasih atas feedback Anda!"
- Error: "Gagal mengirim. Coba lagi."
- Rate limit: "Terlalu banyak submisi. Coba dalam 1 jam."

## 17.3. Tracking Feature Usage (Minimal, Privacy-First)

```
Events tracked (via analytics):
- recipe_view (resep mana yang dilihat)
- calculator_used (feature paling sering dipakai)
- favorite_add / favorite_remove
- theme_switch
- timer_started
- offline_mode_activated
```

Tool: Vercel Web Analytics (free, no extra config) atau Plausible (privacy-first)

---

# 18. MOBILE PERFORMANCE OPTIMIZATION SPEC

## 18.1. Performance Targets

| Metric | Target | Measurement Tool |
|--------|--------|------------------|
| First Contentful Paint (FCP) | < 1.5s | Lighthouse, WebPageTest |
| Largest Contentful Paint (LCP) | < 2.5s | Lighthouse |
| Cumulative Layout Shift (CLS) | < 0.1 | Lighthouse |
| Time to Interactive (TTI) | < 3s | Lighthouse |
| Total JS Bundle | < 150KB (gzipped) | webpack-bundle-analyzer |
| Lighthouse Score | > 90 | Lighthouse CI |

## 18.2. Code Splitting Strategy

```js
// Per-page lazy loading
- home: main.js (critical)
- recipe-explorer: explorer-chunk.js (lazy)
- recipe-detail: [recipeName]-chunk.js (lazy)
- guides: guides-chunk.js (lazy)
```

Tool: Astro default (automatic per-page splitting)

## 18.3. Image Optimization

| Requirement | Implementation |
|-------------|----------------|
| Responsive images | Use `<picture>` + `srcset` dengan breakpoints (640px, 1024px, 1536px) |
| Format | Serve WebP (modern browsers) + JPEG fallback |
| Lazy loading | Add `loading="lazy"` untuk below-fold images |
| Image compression | Use Squoosh/Sharp di build time (target: < 100KB per image) |
| Placeholder | Use LQIP (Low Quality Image Placeholder) atau color-based blur |

## 18.4. CSS & JS Optimization

| Technique | Implementation |
|-----------|-----------------|
| CSS minification | Tailwind CSS automatic purging (hanya include used classes) |
| CSS-in-JS | Hindari; gunakan Tailwind atau @import CSS modules |
| JS minification | Astro default termsification |
| Tree shaking | Ensure all imports digunakan (eslint plugin `unused-imports`) |
| Defer non-critical JS | Async/defer attributes untuk non-essential scripts |
| Remove unused dependencies | Audit dengan `npm audit`, `bundlephobia` |

## 18.5. Mobile-Specific Optimizations

| Optimization | Why | How |
|--------------|-----|-----|
| Viewport meta tag | Proper scaling on mobile | Add to layout.astro |
| Touch targets | Minimum 44x44px | Verify spacing pada buttons |
| Avoid fixed positioning | Don't lock header on mobile | Media query @media (max-width: 768px) |
| Minimize reflows | Smooth animations | Use transform + opacity (GPU accelerated) |
| Reduce font files | WOFF2 dengan font-display: swap | Preload critical fonts |

## 18.6. Performance Monitoring

```js
// Add Web Vitals tracking
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFCP(console.log);
// Send to analytics endpoint
```

---

# 19. ANALYTICS & USER INSIGHTS SPECIFICATION

## 19.1. Events to Track (Privacy-First, No PII)

### Engagement Events

| Event | Payload | Purpose |
|-------|---------|---------|
| `app_opened` | timestamp, session_id | Daily/monthly active users |
| `recipe_viewed` | recipe_id, recipe_name, timestamp | Most popular recipes |
| `calculator_used` | recipe_id, input_dosis, timestamp | Feature usage |
| `timer_started` | recipe_id, duration, timestamp | Which recipes actually used |
| `timer_completed` | recipe_id, actual_duration, timestamp | Completion rate |
| `recipe_favorited` | recipe_id, action (add/remove) | Popular recipes |
| `theme_switched` | new_theme, timestamp | Theme preference |
| `offline_mode_on` | timestamp | Offline dependency |
| `offline_mode_off` | timestamp, offline_duration | Session info |
| `search_performed` | query, results_count, timestamp | What users search for |
| `guide_read` | guide_id, read_duration, timestamp | Guide engagement |

### Error Events

| Event | Payload | Purpose |
|-------|---------|---------|
| `error_occurred` | error_type, error_message, url, timestamp | Bug detection |
| `storage_error` | error_code, attempt_action, timestamp | Storage issues |

### Device/Browser Info

| Field | Capture | Note |
|-------|---------|------|
| Device type | mobile/tablet/desktop | From UA |
| Browser | Chrome/Firefox/Safari/etc | From UA |
| OS | iOS/Android/Windows/macOS/Linux | From UA |
| Screen resolution | 1920x1080 | From `window.innerWidth/Height` |
| Session duration | seconds | Calculated on session end |
| Session ID | UUID | Generate per session |
| Timestamp | ISO 8601 | Server-side preferred |

## 19.2. Analytics Tool Selection (MVP)

### Option 1: Vercel Web Analytics (Recommended for MVP)
- Included free with Vercel
- No setup needed, automatic collection
- Dashboard built-in
- GDPR compliant

### Option 2: Plausible Analytics
- Privacy-focused, no cookie needed
- $9/month
- Beautiful dashboard

### Option 3: Umami (Self-hosted)
- Open source, free
- Butuh server sendiri
- Full control

**MVP Decision:** Use Vercel Web Analytics (free, automatic)

## 19.3. Data Retention Policy

- Keep events for 90 days
- Aggregate old data monthly
- No personally identifiable data stored
- Users can opt-out (future feature)

## 19.4. Privacy & Compliance

- No tracking of user identity
- No external tools called (all analytics local to Vercel)
- No cookies set for analytics
- Add privacy notice: "Kami menggunakan analytics untuk meningkatkan pengalaman Anda. Tidak ada data pribadi yang dikumpulkan."

---

# 20. DESIGN SYSTEM & COMPONENT DOCUMENTATION

## 20.1. Design Tokens Reference

Ambil dari `my-portofolio/public/css/style.css` sebagai source of truth:

### Color Palettes

**Dark Theme (Default - Neon Violet):**
- Primary accent: `#a855f7`
- Light accent: `#c084fc`
- Background: `#090711`
- Card background: `#130f24`
- Text primary: `#f5f3ff`

**Light Theme (Rose Gold):**
- Primary accent: `#e11d48`
- Background: `#faf5f5`
- Text primary: `#241419`

**Additional themes:** Ocean, Sunset, Forest (reference style.css lines 94-343)

### Typography

```css
--font-main: 'Plus Jakarta Sans', system fonts
--font-mono: 'JetBrains Mono'
Font weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
```

### Spacing & Radius

```css
--radius-xs: 6px
--radius-sm: 10px
--radius-md: 16px
--radius-lg: 24px
--radius-xl: 32px
--radius-full: 9999px

Spacing: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
```

### Transitions

```css
--transition-fast: 0.2s cubic-bezier(0.16, 1, 0.3, 1)
--transition: 0.35s cubic-bezier(0.16, 1, 0.3, 1)
--transition-slow: 0.6s cubic-bezier(0.16, 1, 0.3, 1)
--transition-bounce: 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)
```

## 20.2. Shared Brand Identity: susilofajar.my.id & qr.susilofajar.my.id

### Design Reference

Dua website yang menjadi referensi utama:

- `https://susilofajar.my.id`: identitas portfolio personal profesional, struktur informasi yang rapi, gaya modern, dan komunikasi visual yang berorientasi pada teknologi.
- `https://qr.susilofajar.my.id`: aplikasi utilitas dengan pendekatan client-side/privacy-first, penggunaan tema visual yang dapat dipilih, form yang terstruktur, kontrol yang jelas, dan palet preset.

### Visual Consistency Requirements

1. Gunakan design tokens yang sama atau kompatibel untuk warna, tipografi, radius, spacing, shadow, border, focus, dan motion.
2. Gunakan sistem tema yang konsisten dengan preset yang tersedia pada QR Generator: Classic, Neon Violet, Rose Gold, Ocean, Sunset, dan Forest, selama token final dari source stylesheet telah diverifikasi.
3. Tema default mengikuti tema utama portfolio yang aktif pada saat implementasi; jangan mengunci satu warna baru yang tidak ada pada ekosistem.
4. Theme switcher Coffee Brewing Lab harus mempertahankan nama, urutan, dan perilaku tema yang konsisten dengan QR Generator sejauh implementasinya kompatibel.
5. Terapkan tipografi dan skala typographic hierarchy yang konsisten; hindari memuat font berbeda tanpa alasan.
6. Gunakan gaya button, input, select, tab, card, modal, badge, icon, dan focus state yang satu keluarga dengan QR Generator.
7. Pertahankan identitas aplikasi sebagai Coffee Brewing Lab. Jangan menggunakan logo atau nama QR Generator sebagai identitas aplikasi.
8. Sediakan tautan “Portfolio” yang mengarah ke `https://susilofajar.my.id` dan tautan “QR Generator” yang mengarah ke `https://qr.susilofajar.my.id` pada area navigasi sekunder/footer bila tidak mengganggu alur brewing.
9. Sediakan metadata, favicon, app icon, dan social preview yang konsisten dengan identitas Susilo Fajar, tetapi memiliki penanda produk Coffee Brewing Lab.
10. Jangan menebak token warna aktual. PRD memuat token awal dari spesifikasi sebelumnya; sebelum implementasi final, developer harus memeriksa stylesheet aktual kedua website dan menetapkan design tokens terverifikasi sebagai single source of truth.

### Design Token Governance

- Satu file token terpusat menjadi sumber nilai tema, misalnya `src/styles/tokens.css` atau `src/assets/styles/tokens.css`.
- Theme preset disimpan sebagai CSS custom properties atau konfigurasi terstruktur, bukan warna hard-coded tersebar di komponen.
- Komponen harus menggunakan semantic tokens seperti `--color-background`, `--color-surface`, `--color-text`, `--color-primary`, `--color-border`, dan `--color-focus`.
- Pastikan contrast WCAG 2.1 AA untuk setiap kombinasi tema, termasuk tombol, input, badge, dan status offline.
- Jika stylesheet portfolio atau QR Generator berubah, design tokens Coffee Brewing Lab dapat diperbarui tanpa menulis ulang komponen.

## 20.3. Component Library (Must Build)

### Atomic Components

| Component | Location | Responsibility |
|-----------|----------|-----------------|
| `Button` | `src/components/Button.astro` | CTA, primary/secondary/tertiary variants |
| `Card` | `src/components/Card.astro` | Container dengan glassmorphism |
| `Input` | `src/components/Input.astro` | Form input dengan validation states |
| `Select` | `src/components/Select.astro` | Dropdown |
| `Tabs` | `src/components/Tabs.astro` | Tab navigation |
| `Badge` | `src/components/Badge.astro` | Label/tag dengan variant |
| `Icon` | `src/components/Icon.astro` | Icon system (SVG wrapper) |
| `Timer` | `src/components/Timer.astro` | Timer display + controls |
| `Toggle` | `src/components/Toggle.astro` | Theme/feature toggles |

### Composite Components

| Component | Used In | Responsibility |
|-----------|---------|-----------------|
| `RecipeCard` | Explorer, Favorites | Display recipe summary |
| `CalculatorForm` | Detail page | Input + result display |
| `TimelineSteps` | Detail page | Visual brewing stages |
| `Navbar` | All pages | Navigation + theme switcher |
| `Footer` | All pages | Links + feedback |
| `OfflineIndicator` | Navbar | Show connectivity status |
| `EmptyState` | Favorites, Search | Placeholder untuk kosong |

## 20.4. Responsive Breakpoints

Referensi ke **Section 8.3.1** — single source of truth. Mobile-first dengan breakpoint Tailwind `md:` (768px), `lg:` (1024px), `xl:` (1440px). Daftar lengkap device, grid columns, dan layout behavior per halaman ada di **Section 8.3**.

```css
/* Contoh implementation mobile-first */
.grid-recipes { grid-template-columns: 1fr; }
@media (min-width: 768px) { .grid-recipes { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .grid-recipes { grid-template-columns: repeat(3, 1fr); } }
```

## 20.5. Animation & Micro-interactions

| Interaction | Animation | Duration |
|-------------|-----------|----------|
| Button hover | Scale 1.02 + shadow glow | 0.2s |
| Card hover | Slight translate up + shadow increase | 0.35s |
| Tab switch | Fade in content + slide left/right | 0.35s |
| Timer update | Pulse effect on number change | 0.2s |
| Theme switch | Fade transition + orb color change | 0.6s |
| Modal open/close | Scale + fade | 0.35s |

## 20.6. Accessibility (a11y) Component Requirements

Each component must have:
- Semantic HTML (`<button>`, `<input>`, `<nav>`)
- ARIA labels where needed (`aria-label`, `aria-describedby`)
- Focus indicators (`:focus-visible` with min 2px outline)
- Keyboard support (Tab, Enter, Escape)
- Color contrast ratio ≥ 4.5:1 (WCAG AA)

---

# 21. ACCESSIBILITY COMPLIANCE CHECKLIST

Aplikasi harus memenuhi **WCAG 2.1 Level AA** minimal. Berikut checklist yang harus diverifikasi sebelum MVP rilis.

## 21.1. Visual Accessibility

- [ ] Semua text color contrast ≥ 4.5:1 (WCAG AA) pada normal text
- [ ] Heading contrast ≥ 3:1 untuk large text (18pt+)
- [ ] Non-text elements (borders, icons) contrast ≥ 3:1
- [ ] Tidak bergantung hanya pada warna untuk convey informasi (gunakan icon + label)
- [ ] Focus indicator terlihat jelas (min 2px outline, luminosity contrast ≥ 3:1)
- [ ] Zoom hingga 200% tidak ada overflow/text cutoff

**Verification:** Use WAVE, Lighthouse audit, manual contrast checker

## 21.2. Keyboard Navigation

- [ ] Semua interactive elements bisa diakses via Tab
- [ ] Tab order logis (left-to-right, top-to-bottom)
- [ ] Skip-to-content link tersedia (terutama untuk navbar panjang)
- [ ] Modals bisa ditutup dengan Escape
- [ ] No keyboard traps (user tidak terjebak di suatu element)
- [ ] Focus trap di modal (Shift+Tab tidak keluar modal)
- [ ] Range sliders bisa dikontrol dengan arrow keys
- [ ] Buttons, links bisa diakses dengan Enter/Space

**Verification:** Keyboard-only testing (disable mouse), Tab through every page

## 21.3. Screen Reader Support

- [ ] Page structure semantic (proper H1-H6, nav, main, article)
- [ ] ARIA labels untuk icon buttons: `<button aria-label="Tambah Favorit">`
- [ ] Form labels properly associated: `<label for="dosis">Dosis (gram)</label>`
- [ ] Error messages announced: `role="alert"`
- [ ] Loading state announced: `role="status"`
- [ ] Timer announcements: "Menghitung mundur, 2 menit 30 detik"
- [ ] Decorative images marked: `alt=""` atau `aria-hidden="true"`
- [ ] Meaningful images describe: `alt="Visualisasi V60 brewing"`
- [ ] Table headers marked: `<th>` bukan `<td>`
- [ ] Live regions: `aria-live="polite"` untuk update yang dinamis

**Verification:** Test dengan NVDA (Windows), JAWS trial, atau VoiceOver (Mac)

## 21.4. Motion & Animation

- [ ] Respect `prefers-reduced-motion` media query
- [ ] Default: Smooth animations (0.2-0.6s)
- [ ] With `prefers-reduced-motion: reduce`: No animations, instant transitions
- [ ] No auto-playing videos/animations
- [ ] No flashing > 3 per second (seizure risk)

**CSS Pattern:**
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 21.5. Forms & Inputs

- [ ] Input labels visible dan properly associated
- [ ] Placeholder bukan pengganti label
- [ ] Error messages clear dan linked ke input: `aria-describedby="error-dosis"`
- [ ] Required fields marked: `<span aria-label="required">*</span>`
- [ ] Input type correct: `type="number"` untuk dosis, `type="email"` untuk email
- [ ] Help text linked: `aria-describedby` untuk tips
- [ ] Tooltip/hint bisa diakses keyboard

## 21.6. Mobile & Touch

- [ ] Touch targets min 44x44px (or sufficient spacing)
- [ ] No hover-only interactions (hover + keyboard fallback)
- [ ] Zoom tidak disabled: `maximum-scale` ≥ 2
- [ ] Orientation lock hanya jika critical (hindari jika bisa)
- [ ] Responsive font size (tidak fixed pixel, gunakan rem/em)
- [ ] Text tidak overlap saat zoom

## 21.7. Performance (Related to a11y)

- [ ] Page load accessible sebelum JS selesai
- [ ] No spinning loader > 10 detik (atau show progress)
- [ ] Focus tidak dihilangkan saat page load

## 21.8. Testing Plan

| Phase | Method | Tools | Timing |
|-------|--------|-------|--------|
| Development | Automated | WAVE, Lighthouse, axe DevTools | Per-commit |
| Integration | Automated | Pa11y CI | Before merge |
| Manual | Keyboard testing, screen reader | NVDA/JAWS/VO | Before phase-end |
| User testing | Real users dengan disability | Hire a11y tester (optional) | Before MVP rilis |

## 21.9. Accessibility Reporting

- Document any known issues dan exceptions
- If WCAG violation unavoidable, provide alternative

---

# 22. CUSTOM RECIPE FEATURE (FUTURE ROADMAP PLACEHOLDER)

## 22.1. Requirements (Phase 7+)

**Scope:** Allow users to create & save custom brewing recipes

### User Story

```
Sebagai advanced coffee enthusiast,
Saya ingin membuat resep brewing custom dengan metode eksperimental,
Sehingga saya bisa mendokumentasikan experiment kopi saya.
```

### Acceptance Criteria

- [ ] User bisa akses "Create Custom Recipe" dari dashboard
- [ ] Form untuk input: nama, dosis, rasio, tahapan brewing, durasi
- [ ] Schema validation ensures valid recipe
- [ ] Custom recipe disimpan di user cloud storage (Phase 7)
- [ ] Custom recipe bisa di-share via link
- [ ] Custom recipe bisa di-export sebagai JSON

## 22.2. Technical Approach

```js
// Schema untuk custom recipe (sama dengan built-in recipes)
interface CustomRecipe {
  id: string; // UUID
  name: string;
  createdBy: string; // userId (Phase 7)
  createdAt: ISO8601;
  updatedAt: ISO8601;
  method: string; // "custom"
  config: RecipeConfig; // Reuse engine config
  isPublic: boolean; // Share setting
  shareToken?: string; // For public link
}

// Validation: Run recipe through engine validation
// Storage: Neon PostgreSQL table `custom_recipes`
// Security: Row-level security (RLS) untuk user privacy
```

## 22.3. Security Considerations

- Validate recipe input (prevent XSS, SQL injection)
- Sanitize user inputs
- Rate limit recipe creation (10 per user per day)
- Block malicious recipes (massive dosis, unrealistic ratios)
- Audit trail untuk perubahan recipe

## 22.4. MVP Workaround (Phase 1-6)

Since custom recipes di Phase 7, MVP bisa:
- Show "🔮 Custom Recipes Coming Soon" banner
- Collect feature request via feedback form
- Plan infrastructure di architecture

---

# 23. TESTING REQUIREMENTS

## 23.1. Unit Testing

**Tool:** [Vitest](https://vitest.dev/) (Astro-compatible, Vite-native, faster than Jest)
**Coverage target:** ≥ 80% untuk `/src/engine/` (calculation, stage processor, validator)
**Runner:** `npx vitest run --coverage`

Test cases:

1. Menghitung total air.
2. Menghitung bahan tambahan.
3. Menghitung volume setiap pouring stage.
4. Menghitung cumulative water.
5. Menghitung remaining water.
6. Memvalidasi konfigurasi resep.
7. Menolak dosis negatif.
8. Menolak rasio tidak valid.
9. Memproses optional ingredients.
10. Memastikan hasil tidak NaN atau Infinity.
11. Menghitung pembagian air panas dan es untuk hot-over-ice.
12. Memisahkan es pendingin dan es penyajian.
13. Memvalidasi konfigurasi iced/cold brew yang tidak lengkap atau memiliki alokasi melebihi target.

## 23.2. Integration Testing

**Tool:** Vitest (unit test + integration dalam 1 runner)
**Scope:** Interaction antar module: UI → Calculator → Timeline → Timer → Storage
**Runner:** `npx vitest run`

Test:

- Recipe configuration loading.
- Recipe detail rendering.
- Calculator integration.
- Timeline integration.
- Favorite persistence.
- Timer interaction.
- Iced brewing mode selection and calculation.
- Ice addition timeline and serving-ice separation.

## 23.3. End-to-End Testing

**Tool:** [Playwright](https://playwright.dev/) (Recommended: multi-browser, reliable, modern)
**Alternative:** Cypress (more community examples)
**Scope:** User scenarios di real browser
**Runner:** `npx playwright test`

Skenario utama:

### Scenario 1: Calculate V60

1. Pengguna membuka Recipe Explorer.
2. Pengguna memilih V60.
3. Sistem menampilkan detail resep.
4. Pengguna memasukkan dosis 15 gram.
5. Sistem menghitung total air 225 ml untuk rasio 1:15.
6. Sistem menampilkan pembagian pouring.
7. Pengguna menjalankan timer.

Expected result: semua perhitungan dan tahapan ditampilkan sesuai konfigurasi.

### Scenario 5: Calculate Japanese Iced Coffee

1. Pengguna memilih resep iced coffee yang mendukung mode hot-over-ice.
2. Pengguna memilih mode Iced.
3. Pengguna mengubah dosis kopi.
4. Sistem menghitung total target, air panas, dan es sesuai konfigurasi resep.
5. Timeline menampilkan tahap menuang air panas dan menambahkan es.

Expected result: kalkulasi air dan es akurat, tidak terjadi double counting, dan satuan terlihat jelas.

### Scenario 2: Calculate Kopi Tubruk

1. Pengguna memilih Kopi Tubruk.
2. Pengguna memasukkan dosis kopi.
3. Sistem menghitung kebutuhan air.
4. Pengguna mengaktifkan opsi gula.
5. Sistem menghitung jumlah gula.
6. Sistem menampilkan instruksi penyeduhan.

Expected result: sistem menggunakan konfigurasi Tubruk tanpa membutuhkan kalkulator khusus.

### Scenario 3: Save Favorite

1. Pengguna membuka detail resep.
2. Pengguna menekan tombol favorite.
3. Sistem menyimpan resep.
4. Pengguna membuka halaman Favorites.

Expected result: resep muncul dalam koleksi favorit.

### Scenario 4: Offline Access

1. Pengguna membuka aplikasi ketika online.
2. Browser menyimpan aset yang diperlukan.
3. Pengguna memutus koneksi.
4. Pengguna membuka kembali aplikasi.
5. Pengguna mengakses resep yang sudah tersimpan.

Expected result: halaman dan fitur yang telah di-cache tetap berfungsi.

## 23.4. Browser Compatibility Matrix

| Browser | Minimum Version | Priority | Testing Tool |
|---------|-----------------|----------|--------------|
| Chrome | 110+ | High | Playwright, real device |
| Firefox | 110+ | Medium | Playwright |
| Safari | 16+ (iOS/macOS) | High | Playwright WebKit, real device |
| Edge | 110+ | Low | Playwright (Chromium) |
| Samsung Internet | 20+ | Low | Real device (Android) |

## 23.5. Responsive & Visual Regression Testing

- Jalankan screenshot comparison untuk halaman utama pada viewport mobile, tablet, laptop, dan desktop.
- Uji viewport representatif dari Section 8.3.6 serta ukuran di antaranya.
- Verifikasi tidak ada horizontal overflow, clipped content, overlapping, atau kontrol yang tertutup keyboard virtual.
- Verifikasi setiap preset tema: Classic, Neon Violet, Rose Gold, Ocean, Sunset, dan Forest.
- Verifikasi layout calculator dan timeline untuk mode hot, iced, dan cold brew.
- Uji portrait/landscape pada perangkat nyata minimal satu Android dan satu iOS.

## 23.6. Regression Testing

- Jalankan full test suite sebelum merge ke `main`
- Smoke test setelah deploy ke production (manual checklist)
- Performance regression check via Lighthouse CI pada PR
- Visual regression via Playwright screenshots (optional, Phase 6)

## 23.7. Test Data Strategy

- Recipe fixtures di `/tests/fixtures/recipes.json`
- Test setiap method: V60, Kalita, Chemex, French Press, AeroPress, Moka Pot, Tubruk, Japanese Iced Coffee, dan Cold Brew
- Edge cases: dosis 0, dosis negatif, rasio ekstrem (1:1, 1:30), dosis 1000g
- Mock LocalStorage/IndexedDB di unit test (jsdom atau happy-dom)

---

# 24. ACCEPTANCE CRITERIA

Produk dapat dinyatakan memenuhi kriteria MVP ketika:

### Fitur Functional
- [ ] Dashboard dapat diakses dan menampilkan featured recipes.
- [ ] Recipe Explorer berfungsi dengan filter by category dan method.
- [ ] Search by name berfungsi dengan debounce (300ms).
- [ ] Recipe Detail dapat diakses melalui slug (e.g. `/recipes/v60`).
- [ ] Calculator menghitung rasio dengan benar untuk semua resep bawaan.
- [ ] Optional ingredients dapat diaktifkan dan dinonaktifkan tanpa error.
- [ ] Mode iced brewing menghitung air panas, air dingin, es pendingin, dan es penyajian sesuai konfigurasi.
- [ ] Cold brew memisahkan air ekstraksi dari es penyajian.
- [ ] Timeline menampilkan tahapan penambahan es pada waktu yang tepat.
- [ ] Timeline dibuat secara dinamis berdasarkan recipe config.
- [ ] Cumulative water sesuai perhitungan stage engine.
- [ ] Timer memiliki start, pause, resume, dan reset.
- [ ] Timer tetap akurat di background tab (menggunakan Worker API atau timestamp diff).
- [ ] Favorite dapat disimpan dan dihapus.
- [ ] Data lokal (favorit, preferensi) bertahan setelah reload.
- [ ] Guides dapat dibaca di halaman standalone.
- [ ] PWA installable dan manifest valid.
- [ ] Service worker berfungsi: cached recipes, guides, dan static assets accessible offline.
- [ ] Offline indicator terlihat saat koneksi terputus.
- [ ] Theme switcher berfungsi dan konsisten dengan preset pada ekosistem: Classic, Neon Violet, Rose Gold, Ocean, Sunset, Forest (nama/urutan final mengikuti implementasi terverifikasi).
- [ ] Visual identity selaras dengan susilofajar.my.id dan qr.susilofajar.my.id.
- [ ] Link portfolio dan QR Generator mengarah ke domain yang benar.
- [ ] Feedback form terintegrasi ke GitHub issues.

### Non-Functional
- [ ] **Responsive di semua device** (wajib):
  - [ ] Mendukung rentang 320px hingga 1920px+ dengan layout fluid.
  - [ ] Diuji pada mobile portrait/landscape, tablet portrait/landscape, laptop, desktop, dan large desktop.
  - [ ] Tidak ada overflow, clipping, overlapping, atau kontrol yang tertutup keyboard virtual.
  - [ ] Komponen utama dan mode iced brewing tetap usable pada seluruh kategori perangkat.
  - [ ] 320px (small mobile): tidak ada horizontal scroll, touch target ≥ 44px.
  - [ ] 375px (mobile): layout 1 kolom, semua fitur accessible.
  - [ ] 768px (tablet): layout 2 kolom, filter sidebar visible.
  - [ ] 1024px (desktop): layout 3 kolom, sticky elements bekerja.
  - [ ] 1440px+ (large desktop): container centered max 1280px.
  - [ ] Portrait ↔ landscape rotation: tidak ada layout break.
  - [ ] Browser zoom 200%: konten tetap readable.
- [ ] Lighthouse score ≥ 90 untuk Performance, Accessibility, Best Practices, SEO.
- [ ] Tidak terdapat error kritis (TypeError, ReferenceError) pada console.
- [ ] FCP < 1.5s, LCP < 2.5s, CLS < 0.1 (measured via Lighthouse).
- [ ] Total JS bundle < 150KB (gzip).
- [ ] Accessibility: WCAG 2.1 AA checklist lulus semua.
- [ ] Keyboard navigation berfungsi pada semua halaman.
- [ ] Focus indicators terlihat jelas pada semua interactive elements.
- [ ] Screen reader tested (VoiceOver / NVDA / JAWS trial).
- [ ] `prefers-reduced-motion` dihormati: no animations.

### Testing
- [ ] Unit test coverage ≥ 80% untuk `/src/engine/` (calculation, stage processor, validator).
- [ ] Integration tests lulus: calculator + timeline + timer.
- [ ] E2E tests lulus: V60, Tubruk, Favorite, Offline, dan Iced Brewing.
- [ ] Visual/responsive tests lulus pada matrix mobile, tablet, laptop, desktop, dan large desktop.
- [ ] Cross-browser testing: Chrome, Firefox, Safari (latest 2 versions).
- [ ] Mobile testing: Chrome DevTools emulator + real device (Android/iOS minimal 1 masing-masing).
- [ ] Production build berhasil (`astro build`).
- [ ] Deployment Vercel berhasil dan URL `kopi.susilofajar.my.id` accessible.

---

# 25. DEVELOPMENT ROADMAP

## Phase 1 — Project Foundation

Tasks:

- Initialize Astro project.
- Configure TypeScript.
- Configure project structure.
- Configure linting and formatting.
- Setup Git repository.
- Configure Vercel deployment.
- Establish design tokens.

Deliverable: project foundation siap dikembangkan.

## Phase 2 — UI/UX Implementation

Tasks:

- Main layout.
- Navigation.
- Dashboard.
- Recipe Explorer.
- Recipe Detail.
- Guides.
- Favorites.
- Responsive components untuk mobile, tablet, laptop, desktop, dan large desktop.
- Integrasi shared design tokens dan theme presets dengan ekosistem website.
- Visual validation terhadap susilofajar.my.id dan qr.susilofajar.my.id.

Deliverable: seluruh halaman utama memiliki tampilan dan navigasi yang berfungsi.

## Phase 3 — Recipe Engine

Tasks:

- Define recipe schema.
- Create recipe registry.
- Implement calculator.
- Implement ingredient engine.
- Implement stage processor.
- Implement recipe validation.
- Implement iced brewing allocation (hot water, cold water, cooling ice, serving ice).
- Write unit tests untuk hot, iced, dan cold brew.

Deliverable: generic recipe calculation engine.

## Phase 4 — Interactive Brewing Features

Tasks:

- Gram input.
- Dynamic calculation.
- Brewing timeline.
- Timer.
- Optional ingredients.
- Iced brewing mode selector and calculator.
- Ice addition / chill timeline stages.
- Favorite persistence.
- Brewing history lokal.

Deliverable: fitur inti aplikasi.

## Phase 5 — PWA

Tasks:

- Manifest.
- Icons.
- Service worker.
- Offline fallback.
- Cache strategy.
- Installability validation.

Deliverable: aplikasi PWA.

## Phase 6 — Quality Assurance

Tasks:

- Unit testing.
- Integration testing.
- E2E testing.
- Responsive testing pada seluruh kategori perangkat dan orientasi.
- Visual consistency testing terhadap dua website referensi.
- Accessibility testing.
- Performance testing.
- Production validation.

Deliverable: MVP siap dirilis.

## Phase 7 — Future Backend

Dikerjakan hanya ketika kebutuhan sudah jelas:

- Neon PostgreSQL.
- Authentication.
- User profiles.
- Cloud favorites.
- Brewing history synchronization.
- Custom recipes.
- Admin dashboard.

---

# 26. DEVELOPMENT GUIDELINES FOR IMPLEMENTATION AGENTS

Bagian ini merupakan instruksi implementasi yang harus diikuti oleh developer atau coding agent yang mengerjakan proyek.

## 26.1. General Instructions

1. Baca seluruh PRD sebelum memulai implementasi.
2. Pahami struktur dan hubungan antarfitur.
3. Jangan langsung membuat seluruh fitur dalam satu tahap.
4. Kerjakan berdasarkan roadmap.
5. Gunakan TypeScript secara konsisten.
6. Terapkan modular architecture.
7. Pisahkan UI, business logic, data, dan services.
8. Gunakan reusable components.
9. Jangan menduplikasi calculation logic.
10. Jangan membuat fitur di luar scope tanpa alasan teknis yang jelas.

## 26.2. Design Instructions

1. Gunakan website utama sebagai referensi visual.
2. Jangan membuat branding baru yang tidak konsisten.
3. Prioritaskan pengalaman mobile-first dan pastikan kualitas setara pada tablet, laptop, desktop, serta layar besar.
3a. Gunakan design system yang kompatibel dengan susilofajar.my.id dan qr.susilofajar.my.id.
3b. Dukung resep iced coffee dengan perhitungan air panas, air dingin, dan es yang eksplisit.
4. Pastikan semua komponen memiliki state yang lengkap.
5. Gunakan semantic HTML.
6. Jangan membuat interaksi yang hanya bersifat dekoratif.
7. Setiap tombol harus memiliki fungsi nyata.
8. Gunakan icon yang konsisten.
9. Hindari penggunaan elemen visual berlebihan.
10. Pastikan tampilan memiliki kualitas production-ready.

## 26.3. Architecture Instructions

1. Recipe engine harus generic.
2. Resep disimpan melalui konfigurasi.
3. Setiap recipe harus memiliki schema validation.
4. Calculation engine tidak boleh bergantung pada nama resep.
5. Jangan menggabungkan seluruh aplikasi ke dalam satu file.
6. Jangan mengakses LocalStorage langsung dari komponen UI.
7. Gunakan service layer untuk data access.
8. Pisahkan timer logic dari UI.
9. Gunakan type definitions yang jelas.
10. Buat unit tests untuk perhitungan penting.

## 26.4. Dependency Instructions

- Gunakan dependency seperlunya.
- Hindari package yang tidak aktif dipelihara.
- Periksa kompatibilitas package sebelum instalasi.
- Jangan menggunakan library besar untuk fungsi sederhana.
- Dokumentasikan dependency yang memiliki fungsi penting.

## 26.5. Execution Rules

Setiap fase harus:

1. Memiliki daftar task.
2. Memiliki acceptance criteria.
3. Menghasilkan deliverable yang dapat diperiksa.
4. Menjalankan test yang relevan.
5. Memperbaiki error sebelum berpindah fase.
6. Memperbarui dokumentasi apabila arsitektur berubah.

Jangan menyatakan suatu fitur selesai jika implementasi belum diverifikasi.

---

# 27. REPOSITORY AND DOCUMENTATION POLICY

## 27.1. Repository Identity

Repository harus merepresentasikan proyek sebagai software application yang dikembangkan secara profesional.

Nama repository yang disarankan:

```text
coffee-brewing-lab
```

Deskripsi repository:

```text
A modern coffee brewing platform with interactive recipe
calculations, brewing guides, and personalized brewing tools.
```

## 27.2. Source Code and Documentation Standards

Seluruh file proyek harus mengikuti standar dokumentasi dan pengembangan software yang normal.

Gunakan:

- Penamaan file yang konsisten.
- Penamaan variable dan function yang deskriptif.
- Komentar teknis yang menjelaskan alasan atau perilaku kode.
- Commit message yang menggambarkan perubahan.
- README yang menjelaskan instalasi dan penggunaan.
- Dokumentasi arsitektur yang relevan.
- Changelog jika diperlukan.

## 27.3. Repository Content Restriction

**PENTING — REPOSITORY CLEANLINESS**

Seluruh file yang menjadi bagian dari repository, termasuk source code, README, dokumentasi, konfigurasi, metadata, dan commit message, tidak boleh memuat informasi atau label yang tidak relevan dengan produk yang menyebutkan bahwa proyek dibuat, ditulis, dihasilkan, atau dibantu oleh AI maupun tools sejenis.

Ketentuan implementasi:

1. Jangan menambahkan label seperti `Generated by AI`, `AI-generated`, atau pernyataan sejenis pada source code.
2. Jangan menambahkan nama AI assistant, coding agent, atau tool AI sebagai author aplikasi.
3. Jangan memasukkan percakapan, prompt, instruksi internal, atau log penggunaan AI ke dalam repository.
4. Jangan membuat komentar kode yang menyatakan bahwa bagian kode tertentu dibuat oleh AI.
5. Jangan menggunakan commit message yang membahas proses generasi kode menggunakan AI.
6. Jangan menambahkan metadata yang tidak relevan dengan kebutuhan software.
7. README harus berfokus pada deskripsi produk, fitur, teknologi, instalasi, konfigurasi, dan cara penggunaan.
8. Dokumentasi harus menjelaskan implementasi teknis secara langsung dan profesional.
9. Identitas author, copyright, lisensi, serta informasi kepemilikan proyek harus menggunakan data yang benar dan sesuai kebutuhan.
10. Ketentuan ini tidak boleh digunakan untuk menghilangkan disclosure, atribusi, atau informasi provenance yang diwajibkan oleh hukum, lisensi dependency, kebijakan organisasi, atau ketentuan layanan yang berlaku.

Tujuan kebijakan ini adalah menjaga repository tetap bersih, profesional, konsisten, dan berfokus pada produk.

---

# 28. DEFINITION OF DONE

Sebuah task dianggap selesai apabila:

- Implementasi sesuai requirement.
- Kode mengikuti struktur arsitektur.
- Tidak terdapat error TypeScript yang relevan.
- Tidak terdapat error runtime yang kritis.
- Test yang terkait telah lulus.
- UI telah diverifikasi pada viewport relevan.
- Tidak terdapat fungsi tombol yang belum diimplementasikan.
- Tidak ada data dummy yang disajikan seolah-olah data nyata.
- Dokumentasi telah diperbarui jika diperlukan.
- Perubahan dapat di-build dan di-deploy.

MVP dinyatakan selesai apabila seluruh Must Have Requirements dan acceptance criteria utama telah terpenuhi.

---

# 29. FINAL PRODUCT DEFINITION

Coffee Brewing Lab adalah aplikasi web personal untuk eksplorasi dan kalkulasi resep penyeduhan kopi panas maupun es (iced brewing), yang mengutamakan pengalaman pengguna, akurasi perhitungan air dan es, fleksibilitas konfigurasi, responsivitas lintas perangkat, dan kemudahan pengembangan.

Produk dikembangkan menggunakan Astro dan TypeScript dengan pendekatan static-first serta data-driven architecture.

Resep bawaan dikelola menggunakan JSON, sementara data personal disimpan melalui browser storage pada tahap awal.

Vercel menjadi platform deployment utama. Neon PostgreSQL dapat ditambahkan ketika aplikasi membutuhkan penyimpanan data terpusat dan sinkronisasi lintas perangkat.

Aplikasi harus memiliki desain yang konsisten dengan ekosistem digital `susilofajar.my.id` dan `qr.susilofajar.my.id`, termasuk shared design tokens dan theme presets yang diverifikasi dari stylesheet aktual. Tampilan wajib responsif dan nyaman digunakan pada mobile, tablet, laptop, desktop, serta layar besar. Aplikasi dapat diakses melalui:

**https://kopi.susilofajar.my.id**

Fokus utama MVP adalah menghadirkan katalog resep, smart brewing calculator untuk kopi panas dan iced coffee, brewing timeline, timer, panduan, favorit, pengalaman offline yang dapat diandalkan, serta visual identity yang konsisten dan responsif di semua kategori perangkat.

**End of Document — PRD v1.2**
