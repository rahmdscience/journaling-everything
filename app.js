    /**
     * 1. KONFIGURASI TEMA & IDENTITAS VISUAL
     */
    const THEMES = {
      newspaper: {
        id: 'newspaper',
        name: 'Koran Klasik',
        desc: 'Harian Cetak & Kolom',
        bgSwatch: '#f4efe4',
        inkSwatch: '#1c1917',
        defaultCols: 2,
        defaultAlign: 'justify',
        defaultDropCap: true,
        labels: {
          publication: 'Nama Koran / Masthead',
          headline: 'Judul Utama Berita',
          subheadline: 'Anak Judul / Teras Berita',
          author: 'Wartawan / Redaksi',
          date: 'Edisi & Tanggal Terbit'
        }
      },
      magazine: {
        id: 'magazine',
        name: 'Majalah Editorial',
        desc: 'Esai & Gaya Hidup',
        bgSwatch: '#fcfbf9',
        inkSwatch: '#9f1239',
        defaultCols: 1,
        defaultAlign: 'justify',
        defaultDropCap: true,
        accentLabel: 'Warna Aksen Editorial',
        accents: [
          { name: 'Merah Marun', value: '#9f1239' },
          { name: 'Emas Oker', value: '#b45309' },
          { name: 'Biru Prusia', value: '#1e3a8a' },
          { name: 'Hijau Zamrud', value: '#065f46' }
        ],
        labels: {
          publication: 'Kategori / Rubrik Majalah',
          headline: 'Judul Artikel Utama',
          subheadline: 'Paragraf Pembuka (Deck)',
          author: 'Penulis & Fotografi',
          date: 'Edisi / Bulan'
        }
      },
      typewriter: {
        id: 'typewriter',
        name: 'Mesin Ketik',
        desc: 'Naskah & Surat Vintage',
        bgSwatch: '#f7f5f0',
        inkSwatch: '#242321',
        defaultCols: 1,
        defaultAlign: 'left',
        defaultDropCap: false,
        accentLabel: 'Warna Pita Tinta',
        accents: [
          { name: 'Karbon Hitam', value: '#242321' },
          { name: 'Pita Merah', value: '#b91c1c' }
        ],
        labels: {
          publication: 'Nomor Arsip / Kop Surat',
          headline: 'Perihal / Judul Naskah',
          subheadline: 'Catatan Pengantar',
          author: 'Pengetik / Pengirim',
          date: 'Tempat & Tanggal'
        }
      },
      parchment: {
        id: 'parchment',
        name: 'Kertas Jadul',
        desc: 'Perkamen & Manuskrip',
        bgSwatch: '#ead7b7',
        inkSwatch: '#382415',
        defaultCols: 1,
        defaultAlign: 'justify',
        defaultDropCap: true,
        labels: {
          publication: 'Stempel Arsip / Lembaga',
          headline: 'Tajuk Manuskrip',
          subheadline: 'Keterangan Kuno',
          author: 'Juru Tulis / Pengarang',
          date: 'Tahun / Penanggalan'
        }
      },
      novel: {
        id: 'novel',
        name: 'Buku Sastra',
        desc: 'Prosa & Bab Novel',
        bgSwatch: '#faf6ee',
        inkSwatch: '#292524',
        defaultCols: 1,
        defaultAlign: 'justify',
        defaultDropCap: true,
        labels: {
          publication: 'Judul Buku / Bagian',
          headline: 'Judul Bab',
          subheadline: 'Epigraf / Kutipan Pembuka',
          author: 'Nama Pengarang',
          date: 'Halaman / Tahun'
        }
      },
      swiss: {
        id: 'swiss',
        name: 'Jurnal Minimalis',
        desc: 'Grid Modern Swiss',
        bgSwatch: '#ffffff',
        inkSwatch: '#dc2626',
        defaultCols: 2,
        defaultAlign: 'left',
        defaultDropCap: false,
        accentLabel: 'Aksen Grid Swiss',
        accents: [
          { name: 'Merah Swiss', value: '#dc2626' },
          { name: 'Hitam Pekat', value: '#09090b' },
          { name: 'Biru Kobalt', value: '#2563eb' }
        ],
        labels: {
          publication: 'Seri / Indeks Jurnal',
          headline: 'Judul Monograf',
          subheadline: 'Abstrak Singkat',
          author: 'Kurator / Penulis',
          date: 'Volume & Tahun'
        }
      }
    };

    /**
     * 2. CONTOH TEKS SIAP PAKAI (PRESETS)
     */
    const PRESETS = {
      newspaper: {
        theme: 'newspaper',
        publication: 'WARTA NUSANTARA',
        headline: 'Kereta Malam Lintas Selatan Kembali Hidupkan Denyut Kota Kecil',
        subheadline: 'Dari stasiun berarsitektur kolonial hingga kedai kopi peron, jalur rel tua menjadi saksi pertemuan kisah para pelancong.',
        author: 'Oleh Bagas Pramudya',
        date: 'EDISI PAGI • MINGGU, 29 NOVEMBER 2026',
        columns: 2,
        pageRatio: 'a4',
        fontSize: 14,
        dropCap: true,
        textAlign: 'justify',
        content: `Lampu peron Stasiun Kroya berpendar keemasan menembus kabut tipis dini hari. Di bangku kayu panjang yang telah berusia lebih dari delapan dekade, puluhan penumpang menanti kedatangan rangkaian kereta malam yang menghubungkan pesisir barat dan timur Pulau Jawa.

Bagi masyarakat di kota-kota singgah, kereta api bukan sekadar moda transportasi massal. Ia adalah penanda waktu yang setia, pengantar kabar dari perantauan, sekaligus penggerak roda ekonomi warga sekitar stasiun.

## Geliat Ekonomi di Sepanjang Rel

Sejak jadwal perjalanan malam kembali ditambah pada pertengahan tahun ini, warung nasi rames dan penjaja wedang ronde di sekitar pintu keluar stasiun mengaku mengalami peningkatan pembeli hingga dua kali lipat.

> "Setiap kali peluit lokomotif terdengar dari kejauhan, kami tahu malam belum benar-benar tidur. Selalu ada cerita baru yang turun di peron ini."

Para pegiat sejarah perkeretaapian mencatat bahwa jalur selatan menyimpan kekayaan jembatan baja dan terowongan bersejarah yang dibangun melintasi perbukitan kapur. Pelestarian bangunan stasiun tua kini berjalan beriringan dengan modernisasi sistem persinyalan.

---

### Catatan Perjalanan

- **Keberangkatan Utama:** Pukul 21.15 WIB dari stasiun pusat.
- **Waktu Tempuh:** Rata-rata 7 jam 40 menit melintasi 14 kabupaten.
- **Fasilitas Baru:** Gerbong pustaka mini dan ruang baca tenang.`
      },
      magazine: {
        theme: 'magazine',
        publication: 'ESAI ARSITEKTUR & RUANG',
        headline: 'Arsitektur Sunyi di Tengah Riuh Kota Metropolitan',
        subheadline: 'Bagaimana penggunaan bata ekspos, cahaya alami, dan halaman dalam menciptakan oase ketenangan bagi penghuni urban modern.',
        author: 'Teks oleh Clarissa Wijaya',
        date: 'EDISI KOLEKTOR • VOL. 18',
        columns: 1,
        pageRatio: 'a4',
        fontSize: 15,
        dropCap: true,
        textAlign: 'justify',
        content: `Di antara deretan menara kaca yang berlomba menggapai langit, sebuah rumah berlantai dua di sudut jalan kecil memilih berbisik. Dindingnya tersusun dari bata terakota lokal yang dibiarkan bernapas tanpa lapisan cat tebal, memantulkan cahaya sore dengan hangat.

Arsitektur kontemporer di Indonesia perlahan bergerak meninggalkan kemewahan yang bising. Para perancang ruang kini kembali menengok kearifan rumah tropis masa lampau: teritisan lebar yang melindungi dari hujan deras, ventilasi silang yang mengundang angin, serta taman tengah yang menghadirkan langit ke dalam ruang keluarga.

> "Ruang yang baik tidak memaksa penghuninya untuk terus terpukau; ia memberi tempat bagi pikiran untuk beristirahat."

## Dialog Antara Cahaya dan Bayangan

Ketika matahari bergerak dari timur ke barat, kisi-kisi kayu ulin di fasad bangunan melukis garis-garis bayangan yang terus berubah di atas lantai semen poles. Tidak ada dua jam yang tampak sama di dalam rumah ini.

### Tiga Elemen Utama Ruang Teduh

- **Material Jujur:** Kayu daur ulang, batu alam, dan plester kapur yang menua dengan anggun.
- **Skala Manusiawi:** Langit-langit proporsional yang menghadirkan rasa akrab dan terlindungi.
- **Keterhubungan Alam:** Kolam dangkal penampung air hujan yang menyejukkan suhu mikro.`
      },
      typewriter: {
        theme: 'typewriter',
        publication: 'ARSIP NASKAH NO. 047/VII',
        headline: 'MEMOAR DARI MEJA KERJA DI SUDUT JALAN MENTENG',
        subheadline: 'Catatan harian seorang penyunting buku sebelum fajar menyingsing.',
        author: 'Diketik oleh R. Soedirman',
        date: 'Jakarta, 14 Oktober 1978',
        columns: 1,
        pageRatio: 'a4',
        fontSize: 14,
        dropCap: false,
        textAlign: 'left',
        content: `Pukul setengah tiga pagi. Hujan baru saja reda menyisakan aroma tanah basah dari halaman belakang. Di atas meja kayu jati ini, secangkir kopi tubruk sudah mendingin separuh, menemani tumpukan naskah terjemahan yang harus rampung sebelum Senin pagi.

Suara tuts mesin ketik *Olympia* ini barangkali terdengar berisik bagi tetangga sebelah, namun bagiku bunyi ketukan logam di atas pita tinta adalah irama paling menenangkan di dunia. Setiap huruf meninggalkan jejak nyata di atas kertas HVS—tidak bisa dihapus begitu saja tanpa tanda koreksi.

> "Menulis dengan mesin ketik mengajarkan kita berpikir matang sebelum jari menekan tuts. Setiap kalimat memiliki bobot."

## Daftar Periksa Naskah Bab Ketiga

1. Periksa kembali ejaan nama-nama kota pelabuhan lama.
2. Sesuaikan catatan kaki pada halaman empat belas hingga dua puluh.
3. Kirim salinan karbon pertama kepada redaksi penerbit besok siang.

---

**CATATAN PENTING:** Jangan lupa mengganti pita tinta merah-hitam sebelum mulai mengetik bab penutup esok malam.`
      },
      parchment: {
        theme: 'parchment',
        publication: 'ARSIP PELAYARAN NUSANTARA',
        headline: 'Hikayat Jalur Rempah & Angin Muson Timur',
        subheadline: 'Salinan catatan perjalanan para nakhoda di perairan Kepulauan Banda dan Maluku.',
        author: 'Disalin oleh Ki Darmaputra',
        date: 'Tahun Saka 1812 • Pelabuhan Sunda Kelapa',
        columns: 1,
        pageRatio: 'a4',
        fontSize: 16,
        dropCap: true,
        textAlign: 'justify',
        content: `Syahdan, tatkala angin muson timur mulai bertiup tenang membelah Laut Banda, layar-layar pinisi pun terkembang menuju pulau-pulau penghasil pala dan cengkih yang harumnya tersiar hingga ke negeri seberang lautan.

Para pelaut ulung membaca gugusan bintang di langit malam sebagai kompas abadi. Mereka mengenal setiap selat sempit, pusaran arus, serta tanjung berbatu tempat kapal-kapal singgah mengisi perbekalan air tawar.

> "Barang siapa menguasai ilmu membaca angin dan ombak, niscaya samudra luas bukanlah pemisah antarbangsa, melainkan jembatan persaudaraan."

## Wasiat Para Nakhoda Tua

Dalam setiap peti kayu yang dimuat ke lambung kapal, tersimpan pula kitab catatan mengenai tata krama berniaga di bandar-bandar pelabuhan. Kejujuran timbangan dan penghormatan terhadap adat setempat menjadi kunci diterimanya seorang saudagar.

- **Bunga Pala Pilihan:** Dipetik saat fajar dan dikeringkan di atas anyaman bambu.
- **Cengkih Harum:** Disimpan dalam guci tanah liat kedap udara agar minyak atsirinya terjaga.`
      },
      novel: {
        theme: 'novel',
        publication: 'MUSIM YANG TERTINGGAL DI STASIUN',
        headline: 'Bab IV — Hujan di Bulan November',
        subheadline: '“Segala yang pulang pada akhirnya akan menemukan berandanya sendiri.”',
        author: 'Nadia Larasati',
        date: 'Halaman 64',
        columns: 1,
        pageRatio: 'a4',
        fontSize: 16,
        dropCap: true,
        textAlign: 'justify',
        content: `Sore itu hujan turun tanpa aba-aba, membasahi daun-daun ketapang di sepanjang jalan menuju perpustakaan kota. Aruna berdiri di bawah kanopi toko buku tua sambil memeluk map cokelat berisi kumpulan sketsa yang baru saja ia selesaikan.

Di seberang jalan, trem terakhir melintas perlahan dengan loncengnya yang berdentang nyaring. Sudah hampir lima tahun ia meninggalkan kota kelahiran ini, namun setiap sudutnya masih menyimpan ingatan yang utuh—seolah waktu hanya berjalan di tempat lain.

Ia membuka buku catatan kecil dari saku mantelnya. Di halaman pertama, tertulis sebuah alamat yang ditulis dengan tinta biru yang mulai memudar di bagian tepinya.

> "Kadang kita pergi sejauh mungkin hanya untuk mengerti mengapa sebuah tempat begitu layak untuk dirindukan."

---

Langkah kakinya menyusuri trotoar basah yang memantulkan cahaya lampu jalan. Di ujung gang berbatu itu, pintu kayu berwarna hijau tua tampak sedikit terbuka, membiarkan cahaya hangat dari ruang tamu menyapa senja.`
      },
      swiss: {
        theme: 'swiss',
        publication: 'MONOGRAF DESAIN // NO. 09',
        headline: 'Sistem Grid & Kejelasan Tipografi dalam Publikasi Modern',
        subheadline: 'Pendekatan struktural terhadap hierarki informasi, ruang kosong, dan keterbacaan lintas media cetak maupun digital.',
        author: 'Studio Grafis Aksara',
        date: 'VOL. 04 — NOVEMBER 2026',
        columns: 2,
        pageRatio: 'a4',
        fontSize: 14,
        dropCap: false,
        textAlign: 'left',
        content: `Tipografi bukan sekadar dekorasi visual yang membungkus kalimat; ia adalah arsitektur bahasa yang menentukan bagaimana pembaca menyerap gagasan secara jernih dan terstruktur.

Dalam tradisi desain Swiss pertengahan abad kedua puluh, penggunaan sistem grid matematis dan huruf sans-serif geometris melahirkan standar baru dalam komunikasi visual yang objektif.

> "Keteraturan bukanlah musuh kreativitas. Justru di dalam batas grid yang disiplin, ritme visual menemukan kekuatannya."

## Prinsip Utama Tata Letak

1. **Hierarki Kontras:** Perbedaan ukuran dan ketebalan huruf harus memandu mata pembaca secara alami dari judul menuju isi.
2. **Ruang Negatif Aktif:** Margin yang lapang memberi ruang bernapas bagi teks dan mencegah kelelahan visual.
3. **Konsistensi Modul:** Setiap elemen sejajar pada sumbu vertikal dan horizontal yang terukur.`
      }
    };

    /**
     * 3. STATE APLIKASI
     */
    const STORAGE_KEY = 'kertas_aksara_state_v1';
    const PAGE_SIZES = {
      a3: { label: 'A3 Portrait', width: 1123, height: 1587 },
      a4: { label: 'A4 Portrait', width: 794, height: 1123 },
      a5: { label: 'A5 Portrait', width: 559, height: 794 },
      letter: { label: 'US Letter', width: 816, height: 1056 },
      legal: { label: 'US Legal', width: 816, height: 1344 },
      tabloid: { label: 'Tabloid', width: 1056, height: 1632 },
      'instagram-story': { label: 'Instagram Story / Reels', width: 1080, height: 1920 },
      'instagram-post': { label: 'Instagram Post 4:5', width: 1080, height: 1350 },
      'instagram-square': { label: 'Instagram Square', width: 1080, height: 1080 },
      tiktok: { label: 'TikTok 9:16', width: 1080, height: 1920 },
      auto: { label: 'Panjang Otomatis', width: 794, height: null }
    };
    const SOCIAL_PAGE_SIZES = new Set([
      'instagram-story',
      'instagram-post',
      'instagram-square',
      'tiktok'
    ]);
    const AVAILABLE_FONTS = new Set([
      'Inter', 'Lora', 'Playfair Display', 'EB Garamond', 'Cinzel',
      'Courier Prime', 'Special Elite', 'DM Serif Display', 'Merriweather',
      'Montserrat', 'Poppins', 'Roboto Slab', 'Space Grotesk', 'Fira Sans'
    ]);

    let state = {
      theme: 'newspaper',
      publication: PRESETS.newspaper.publication,
      headline: PRESETS.newspaper.headline,
      subheadline: PRESETS.newspaper.subheadline,
      author: PRESETS.newspaper.author,
      date: PRESETS.newspaper.date,
      content: PRESETS.newspaper.content,
      pageRatio: 'a4',
      paperStyle: 'classic',
      columns: 2,
      rows: 1,
      fontSize: 14,
      fontFamily: 'theme',
      maxWordsPerPage: 300,
      slideCount: 1,
      currentSlide: 0,
      slideLayouts: {},
      dropCap: true,
      textAlign: 'justify',
      themeAccents: {
        magazine: '#9f1239',
        typewriter: '#242321',
        swiss: '#dc2626'
      },
      zoomMode: 'fit', // 'fit' | number (e.g., 0.75, 1)
      currentScale: 1
    };
    let selectedGridSlot = null;
    let pointerDrag = null;
    let pendingExportFormat = null;
    let markdownContentCache = {
      source: null,
      blocks: [],
      wordCount: 0
    };
    let effectiveMaxWordsPerPage = null;

    /**
     * 4. INISIALISASI APLIKASI
     */
    window.addEventListener('DOMContentLoaded', () => {
      loadSavedState();
      buildThemeCards();
      syncControlsFromState();
      renderDocument();

      // Pantau perubahan ukuran layar agar mode Zoom "Fit" selalu presisi
      const viewport = document.getElementById('preview-viewport');
      if (window.ResizeObserver && viewport) {
        const observer = new ResizeObserver(() => {
          if (state.zoomMode === 'fit') {
            applyZoom();
          }
        });
        observer.observe(viewport);
      }

      window.addEventListener('resize', () => {
        if (state.zoomMode === 'fit') {
          applyZoom();
        }
      });

      setupTextMovement();
      document.getElementById('export-dialog').addEventListener('close', () => {
        pendingExportFormat = null;
      });
    });

    function loadSavedState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state = {
            ...state,
            ...parsed,
            themeAccents: {
              ...state.themeAccents,
              ...(parsed.themeAccents || {})
            }
          };
          if (state.pageRatio === 'poster') state.pageRatio = 'instagram-post';
          if (!PAGE_SIZES[state.pageRatio]) state.pageRatio = 'a4';
          if (!['classic', 'distressed', 'aged', 'binder', 'parchment', 'kraft', 'washi'].includes(state.paperStyle)) {
            state.paperStyle = 'classic';
          }
          if (!AVAILABLE_FONTS.has(state.fontFamily) && state.fontFamily !== 'theme') {
            state.fontFamily = 'theme';
          }
          state.columns = Math.min(5, Math.max(1, Number(state.columns) || 1));
          state.rows = Math.min(5, Math.max(1, Number(state.rows) || 1));
          state.maxWordsPerPage = Math.min(2000, Math.max(50, Number(state.maxWordsPerPage) || 300));
          state.slideCount = Math.min(10, Math.max(1, Number(state.slideCount) || 1));
          state.currentSlide = Math.min(state.slideCount - 1, Math.max(0, Number(state.currentSlide) || 0));
          if (!state.slideLayouts || typeof state.slideLayouts !== 'object') state.slideLayouts = {};
        }
      } catch (err) {
        console.warn('Gagal memuat penyimpanan lokal:', err);
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        // Abaikan jika kuota penuh atau mode privat
      }
    }

    /**
     * 5. MEMBANGUN KARTU PILIHAN TEMA
     */
    function buildThemeCards() {
      const grid = document.getElementById('theme-grid');
      if (!grid) return;

      grid.innerHTML = Object.values(THEMES)
        .map((t) => {
          const isActive = state.theme === t.id;
          return `
            <button
              type="button"
              data-theme-card="${t.id}"
              onclick="selectTheme('${t.id}')"
              class="text-left p-2.5 rounded-xl border transition flex flex-col justify-between gap-1.5 cursor-pointer ${
                isActive
                  ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                  : 'border-stone-200 bg-white hover:border-stone-400 text-stone-800'
              }"
            >
              <div class="flex items-center justify-between w-full">
                <span
                  class="w-5 h-5 rounded-full border border-black/15 shrink-0 flex items-center justify-center text-[10px] font-bold"
                  style="background-color: ${t.bgSwatch}; color: ${t.inkSwatch};"
                >
                  Aa
                </span>
                ${
                  isActive
                    ? '<span class="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-white/20 text-white">Aktif</span>'
                    : ''
                }
              </div>
              <div>
                <div class="text-xs font-bold leading-tight">${t.name}</div>
                <div class="text-[10px] ${isActive ? 'text-stone-300' : 'text-stone-500'} leading-tight mt-0.5">${t.desc}</div>
              </div>
            </button>
          `;
        })
        .join('');
    }

    /**
     * 6. SINKRONISASI KONTROL UI DENGAN STATE
     */
    function syncControlsFromState() {
      const themeObj = THEMES[state.theme] || THEMES.newspaper;

      // Update badge tema aktif
      document.getElementById('active-theme-badge').textContent = themeObj.name;

      // Update label metadata kontekstual sesuai tema
      document.getElementById('label-publication').textContent = themeObj.labels.publication;
      document.getElementById('label-headline').textContent = themeObj.labels.headline;
      document.getElementById('label-subheadline').textContent = themeObj.labels.subheadline;
      document.getElementById('label-author').textContent = themeObj.labels.author;
      document.getElementById('label-date').textContent = themeObj.labels.date;

      // Isi nilai input
      document.getElementById('meta-publication').value = state.publication || '';
      document.getElementById('meta-headline').value = state.headline || '';
      document.getElementById('meta-subheadline').value = state.subheadline || '';
      document.getElementById('meta-author').value = state.author || '';
      document.getElementById('meta-date').value = state.date || '';
      document.getElementById('markdown-editor').value = state.content || '';

      // Opsi aksen tema jika tersedia (Majalah, Mesin Ketik, Jurnal Minimalis)
      const accentWrapper = document.getElementById('theme-accent-wrapper');
      const accentOptions = document.getElementById('theme-accent-options');
      const accentLabel = document.getElementById('theme-accent-label');

      if (themeObj.accents && themeObj.accents.length > 0) {
        accentWrapper.classList.remove('hidden');
        accentLabel.textContent = themeObj.accentLabel;
        const currentAccent = state.themeAccents[state.theme] || themeObj.accents[0].value;

        accentOptions.innerHTML = themeObj.accents
          .map((acc) => {
            const selected = currentAccent === acc.value;
            return `
              <button
                type="button"
                onclick="setThemeAccent('${acc.value}')"
                title="${acc.name}"
                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border transition cursor-pointer ${
                  selected
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                }"
              >
                <span class="w-2.5 h-2.5 rounded-full border border-white/40" style="background-color: ${acc.value};"></span>
                <span>${acc.name}</span>
              </button>
            `;
          })
          .join('');
      } else {
        accentWrapper.classList.add('hidden');
      }

      document.getElementById('page-size-select').value = state.pageRatio;
      document.getElementById('paper-style-select').value = state.paperStyle;
      document.getElementById('font-family-select').value = state.fontFamily;
      document.getElementById('max-words-per-page').value = String(state.maxWordsPerPage);
      document.getElementById('slide-count-select').value = String(state.slideCount);
      const isSocial = SOCIAL_PAGE_SIZES.has(state.pageRatio);
      document.getElementById('slide-count-controls').classList.toggle('hidden', !isSocial);
      const wordCount = getDocumentWordCount();
      const pageCount = getDocumentPageCount(wordCount);
      state.currentSlide = Math.min(pageCount - 1, Math.max(0, state.currentSlide));
      const slideNavigation = document.getElementById('slide-navigation');
      slideNavigation.classList.toggle('hidden', pageCount <= 1);
      slideNavigation.classList.toggle('flex', pageCount > 1);
      document.getElementById('slide-indicator').textContent =
        `Halaman ${state.currentSlide + 1} / ${pageCount}`;
      document.getElementById('page-capacity-summary').textContent =
        effectiveMaxWordsPerPage && effectiveMaxWordsPerPage < state.maxWordsPerPage
          ? `${wordCount} kata · batas aman ${effectiveMaxWordsPerPage} kata/halaman · ${pageCount} halaman.`
          : `${wordCount} kata saat ini · otomatis menjadi ${pageCount} halaman.`;

      // Tombol Jumlah Kolom
      document.querySelectorAll('.cols-btn').forEach((btn) => {
        const active = parseInt(btn.dataset.cols, 10) === state.columns;
        btn.className = `cols-btn py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
          active
            ? 'bg-stone-900 text-white border-stone-900'
            : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
        }`;
      });

      document.querySelectorAll('.rows-btn').forEach((btn) => {
        const active = parseInt(btn.dataset.rows, 10) === state.rows;
        btn.className = `rows-btn py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
          active
            ? 'bg-stone-900 text-white border-stone-900'
            : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
        }`;
      });

      // Tombol Perataan Teks
      document.querySelectorAll('.align-btn').forEach((btn) => {
        const active = btn.dataset.align === state.textAlign;
        btn.className = `align-btn py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
          active
            ? 'bg-stone-900 text-white border-stone-900'
            : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
        }`;
      });

      // Slider Ukuran Huruf
      document.getElementById('font-size-slider').value = state.fontSize;
      document.getElementById('font-size-value').textContent = `${state.fontSize}px`;

      // Toggle Drop Cap
      const toggle = document.getElementById('dropcap-toggle');
      const knob = document.getElementById('dropcap-knob');
      toggle.setAttribute('aria-checked', String(state.dropCap));
      if (state.dropCap) {
        toggle.classList.remove('bg-stone-300');
        toggle.classList.add('bg-stone-900');
        knob.classList.add('translate-x-5');
        knob.classList.remove('translate-x-0');
      } else {
        toggle.classList.add('bg-stone-300');
        toggle.classList.remove('bg-stone-900');
        knob.classList.remove('translate-x-5');
        knob.classList.add('translate-x-0');
      }

      // Tombol Zoom
      document.querySelectorAll('.zoom-btn').forEach((btn) => {
        const z = btn.dataset.zoom;
        const active =
          (z === 'fit' && state.zoomMode === 'fit') ||
          (z !== 'fit' && parseFloat(z) === state.zoomMode);
        btn.className = `zoom-btn px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
          active
            ? 'bg-stone-900 text-white shadow-2xs'
            : 'text-stone-700 hover:bg-white'
        }`;
      });

      updateWordCounter(wordCount);
    }

    function updateWordCounter(wordCount = getDocumentWordCount()) {
      const text = (state.content || '').trim();
      document.getElementById('word-counter').textContent = `${wordCount} kata • ${text.length} karakter`;
    }

    /**
     * 7. HANDLER PERUBAHAN STATE & PRESET
     */
    function updateState(key, value, preserveCurrentSlide = false) {
      effectiveMaxWordsPerPage = null;
      if (key === 'maxWordsPerPage') {
        value = Math.min(2000, Math.max(50, parseInt(value, 10) || 300));
      }
      state[key] = value;
      if (['content', 'columns', 'rows', 'slideCount', 'maxWordsPerPage', 'pageRatio'].includes(key)) {
        state.slideLayouts = {};
        if (!preserveCurrentSlide) state.currentSlide = 0;
      }
      saveState();
      syncControlsFromState();
      renderDocument();
    }

    function extractJsonText(value) {
      if (typeof value === 'string') return value;
      if (Array.isArray(value)) {
        return value.map(extractJsonText).filter(Boolean).join('\n\n');
      }
      if (!value || typeof value !== 'object') {
        throw new Error('JSON harus berisi teks atau objek dengan properti text/content/markdown.');
      }

      for (const key of ['content', 'text', 'markdown', 'body']) {
        if (typeof value[key] === 'string') return value[key];
      }
      if (Array.isArray(value.blocks)) return extractJsonText(value.blocks);
      throw new Error('Properti teks tidak ditemukan. Gunakan text, content, markdown, atau body.');
    }

    async function importTextFile(file) {
      if (!file) return;
      const status = document.getElementById('import-status');
      status.textContent = `Membaca ${file.name}...`;

      try {
        const extension = file.name.split('.').pop().toLowerCase();
        let content;
        if (extension === 'docx') {
          if (!window.mammoth) throw new Error('Pembaca DOCX belum tersedia. Periksa koneksi internet lalu coba lagi.');
          const result = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
          content = result.value;
        } else {
          const rawText = await file.text();
          if (extension === 'json') {
            content = extractJsonText(JSON.parse(rawText));
          } else if (extension === 'txt' || extension === 'md') {
            content = rawText;
          } else {
            throw new Error('Format file tidak didukung. Pilih .txt, .json, .md, atau .docx.');
          }
        }

        if (!content.trim()) throw new Error('File tidak berisi teks yang bisa diimpor.');
        document.getElementById('markdown-editor').value = content;
        updateState('content', content);
        status.textContent = `${file.name} berhasil diimpor`;
        showToast(`Teks dari "${file.name}" berhasil dimuat`);
      } catch (error) {
        status.textContent = 'Impor gagal';
        showToast(`Gagal mengimpor file: ${error.message}`, 'error');
      } finally {
        document.getElementById('import-file').value = '';
      }
    }

    function selectTheme(themeId) {
      const themeObj = THEMES[themeId];
      if (!themeObj) return;

      state.theme = themeId;
      // Terapkan rekomendasi tipografi bawaan tema agar langsung estetis
      state.columns = themeObj.defaultCols;
      state.textAlign = themeObj.defaultAlign;
      state.dropCap = themeObj.defaultDropCap;

      effectiveMaxWordsPerPage = null;
      saveState();
      buildThemeCards();
      syncControlsFromState();
      renderDocument();
      showToast(`Gaya diubah ke "${themeObj.name}"`);
    }

    function setThemeAccent(colorValue) {
      state.themeAccents[state.theme] = colorValue;
      effectiveMaxWordsPerPage = null;
      saveState();
      syncControlsFromState();
      renderDocument();
    }

    function applyPreset(presetKey) {
      const preset = PRESETS[presetKey];
      if (!preset) return;

      state.theme = preset.theme;
      state.publication = preset.publication;
      state.headline = preset.headline;
      state.subheadline = preset.subheadline;
      state.author = preset.author;
      state.date = preset.date;
      state.content = preset.content;
      state.columns = preset.columns;
      state.pageRatio = preset.pageRatio;
      state.fontSize = preset.fontSize;
      state.dropCap = preset.dropCap;
      state.textAlign = preset.textAlign;

      effectiveMaxWordsPerPage = null;
      saveState();
      buildThemeCards();
      syncControlsFromState();
      renderDocument();
      showToast(`Contoh teks "${THEMES[preset.theme].name}" dimuat`);
    }

    function resetToDefault() {
      localStorage.removeItem(STORAGE_KEY);
      document.getElementById('preset-select').value = 'newspaper';
      state.pageRatio = 'a4';
      state.paperStyle = 'classic';
      state.rows = 1;
      state.fontFamily = 'theme';
      state.maxWordsPerPage = 300;
      state.slideCount = 1;
      state.currentSlide = 0;
      state.slideLayouts = {};
      applyPreset('newspaper');
    }

    /**
     * 8. TOOLBAR FORMAT MARKDOWN CEPAT
     */
    function insertMarkdown(type) {
      const textarea = document.getElementById('markdown-editor');
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = textarea.value;
      const selected = text.substring(start, end);

      let replacement = '';
      let cursorOffset = 0;

      switch (type) {
        case 'h1':
          replacement = `\n# ${selected || 'Judul Bagian Utama'}\n`;
          cursorOffset = replacement.length;
          break;
        case 'h2':
          replacement = `\n## ${selected || 'Sub-Judul Bagian'}\n`;
          cursorOffset = replacement.length;
          break;
        case 'bold':
          replacement = `**${selected || 'teks tebal'}**`;
          cursorOffset = selected ? replacement.length : 2;
          break;
        case 'italic':
          replacement = `*${selected || 'teks miring'}*`;
          cursorOffset = selected ? replacement.length : 1;
          break;
        case 'quote':
          replacement = `\n> "${selected || 'Tuliskan kutipan menarik atau pull-quote di sini.'}"\n`;
          cursorOffset = replacement.length;
          break;
        case 'list':
          replacement = `\n- ${selected || 'Poin pertama'}\n- Poin kedua\n`;
          cursorOffset = replacement.length;
          break;
        case 'hr':
          replacement = `\n---\n`;
          cursorOffset = replacement.length;
          break;
      }

      const updated = text.substring(0, start) + replacement + text.substring(end);
      textarea.value = updated;
      textarea.focus();
      textarea.setSelectionRange(start + cursorOffset, start + cursorOffset);

      updateState('content', updated);
    }

    /**
     * 9. PARSING MARKDOWN, SANITASI & DROP CAP
     */
    function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function parseAndSanitizeMarkdown(mdText) {
      if (typeof marked !== 'undefined') {
        marked.setOptions({
          breaks: true,
          gfm: true
        });
        const rawHtml = marked.parse(mdText || '');
        // Sanitasi tag berbahaya sambil mempertahankan format tipografi Markdown
        const temp = document.createElement('div');
        temp.innerHTML = rawHtml;
        temp.querySelectorAll('script, iframe, object, embed, form').forEach((el) => el.remove());
        temp.querySelectorAll('*').forEach((el) => {
          [...el.attributes].forEach((attr) => {
            if (attr.name.startsWith('on')) {
              el.removeAttribute(attr.name);
            }
          });
        });
        return temp.innerHTML;
      }
      // Fallback sederhana jika CDN marked belum termuat
      return (mdText || '')
        .split(/\n\n+/)
        .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
        .join('');
    }

    function getMarkdownSourceRanges(markdown, blockCount) {
      if (typeof marked !== 'undefined') {
        const ranges = [];
        let offset = 0;
        for (const token of marked.lexer(markdown || '')) {
          const raw = token.raw || '';
          const start = offset;
          offset += raw.length;
          if (token.type !== 'space' && raw.trim()) {
            ranges.push({ start, end: offset });
          }
        }
        if (ranges.length === blockCount) return ranges;
      }

      const ranges = [];
      const pattern = /\S(?:[\s\S]*?\S)?(?=\n[ \t]*\n|$)/g;
      let match;
      while ((match = pattern.exec(markdown || '')) !== null) {
        ranges.push({ start: match.index, end: match.index + match[0].length });
      }
      return ranges.length === blockCount ? ranges : null;
    }

    function applyDropCapToBody(bodyContainer) {
      if (!state.dropCap || !bodyContainer) return;

      const paragraphs = bodyContainer.querySelectorAll('p');
      for (const p of paragraphs) {
        const plain = p.textContent.trim();
        if (plain.length > 0) {
          // Cari text node pertama yang memiliki karakter non-spasi
          const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null);
          let textNode = walker.nextNode();
          while (textNode) {
            const match = textNode.nodeValue.match(/^(\s*)(\S)([\s\S]*)$/);
            if (match) {
              const [, leadingSpace, firstChar, rest] = match;
              const span = document.createElement('span');
              span.className = 'dropcap-char';
              span.textContent = firstChar;

              const frag = document.createDocumentFragment();
              if (leadingSpace) frag.appendChild(document.createTextNode(leadingSpace));
              frag.appendChild(span);
              if (rest) frag.appendChild(document.createTextNode(rest));

              textNode.parentNode.replaceChild(frag, textNode);
              return;
            }
            textNode = walker.nextNode();
          }
          break;
        }
      }
    }

    function balanceBlocks(blocks, slotCount) {
      const groups = Array.from({ length: slotCount }, () => []);
      const slotCountToFill = Math.min(blocks.length, slotCount);
      const weights = blocks.map((html) => {
        const element = document.createElement('div');
        element.innerHTML = html;
        return Math.max(1, element.textContent.trim().split(/\s+/).filter(Boolean).length);
      });

      let blockIndex = 0;
      let remainingWeight = weights.reduce((sum, weight) => sum + weight, 0);
      for (let slot = 0; slot < slotCountToFill; slot += 1) {
        const slotsLeft = slotCountToFill - slot;
        const targetWeight = remainingWeight / slotsLeft;
        let currentWeight = 0;
        const lastIndexForSlot = blocks.length - (slotsLeft - 1);
        while (blockIndex < lastIndexForSlot && (groups[slot].length === 0 || currentWeight < targetWeight)) {
          groups[slot].push(blocks[blockIndex]);
          currentWeight += weights[blockIndex];
          remainingWeight -= weights[blockIndex];
          blockIndex += 1;
        }
      }
      return groups;
    }

    function parseMarkdownContent(markdown = state.content) {
      if (markdownContentCache.source === markdown) return markdownContentCache;

      const parsed = document.createElement('div');
      parsed.innerHTML = parseAndSanitizeMarkdown(markdown);
      const sourceRanges = getMarkdownSourceRanges(markdown, parsed.children.length);
      let wordCount = 0;
      const blocks = [...parsed.children].map((node, blockIndex) => {
        const runs = [];
        let blockWordCount = 0;
        const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
        let textNode = walker.nextNode();
        while (textNode) {
          const starts = [];
          const ends = [];
          const matches = textNode.nodeValue.matchAll(/\S+/g);
          for (const match of matches) {
            starts.push(match.index);
            ends.push(match.index + match[0].length);
          }
          if (starts.length > 0) {
            runs.push({
              node: textNode,
              startWord: blockWordCount,
              starts: Uint32Array.from(starts),
              ends: Uint32Array.from(ends)
            });
            blockWordCount += starts.length;
          }
          textNode = walker.nextNode();
        }
        wordCount += blockWordCount;
        const sourceRange = sourceRanges?.[blockIndex] || null;
        if (sourceRange) {
          node.dataset.sourceBlockIndex = String(blockIndex);
          node.dataset.sourceEditable = 'true';
          node.title = 'Klik untuk mengedit teks';
        }
        return { node, runs, wordCount: blockWordCount, sourceRange };
      });

      markdownContentCache = { source: markdown, blocks, wordCount };
      return markdownContentCache;
    }

    function getDocumentWordCount(markdown = state.content) {
      return parseMarkdownContent(markdown).wordCount;
    }

    function getDocumentPageCount(wordCount = getDocumentWordCount()) {
      const maxWords = Math.max(
        20,
        Number(effectiveMaxWordsPerPage || state.maxWordsPerPage) || 300
      );
      const pagesForContent = Math.max(1, Math.ceil(wordCount / maxWords));
      return SOCIAL_PAGE_SIZES.has(state.pageRatio)
        ? Math.max(state.slideCount, pagesForContent)
        : pagesForContent;
    }

    function findWordPosition(block, wordIndex) {
      let low = 0;
      let high = block.runs.length - 1;
      while (low <= high) {
        const middle = Math.floor((low + high) / 2);
        const run = block.runs[middle];
        const localIndex = wordIndex - run.startWord;
        if (localIndex < 0) {
          high = middle - 1;
        } else if (localIndex >= run.starts.length) {
          low = middle + 1;
        } else {
          return {
            node: run.node,
            start: run.starts[localIndex],
            end: run.ends[localIndex]
          };
        }
      }
      return null;
    }

    function sliceMarkdownBlock(block, startWord, endWord) {
      const start = findWordPosition(block, startWord);
      const end = findWordPosition(block, endWord - 1);
      if (!start || !end) return '';

      const range = document.createRange();
      range.setStart(start.node, start.start);
      range.setEnd(end.node, end.end);
      const fragment = range.cloneContents();
      const wrapper = block.node.cloneNode(false);
      wrapper.appendChild(fragment);
      wrapper.dataset.sourceEditable = 'false';
      return wrapper.outerHTML;
    }

    function splitMarkdownIntoSlots(content, pageCount, slotsPerPage, pageIndex) {
      const maxWords = Math.max(
        20,
        Number(effectiveMaxWordsPerPage || state.maxWordsPerPage) || 300
      );
      const isOverflowPagination = !SOCIAL_PAGE_SIZES.has(state.pageRatio) ||
        pageCount > state.slideCount;
      const wordsPerPage = isOverflowPagination
        ? maxWords
        : Math.max(1, Math.ceil(content.wordCount / pageCount));
      const pageStart = pageIndex * wordsPerPage;
      const pageEnd = Math.min(content.wordCount, pageStart + wordsPerPage);
      const pageBlocks = [];
      let wordOffset = 0;

      for (const block of content.blocks) {
        const blockEnd = wordOffset + block.wordCount;
        if (block.wordCount === 0) {
          if (
            (content.wordCount === 0 && pageIndex === 0) ||
            (
              pageEnd > pageStart &&
              wordOffset >= pageStart &&
              (wordOffset < pageEnd || (pageIndex === pageCount - 1 && wordOffset === pageEnd))
            )
          ) {
            pageBlocks.push(block.node.outerHTML);
          }
        } else {
          const localStart = Math.max(0, pageStart - wordOffset);
          const localEnd = Math.min(block.wordCount, pageEnd - wordOffset);
          if (localStart < localEnd) {
            pageBlocks.push(
              localStart === 0 && localEnd === block.wordCount
                ? block.node.outerHTML
                : sliceMarkdownBlock(block, localStart, localEnd)
            );
          }
        }
        wordOffset = blockEnd;
      }

      return balanceBlocks(pageBlocks.filter(Boolean), slotsPerPage);
    }

    function serializeInlineMarkdown(node) {
      if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
      if (node.nodeType !== Node.ELEMENT_NODE) return '';

      const content = [...node.childNodes].map(serializeInlineMarkdown).join('');
      switch (node.tagName) {
        case 'BR': return '\n';
        case 'STRONG':
        case 'B': return `**${content}**`;
        case 'EM':
        case 'I': return `*${content}*`;
        case 'DEL':
        case 'S': return `~~${content}~~`;
        case 'CODE': return `\`${content}\``;
        case 'A': {
          const href = node.getAttribute('href') || '';
          return href ? `[${content}](${href})` : content;
        }
        default: return content;
      }
    }

    function serializeMarkdownBlock(block) {
      const serialize = (node) => {
        if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
        if (node.nodeType !== Node.ELEMENT_NODE) return '';

        const children = [...node.childNodes];
        const inline = children.map(serializeInlineMarkdown).join('').trim();
        switch (node.tagName) {
          case 'H1':
          case 'H2':
          case 'H3':
          case 'H4':
          case 'H5':
          case 'H6':
            return `${'#'.repeat(Number(node.tagName.slice(1)))} ${inline}`;
          case 'P':
            return inline;
          case 'BLOCKQUOTE':
            return inline.split('\n').map((line) => `> ${line}`).join('\n');
          case 'UL':
          case 'OL': {
            const ordered = node.tagName === 'OL';
            return [...node.children]
              .filter((child) => child.tagName === 'LI')
              .map((item, index) => {
                const itemText = [...item.childNodes]
                  .filter((child) => !(child.nodeType === Node.ELEMENT_NODE && ['UL', 'OL'].includes(child.tagName)))
                  .map(serializeInlineMarkdown)
                  .join('')
                  .trim();
                return `${ordered ? `${index + 1}.` : '-'} ${itemText}`;
              })
              .join('\n');
          }
          case 'TABLE': {
            const rows = [...node.querySelectorAll('tr')].map((row) =>
              [...row.children].map((cell) =>
                serializeInlineMarkdown(cell).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim()
              )
            );
            if (rows.length === 0) return '';
            const lines = [rows[0], rows[0].map(() => '---'), ...rows.slice(1)];
            return lines.map((row) => `| ${row.join(' | ')} |`).join('\n');
          }
          case 'PRE': {
            const code = node.querySelector('code')?.textContent || node.textContent || '';
            return `\`\`\`\n${code.replace(/\n+$/, '')}\n\`\`\``;
          }
          case 'HR':
            return '---';
          default:
            return children.map(serialize).join('\n\n').trim();
        }
      };

      return serialize(block);
    }

    function commitCanvasBlockEdit(block) {
      const blockIndex = Number(block.dataset.sourceBlockIndex);
      const sourceBlock = markdownContentCache.blocks[blockIndex];
      if (!sourceBlock?.sourceRange || block.dataset.editDirty !== 'true') return;

      const replacement = serializeMarkdownBlock(block);
      const { start, end } = sourceBlock.sourceRange;
      const prefix = state.content.slice(0, start);
      const suffix = state.content.slice(end);
      const separatedPrefix = prefix && replacement && !/\s$/.test(prefix)
        ? `${prefix}\n\n`
        : prefix;
      const separatedSuffix = replacement && suffix && !/^\s/.test(suffix)
        ? `\n\n${suffix}`
        : suffix;
      const updatedMarkdown = separatedPrefix + replacement + separatedSuffix;
      if (updatedMarkdown !== state.content) {
        updateState('content', updatedMarkdown, true);
      }
    }

    function setupTextMovement() {
      const canvas = document.getElementById('document-canvas');
      const menu = document.getElementById('text-move-menu');
      if (!canvas || !menu) return;

      menu.addEventListener('mousedown', (event) => event.stopPropagation());
      canvas.addEventListener('click', (event) => {
        const block = event.target.closest('.doc-body [data-source-editable="true"]');
        if (!block || block.isContentEditable || event.target.closest('.grid-drag-handle')) return;
        block.contentEditable = 'true';
        block.classList.add('is-inline-editing');
        block.focus();
      });
      canvas.addEventListener('input', (event) => {
        if (event.target.matches('.doc-body[contenteditable="true"], .doc-body [contenteditable="true"]')) {
          event.target.dataset.editDirty = 'true';
        }
      });
      canvas.addEventListener('focusout', (event) => {
        const block = event.target.closest('.doc-body [contenteditable="true"]');
        if (!block) return;
        block.contentEditable = 'false';
        block.classList.remove('is-inline-editing');
        commitCanvasBlockEdit(block);
      });
      canvas.addEventListener('keydown', (event) => {
        const block = event.target.closest('.doc-body [contenteditable="true"]');
        if (!block || event.key !== 'Escape') return;
        event.preventDefault();
        block.contentEditable = 'false';
        block.classList.remove('is-inline-editing');
        renderDocument();
      });
      document.addEventListener('selectionchange', () => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed || !selection.toString().trim()) {
          if (!menu.contains(document.activeElement)) menu.classList.add('hidden');
          return;
        }
        const anchor = selection.anchorNode?.nodeType === Node.ELEMENT_NODE
          ? selection.anchorNode
          : selection.anchorNode?.parentElement;
        const cell = anchor?.closest('.doc-grid-cell');
        if (!cell) {
          menu.classList.add('hidden');
          return;
        }

        selectedGridSlot = Number(cell.dataset.gridSlot);
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        menu.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - menu.offsetWidth - 8))}px`;
        menu.style.top = `${Math.max(8, rect.bottom + 8)}px`;
        menu.classList.remove('hidden');
      });

      canvas.addEventListener('pointerdown', (event) => {
        const handle = event.target.closest('.grid-drag-handle');
        const cell = handle?.closest('.doc-grid-cell');
        if (!cell || event.button !== 0) return;

        pointerDrag = {
          sourceSlot: Number(cell.dataset.gridSlot),
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          handle,
          dragging: false
        };
        handle.setPointerCapture(event.pointerId);
      });

      canvas.addEventListener('pointermove', (event) => {
        if (!pointerDrag || event.pointerId !== pointerDrag.pointerId) return;

        if (!pointerDrag.dragging &&
          Math.hypot(event.clientX - pointerDrag.startX, event.clientY - pointerDrag.startY) > 6) {
          pointerDrag.dragging = true;
          pointerDrag.handle.classList.add('is-dragging');
        }
        if (!pointerDrag.dragging) return;

        event.preventDefault();
        canvas.querySelectorAll('.is-drop-target').forEach((cell) => cell.classList.remove('is-drop-target'));
        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('.doc-grid-cell');
        if (target && canvas.contains(target) && Number(target.dataset.gridSlot) !== pointerDrag.sourceSlot) {
          target.classList.add('is-drop-target');
        }
      });

      const finishPointerDrag = (event) => {
        if (!pointerDrag || event.pointerId !== pointerDrag.pointerId) return;
        const drag = pointerDrag;
        pointerDrag = null;
        drag.handle.classList.remove('is-dragging');
        canvas.querySelectorAll('.is-drop-target').forEach((cell) => cell.classList.remove('is-drop-target'));

        if (!drag.dragging) return;
        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('.doc-grid-cell');
        if (target && canvas.contains(target)) {
          swapGridSlots(drag.sourceSlot, Number(target.dataset.gridSlot));
        }
      };

      canvas.addEventListener('pointerup', finishPointerDrag);
      canvas.addEventListener('pointercancel', finishPointerDrag);
    }

    function swapGridSlots(sourceSlot, targetSlot) {
      const capacity = state.columns * state.rows;
      if (
        sourceSlot === targetSlot ||
        !Number.isInteger(sourceSlot) ||
        !Number.isInteger(targetSlot) ||
        sourceSlot < 0 ||
        targetSlot < 0 ||
        sourceSlot >= capacity ||
        targetSlot >= capacity
      ) return;

      const slide = state.currentSlide;
      const layout = Array.isArray(state.slideLayouts[slide]) &&
        state.slideLayouts[slide].length === capacity
        ? [...state.slideLayouts[slide]]
        : Array.from({ length: capacity }, (_, index) => slide * capacity + index);
      [layout[sourceSlot], layout[targetSlot]] = [layout[targetSlot], layout[sourceSlot]];
      state.slideLayouts[slide] = layout;
      effectiveMaxWordsPerPage = null;
      saveState();
      renderDocument();
      document.getElementById('text-move-menu').classList.add('hidden');
      selectedGridSlot = null;
    }

    function moveSelectedText() {
      const target = Number(document.getElementById('move-target-select').value);
      if (selectedGridSlot === null) {
        showToast('Pilih teks pada kanvas terlebih dahulu.', 'error');
        return;
      }
      swapGridSlots(selectedGridSlot, target);
    }

    function changeSlide(direction) {
      const pageCount = getDocumentPageCount();
      state.currentSlide = Math.min(pageCount - 1, Math.max(0, state.currentSlide + direction));
      selectedGridSlot = null;
      document.getElementById('text-move-menu').classList.add('hidden');
      saveState();
      syncControlsFromState();
      renderDocument();
    }

    /**
     * 10. RENDER KANVAS DOKUMEN SESUAI TEMA
     */
    function renderDocument() {
      const canvas = document.getElementById('document-canvas');
      if (!canvas) return;
      if (effectiveMaxWordsPerPage === null) {
        effectiveMaxWordsPerPage = state.maxWordsPerPage;
      }

      const theme = state.theme;
      const ratioClass = `ratio-${state.pageRatio}`;
      const colClass = `doc-columns-${state.columns}`;
      const alignStyle = `text-align: ${state.textAlign}; font-size: ${state.fontSize}px; line-height: 1.66;`;
      const pageSize = PAGE_SIZES[state.pageRatio] || PAGE_SIZES.a4;
      const content = parseMarkdownContent(state.content);
      const pageCount = getDocumentPageCount(content.wordCount);
      state.currentSlide = Math.min(pageCount - 1, Math.max(0, state.currentSlide));
      const slotCapacity = state.columns * state.rows;
      const contentBlocks = splitMarkdownIntoSlots(content, pageCount, slotCapacity, state.currentSlide);
      const firstSlot = state.currentSlide * slotCapacity;
      const slideLayout = Array.isArray(state.slideLayouts[state.currentSlide]) &&
        state.slideLayouts[state.currentSlide].length === slotCapacity
        ? state.slideLayouts[state.currentSlide]
        : Array.from({ length: slotCapacity }, (_, index) => firstSlot + index);
      const fontFamily = state.fontFamily === 'theme' ? '' : `"${state.fontFamily}"`;

      // Set variabel warna aksen tema bila ada
      const magAccent = state.themeAccents.magazine || '#9f1239';
      const twRibbon = state.themeAccents.typewriter || '#242321';
      const swissAccent = state.themeAccents.swiss || '#dc2626';

      canvas.className = `doc-sheet theme-${theme} ${ratioClass} paper-${state.paperStyle} ${fontFamily ? 'font-custom' : ''} origin-top-left`;
      canvas.style.width = `${pageSize.width}px`;
      canvas.style.height = pageSize.height ? `${pageSize.height}px` : 'auto';
      canvas.style.setProperty('--layout-columns', state.columns);
      canvas.style.setProperty('--layout-rows', state.rows);
      canvas.style.setProperty('--selected-font', fontFamily || 'inherit');
      canvas.style.setProperty('--mag-accent', magAccent);
      canvas.style.setProperty('--tw-ribbon', twRibbon);
      canvas.style.setProperty('--swiss-accent', swissAccent);

      const pub = escapeHtml(state.publication);
      const head = escapeHtml(state.headline);
      const sub = escapeHtml(state.subheadline);
      const author = escapeHtml(state.author);
      const authorLink = author
        ? `<a class="author-instagram" href="https://www.instagram.com/rahmdsai/" target="_blank" rel="noopener noreferrer">${author}</a>`
        : '';
      const date = escapeHtml(state.date);
      const bodyHtml = slideLayout
        .map((groupIndex, slotIndex) => {
          const blockHtml = contentBlocks[groupIndex - firstSlot]?.join('') || '';
          const tableClass = /<table(?:\s|>)/i.test(blockHtml) ? ' doc-grid-cell-has-table' : '';
          return `
            <section class="doc-grid-cell${tableClass}" data-grid-slot="${slotIndex}" aria-label="Baris ${Math.floor(slotIndex / state.columns) + 1}, kolom ${slotIndex % state.columns + 1}">
              <button type="button" class="grid-drag-handle" aria-label="Seret blok teks ini">⠿</button>
              ${blockHtml}
            </section>
          `;
        })
        .join('');
      const moveTarget = document.getElementById('move-target-select');
      if (moveTarget) {
        moveTarget.innerHTML = Array.from({ length: slotCapacity }, (_, slot) =>
          `<option value="${slot}">Baris ${Math.floor(slot / state.columns) + 1}, kolom ${slot % state.columns + 1}</option>`
        ).join('');
      }

      let templateHtml = '';

      if (theme === 'newspaper') {
        templateHtml = `
          <div class="paper-texture-layer"></div>
          <div class="doc-content-layer flex flex-col justify-between">
            <div>
              <!-- Masthead Koran -->
              <header class="text-center mb-5">
                <div class="flex items-center justify-between text-[10px] font-semibold tracking-widest uppercase text-stone-700 pb-1.5 border-b border-stone-800/40">
                  <span>${date || 'EDISI HARIAN'}</span>
                  <span>HARIAN INDEPENDEN &amp; KEBUDAYAAN</span>
                  <span>HARGA: SATU KISAH</span>
                </div>
                ${
                  pub
                    ? `<div class="news-masthead text-[44px] py-2.5 tracking-wider">${pub}</div>`
                    : ''
                }
                <div class="news-double-rule"></div>
              </header>

              <!-- Headline Berita -->
              <div class="mb-4 pb-3 border-b border-stone-900/30">
                ${head ? `<h1 class="news-headline text-[32px] mb-2">${head}</h1>` : ''}
                ${sub ? `<p class="news-subheadline text-[15px] leading-snug mb-2.5">${sub}</p>` : ''}
                ${
                  author || date
                    ? `<div class="flex items-center justify-between text-[11px] uppercase tracking-wider font-semibold text-stone-700 pt-1.5 border-t border-stone-900/20">
                        <span>${authorLink}</span>
                        <span>${date}</span>
                      </div>`
                    : ''
                }
              </div>

              <!-- Isi Berita Multi-Kolom -->
              <div class="doc-body ${colClass}" style="${alignStyle}">
                ${bodyHtml}
              </div>
            </div>

            <!-- Footer Koran -->
            <footer class="mt-8 pt-2">
              <div class="news-double-rule-bottom mb-1.5"></div>
              <div class="flex justify-between text-[10px] tracking-widest uppercase text-stone-600">
                <span>${pub || 'WARTA CETAK'}</span>
                <span>DICETAK DENGAN KERTAS &amp; AKSARA</span>
              </div>
            </footer>
          </div>
        `;
      } else if (theme === 'magazine') {
        templateHtml = `
          <div class="paper-texture-layer"></div>
          <div class="doc-content-layer flex flex-col justify-between">
            <div>
              <!-- Header Majalah Editorial -->
              <header class="mb-7">
                <div class="flex items-center justify-between border-b border-stone-200 pb-3 mb-6">
                  <span class="mag-kicker" style="color: ${magAccent};">${pub || 'FEATURE EDITORIAL'}</span>
                  <span class="text-[11px] tracking-widest uppercase text-stone-400 font-medium">${date}</span>
                </div>
                ${head ? `<h1 class="mag-headline text-[38px] mb-4">${head}</h1>` : ''}
                ${sub ? `<p class="mag-lead mb-5">${sub}</p>` : ''}
                ${
                  author
                    ? `<div class="flex items-center gap-3 pt-3 border-t border-stone-200 text-xs font-medium text-stone-600">
                        <span class="w-6 h-[2px]" style="background-color: ${magAccent};"></span>
                        <span class="uppercase tracking-widest text-[11px]">${authorLink}</span>
                      </div>`
                    : ''
                }
              </header>

              <!-- Isi Artikel Majalah -->
              <div class="doc-body ${colClass}" style="${alignStyle}">
                ${bodyHtml}
              </div>
            </div>

            <footer class="mt-10 pt-3 border-t border-stone-200 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-stone-400">
              <span>${pub || 'MAJALAH EDITORIAL'}</span>
              <span>01</span>
            </footer>
          </div>
        `;
      } else if (theme === 'typewriter') {
        const isRedRibbon = twRibbon === '#b91c1c';
        templateHtml = `
          <div class="paper-texture-layer"></div>
          <div class="doc-content-layer flex flex-col justify-between">
            <div>
              <!-- Header Mesin Ketik -->
              <header class="mb-6">
                <div class="flex items-start justify-between gap-4 mb-4">
                  <div class="text-xs leading-relaxed text-stone-700">
                    ${pub ? `<div class="font-bold tracking-wider">${pub}</div>` : ''}
                    ${date ? `<div>${date}</div>` : ''}
                    ${author ? `<div>${authorLink}</div>` : ''}
                  </div>
                  <div class="tw-stamp">${isRedRibbon ? 'NASKAH PRIORITAS' : 'SALINAN ASLI'}</div>
                </div>

                <div class="border-t border-b border-dashed border-stone-500 py-3 my-3">
                  ${
                    head
                      ? `<h1 class="tw-title text-[23px] font-bold" style="color: ${twRibbon};">${head}</h1>`
                      : ''
                  }
                  ${sub ? `<p class="text-[13px] mt-1.5 text-stone-700">${sub}</p>` : ''}
                </div>
              </header>

              <!-- Isi Naskah Ketikan -->
              <div class="doc-body ${colClass}" style="${alignStyle}">
                ${bodyHtml}
              </div>
            </div>

            <footer class="mt-10 pt-3 border-t border-dashed border-stone-400 flex justify-between text-[11px] text-stone-600">
              <span>--- AKHIR LEMBARAN ---</span>
              <span>${authorLink || 'MESIN KETIK'}</span>
            </footer>
          </div>
        `;
      } else if (theme === 'parchment') {
        templateHtml = `
          <div class="paper-texture-layer"></div>
          <div class="doc-content-layer">
            <div class="parchment-frame flex flex-col justify-between">
              <div>
                <!-- Header Kertas Jadul -->
                <header class="text-center mb-6">
                  ${
                    pub || date
                      ? `<div class="mb-3">
                          <span class="antique-seal">${[pub, date].filter(Boolean).join(' • ')}</span>
                        </div>`
                      : ''
                  }
                  ${head ? `<h1 class="parchment-title text-[30px] mb-2.5">${head}</h1>` : ''}
                  ${sub ? `<p class="italic text-[15px] text-amber-950/80 max-w-xl mx-auto mb-3">${sub}</p>` : ''}

                  <div class="flex items-center justify-center gap-3 text-amber-900/70 text-xs my-2">
                    <span class="w-16 h-[1px] bg-amber-950/35"></span>
                    <span>❖ ❧ ❖</span>
                    <span class="w-16 h-[1px] bg-amber-950/35"></span>
                  </div>

                  ${
                    author
                      ? `<div class="text-xs italic tracking-wide text-amber-950/80 mt-1">${authorLink}</div>`
                      : ''
                  }
                </header>

                <!-- Isi Manuskrip -->
                <div class="doc-body ${colClass}" style="${alignStyle}">
                  ${bodyHtml}
                </div>
              </div>

              <footer class="mt-8 pt-3 text-center text-[11px] italic text-amber-950/70">
                <div>~ Tercatat dalam Lembaran Kertas &amp; Aksara ~</div>
              </footer>
            </div>
          </div>
        `;
      } else if (theme === 'novel') {
        templateHtml = `
          <div class="paper-texture-layer"></div>
          <div class="doc-content-layer flex flex-col justify-between">
            <div>
              <!-- Running Header Buku Sastra -->
              <header class="mb-8">
                <div class="novel-running-head text-center pb-6">
                  ${pub || authorLink || 'EDISI SASTRA'}
                </div>

                <div class="text-center py-4">
                  ${head ? `<h1 class="novel-chapter-title text-[30px] mb-3">${head}</h1>` : ''}
                  ${sub ? `<p class="italic text-[15px] text-stone-600 max-w-md mx-auto mb-3">${sub}</p>` : ''}
                  <div class="text-stone-400 text-sm tracking-[0.5em] mt-2">❦</div>
                </div>
              </header>

              <!-- Isi Bab Novel -->
              <div class="doc-body ${colClass}" style="${alignStyle}">
                ${bodyHtml}
              </div>
            </div>

            <footer class="mt-10 pt-4 text-center text-xs text-stone-500 tracking-widest">
              <span>${author ? `${authorLink}  •  ` : ''}— ${date || '1'} —</span>
            </footer>
          </div>
        `;
      } else if (theme === 'swiss') {
        templateHtml = `
          <div class="paper-texture-layer"></div>
          <div class="doc-content-layer flex flex-col justify-between">
            <div>
              <!-- Header Grid Modern Swiss -->
              <header class="mb-7">
                <div class="grid grid-cols-3 border-t-2 border-b border-zinc-950 py-2 text-[10px] font-bold uppercase tracking-widest mb-6">
                  <div>${pub || 'JURNAL // 01'}</div>
                  <div class="text-center">${authorLink || 'STUDIO TIPOGRAFI'}</div>
                  <div class="text-right" style="color: ${swissAccent};">${date || '2026'}</div>
                </div>

                ${head ? `<h1 class="swiss-title text-[36px] mb-4">${head}</h1>` : ''}
                ${
                  sub
                    ? `<p class="text-[15px] leading-relaxed text-zinc-600 font-normal border-l-2 border-zinc-950 pl-3.5">${sub}</p>`
                    : ''
                }
              </header>

              <!-- Isi Jurnal Minimalis -->
              <div class="doc-body ${colClass}" style="${alignStyle}">
                ${bodyHtml}
              </div>
            </div>

            <footer class="mt-10 pt-2.5 border-t-2 border-zinc-950 flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-600">
              <span>KERTAS &amp; AKSARA SYSTEM</span>
              <span>HAL. 01</span>
            </footer>
          </div>
        `;
      }

      canvas.innerHTML = `
        ${templateHtml}
        <div class="paper-watermark" aria-label="By Rahmad Sains A.H">
          <span>By Rahmad Sains A.H</span>
          <span>By Rahmad Sains A.H</span>
          <span>By Rahmad Sains A.H</span>
          <span>By Rahmad Sains A.H</span>
        </div>
      `;

      // Terapkan Drop Cap jika aktif
      const bodyEl = canvas.querySelector('.doc-body');
      applyDropCapToBody(bodyEl);

      const layoutLayer = canvas.querySelector('.doc-content-layer');
      const footer = canvas.querySelector('.doc-content-layer footer');
      const watermark = canvas.querySelector('.paper-watermark span:nth-child(3)');
      if (
        state.pageRatio !== 'auto' &&
        bodyEl &&
        layoutLayer &&
        footer &&
        watermark &&
        effectiveMaxWordsPerPage > 20
      ) {
        const bodyRect = bodyEl.getBoundingClientRect();
        const layerRect = layoutLayer.getBoundingClientRect();
        const footerHeight = footer.getBoundingClientRect().height;
        const bottomPadding = parseFloat(getComputedStyle(layoutLayer).paddingBottom) || 0;
        const zoomScale = canvas.offsetWidth
          ? canvas.getBoundingClientRect().width / canvas.offsetWidth
          : 1;
        const safeBottom = Math.min(
          watermark.getBoundingClientRect().top - 20 * zoomScale,
          layerRect.bottom - bottomPadding * zoomScale - footerHeight - 20 * zoomScale
        );
        if (bodyRect.bottom > safeBottom) {
          const availableHeight = Math.max(1, safeBottom - bodyRect.top);
          const fitRatio = availableHeight / bodyRect.height;
          const reducedLimit = Math.max(
            20,
            Math.floor(effectiveMaxWordsPerPage * fitRatio * 0.9)
          );
          if (reducedLimit < effectiveMaxWordsPerPage) {
            effectiveMaxWordsPerPage = reducedLimit;
            syncControlsFromState();
            renderDocument();
            return;
          }
        }
      }

      // Update label dimensi dan hitung ulang zoom
      updateCanvasDimensionLabel();
      requestAnimationFrame(() => applyZoom());
    }

    function updateCanvasDimensionLabel() {
      const canvas = document.getElementById('document-canvas');
      const label = document.getElementById('canvas-dimension-label');
      if (!canvas || !label) return;

      const pageSize = PAGE_SIZES[state.pageRatio] || PAGE_SIZES.a4;
      const w = canvas.offsetWidth || pageSize.width;
      const h = canvas.offsetHeight || pageSize.height || 1123;
      label.textContent = `${pageSize.label} (${w} × ${h} px)`;
    }

    /**
     * 11. KONTROL ZOOM & MOBILE TAB
     */
    function setZoomMode(mode) {
      state.zoomMode = mode;
      syncControlsFromState();
      applyZoom();
    }

    function adjustZoom(delta) {
      const base = state.zoomMode === 'fit' ? state.currentScale : state.zoomMode;
      const next = Math.min(1.5, Math.max(0.35, Math.round((base + delta) * 100) / 100));
      state.zoomMode = next;
      syncControlsFromState();
      applyZoom();
    }

    function applyZoom() {
      const viewport = document.getElementById('preview-viewport');
      const wrapper = document.getElementById('canvas-scale-wrapper');
      const canvas = document.getElementById('document-canvas');
      const badge = document.getElementById('zoom-percentage-badge');

      if (!viewport || !wrapper || !canvas) return;

      const naturalWidth = canvas.offsetWidth || PAGE_SIZES[state.pageRatio].width;
      const naturalHeight = canvas.offsetHeight || PAGE_SIZES[state.pageRatio].height || 1123;

      let scale = 1;
      if (state.zoomMode === 'fit') {
        const availableWidth = Math.max(260, viewport.clientWidth - 56);
        scale = Math.min(1, availableWidth / naturalWidth);
      } else {
        scale = Number(state.zoomMode) || 1;
      }

      state.currentScale = scale;
      canvas.style.transform = `scale(${scale})`;
      wrapper.style.width = `${Math.round(naturalWidth * scale)}px`;
      wrapper.style.height = `${Math.round(naturalHeight * scale)}px`;

      if (badge) {
        badge.textContent = `${Math.round(scale * 100)}%`;
      }
      updateCanvasDimensionLabel();
    }

    function switchMobileTab(tab) {
      const editorPanel = document.getElementById('editor-panel');
      const previewPanel = document.getElementById('preview-panel');
      const tabEditor = document.getElementById('mobile-tab-editor');
      const tabPreview = document.getElementById('mobile-tab-preview');

      if (tab === 'editor') {
        editorPanel.classList.remove('hidden');
        previewPanel.classList.add('hidden');
        previewPanel.classList.remove('flex');

        tabEditor.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-stone-900 text-white transition';
        tabPreview.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-stone-100 text-stone-700 transition';
      } else {
        editorPanel.classList.add('hidden');
        previewPanel.classList.remove('hidden');
        previewPanel.classList.add('flex');

        tabPreview.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-stone-900 text-white transition';
        tabEditor.className = 'flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-stone-100 text-stone-700 transition';

        effectiveMaxWordsPerPage = null;
        requestAnimationFrame(() => {
          renderDocument();
          applyZoom();
        });
      }
    }

    /**
     * 12. EKSPOR KE PNG, JPG, DAN PDF (RESOLUSI TINGGI 2X)
     */
    function openExportDialog(format) {
      if (!['png', 'jpg', 'pdf'].includes(format)) {
        showToast('Format ekspor tidak didukung.', 'error');
        return;
      }

      const dialog = document.getElementById('export-dialog');
      if (typeof dialog.showModal !== 'function') {
        showToast('Dialog ekspor tidak didukung oleh browser ini.', 'error');
        return;
      }

      const pageCount = getDocumentPageCount();
      pendingExportFormat = format;
      document.getElementById('export-dialog-title').textContent = `Unduh ${format.toUpperCase()}`;
      document.getElementById('export-dialog-description').textContent =
        `Dokumen ini berisi ${pageCount} halaman. Pilih halaman yang ingin disertakan.`;
      document.getElementById('export-all-count').textContent = `${pageCount} halaman`;
      document.getElementById('export-page-selection').innerHTML = Array.from({ length: pageCount }, (_, index) => `
        <label class="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-stone-700 hover:bg-white">
          <input type="checkbox" value="${index}" ${index === state.currentSlide ? 'checked' : ''} class="accent-stone-900" />
          <span>Halaman ${index + 1}</span>
        </label>
      `).join('');
      document.querySelector('input[name="export-range"][value="all"]').checked = true;
      toggleExportPageSelection();
      dialog.showModal();
    }

    function toggleExportPageSelection() {
      const selected = document.querySelector('input[name="export-range"]:checked')?.value === 'selected';
      document.getElementById('export-page-selection').classList.toggle('hidden', !selected);
    }

    function closeExportDialog() {
      const dialog = document.getElementById('export-dialog');
      if (dialog.open) dialog.close();
    }

    function confirmExport() {
      const format = pendingExportFormat;
      if (!format) {
        showToast('Pilih format ekspor terlebih dahulu.', 'error');
        return;
      }

      const selectPages = document.querySelector('input[name="export-range"]:checked')?.value === 'selected';
      const pages = selectPages
        ? [...document.querySelectorAll('#export-page-selection input:checked')]
          .map((input) => Number(input.value))
        : Array.from({ length: getDocumentPageCount() }, (_, index) => index);
      if (pages.length === 0) {
        showToast('Pilih minimal satu halaman untuk diunduh.', 'error');
        return;
      }

      closeExportDialog();
      exportDocument(format, pages);
    }

    function setExportLoading(visible, message = '') {
      const overlay = document.getElementById('loading-overlay');
      const msgEl = document.getElementById('loading-message');
      if (!overlay) return;

      if (visible) {
        if (msgEl && message) msgEl.textContent = message;
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
      } else {
        overlay.classList.add('hidden');
        overlay.classList.remove('flex');
      }
    }

    function sanitizeFilename(name) {
      const base = (name || 'kertas-aksara-dokumen')
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      return base || 'kertas-aksara-dokumen';
    }

    async function exportDocument(format, requestedPages = null) {
      if (typeof html2canvas === 'undefined') {
        showToast('Library html2canvas belum siap. Periksa koneksi internet Anda.', 'error');
        return;
      }

      if (!['png', 'jpg', 'pdf'].includes(format)) {
        showToast('Format ekspor tidak didukung.', 'error');
        return;
      }

      const formatLabel = format.toUpperCase();
      const originalSlide = state.currentSlide;
      const staging = document.getElementById('export-staging');
      const originalCanvas = document.getElementById('document-canvas');
      const totalPages = getDocumentPageCount();
      const pages = requestedPages === null
        ? Array.from({ length: totalPages }, (_, index) => index)
        : [...new Set(requestedPages)].filter((page) =>
          Number.isInteger(page) && page >= 0 && page < totalPages
        ).sort((a, b) => a - b);
      if (pages.length === 0) {
        showToast('Tidak ada halaman valid yang dipilih untuk diekspor.', 'error');
        return;
      }

      const fileBase = `${sanitizeFilename(state.headline)}-${state.theme}`;
      const isRaster = format === 'png' || format === 'jpg';
      const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
      const multipleImages = isRaster && pages.length > 1;
      let zip = null;
      let singleImageBlob = null;
      let pdf = null;

      setExportLoading(true, `Menyiapkan ${pages.length} halaman ${formatLabel} resolusi tinggi...`);
      try {
        if (multipleImages) {
          if (!window.JSZip) throw new Error('Library ZIP belum tersedia untuk mengunduh beberapa halaman.');
          zip = new window.JSZip();
        }
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }

        for (const page of pages) {
          state.currentSlide = page;
          renderDocument();
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

          staging.innerHTML = '';
          const clone = originalCanvas.cloneNode(true);
          clone.id = 'document-canvas-export';
          clone.style.transform = 'none';
          clone.style.boxShadow = 'none';
          clone.style.margin = '0';
          staging.appendChild(clone);
          await new Promise((resolve) => setTimeout(resolve, 80));

          const themeBg = THEMES[state.theme]?.bgSwatch || '#ffffff';
          const renderedCanvas = await html2canvas(clone, {
            scale: 2,
            useCORS: true,
            backgroundColor: themeBg,
            logging: false,
            width: clone.offsetWidth,
            height: clone.offsetHeight
          });
          staging.innerHTML = '';

          if (isRaster) {
            const blob = await canvasToBlob(renderedCanvas, mimeType, format === 'jpg' ? 0.95 : undefined);
            if (zip) {
              zip.file(`${fileBase}-page-${String(page + 1).padStart(2, '0')}.${format}`, blob);
            } else {
              singleImageBlob = blob;
            }
          } else {
            if (!window.jspdf || !window.jspdf.jsPDF) {
              throw new Error('Library jsPDF tidak tersedia.');
            }
            const { jsPDF } = window.jspdf;
            const pdfWidthMm = 210;
            const pdfHeightMm = (renderedCanvas.height * pdfWidthMm) / renderedCanvas.width;
            const orientation = pdfHeightMm >= pdfWidthMm ? 'portrait' : 'landscape';
            if (!pdf) {
              pdf = new jsPDF({
                orientation,
                unit: 'mm',
                format: [pdfWidthMm, pdfHeightMm]
              });
            } else {
              pdf.addPage([pdfWidthMm, pdfHeightMm], orientation);
            }
            pdf.addImage(
              renderedCanvas.toDataURL('image/jpeg', 0.96),
              'JPEG',
              0,
              0,
              pdfWidthMm,
              pdfHeightMm,
              undefined,
              'FAST'
            );
          }
          renderedCanvas.width = 0;
          renderedCanvas.height = 0;
        }

        if (isRaster) {
          if (zip) {
            const blob = await zip.generateAsync({ type: 'blob' });
            triggerBlobDownload(blob, `${fileBase}-pages.zip`);
          } else {
            const pageSuffix = totalPages > 1 ? `-page-${String(pages[0] + 1).padStart(2, '0')}` : '';
            triggerBlobDownload(singleImageBlob, `${fileBase}${pageSuffix}.${format}`);
          }
          showToast(multipleImages
            ? `${pages.length} halaman berhasil diunduh dalam ZIP.`
            : `Gambar ${formatLabel} halaman ${pages[0] + 1} berhasil diunduh!`);
        } else {
          const pageSuffix = pages.length === totalPages ? '' : '-halaman-pilihan';
          pdf.save(`${fileBase}${pageSuffix}.pdf`);
          showToast(`PDF berisi ${pages.length} halaman berhasil diunduh!`);
        }
      } catch (err) {
        console.error('Kesalahan ekspor:', err);
        showToast(`Gagal mengekspor ${formatLabel}: ${err.message || 'Terjadi kesalahan'}`, 'error');
      } finally {
        staging.innerHTML = '';
        state.currentSlide = originalSlide;
        syncControlsFromState();
        renderDocument();
        setExportLoading(false);
      }
    }

    function triggerDownload(dataUrl, filename) {
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    function triggerBlobDownload(blob, filename) {
      if (!blob) throw new Error('Hasil ekspor kosong.');
      const url = URL.createObjectURL(blob);
      triggerDownload(url, filename);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function canvasToBlob(canvas, mimeType, quality) {
      return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Browser gagal membuat berkas gambar.'));
        }, mimeType, quality);
      });
    }

    /**
     * 13. NOTIFIKASI TOAST NON-BLOCKING (TANPA ALERT)
     */
    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      const isError = type === 'error';
      toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-xs font-semibold transition-all duration-300 transform translate-y-2 opacity-0 ${
        isError
          ? 'bg-rose-950 text-rose-100 border-rose-800'
          : 'bg-stone-900 text-amber-50 border-stone-700'
      }`;

      toast.innerHTML = `
        <span class="w-2 h-2 rounded-full shrink-0 ${isError ? 'bg-rose-400' : 'bg-emerald-400'}"></span>
        <span class="leading-snug">${escapeHtml(message)}</span>
      `;

      container.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      setTimeout(() => {
        toast.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
      }, 3200);
    }
