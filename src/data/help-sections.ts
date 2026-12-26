export interface HelpSection {
  slug: string;
  icon:
    | 'sparkles'
    | 'scale'
    | 'droplet'
    | 'clock'
    | 'volume-2'
    | 'heart'
    | 'snowflake'
    | 'wifi'
    | 'message-square';
  title: string;
  desc: string;
  steps: string[];
  tips?: string[];
}

export const HELP_SECTIONS: HelpSection[] = [
  {
    slug: 'mulai-cepat',
    icon: 'sparkles',
    title: 'Mulai Cepat',
    desc: 'Alur paling singkat untuk menyeduh dengan resep yang sudah tersedia, dari memilih metode sampai timer selesai.',
    steps: [
      'Buka menu Recipes di navbar, lalu pilih metode seduh yang ingin dicoba — mulai dari V60 Classic atau Kalita Wave untuk pour-over, atau Japanese Iced Coffee untuk seduhan es.',
      'Masukkan dosis kopi dalam gram pada panel Smart Brewing Calculator. Gunakan preset cepat di bawah kolom dosis untuk takaran umum.',
      'Periksa ringkasan hasil kalkulasi: air ekstraksi, total air, es pendingin, dan bahan tambahan menyesuaikan diri secara otomatis dengan dosis dan mode yang dipilih.',
      'Untuk resep pour-over, atur dripper dan rasio kopi : air jika ingin karakter seduh yang berbeda dari preset resep.',
      'Tekan Mulai Timer tepat saat air pertama menyentuh kopi, lalu ikuti instruksi tiap tahap yang aktif di timeline.',
      'Setelah tahap terakhir selesai, timer berbunyi dan sesi seduhan otomatis tercatat pada riwayat resep tersebut.',
    ],
    tips: [
      'Untuk hasil paling konsisten, gunakan dosis yang sama setiap kali menyeduh dan catat rasio yang dipakai.',
      'Jika baru pertama kali, ikuti resep apa adanya dulu sebelum bereksperimen dengan dripper dan rasio.',
    ],
  },
  {
    slug: 'kalkulator',
    icon: 'scale',
    title: 'Kalkulator Resep',
    desc: 'Semua input di panel Smart Brewing Calculator memengaruhi hasil secara real-time tanpa perlu menekan tombol hitung.',
    steps: [
      'Dosis Kopi: masukkan berat biji kopi dalam gram dengan ketelitian 0,5 g. Preset cepat tersedia di bawahnya untuk takaran umum.',
      'Mode Seduh: pilih Hot Brew, Iced Brew, atau Cold Brew — hanya mode yang didukung resep yang ditampilkan pada selector.',
      'Bahan Opsional: aktifkan bahan tambahan seperti gula, susu, atau sirup sesuai yang didukung resep; takarannya dihitung otomatis dari dosis.',
      'Output Air: panel menampilkan air ekstraksi (untuk seduhan), target total, es pendingin (mode es), air pengencer, dan es penyajian (cold brew) secara terpisah.',
      'Daftar Bahan Terhitung: tabel di bagian bawah merinci takaran tiap bahan setelah pembulatan, siap langsung ditimbang.',
      'Hasil diperbarui secara real-time setiap kali Anda mengetik — tidak ada tombol hitung terpisah.',
      'Validasi bawaan mencegah input mustahil: dosis minimal 1 g, maksimal 1.000 g, dan total air tidak melebihi 10.000 ml.',
    ],
    tips: [
      'Saat menyeduh dengan es, ingat bahwa es penyajian tidak ikut terekstrak — ia hanya mendinginkan hasil akhir.',
      'Jika total air terlihat melebihi batas, periksa kembali mode yang dipilih; cold brew biasanya membutuhkan air paling banyak.',
    ],
  },
  {
    slug: 'dripper-rasio',
    icon: 'droplet',
    title: 'Dripper & Rasio',
    desc: 'Khusus resep pour-over: sesuaikan karakter seduh tanpa mengubah resep dasar.',
    steps: [
      'Selector Dripper dan Rasio hanya muncul pada resep pour-over (V60, Kalita Wave, Chemex, Flash Brew). Metode lain mengikuti takaran resep dasar.',
      'Pilih Ikuti Resep untuk kembali ke konfigurasi bawaan — gilingan, suhu, dan rasio awal yang direkomendasikan untuk resep tersebut.',
      'Pilih dripper (V60, Kalita Wave, Cafec Deep 27, Flat Bottom, atau Chemex) untuk menerapkan preset gilingan, suhu air, dan rasio yang sesuai karakter filter dan bedanya.',
      'Ubah Rasio Kopi : Air antara 1:14 hingga 1:18. Rasio lebih kecil seperti 1:14 menghasilkan kopi lebih pekat dan kuat; rasio lebih besar seperti 1:18 lebih ringan dan mendekati teh.',
      'Perubahan rasio langsung memperbarui total air seduh dan pembagian volume pada setiap tahap tuang di timeline.',
      'Pilihan dripper dan rasio tersimpan per resep di browser, sehingga membuka kembali resep yang sama akan memulihkan pengaturan terakhir Anda.',
    ],
    tips: [
      'Ubah satu variabel saja saat mengeksperimen: rasio memengaruhi kekuatan dan body, sedangkan gilingan memengaruhi kecepatan ekstraksi.',
      'Dripper dengan bedanya lebih datar (misalnya Flat Bottom atau Chemex) umumnya menghasilkan seduhan lebih seimbang dan tahan terhadap kesalahan tuang.',
    ],
  },
  {
    slug: 'timeline',
    icon: 'clock',
    title: 'Timeline Tahapan Seduh',
    desc: 'Setiap tahap menampilkan waktu, jenis aksi, volume air, dan instruksi yang harus diikuti.',
    steps: [
      'Setiap kartu tahap menampilkan nomor urut, perkiraan waktu, jenis aksi (tuang, aduk, tunggu, atau selesai), volume air +ml, dan instruksi tertulis.',
      'Tahap yang sedang aktif ditandai badge menyala mengikuti waktu timer; tahap berikutnya tersorot saat waktunya tiba.',
      'Angka +ml menunjukkan air yang ditambahkan pada tahap tersebut, sedangkan angka kumulatif membantu memastikan total volume sesuai target kalkulator.',
      'Untuk resep pour-over, pembagian air per tahap mengikuti rasio dan dripper yang dipilih — mengubah salah satunya akan menyesuaikan timeline.',
      'Total durasi estimasi ditampilkan pada header resep dan dihitung dari seluruh tahapan, bukan hanya waktu tuang.',
      'Jika sebuah tahap terasa terlalu cepat atau terlalu lambat saat dipraktikkan, itu sinyal untuk menyesuaikan gilingan — bukan mengubah timeline.',
    ],
    tips: [
      'Siapkan semua takaran dan peralatan sebelum menekan Mulai Timer agar tidak ada jeda yang mengacaukan waktu tahap.',
      'Untuk metode immersion seperti French Press, perhatikan instruksi aduk dan waktu tunggu — agitasi menentukan kejelasan hasil akhir.',
    ],
  },
  {
    slug: 'timer-audio',
    icon: 'volume-2',
    title: 'Timer & Audio',
    desc: 'Timer berbasis timestamp agar tetap akurat walau tab di-throttle browser atau layar terkunci.',
    steps: [
      'Mulai Timer memulai perhitungan; Jeda menghentikan sementara; Lanjutkan melanjutkan dari sisa waktu terakhir.',
      'Reset mengembalikan timer ke awal; tombol Selesai menandai seduhan selesai lebih awal dan tetap mencatat sesi ke riwayat.',
      'Timer dihitung berbasis timestamp, bukan interval berulang, sehingga tetap akurat walau tab browser di-throttle atau layar perangkat terkunci.',
      'Chime lembut berbunyi setiap kali berpindah ke tahap baru, dan countdown beep terdengar pada 10 detik terakhir tiap tahap.',
      'Saat seluruh tahap selesai, terdengar suara completion dan sesi seduh — mencakup resep, dosis, mode, dan durasi — tercatat di riwayat.',
      'Audio browser baru aktif setelah interaksi pertama pengguna; pastikan Anda menekan Mulai Timer atau elemen lain sebelum menunggu suara.',
      'Gunakan ikon speaker di header timer untuk membisukan atau mengaktifkan kembali semua suara notifikasi sekaligus.',
    ],
    tips: [
      'Jika suara tidak terdengar, periksa ikon speaker — mungkin notifikasi sedang dibisukan dari sesi sebelumnya.',
      'Di iOS Safari, pastikan mode senyap (silent) tidak aktif karena suara notifikasi mengikuti saklar itu.',
    ],
  },
  {
    slug: 'favorit-riwayat',
    icon: 'heart',
    title: 'Favorit & Riwayat',
    desc: 'Semua data preferensi disimpan lokal di browser tanpa akun dan tanpa server.',
    steps: [
      'Tekan ikon hati pada kartu resep di katalog maupun tombol Favorit di halaman detail untuk menyimpan resep ke daftar favorit.',
      'Halaman Favorites menampilkan semua resep tersimpan; tekan ikon hati yang sama untuk menghapusnya dari favorit.',
      'Bagian Terakhir Diakses di Home menampilkan hingga 3 resep yang baru saja Anda buka.',
      'Saat membuka kembali resep, aplikasi memulihkan dosis, mode, dripper, rasio, dan bahan opsional terakhir Anda untuk resep tersebut.',
      'Seluruh data — favorit, riwayat, dan pengaturan per resep — disimpan di localStorage browser, sehingga tidak perlu akun.',
      'Membersihkan data situs di pengaturan browser akan menghapus semua preferensi dan mengembalikan aplikasi ke pengaturan awal.',
    ],
    tips: [
      'Karena data bersifat lokal, favorit tidak ikut pindah saat ganti perangkat atau browser — simpan resep favoritmu di tempat lain jika perlu.',
      'Riwayat berguna untuk mereview sesi seduhan terakhir: dosis dan mode yang dipakai tercatat di sana.',
    ],
  },
  {
    slug: 'mode-es',
    icon: 'snowflake',
    title: 'Mode Panas, Es, & Cold Brew',
    desc: 'Kalkulator memisahkan air ekstraksi, air dingin, dan es secara eksplisit agar takaran selalu tepat.',
    steps: [
      'Hot Brew: seluruh target air dipakai untuk ekstraksi panas — tidak ada es yang dihitung ke dalam resep.',
      'Iced Brew (hot-over-ice): target air dibagi menjadi air panas untuk seduhan dan es pendingin yang ditambahkan setelahnya untuk menurunkan suhu dengan cepat.',
      'Cold Brew: air ekstraksi dingin dihitung terpisah dari air pengencer; es hanya berfungsi untuk penyajian, bukan bagian proses seduhan.',
      'Setiap mode hanya muncul jika didukung resep — misalnya Cold Brew hanya tersedia pada resep cold brew concentrate.',
      'Catatan estimasi leleh es ditampilkan ketika volume akhir diperkirakan menyusut akibat es yang mencair selama penyajian.',
      'Untuk Japanese Iced Coffee, sebagian air seduhan dialirkan langsung ke atas es — kalkulator tetap memisahkan komponen panas dan dinginnya dengan jelas.',
    ],
    tips: [
      'Saat menimbang es, gunakan es batu standar dan jangan menghitung es yang sudah setengah mencair agar hasil konsisten.',
      'Mode es mengubah total takaran air secara signifikan — selalu periksa ulang output sebelum mulai menyeduh.',
    ],
  },
  {
    slug: 'offline-tema',
    icon: 'wifi',
    title: 'Offline, PWA & Tema',
    desc: 'Aplikasi dapat dipasang dan digunakan tanpa koneksi setelah aset inti tersimpan di browser.',
    steps: [
      'Install aplikasi melalui menu browser (Add to Home Screen atau Install App) agar tampil seperti aplikasi native dengan ikon dan layar sendiri.',
      'Setelah halaman utama dibuka minimal satu kali saat online, fitur inti tetap bisa dipakai offline berkat service worker dan precache aset.',
      'Banner Mode Offline muncul otomatis di bagian atas saat koneksi terputus, dan hilang sendiri begitu koneksi kembali.',
      'Service worker memakai cache berversioning — setiap pembaruan aplikasi membersihkan cache lama secara otomatis saat aktivasi.',
      'Ganti tema dari ikon di navbar: Neon Violet, Rose Gold, Aurora Borealis, Amber Blaze, atau Emerald Dusk.',
      'Tema yang dipilih tersimpan di browser dan tetap aktif pada kunjungan berikutnya, termasuk saat aplikasi digunakan offline.',
    ],
    tips: [
      'Halaman resep dan panduan yang sudah pernah dibuka juga tersedia offline; halaman yang belum pernah diakses akan menampilkan fallback offline.',
      'Jika PWA terasa tidak responsif setelah update, muat ulang halaman atau hapus data situs untuk memasang service worker versi terbaru.',
    ],
  },
  {
    slug: 'troubleshooting',
    icon: 'message-square',
    title: 'Tips & Troubleshooting',
    desc: 'Hal yang perlu dicek bila hasil terasa kurang pas atau fitur tidak berjalan sesuai harapan.',
    steps: [
      'Tidak ada suara notifikasi: audio browser memerlukan interaksi pertama — tekan Mulai Timer atau tombol lain, lalu suara akan aktif.',
      'Input dosis ditolak: pastikan nilai lebih dari 0 g, tidak melebihi 1.000 g, dan total air tidak melewati 10.000 ml.',
      'Selector dripper dan rasio tidak muncul: fitur ini khusus resep pour-over — metode lain memang tidak mendukung kustomisasi tersebut.',
      'Pengaturan terasa aneh atau halaman error: hapus data situs (site data) di pengaturan browser lalu muat ulang — semua preferensi lokal akan direset.',
      'Fitur offline tidak aktif: pastikan halaman sudah dibuka saat online minimal satu kali agar service worker sempat memasang cache.',
      'Hasil seduhan kurang konsisten: cek kembali urutan variabel yang diubah — sebaiknya hanya satu variabel (gilingan, rasio, atau suhu) yang berbeda tiap percobaan.',
      'Bug atau usulan resep baru: klik Kirim Masukan di footer untuk membuka email terformat, atau laporkan langsung lewat tautan GitHub Issues.',
    ],
    tips: [
      'Catat hasil setiap seduhan (dosis, rasio, gilingan, waktu) agar mudah melacak variabel yang memengaruhi rasa.',
      'Untuk masalah yang berulang, sertakan jenis perangkat dan browser saat mengirim masukan agar lebih mudah ditelusuri.',
    ],
  },
];
