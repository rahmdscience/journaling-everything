    /**
     * 1. KONFIGURASI TEMA & IDENTITAS VISUAL
     */
    const PAGE_BREAK_MARKER = '<!-- pagebreak -->';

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
    const WORKSPACE_STORAGE_KEY = 'kertas_aksara_documents_v1';
    const WORKSPACE_BACKUP_FORMAT = 'kertas-aksara-workspace-backup';
    const WORKSPACE_BACKUP_VERSION = 1;
    const DOCUMENT_VERSION_LIMIT = 10;
    const SAVE_DEBOUNCE_MS = 350;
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
    const EXPORT_MARGINS_MM = new Set([0, 5, 10, 15, 20]);
    const PAGE_NUMBER_MIN_MARGIN_MM = 10;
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
    const DEFAULT_APP_STATE = JSON.parse(JSON.stringify(state));
    let selectedGridSlot = null;
    let pointerDrag = null;
    let pendingExportFormat = null;
    let printOriginalSlide = null;
    let markdownContentCache = {
      source: null,
      blocks: [],
      wordCount: 0
    };
    let effectiveMaxWordsPerPage = null;
    const CONTENT_HISTORY_LIMIT = 80;
    const CONTENT_HISTORY_MAX_CHARS = 2000000;
    const TYPING_HISTORY_WINDOW_MS = 700;
    let contentHistory = [];
    let contentHistoryIndex = -1;
    let activeCanvasEdit = null;
    let documents = [];
    let activeDocumentId = null;
    let selectedRenameDocumentId = null;
    let selectedVersionDocumentId = null;
    let selectedRestoreVersionId = null;
    let saveTimer = null;
    let hasPendingSave = false;
    let storageBlocked = false;
    let workspaceNeedsMigration = false;
    let pendingStorageWarning = '';
    let lastSaveErrorAt = 0;

    /**
     * 4. INISIALISASI APLIKASI
     */
    window.addEventListener('DOMContentLoaded', () => {
      loadSavedState();
      initializeContentHistory();
      buildThemeCards();
      syncControlsFromState();
      renderDocument();
      renderDocumentList();
      updateWorkspaceHeader();
      if (workspaceNeedsMigration) {
        if (persistWorkspaceNow()) {
          workspaceNeedsMigration = false;
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch (error) {
            console.warn('Data lama berhasil dimigrasikan, tetapi kunci lama tidak dapat dibersihkan:', error);
          }
        }
      }
      if (pendingStorageWarning) {
        setWorkspaceSaveStatus('error', 'Penyimpanan bermasalah', pendingStorageWarning);
        showToast(pendingStorageWarning, 'error');
      }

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
      if (!workspaceNeedsMigration && !pendingStorageWarning) {
        setWorkspaceSaveStatus('saved', 'Tersimpan');
      }

      window.addEventListener('resize', () => {
        if (state.zoomMode === 'fit') {
          applyZoom();
        }
      });

      setupTextMovement();
      setupWorkspaceManager();
      document.getElementById('export-dialog').addEventListener('close', () => {
        pendingExportFormat = null;
      });
      document.getElementById('document-manager-dialog').addEventListener('close', () => {
        document.getElementById('document-search').value = '';
        renderDocumentList();
      });
      document.getElementById('version-dialog').addEventListener('close', () => {
        selectedVersionDocumentId = null;
        selectedRestoreVersionId = null;
      });
      document.getElementById('rename-dialog').addEventListener('close', () => {
        selectedRenameDocumentId = null;
      });
      window.addEventListener('pagehide', flushPendingSave);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flushPendingSave();
      });
    });

    function cloneJson(value) {
      return JSON.parse(JSON.stringify(value));
    }

    function createDocumentId() {
      return `doc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    }

    function normalizeAppState(savedState) {
      if (!savedState || typeof savedState !== 'object' || Array.isArray(savedState) ||
        typeof savedState.content !== 'string') {
        throw new Error('Data dokumen tidak memiliki naskah yang valid.');
      }

      const normalized = {
        ...DEFAULT_APP_STATE,
        ...savedState,
        themeAccents: {
          ...DEFAULT_APP_STATE.themeAccents,
          ...(savedState.themeAccents && typeof savedState.themeAccents === 'object' &&
            !Array.isArray(savedState.themeAccents)
            ? savedState.themeAccents
            : {})
        }
      };
      for (const key of ['publication', 'headline', 'subheadline', 'author', 'date']) {
        if (typeof normalized[key] !== 'string') normalized[key] = DEFAULT_APP_STATE[key];
      }
      if (normalized.pageRatio === 'poster') normalized.pageRatio = 'instagram-post';
      if (!PAGE_SIZES[normalized.pageRatio]) normalized.pageRatio = 'a4';
      if (!['classic', 'distressed', 'aged', 'binder', 'parchment', 'kraft', 'washi'].includes(normalized.paperStyle)) {
        normalized.paperStyle = 'classic';
      }
      if (!AVAILABLE_FONTS.has(normalized.fontFamily) && normalized.fontFamily !== 'theme') {
        normalized.fontFamily = 'theme';
      }
      normalized.columns = Math.min(5, Math.max(1, Number(normalized.columns) || 1));
      normalized.rows = Math.min(5, Math.max(1, Number(normalized.rows) || 1));
      normalized.maxWordsPerPage = Math.min(2000, Math.max(50, Number(normalized.maxWordsPerPage) || 300));
      normalized.slideCount = Math.min(10, Math.max(1, Number(normalized.slideCount) || 1));
      normalized.currentSlide = Math.min(
        normalized.slideCount - 1,
        Math.max(0, Number(normalized.currentSlide) || 0)
      );
      if (!normalized.slideLayouts || typeof normalized.slideLayouts !== 'object' ||
        Array.isArray(normalized.slideLayouts)) {
        normalized.slideLayouts = {};
      }
      return cloneJson(normalized);
    }

    function createDocumentRecord(name, documentState, options = {}) {
      const now = new Date().toISOString();
      return {
        id: options.id || createDocumentId(),
        name: typeof name === 'string' ? name.slice(0, 120) : '',
        createdAt: options.createdAt || now,
        updatedAt: options.updatedAt || now,
        archivedAt: options.archivedAt || null,
        state: cloneJson(documentState),
        versions: Array.isArray(options.versions) ? options.versions.slice(-DOCUMENT_VERSION_LIMIT) : []
      };
    }

    function createBlankDocumentRecord(baseState = state) {
      const blankState = cloneJson(baseState);
      Object.assign(blankState, {
        publication: '',
        headline: 'Dokumen baru',
        subheadline: '',
        author: '',
        date: '',
        content: '',
        currentSlide: 0,
        slideCount: 1,
        slideLayouts: {}
      });
      return createDocumentRecord('', blankState);
    }

    function normalizeVersion(version) {
      if (!version || typeof version !== 'object' || typeof version.state !== 'object') {
        throw new Error('Riwayat versi dokumen tidak valid.');
      }
      return {
        id: typeof version.id === 'string' ? version.id : createDocumentId(),
        label: typeof version.label === 'string' ? version.label.slice(0, 120) : 'Versi tersimpan',
        createdAt: typeof version.createdAt === 'string' ? version.createdAt : new Date().toISOString(),
        state: normalizeAppState(version.state)
      };
    }

    function normalizeDocumentRecord(record) {
      if (!record || typeof record !== 'object' || typeof record.id !== 'string') {
        throw new Error('Daftar dokumen lokal tidak valid.');
      }
      const versions = Array.isArray(record.versions)
        ? record.versions.slice(-DOCUMENT_VERSION_LIMIT).map(normalizeVersion)
        : [];
      return createDocumentRecord(
        typeof record.name === 'string' ? record.name : '',
        normalizeAppState(record.state),
        {
          id: record.id,
          createdAt: typeof record.createdAt === 'string' ? record.createdAt : undefined,
          updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : undefined,
          archivedAt: typeof record.archivedAt === 'string' ? record.archivedAt : null,
          versions
        }
      );
    }

    function getDocumentName(record) {
      return record.name.trim() || record.state.headline.trim() || 'Dokumen tanpa judul';
    }

    function setWorkspaceSaveStatus(status, message, detail = '') {
      const container = document.getElementById('workspace-save-status');
      const text = document.getElementById('workspace-save-status-text');
      if (!container || !text) return;
      container.dataset.status = status;
      container.title = detail;
      text.textContent = message;
    }

    function loadSavedState() {
      try {
        const workspaceRaw = localStorage.getItem(WORKSPACE_STORAGE_KEY);
        if (workspaceRaw !== null) {
          const workspace = JSON.parse(workspaceRaw);
          if (workspace.version !== 1 || !Array.isArray(workspace.documents)) {
            throw new Error('Format perpustakaan dokumen lokal tidak dikenali.');
          }
          documents = workspace.documents.map(normalizeDocumentRecord);
          if (documents.length === 0) throw new Error('Perpustakaan dokumen lokal kosong atau rusak.');
          const preferred = documents.find((item) => item.id === workspace.activeDocumentId && !item.archivedAt);
          const firstActive = documents.find((item) => !item.archivedAt);
          let active = preferred || firstActive;
          if (!active) {
            active = createBlankDocumentRecord(documents[0].state);
            documents.unshift(active);
            workspaceNeedsMigration = true;
          }
          activeDocumentId = active.id;
          state = normalizeAppState(active.state);
          return;
        }

        const legacyRaw = localStorage.getItem(STORAGE_KEY);
        if (legacyRaw !== null) state = normalizeAppState(JSON.parse(legacyRaw));
        const initialDocument = createDocumentRecord('', state);
        documents = [initialDocument];
        activeDocumentId = initialDocument.id;
        workspaceNeedsMigration = true;
      } catch (error) {
        console.error('Gagal memuat perpustakaan dokumen lokal:', error);
        storageBlocked = true;
        let recoveredLegacy = false;
        try {
          const legacyRaw = localStorage.getItem(STORAGE_KEY);
          if (legacyRaw !== null) {
            state = normalizeAppState(JSON.parse(legacyRaw));
            recoveredLegacy = true;
          }
        } catch (legacyError) {
          console.warn('Penyimpanan dokumen lama juga gagal dibaca:', legacyError);
        }
        pendingStorageWarning = recoveredLegacy
          ? `Perpustakaan dokumen gagal dibaca (${error.message}); dokumen lama dipulihkan sementara. Impor cadangan untuk memulihkan penyimpanan.`
          : `Penyimpanan lokal gagal dibaca: ${error.message}. Impor cadangan untuk memulihkan dokumen.`;
        documents = [createDocumentRecord('', state)];
        activeDocumentId = documents[0].id;
      }
    }

    function syncActiveDocumentState() {
      const active = documents.find((item) => item.id === activeDocumentId);
      if (!active) throw new Error('Dokumen aktif tidak ditemukan.');
      active.state = cloneJson(state);
      active.updatedAt = new Date().toISOString();
    }

    function persistWorkspaceNow() {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      if (storageBlocked) {
        setWorkspaceSaveStatus('error', 'Penyimpanan perlu dipulihkan', pendingStorageWarning);
        return false;
      }

      try {
        syncActiveDocumentState();
        const workspace = {
          version: 1,
          activeDocumentId,
          documents
        };
        localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(workspace));
        hasPendingSave = false;
        setWorkspaceSaveStatus(
          'saved',
          `Tersimpan ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`
        );
        updateWorkspaceHeader();
        return true;
      } catch (error) {
        console.error('Gagal menyimpan perpustakaan dokumen lokal:', error);
        hasPendingSave = true;
        setWorkspaceSaveStatus(
          'error',
          'Gagal menyimpan',
          `Perubahan belum tersimpan di browser: ${error.message}`
        );
        const now = Date.now();
        if (now - lastSaveErrorAt > 5000) {
          showToast('Perubahan belum tersimpan. Unduh cadangan sebelum menutup halaman.', 'error');
          lastSaveErrorAt = now;
        }
        return false;
      }
    }

    function saveState() {
      hasPendingSave = true;
      setWorkspaceSaveStatus('pending', 'Menyimpan...');
      updateWorkspaceHeader();
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(persistWorkspaceNow, SAVE_DEBOUNCE_MS);
    }

    function flushPendingSave() {
      if (!hasPendingSave) return;
      persistWorkspaceNow();
    }

    function formatDocumentDate(value) {
      const date = new Date(value);
      return Number.isNaN(date.getTime())
        ? 'Waktu tidak diketahui'
        : date.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    }

    function updateWorkspaceHeader() {
      const active = documents.find((item) => item.id === activeDocumentId);
      const name = document.getElementById('active-document-name');
      if (name) {
        const currentName = active && !active.name.trim()
          ? state.headline.trim()
          : active ? getDocumentName(active) : '';
        name.textContent = currentName || 'Dokumen tanpa judul';
      }
    }

    function renderDocumentList() {
      const list = document.getElementById('document-list');
      const search = document.getElementById('document-search');
      const filter = document.getElementById('document-filter');
      if (!list || !search || !filter) return;

      const query = search.value.trim().toLocaleLowerCase('id-ID');
      const filterValue = filter.value;
      const matching = documents
        .filter((record) => {
          const archived = Boolean(record.archivedAt);
          if (filterValue === 'active' && archived) return false;
          if (filterValue === 'archived' && !archived) return false;
          return getDocumentName(record).toLocaleLowerCase('id-ID').includes(query);
        })
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

      if (!matching.length) {
        list.innerHTML = '<p class="rounded-xl border border-dashed border-stone-300 px-4 py-8 text-center text-xs text-stone-500">Tidak ada dokumen yang cocok.</p>';
        return;
      }

      list.innerHTML = matching.map((record) => {
        const isArchived = Boolean(record.archivedAt);
        const isCurrent = record.id === activeDocumentId;
        const label = isArchived ? 'Diarsipkan' : isCurrent ? 'Sedang dibuka' : 'Tersimpan';
        const labelClass = isArchived
          ? 'bg-stone-100 text-stone-600'
          : isCurrent
            ? 'bg-emerald-100 text-emerald-800'
            : 'bg-amber-100 text-amber-800';
        return `
          <article class="workspace-document-row">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <h3 class="truncate text-sm font-semibold text-stone-900">${escapeHtml(getDocumentName(record))}</h3>
                <p class="mt-1 text-[11px] text-stone-500">Diperbarui ${escapeHtml(formatDocumentDate(record.updatedAt))}</p>
              </div>
              <span class="shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${labelClass}">${label}</span>
            </div>
            <div class="mt-3 flex flex-wrap gap-1.5">
              <button type="button" data-document-action="open" data-document-id="${escapeHtml(record.id)}" ${isArchived ? 'disabled' : ''}>Buka</button>
              <button type="button" data-document-action="duplicate" data-document-id="${escapeHtml(record.id)}">Duplikat</button>
              <button type="button" data-document-action="rename" data-document-id="${escapeHtml(record.id)}">Ganti nama</button>
              <button type="button" data-document-action="versions" data-document-id="${escapeHtml(record.id)}">Versi (${record.versions.length})</button>
              <button type="button" data-document-action="${isArchived ? 'restore' : 'archive'}" data-document-id="${escapeHtml(record.id)}">${isArchived ? 'Pulihkan' : 'Arsipkan'}</button>
            </div>
          </article>
        `;
      }).join('');
    }

    function setupWorkspaceManager() {
      document.getElementById('document-search').addEventListener('input', renderDocumentList);
      document.getElementById('document-filter').addEventListener('change', renderDocumentList);
      document.getElementById('document-list').addEventListener('click', (event) => {
        const button = event.target.closest('button[data-document-action]');
        if (!button || button.disabled) return;
        const { documentAction: action, documentId } = button.dataset;
        if (action === 'open') openDocument(documentId);
        if (action === 'duplicate') duplicateDocument(documentId);
        if (action === 'rename') renameDocument(documentId);
        if (action === 'versions') openDocumentVersions(documentId);
        if (action === 'archive') archiveDocument(documentId);
        if (action === 'restore') restoreDocument(documentId);
      });
      document.getElementById('version-list').addEventListener('click', (event) => {
        const button = event.target.closest('button[data-version-id]');
        if (button) restoreDocumentVersion(button.dataset.versionId);
      });
    }

    function openDocumentManager() {
      if (activeCanvasEdit) commitCanvasBlockEdit();
      flushPendingSave();
      renderDocumentList();
      const dialog = document.getElementById('document-manager-dialog');
      if (typeof dialog.showModal !== 'function') {
        showToast('Pengelola dokumen tidak didukung oleh browser ini.', 'error');
        return;
      }
      dialog.showModal();
    }

    function closeDocumentManager() {
      const dialog = document.getElementById('document-manager-dialog');
      if (dialog.open) dialog.close();
    }

    function activateDocument(record) {
      activeDocumentId = record.id;
      state = normalizeAppState(record.state);
      activeCanvasEdit = null;
      initializeContentHistory();
      buildThemeCards();
      syncControlsFromState();
      renderDocument();
      updateWorkspaceHeader();
    }

    function openDocument(documentId) {
      const record = documents.find((item) => item.id === documentId);
      if (!record || record.archivedAt) return;
      flushPendingSave();
      activateDocument(record);
      persistWorkspaceNow();
      renderDocumentList();
      closeDocumentManager();
    }

    function createNewDocument() {
      flushPendingSave();
      const record = createBlankDocumentRecord();
      documents.unshift(record);
      activateDocument(record);
      const saved = persistWorkspaceNow();
      renderDocumentList();
      closeDocumentManager();
      if (saved) showToast('Dokumen baru dibuat');
    }

    function uniqueDocumentName(baseName, sourceDocuments = documents) {
      const existing = new Set(sourceDocuments.map((record) => getDocumentName(record).toLocaleLowerCase('id-ID')));
      if (!existing.has(baseName.toLocaleLowerCase('id-ID'))) return baseName;
      let suffix = 2;
      let candidate = `${baseName} (${suffix})`;
      while (existing.has(candidate.toLocaleLowerCase('id-ID'))) {
        suffix += 1;
        candidate = `${baseName} (${suffix})`;
      }
      return candidate;
    }

    function duplicateDocument(documentId) {
      flushPendingSave();
      const source = documents.find((item) => item.id === documentId);
      if (!source) return;
      const copy = createDocumentRecord(
        uniqueDocumentName(`${getDocumentName(source)} (salinan)`),
        source.state
      );
      documents.unshift(copy);
      activateDocument(copy);
      const saved = persistWorkspaceNow();
      renderDocumentList();
      closeDocumentManager();
      if (saved) showToast('Duplikat dokumen dibuat');
    }

    function renameDocument(documentId) {
      const record = documents.find((item) => item.id === documentId);
      if (!record) return;
      selectedRenameDocumentId = record.id;
      document.getElementById('rename-document-input').value = getDocumentName(record);
      document.getElementById('rename-document-error').textContent = '';
      const dialog = document.getElementById('rename-dialog');
      if (typeof dialog.showModal !== 'function') {
        showToast('Penggantian nama tidak didukung oleh browser ini.', 'error');
        return;
      }
      dialog.showModal();
      document.getElementById('rename-document-input').focus();
    }

    function saveDocumentRename() {
      const record = documents.find((item) => item.id === selectedRenameDocumentId);
      if (!record) return;
      const name = document.getElementById('rename-document-input').value.trim();
      if (!name) {
        document.getElementById('rename-document-error').textContent = 'Nama dokumen tidak boleh kosong.';
        return;
      }
      if (name.length > 120) {
        document.getElementById('rename-document-error').textContent = 'Nama dokumen maksimal 120 karakter.';
        return;
      }
      record.name = name;
      const saved = persistWorkspaceNow();
      updateWorkspaceHeader();
      renderDocumentList();
      document.getElementById('rename-dialog').close();
      if (saved) showToast('Nama dokumen diperbarui');
    }

    function closeRenameDialog() {
      const dialog = document.getElementById('rename-dialog');
      if (dialog.open) dialog.close();
    }

    function archiveDocument(documentId) {
      flushPendingSave();
      const record = documents.find((item) => item.id === documentId);
      if (!record || record.archivedAt) return;
      record.archivedAt = new Date().toISOString();
      if (record.id === activeDocumentId) {
        const next = documents.find((item) => !item.archivedAt);
        if (next) {
          activateDocument(next);
        } else {
          const replacement = createBlankDocumentRecord();
          documents.unshift(replacement);
          activateDocument(replacement);
        }
      }
      const saved = persistWorkspaceNow();
      renderDocumentList();
      if (saved) showToast('Dokumen dipindahkan ke arsip');
    }

    function restoreDocument(documentId) {
      const record = documents.find((item) => item.id === documentId);
      if (!record || !record.archivedAt) return;
      record.archivedAt = null;
      const saved = persistWorkspaceNow();
      renderDocumentList();
      if (saved) showToast('Dokumen dipulihkan dari arsip');
    }

    function createVersionSnapshot(record, label) {
      record.updatedAt = new Date().toISOString();
      record.versions.push({
        id: createDocumentId(),
        label,
        createdAt: new Date().toISOString(),
        state: cloneJson(record.state)
      });
      record.versions = record.versions.slice(-DOCUMENT_VERSION_LIMIT);
    }

    function openDocumentVersions(documentId) {
      const record = documents.find((item) => item.id === documentId);
      if (!record) return;
      if (record.id === activeDocumentId) flushPendingSave();
      selectedVersionDocumentId = record.id;
      renderVersionList();
      const dialog = document.getElementById('version-dialog');
      if (typeof dialog.showModal !== 'function') {
        showToast('Riwayat versi tidak didukung oleh browser ini.', 'error');
        return;
      }
      dialog.showModal();
    }

    function renderVersionList() {
      const list = document.getElementById('version-list');
      const heading = document.getElementById('version-document-name');
      if (!list || !heading) return;
      selectedRestoreVersionId = null;
      document.getElementById('version-restore-confirm').classList.add('hidden');
      const record = documents.find((item) => item.id === selectedVersionDocumentId);
      if (!record) {
        list.innerHTML = '<p class="text-xs text-stone-500">Dokumen tidak ditemukan.</p>';
        return;
      }
      heading.textContent = getDocumentName(record);
      if (!record.versions.length) {
        list.innerHTML = '<p class="rounded-xl border border-dashed border-stone-300 px-4 py-6 text-center text-xs text-stone-500">Belum ada versi tersimpan.</p>';
        return;
      }
      list.innerHTML = [...record.versions].reverse().map((version) => `
        <div class="workspace-document-row flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="truncate text-xs font-semibold text-stone-800">${escapeHtml(version.label)}</p>
            <p class="mt-1 text-[11px] text-stone-500">${escapeHtml(formatDocumentDate(version.createdAt))}</p>
          </div>
          <button type="button" data-version-id="${escapeHtml(version.id)}" class="shrink-0">Pulihkan</button>
        </div>
      `).join('');
    }

    function saveDocumentVersion() {
      const record = documents.find((item) => item.id === selectedVersionDocumentId);
      if (!record) return;
      if (record.id === activeDocumentId) {
        flushPendingSave();
        record.state = cloneJson(state);
      }
      const label = `Versi ${formatDocumentDate(new Date().toISOString())}`;
      createVersionSnapshot(record, label);
      if (persistWorkspaceNow()) showToast('Versi dokumen disimpan');
      renderVersionList();
      renderDocumentList();
    }

    function restoreDocumentVersion(versionId) {
      const record = documents.find((item) => item.id === selectedVersionDocumentId);
      const version = record?.versions.find((item) => item.id === versionId);
      if (!record || !version) return;
      selectedRestoreVersionId = versionId;
      document.getElementById('version-restore-confirm-label').textContent =
        `Pulihkan "${getDocumentName(record)}" ke ${version.label}? Versi saat ini akan disimpan terlebih dahulu.`;
      document.getElementById('version-restore-confirm').classList.remove('hidden');
      document.querySelector('#version-restore-confirm button:last-child').focus();
    }

    function cancelRestoreDocumentVersion() {
      selectedRestoreVersionId = null;
      document.getElementById('version-restore-confirm').classList.add('hidden');
    }

    function confirmRestoreDocumentVersion() {
      const record = documents.find((item) => item.id === selectedVersionDocumentId);
      const version = record?.versions.find((item) => item.id === selectedRestoreVersionId);
      if (!record || !version) return;
      if (record.id === activeDocumentId) {
        flushPendingSave();
        record.state = cloneJson(state);
      }
      const restoredState = cloneJson(version.state);
      createVersionSnapshot(record, `Sebelum pemulihan ${formatDocumentDate(new Date().toISOString())}`);
      record.state = restoredState;
      record.updatedAt = new Date().toISOString();
      if (record.id === activeDocumentId) {
        state = normalizeAppState(restoredState);
        initializeContentHistory();
        syncControlsFromState();
        renderDocument();
        updateWorkspaceHeader();
      }
      const saved = persistWorkspaceNow();
      renderVersionList();
      renderDocumentList();
      if (saved) showToast('Versi dokumen berhasil dipulihkan');
    }

    function closeVersionDialog() {
      const dialog = document.getElementById('version-dialog');
      if (dialog.open) dialog.close();
    }

    function downloadWorkspaceBackup() {
      flushPendingSave();
      try {
        syncActiveDocumentState();
        const backup = {
          format: WORKSPACE_BACKUP_FORMAT,
          version: WORKSPACE_BACKUP_VERSION,
          exportedAt: new Date().toISOString(),
          activeDocumentId,
          documents: cloneJson(documents)
        };
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `kertas-aksara-cadangan-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Cadangan dokumen berhasil diunduh');
      } catch (error) {
        console.error('Gagal membuat cadangan dokumen:', error);
        showToast(`Cadangan gagal dibuat: ${error.message}`, 'error');
      }
    }

    async function importWorkspaceBackup(file) {
      if (!file) return;
      const status = document.getElementById('backup-status');
      status.textContent = `Memeriksa ${file.name}...`;
      try {
        const backup = JSON.parse(await file.text());
        if (
          backup.format !== WORKSPACE_BACKUP_FORMAT ||
          backup.version !== WORKSPACE_BACKUP_VERSION ||
          !Array.isArray(backup.documents) ||
          backup.documents.length === 0
        ) {
          throw new Error('Berkas bukan cadangan Kertas & Aksara yang didukung.');
        }

        const imported = [];
        for (const rawRecord of backup.documents) {
          const record = normalizeDocumentRecord(rawRecord);
          imported.push(createDocumentRecord(
            uniqueDocumentName(`${getDocumentName(record)} (Impor)`, [...documents, ...imported]),
            record.state,
            { archivedAt: record.archivedAt, versions: record.versions }
          ));
        }
        const previousDocuments = documents;
        const wasStorageBlocked = storageBlocked;
        documents = [...imported, ...documents];
        storageBlocked = false;
        if (!persistWorkspaceNow()) {
          documents = previousDocuments;
          storageBlocked = wasStorageBlocked;
          renderDocumentList();
          throw new Error('Cadangan diperiksa, tetapi tidak dapat disimpan ke penyimpanan browser.');
        }
        status.textContent = `${imported.length} dokumen cadangan ditambahkan`;
        renderDocumentList();
        showToast(`${imported.length} dokumen cadangan ditambahkan tanpa menimpa dokumen yang ada`);
      } catch (error) {
        console.error('Gagal mengimpor cadangan dokumen:', error);
        status.textContent = `Gagal mengimpor: ${error.message}`;
        showToast(status.textContent, 'error');
      } finally {
        document.getElementById('workspace-backup-file').value = '';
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
    function initializeContentHistory() {
      contentHistory = [{ content: state.content, kind: 'initial', timestamp: 0 }];
      contentHistoryIndex = 0;
      updateContentHistoryButtons();
    }

    function updateContentHistoryButtons() {
      const undoButton = document.getElementById('undo-content-button');
      const redoButton = document.getElementById('redo-content-button');
      if (undoButton) undoButton.disabled = contentHistoryIndex <= 0;
      if (redoButton) redoButton.disabled = contentHistoryIndex >= contentHistory.length - 1;
    }

    function recordContentHistory(content, kind = 'typing') {
      if (contentHistoryIndex < 0) initializeContentHistory();
      if (contentHistory[contentHistoryIndex]?.content === content) return;

      const hasRedoEntries = contentHistoryIndex < contentHistory.length - 1;
      if (hasRedoEntries) contentHistory.splice(contentHistoryIndex + 1);
      const timestamp = Date.now();
      const currentEntry = contentHistory[contentHistoryIndex];
      if (
        !hasRedoEntries &&
        kind === 'typing' &&
        currentEntry?.kind === 'typing' &&
        timestamp - currentEntry.timestamp <= TYPING_HISTORY_WINDOW_MS
      ) {
        contentHistory[contentHistoryIndex] = { content, kind, timestamp };
      } else {
        contentHistory.push({ content, kind, timestamp });
        contentHistoryIndex = contentHistory.length - 1;
      }
      while (
        contentHistory.length > 1 &&
        (
          contentHistory.length > CONTENT_HISTORY_LIMIT ||
          contentHistory.reduce((total, entry) => total + entry.content.length, 0) > CONTENT_HISTORY_MAX_CHARS
        )
      ) {
        contentHistory.shift();
        contentHistoryIndex -= 1;
      }
      updateContentHistoryButtons();
    }

    function restoreContentHistory(index) {
      if (index < 0 || index >= contentHistory.length) return;
      contentHistoryIndex = index;
      updateState('content', contentHistory[index].content, false, 'history');
      updateContentHistoryButtons();
    }

    function undoContentChange() {
      if (contentHistoryIndex <= 0) return;
      restoreContentHistory(contentHistoryIndex - 1);
    }

    function redoContentChange() {
      if (contentHistoryIndex >= contentHistory.length - 1) return;
      restoreContentHistory(contentHistoryIndex + 1);
    }

    function updateState(key, value, preserveCurrentSlide = false, historyKind = 'typing') {
      effectiveMaxWordsPerPage = null;
      if (key === 'content' && historyKind !== 'history') {
        recordContentHistory(value, historyKind);
      }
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
        updateState('content', content, false, 'replace');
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

      recordContentHistory(preset.content, 'replace');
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

    function insertPageBreakAtCursor() {
      const editor = document.getElementById('markdown-editor');
      const value = editor.value;
      const before = value.slice(0, editor.selectionStart);
      const after = value.slice(editor.selectionEnd);
      const separatorBefore = before.endsWith('\n\n') || before.length === 0
        ? ''
        : before.endsWith('\n') ? '\n' : '\n\n';
      const separatorAfter = after.startsWith('\n\n') || after.length === 0
        ? ''
        : after.startsWith('\n') ? '\n' : '\n\n';
      const insertion = `${separatorBefore}${PAGE_BREAK_MARKER}${separatorAfter}`;
      const updated = `${before}${insertion}${after}`;
      const cursor = before.length + insertion.length;

      updateState('content', updated, false, 'page-break');
      editor.focus();
      editor.setSelectionRange(cursor, cursor);
      showToast('Pemisah halaman ditambahkan. Konten setelahnya dimulai di kertas baru.');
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
        const commentWalker = document.createTreeWalker(temp, NodeFilter.SHOW_COMMENT);
        const pageBreakComments = [];
        let comment = commentWalker.nextNode();
        while (comment) {
          if (comment.data.trim().toLowerCase() === 'pagebreak') {
            pageBreakComments.push(comment);
          }
          comment = commentWalker.nextNode();
        }
        pageBreakComments.forEach((pageBreakComment) => {
          const marker = document.createElement('div');
          marker.dataset.pageBreak = 'true';
          pageBreakComment.replaceWith(marker);
        });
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
        .map((p) => /^<!--\s*pagebreak\s*-->$/i.test(p.trim())
          ? '<div data-page-break="true"></div>'
          : `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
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
      const units = [];
      for (let index = 0; index < blocks.length; index += 1) {
        const unit = [blocks[index]];
        let element = document.createElement('div');
        element.innerHTML = blocks[index];
        while (/^H[1-6]$/.test(element.firstElementChild?.tagName || '') && index + 1 < blocks.length) {
          unit.push(blocks[index + 1]);
          index += 1;
          element = document.createElement('div');
          element.innerHTML = blocks[index];
        }
        units.push(unit);
      }

      const slotCountToFill = Math.min(units.length, slotCount);
      const weights = units.map((unit) => unit.reduce((total, html) => {
        const element = document.createElement('div');
        element.innerHTML = html;
        return total + Math.max(1, element.textContent.trim().split(/\s+/).filter(Boolean).length);
      }, 0));

      let unitIndex = 0;
      let remainingWeight = weights.reduce((sum, weight) => sum + weight, 0);
      for (let slot = 0; slot < slotCountToFill; slot += 1) {
        const slotsLeft = slotCountToFill - slot;
        const targetWeight = remainingWeight / slotsLeft;
        let currentWeight = 0;
        const lastIndexForSlot = units.length - (slotsLeft - 1);
        while (unitIndex < lastIndexForSlot && (groups[slot].length === 0 || currentWeight < targetWeight)) {
          groups[slot].push(...units[unitIndex]);
          currentWeight += weights[unitIndex];
          remainingWeight -= weights[unitIndex];
          unitIndex += 1;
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
        node.dataset.sourceBlockIndex = String(blockIndex);
        const isPageBreak = node.dataset.pageBreak === 'true';
        if (sourceRange && !isPageBreak) {
          node.dataset.sourceEditable = 'true';
          node.title = 'Klik untuk mengedit teks';
        } else {
          node.dataset.sourceEditable = 'false';
        }
        return { node, runs, wordCount: blockWordCount, sourceRange, isPageBreak };
      });

      markdownContentCache = { source: markdown, blocks, wordCount };
      return markdownContentCache;
    }

    function getDocumentWordCount(markdown = state.content) {
      return parseMarkdownContent(markdown).wordCount;
    }

    function getManualPageRanges(content, maxWords, targetPageCount) {
      if (!content.blocks.some((block) => block.isPageBreak)) return null;

      const segments = [];
      let segmentStart = 0;
      let segmentWordCount = 0;
      for (const block of content.blocks) {
        if (block.isPageBreak) {
          segments.push({ start: segmentStart, wordCount: segmentWordCount });
          segmentStart += segmentWordCount;
          segmentWordCount = 0;
        } else {
          segmentWordCount += block.wordCount;
        }
      }
      segments.push({ start: segmentStart, wordCount: segmentWordCount });

      const pagesPerSegment = segments.map((segment) =>
        Math.max(1, Math.ceil(segment.wordCount / maxWords))
      );
      const minimumPageCount = pagesPerSegment.reduce((total, count) => total + count, 0);
      const requestedPageCount = Math.max(minimumPageCount, Number(targetPageCount) || 0);
      let extraPages = requestedPageCount - minimumPageCount;

      while (extraPages > 0) {
        let targetSegment = segments.length - 1;
        let highestWordsPerPage = 0;
        for (let index = 0; index < segments.length; index += 1) {
          const wordsPerPage = segments[index].wordCount / pagesPerSegment[index];
          if (wordsPerPage > highestWordsPerPage) {
            highestWordsPerPage = wordsPerPage;
            targetSegment = index;
          }
        }
        pagesPerSegment[targetSegment] += 1;
        extraPages -= 1;
      }

      const pageRanges = [];
      segments.forEach((segment, segmentIndex) => {
        const pages = pagesPerSegment[segmentIndex];
        for (let page = 0; page < pages; page += 1) {
          pageRanges.push({
            start: segment.start + Math.floor(segment.wordCount * page / pages),
            end: segment.start + Math.floor(segment.wordCount * (page + 1) / pages)
          });
        }
      });
      return pageRanges;
    }

    function getDocumentPageCount(wordCount = getDocumentWordCount()) {
      const maxWords = Math.max(
        20,
        Number(effectiveMaxWordsPerPage || state.maxWordsPerPage) || 300
      );
      const manualPageRanges = getManualPageRanges(parseMarkdownContent(), maxWords);
      const pagesForContent = manualPageRanges?.length || Math.max(1, Math.ceil(wordCount / maxWords));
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

    function countWordsInNode(node) {
      return node.textContent.trim().split(/\s+/).filter(Boolean).length;
    }

    function markFragmentAsNonEditable(fragment) {
      fragment.dataset.sourceEditable = 'false';
      fragment.removeAttribute('title');
      return fragment;
    }

    function sliceTableBlock(block, startWord, endWord) {
      const table = block.node;
      const header = table.tHead;
      const headerRows = header ? [...header.rows] : [];
      const bodyRows = [...table.tBodies].flatMap((body) => [...body.rows]);
      const headerWordCount = headerRows.reduce((total, row) => total + countWordsInNode(row), 0);
      let rowOffset = headerWordCount;
      const selectedRows = [];

      for (const row of bodyRows) {
        const rowStart = rowOffset;
        rowOffset += countWordsInNode(row);
        if (rowStart >= startWord && rowStart < endWord) {
          selectedRows.push(row);
        }
      }
      const includesHeader = headerRows.length > 0 && startWord < headerWordCount && endWord > 0;
      const includesFooter = Boolean(table.tFoot && endWord >= block.wordCount);
      if (selectedRows.length === 0 && !includesHeader && !includesFooter) return '';

      const fragment = markFragmentAsNonEditable(table.cloneNode(false));
      for (const child of [...table.children]) {
        if (child.tagName === 'CAPTION' || child.tagName === 'COLGROUP') {
          fragment.appendChild(child.cloneNode(true));
        }
      }
      if (headerRows.length > 0) {
        const fragmentHeader = header.cloneNode(false);
        headerRows.forEach((row) => fragmentHeader.appendChild(row.cloneNode(true)));
        fragment.appendChild(fragmentHeader);
      }

      const fragmentBody = table.tBodies[0]?.cloneNode(false) || document.createElement('tbody');
      selectedRows.forEach((row) => fragmentBody.appendChild(row.cloneNode(true)));
      fragment.appendChild(fragmentBody);

      if (endWord >= block.wordCount && table.tFoot) {
        fragment.appendChild(table.tFoot.cloneNode(true));
      }
      return fragment.outerHTML;
    }

    function sliceListBlock(block, startWord, endWord) {
      const items = [...block.node.children].filter((child) => child.tagName === 'LI');
      const selectedItems = [];
      let itemOffset = 0;
      let firstSelectedIndex = -1;

      items.forEach((item, index) => {
        const itemStart = itemOffset;
        itemOffset += countWordsInNode(item);
        if (itemStart >= startWord && itemStart < endWord) {
          selectedItems.push(item);
          if (firstSelectedIndex < 0) firstSelectedIndex = index;
        }
      });
      if (selectedItems.length === 0) return '';

      const fragment = markFragmentAsNonEditable(block.node.cloneNode(false));
      if (fragment.tagName === 'OL') {
        const start = Number(block.node.getAttribute('start')) || 1;
        fragment.setAttribute('start', String(start + firstSelectedIndex));
      }
      selectedItems.forEach((item) => fragment.appendChild(item.cloneNode(true)));
      return fragment.outerHTML;
    }

    function isHeadingBlock(block) {
      return /^H[1-6]$/.test(block.node.tagName);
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
      const manualPageRanges = getManualPageRanges(content, maxWords, pageCount);
      const pageStart = manualPageRanges?.[pageIndex]?.start ?? pageIndex * wordsPerPage;
      const pageEnd = manualPageRanges?.[pageIndex]?.end ??
        Math.min(content.wordCount, pageStart + wordsPerPage);
      const pageBlocks = [];
      let wordOffset = 0;

      for (let blockIndex = 0; blockIndex < content.blocks.length; blockIndex += 1) {
        const block = content.blocks[blockIndex];
        const blockEnd = wordOffset + block.wordCount;
        if (block.wordCount === 0) {
          if (
            !block.isPageBreak &&
            (
              (content.wordCount === 0 && pageIndex === 0) ||
              (
                pageEnd > pageStart &&
                wordOffset >= pageStart &&
                (wordOffset < pageEnd || (pageIndex === pageCount - 1 && wordOffset === pageEnd))
              )
            )
          ) {
            pageBlocks.push(block.node.outerHTML);
          }
        } else {
          let nextContentOffset = content.wordCount;
          for (let nextIndex = blockIndex + 1; nextIndex < content.blocks.length; nextIndex += 1) {
            if (content.blocks[nextIndex].wordCount > 0) {
              nextContentOffset = blockEnd;
              break;
            }
          }
          const headingMovesToNextPage = isHeadingBlock(block) &&
            wordOffset >= pageStart &&
            wordOffset < pageEnd &&
            nextContentOffset >= pageEnd &&
            nextContentOffset < content.wordCount &&
            pageIndex < pageCount - 1;
          const headingContinuesOnThisPage = isHeadingBlock(block) &&
            blockEnd <= pageStart &&
            nextContentOffset >= pageStart &&
            nextContentOffset < pageEnd;

          if (headingContinuesOnThisPage) {
            pageBlocks.push(block.node.outerHTML);
          } else if (!headingMovesToNextPage) {
            const localStart = Math.max(0, pageStart - wordOffset);
            const localEnd = Math.min(block.wordCount, pageEnd - wordOffset);
            if (localStart < localEnd) {
              if (localStart === 0 && localEnd === block.wordCount) {
                pageBlocks.push(block.node.outerHTML);
              } else if (block.node.tagName === 'TABLE') {
                pageBlocks.push(sliceTableBlock(block, localStart, localEnd));
              } else if (block.node.tagName === 'UL' || block.node.tagName === 'OL') {
                pageBlocks.push(sliceListBlock(block, localStart, localEnd));
              } else {
                pageBlocks.push(sliceMarkdownBlock(block, localStart, localEnd));
              }
            }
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
        case 'IMG': {
          const source = node.getAttribute('src') || '';
          const alt = node.getAttribute('alt') || '';
          return source ? `![${alt}](${source})` : alt;
        }
        default: return content;
      }
    }

    function serializeListMarkdown(list, depth = 0) {
      const ordered = list.tagName === 'OL';
      const startAttribute = list.getAttribute('start');
      const rawStart = Number(startAttribute);
      const start = startAttribute !== null && Number.isFinite(rawStart) ? rawStart : 1;
      const indent = '  '.repeat(depth);

      return [...list.children]
        .filter((child) => child.tagName === 'LI')
        .map((item, index) => {
          const nestedLists = [...item.children].filter((child) => ['UL', 'OL'].includes(child.tagName));
          const itemText = [...item.childNodes]
            .filter((child) => !(child.nodeType === Node.ELEMENT_NODE && ['UL', 'OL'].includes(child.tagName)))
            .map(serializeInlineMarkdown)
            .join('')
            .trim();
          const marker = ordered ? `${start + index}.` : '-';
          const lines = itemText
            ? itemText.split('\n').map((line, lineIndex) =>
              `${indent}${lineIndex === 0 ? `${marker} ` : '  '}${line}`
            )
            : [`${indent}${marker}`];
          nestedLists.forEach((nested) => {
            lines.push(serializeListMarkdown(nested, depth + 1));
          });
          return lines.join('\n');
        })
        .join('\n');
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
            return serializeListMarkdown(node);
          }
          case 'TABLE': {
            const rows = [...node.querySelectorAll('tr')].map((row) =>
              [...row.children].map((cell) =>
                serializeInlineMarkdown(cell).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim()
              )
            );
            if (rows.length === 0) return '';
            const headerCells = [...node.querySelectorAll('thead tr:first-child th, thead tr:first-child td')];
            const alignmentMarker = headerCells.map((cell) => {
              const alignment = cell.getAttribute('align') || cell.style.textAlign;
              if (alignment === 'center') return ':---:';
              if (alignment === 'right') return '---:';
              if (alignment === 'left') return ':---';
              return '---';
            });
            const lines = [rows[0], alignmentMarker.length ? alignmentMarker : rows[0].map(() => '---'), ...rows.slice(1)];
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
        updateState('content', updatedMarkdown, true, 'canvas');
      }
    }

    function findRenderedSourceBlock(blockIndex) {
      return [...document.querySelectorAll('#document-canvas .doc-body [data-source-block-index]')]
        .find((block) => Number(block.dataset.sourceBlockIndex) === blockIndex);
    }

    function updateCanvasEditMenuPosition() {
      if (!activeCanvasEdit) return;
      const menu = document.getElementById('canvas-edit-menu');
      if (!menu || menu.classList.contains('hidden')) return;

      const rect = activeCanvasEdit.block.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      menu.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - menuRect.width - 8))}px`;
      menu.style.top = `${Math.max(8, Math.min(rect.top - menuRect.height - 8, window.innerHeight - menuRect.height - 8))}px`;
    }

    function updateTableEditButtons() {
      if (!activeCanvasEdit || activeCanvasEdit.block.tagName !== 'TABLE') return;
      const table = activeCanvasEdit.block;
      const cell = activeCanvasEdit.cell;
      const row = cell?.closest('tr');
      const dataRow = row?.parentElement?.tagName === 'TBODY';
      const removeRow = document.querySelector('[data-table-action="remove-row"]');
      const removeColumn = document.querySelector('[data-table-action="remove-column"]');
      if (removeRow) removeRow.disabled = !dataRow;
      if (removeColumn) removeColumn.disabled = (table.rows[0]?.cells.length || 0) <= 1;
    }

    function showCanvasEditMenu(block) {
      const menu = document.getElementById('canvas-edit-menu');
      const tableActions = document.getElementById('table-edit-actions');
      const isTable = block.tagName === 'TABLE';
      document.getElementById('canvas-edit-label').textContent = isTable
        ? 'Mengedit tabel'
        : 'Mengedit blok';
      tableActions.classList.toggle('hidden', !isTable);
      menu.classList.remove('hidden');
      updateTableEditButtons();
      requestAnimationFrame(updateCanvasEditMenuPosition);
    }

    function beginCanvasEdit(block, cell = null) {
      if (!block || !block.isConnected || block.isContentEditable) return;
      activeCanvasEdit = {
        block,
        cell
      };
      block.dataset.editDirty = 'false';
      block.contentEditable = 'true';
      block.classList.add('is-inline-editing');
      showCanvasEditMenu(block);
      block.focus();
    }

    function hideCanvasEditMenu() {
      const menu = document.getElementById('canvas-edit-menu');
      menu.classList.add('hidden');
      menu.style.left = '';
      menu.style.top = '';
      document.getElementById('table-edit-actions').classList.add('hidden');
    }

    function finishCanvasEdit(shouldCommit) {
      if (!activeCanvasEdit) return;
      const { block } = activeCanvasEdit;
      activeCanvasEdit = null;
      block.contentEditable = 'false';
      block.classList.remove('is-inline-editing');
      hideCanvasEditMenu();
      if (shouldCommit) {
        commitCanvasBlockEdit(block);
      } else {
        renderDocument();
      }
    }

    function saveCanvasEdit() {
      finishCanvasEdit(true);
    }

    function cancelCanvasEdit() {
      finishCanvasEdit(false);
    }

    function markCanvasEditDirty() {
      if (!activeCanvasEdit) return;
      activeCanvasEdit.block.dataset.editDirty = 'true';
      updateTableEditButtons();
    }

    function applyTableEdit(action) {
      if (!activeCanvasEdit || activeCanvasEdit.block.tagName !== 'TABLE') return;
      const table = activeCanvasEdit.block;
      const cell = activeCanvasEdit.cell;
      const row = cell?.closest('tr');

      if (action === 'add-row') {
        const body = table.tBodies[0] || table.appendChild(document.createElement('tbody'));
        const newRow = body.insertRow(
          row?.parentElement === body ? row.sectionRowIndex + 1 : -1
        );
        const columnCount = table.rows[0]?.cells.length || 1;
        for (let index = 0; index < columnCount; index += 1) newRow.insertCell();
        activeCanvasEdit.cell = newRow.cells[0];
      } else if (action === 'remove-row' && row?.parentElement?.tagName === 'TBODY') {
        const body = row.parentElement;
        const cellIndex = cell.cellIndex;
        const nextRow = row.nextElementSibling || row.previousElementSibling;
        row.remove();
        activeCanvasEdit.cell = nextRow?.cells[Math.min(cellIndex, nextRow.cells.length - 1)] || null;
      } else if (action === 'add-column') {
        const insertIndex = cell ? cell.cellIndex + 1 : (table.rows[0]?.cells.length || 0);
        for (const tableRow of table.rows) {
          const newCell = document.createElement(tableRow.parentElement.tagName === 'THEAD' ? 'th' : 'td');
          tableRow.insertBefore(newCell, tableRow.cells[insertIndex] || null);
        }
        activeCanvasEdit.cell = table.rows[0]?.cells[insertIndex] || null;
      } else if (action === 'remove-column' && (table.rows[0]?.cells.length || 0) > 1) {
        const removeIndex = cell ? cell.cellIndex : table.rows[0].cells.length - 1;
        for (const tableRow of table.rows) tableRow.cells[removeIndex]?.remove();
        activeCanvasEdit.cell = table.rows[0]?.cells[Math.min(removeIndex, table.rows[0].cells.length - 1)] || null;
      }

      markCanvasEditDirty();
      updateCanvasEditMenuPosition();
    }

    function openMarkdownSource(blockIndex) {
      const sourceBlock = markdownContentCache.blocks[blockIndex];
      const sourceRange = sourceBlock?.sourceRange;
      switchMobileTab('editor');
      requestAnimationFrame(() => {
        const editor = document.getElementById('markdown-editor');
        editor.focus();
        if (sourceRange) editor.setSelectionRange(sourceRange.start, sourceRange.end);
      });
      showToast(sourceRange
        ? 'Bagian ini terpotong antarhalaman; edit dari naskah Markdown.'
        : 'Blok tidak dapat dipetakan otomatis; cari dan edit dari naskah Markdown.');
    }

    function setupTextMovement() {
      const canvas = document.getElementById('document-canvas');
      const menu = document.getElementById('text-move-menu');
      const editMenu = document.getElementById('canvas-edit-menu');
      if (!canvas || !menu || !editMenu) return;

      menu.addEventListener('mousedown', (event) => event.stopPropagation());
      editMenu.addEventListener('mousedown', (event) => event.preventDefault());
      editMenu.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.dataset.editAction === 'save') saveCanvasEdit();
        else if (button.dataset.editAction === 'cancel') cancelCanvasEdit();
        else if (button.dataset.tableAction) applyTableEdit(button.dataset.tableAction);
      });
      document.addEventListener('keydown', (event) => {
        if (
          event.target.id !== 'markdown-editor' ||
          !(event.ctrlKey || event.metaKey) ||
          event.altKey
        ) return;

        const key = event.key.toLowerCase();
        if (key === 'enter' && !event.shiftKey) {
          event.preventDefault();
          insertPageBreakAtCursor();
        } else if (key === 'z') {
          event.preventDefault();
          if (event.shiftKey) redoContentChange();
          else undoContentChange();
        } else if (key === 'y') {
          event.preventDefault();
          redoContentChange();
        }
      });
      const viewport = document.getElementById('preview-viewport');
      viewport?.addEventListener('scroll', updateCanvasEditMenuPosition);
      window.addEventListener('resize', updateCanvasEditMenuPosition);

      canvas.addEventListener('pointerdown', (event) => {
        const targetBlock = event.target.closest('.doc-body [data-source-block-index]');
        if (
          !targetBlock ||
          !activeCanvasEdit ||
          Number(targetBlock.dataset.sourceBlockIndex) === Number(activeCanvasEdit.block.dataset.sourceBlockIndex)
        ) return;

        const targetIndex = Number(targetBlock.dataset.sourceBlockIndex);
        const targetCell = event.target.closest('td, th');
        const rowIndex = targetCell?.closest('tr')?.rowIndex ?? -1;
        const cellIndex = targetCell?.cellIndex ?? -1;
        event.preventDefault();
        saveCanvasEdit();
        requestAnimationFrame(() => {
          const refreshedBlock = findRenderedSourceBlock(targetIndex);
          if (!refreshedBlock || refreshedBlock.dataset.sourceEditable !== 'true') {
            openMarkdownSource(targetIndex);
            return;
          }
          const refreshedCell = rowIndex >= 0
            ? refreshedBlock.rows?.[rowIndex]?.cells[cellIndex] || null
            : null;
          beginCanvasEdit(refreshedBlock, refreshedCell);
        });
      });

      canvas.addEventListener('click', (event) => {
        if (event.target.closest('.grid-drag-handle')) return;
        const block = event.target.closest('.doc-body [data-source-block-index]');
        if (!block) return;
        if (block.dataset.sourceEditable !== 'true') {
          openMarkdownSource(Number(block.dataset.sourceBlockIndex));
          return;
        }
        if (activeCanvasEdit?.block === block) {
          activeCanvasEdit.cell = event.target.closest('td, th') || activeCanvasEdit.cell;
          updateTableEditButtons();
          return;
        }
        beginCanvasEdit(block, event.target.closest('td, th'));
      });
      canvas.addEventListener('input', (event) => {
        const block = event.target.closest('.doc-body [contenteditable="true"]');
        if (block && block === activeCanvasEdit?.block) {
          markCanvasEditDirty();
        }
      });
      canvas.addEventListener('focusout', (event) => {
        const block = event.target.closest('.doc-body [contenteditable="true"]');
        if (!block) return;
        if (editMenu.contains(event.relatedTarget)) return;
        saveCanvasEdit();
      });
      canvas.addEventListener('keydown', (event) => {
        const block = event.target.closest('.doc-body [contenteditable="true"]');
        if (!block) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          cancelCanvasEdit();
        } else if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
          event.preventDefault();
          saveCanvasEdit();
        }
      });
      document.addEventListener('selectionchange', () => {
        if (activeCanvasEdit) {
          menu.classList.add('hidden');
          return;
        }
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
     * 12. EKSPOR KE PNG, JPG, DAN PDF
     */
    function openExportDialog(format) {
      if (!['png', 'jpg', 'pdf', 'print'].includes(format)) {
        showToast('Format ekspor tidak didukung.', 'error');
        return;
      }

      const dialog = document.getElementById('export-dialog');
      if (typeof dialog.showModal !== 'function') {
        showToast('Dialog ekspor tidak didukung oleh browser ini.', 'error');
        return;
      }

      const pageCount = getDocumentPageCount();
      const isPrint = format === 'print';
      const pdfTextLayerNote = document.getElementById('pdf-text-layer-note');
      pendingExportFormat = format;
      document.getElementById('export-dialog-title').textContent = isPrint ? 'Cetak / PDF teks' : `Unduh ${format.toUpperCase()}`;
      document.getElementById('export-dialog-description').textContent = isPrint
        ? `Semua ${pageCount} halaman akan disiapkan untuk dicetak.`
        : `Dokumen ini berisi ${pageCount} halaman. Pilih halaman yang ingin disertakan.`;
      document.getElementById('export-all-count').textContent = `${pageCount} halaman`;
      document.getElementById('export-page-selection').innerHTML = isPrint ? '' : Array.from({ length: pageCount }, (_, index) => `
        <label class="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-stone-700 hover:bg-white">
          <input type="checkbox" value="${index}" ${index === state.currentSlide ? 'checked' : ''} class="accent-stone-900" />
          <span>Halaman ${index + 1}</span>
        </label>
      `).join('');
      document.querySelector('input[name="export-range"][value="all"]').checked = true;
      document.getElementById('export-quality-controls').classList.toggle('hidden', isPrint);
      document.getElementById('export-range-controls').classList.toggle('hidden', isPrint);
      pdfTextLayerNote.classList.toggle('hidden', format !== 'pdf');
      document.getElementById('export-confirm-button').textContent = isPrint ? 'Lanjut cetak' : 'Unduh';
      toggleExportPageSelection();
      dialog.showModal();
    }

    function ensurePageNumberMargin() {
      const margin = document.getElementById('export-margin');
      if (
        document.getElementById('export-page-numbers').checked &&
        Number(margin.value) < PAGE_NUMBER_MIN_MARGIN_MM
      ) {
        margin.value = String(PAGE_NUMBER_MIN_MARGIN_MM);
      }
    }

    function readOutputOptions() {
      ensurePageNumberMargin();
      const marginMm = Number(document.getElementById('export-margin').value);
      const showPageNumbers = document.getElementById('export-page-numbers').checked;
      if (!EXPORT_MARGINS_MM.has(marginMm)) {
        showToast('Pilih margin keluaran yang valid.', 'error');
        return null;
      }
      if (showPageNumbers && marginMm < PAGE_NUMBER_MIN_MARGIN_MM) {
        showToast('Nomor halaman memerlukan margin minimal 10 mm.', 'error');
        return null;
      }
      return { marginMm, showPageNumbers };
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

      const outputOptions = readOutputOptions();
      if (!outputOptions) return;

      if (format === 'print') {
        closeExportDialog();
        printAllPages(outputOptions);
        return;
      }

      const selectPages = document.querySelector('input[name="export-range"]:checked')?.value === 'selected';
      const pages = selectPages
        ? [...document.querySelectorAll('#export-page-selection input:checked')]
          .map((input) => Number(input.value))
        : null;
      if (selectPages && pages.length === 0) {
        showToast('Pilih minimal satu halaman untuk diunduh.', 'error');
        return;
      }

      const exportScale = Number(document.getElementById('export-scale').value);
      if (![1, 2, 3].includes(exportScale)) {
        showToast('Pilih kualitas ekspor yang valid.', 'error');
        return;
      }

      closeExportDialog();
      exportDocument(format, pages, exportScale, outputOptions);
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

    function waitForDocumentRender() {
      return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }

    async function stabilizeDocumentPagination() {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      state.currentSlide = 0;
      renderDocument();
      await waitForDocumentRender();
      let testedWordLimit = effectiveMaxWordsPerPage;
      let pageIndex = 1;
      while (pageIndex < getDocumentPageCount()) {
        state.currentSlide = pageIndex;
        renderDocument();
        await waitForDocumentRender();
        if (effectiveMaxWordsPerPage < testedWordLimit) {
          testedWordLimit = effectiveMaxWordsPerPage;
          pageIndex = 0;
        } else {
          pageIndex += 1;
        }
      }
      return getDocumentPageCount();
    }

    function createOutputPage(clone, pageIndex, totalPages, outputOptions, pageWidthPx, pageHeightPx) {
      const marginPx = outputOptions.marginMm * (96 / 25.4);
      const innerWidthPx = pageWidthPx - marginPx * 2;
      const innerHeightPx = pageHeightPx - marginPx * 2;
      if (innerWidthPx <= 0 || innerHeightPx <= 0) {
        throw new Error('Margin terlalu besar untuk ukuran halaman ini.');
      }

      const scale = Math.min(innerWidthPx / pageWidthPx, innerHeightPx / pageHeightPx);
      const contentWidthPx = pageWidthPx * scale;
      const contentHeightPx = pageHeightPx * scale;
      const frame = document.createElement('div');
      frame.className = 'output-page-frame';
      frame.style.width = `${pageWidthPx}px`;
      frame.style.height = `${pageHeightPx}px`;
      frame.style.backgroundColor = '#ffffff';

      clone.classList.add('output-page-content');
      clone.style.position = 'absolute';
      clone.style.left = `${(pageWidthPx - contentWidthPx) / 2}px`;
      clone.style.top = `${(pageHeightPx - contentHeightPx) / 2}px`;
      clone.style.width = `${pageWidthPx}px`;
      clone.style.height = `${pageHeightPx}px`;
      clone.style.margin = '0';
      clone.style.transform = `scale(${scale})`;
      clone.style.transformOrigin = 'top left';
      frame.appendChild(clone);

      if (outputOptions.showPageNumbers) {
        const pageNumber = document.createElement('div');
        pageNumber.className = 'output-page-number';
        pageNumber.textContent = `Halaman ${pageIndex + 1} dari ${totalPages}`;
        pageNumber.style.bottom = `${Math.max(4, marginPx * 0.35)}px`;
        frame.appendChild(pageNumber);
      }
      return frame;
    }

    function getOutputText(element) {
      return (element.innerText || element.textContent || '')
        .replace(/\u00a0/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function getSearchablePdfText(element) {
      return getOutputText(element)
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[’‘]/g, "'")
        .replace(/[“”]/g, '"')
        .replace(/[—–−]/g, '-')
        .replace(/…/g, '...')
        .replace(/[•·]/g, '-')
        .replace(/ß/g, 'ss')
        .replace(/[^\x20-\x7e]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function addSearchablePdfText(pdf, text, pageWidthMm) {
      if (!text) return;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(1);
      pdf.text(text, 1, 1.5, {
        maxWidth: Math.max(1, pageWidthMm - 2),
        lineHeightFactor: 1,
        renderingMode: 'invisible'
      });
    }

    function cleanupPrintDocument() {
      if (printOriginalSlide === null) return;

      window.removeEventListener('afterprint', cleanupPrintDocument);
      const originalSlide = printOriginalSlide;
      printOriginalSlide = null;
      document.getElementById('print-staging').replaceChildren();
      document.getElementById('print-page-style').textContent = '';
      state.currentSlide = originalSlide;
      syncControlsFromState();
      renderDocument();
      setExportLoading(false);
    }

    async function printAllPages(outputOptions = { marginMm: 0, showPageNumbers: false }) {
      if (printOriginalSlide !== null) return;
      if (activeCanvasEdit) finishCanvasEdit(true);

      const staging = document.getElementById('print-staging');
      const pageStyle = document.getElementById('print-page-style');
      const originalCanvas = document.getElementById('document-canvas');
      if (!staging || !pageStyle || !originalCanvas || typeof window.print !== 'function') {
        showToast('Fitur cetak tidak tersedia di browser ini.', 'error');
        return;
      }

      printOriginalSlide = state.currentSlide;
      setExportLoading(true, 'Memeriksa tata letak dan menyiapkan halaman untuk cetak...');
      try {
        const totalPages = await stabilizeDocumentPagination();
        const pageSize = PAGE_SIZES[state.pageRatio] || PAGE_SIZES.a4;
        let pageHeightPx = pageSize.height || 0;

        for (let page = 0; page < totalPages; page += 1) {
          state.currentSlide = page;
          renderDocument();
          await waitForDocumentRender();

          const clone = originalCanvas.cloneNode(true);
          clone.id = `print-page-${page + 1}`;
          clone.style.transform = 'none';
          clone.style.boxShadow = 'none';
          clone.style.margin = '0';
          const currentPageHeightPx = pageSize.height || originalCanvas.offsetHeight;
          const frame = createOutputPage(
            clone,
            page,
            totalPages,
            outputOptions,
            pageSize.width,
            currentPageHeightPx
          );
          frame.classList.add('print-page');
          staging.appendChild(frame);
          pageHeightPx = Math.max(pageHeightPx, currentPageHeightPx);
        }

        if (!pageSize.height) {
          staging.querySelectorAll('.print-page').forEach((page) => {
            page.style.height = `${pageHeightPx}px`;
          });
        }

        const pxToMm = 25.4 / 96;
        pageStyle.textContent = `@page { size: ${pageSize.width * pxToMm}mm ${pageHeightPx * pxToMm}mm; margin: 0; }`;
        state.currentSlide = printOriginalSlide;
        syncControlsFromState();
        renderDocument();
        await waitForDocumentRender();
        setExportLoading(false);
        window.addEventListener('afterprint', cleanupPrintDocument, { once: true });
        window.print();
      } catch (error) {
        console.error('Kesalahan menyiapkan cetak:', error);
        cleanupPrintDocument();
        showToast(`Gagal menyiapkan cetak: ${error.message || 'Terjadi kesalahan'}`, 'error');
      }
    }

    async function exportDocument(
      format,
      requestedPages = null,
      exportScale = 2,
      outputOptions = { marginMm: 0, showPageNumbers: false }
    ) {
      if (typeof html2canvas === 'undefined') {
        showToast('Library html2canvas belum siap. Periksa koneksi internet Anda.', 'error');
        return;
      }

      if (!['png', 'jpg', 'pdf'].includes(format)) {
        showToast('Format ekspor tidak didukung.', 'error');
        return;
      }

      if (![1, 2, 3].includes(exportScale)) {
        showToast('Pilih kualitas ekspor yang valid.', 'error');
        return;
      }

      const formatLabel = format.toUpperCase();
      const originalSlide = state.currentSlide;
      const staging = document.getElementById('export-staging');
      const originalCanvas = document.getElementById('document-canvas');
      const fileBase = `${sanitizeFilename(state.headline)}-${state.theme}`;
      const isRaster = format === 'png' || format === 'jpg';
      const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
      let totalPages = 0;
      let pages = [];
      let multipleImages = false;
      let zip = null;
      let singleImageBlob = null;
      let pdf = null;
      const jpegQuality = { 1: 0.88, 2: 0.95, 3: 0.98 }[exportScale];
      const pdfImageQuality = { 1: 0.9, 2: 0.96, 3: 0.98 }[exportScale];

      setExportLoading(true, `Memeriksa tata letak sebelum ekspor ${formatLabel}...`);
      try {
        totalPages = await stabilizeDocumentPagination();
        state.currentSlide = originalSlide;
        renderDocument();
        pages = requestedPages === null
          ? Array.from({ length: totalPages }, (_, index) => index)
          : [...new Set(requestedPages)].filter((page) =>
            Number.isInteger(page) && page >= 0 && page < totalPages
          ).sort((a, b) => a - b);
        if (pages.length === 0) {
          showToast('Tidak ada halaman valid yang dipilih untuk diekspor.', 'error');
          return;
        }

        multipleImages = isRaster && pages.length > 1;
        setExportLoading(true, `Menyiapkan ${pages.length} halaman ${formatLabel} kualitas ${exportScale}x...`);
        if (multipleImages) {
          if (!window.JSZip) throw new Error('Library ZIP belum tersedia untuk mengunduh beberapa halaman.');
          zip = new window.JSZip();
        }

        for (const page of pages) {
          state.currentSlide = page;
          renderDocument();
          await waitForDocumentRender();

          staging.innerHTML = '';
          const clone = originalCanvas.cloneNode(true);
          clone.id = 'document-canvas-export';
          clone.style.transform = 'none';
          clone.style.boxShadow = 'none';
          clone.style.margin = '0';
          const pageWidthPx = originalCanvas.offsetWidth;
          const pageHeightPx = originalCanvas.offsetHeight;
          const frame = createOutputPage(
            clone,
            page,
            totalPages,
            outputOptions,
            pageWidthPx,
            pageHeightPx
          );
          staging.appendChild(frame);
          await new Promise((resolve) => setTimeout(resolve, 80));

          const renderedCanvas = await html2canvas(frame, {
            scale: exportScale,
            useCORS: true,
            backgroundColor: null,
            logging: false,
            width: pageWidthPx,
            height: pageHeightPx
          });

          if (isRaster) {
            const blob = await canvasToBlob(renderedCanvas, mimeType, format === 'jpg' ? jpegQuality : undefined);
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
            const pxToMm = 25.4 / 96;
            const pdfWidthMm = pageWidthPx * pxToMm;
            const pdfHeightMm = pageHeightPx * pxToMm;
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
              renderedCanvas.toDataURL('image/jpeg', pdfImageQuality),
              'JPEG',
              0,
              0,
              pdfWidthMm,
              pdfHeightMm,
              undefined,
              'FAST'
            );
            addSearchablePdfText(pdf, getSearchablePdfText(frame), pdfWidthMm);
          }
          staging.innerHTML = '';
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
