/**
 * ============================================================================
 * DATA UNDANGAN DIGITAL — FREPTI & CHRISSYE (TEMA VINTAGE 06)
 * ============================================================================
 * - Tambah ?to=Nama+Tamu pada URL untuk menampilkan nama tamu otomatis.
 * - Ganti foto di folder assets/photos/ lalu perbarui path di bawah bila perlu.
 * - Isi data bank & alamat kirim hadiah pada bagian `gift` saat klien sudah siap.
 * ============================================================================
 */
window.undanganFreptiChrissye = {
  coupleShort: "Frepti & Chrissye",
  firstShort: "Frepti",
  secondShort: "Chrissye",
  dateDisplayDot: "30. 01. 2027",
  dateDisplayFull: "Sabtu, 30 Januari 2027",

  // ISO timestamp untuk Hitung Mundur & Simpan ke Kalender (WIB / UTC+07:00)
  weddingStartISO: "2027-01-30T09:00:00+07:00",
  weddingEndISO: "2027-01-30T14:00:00+07:00",
  calendarTitle: "Pernikahan Frepti & Chrissye",
  calendarLocation: "Halaman Baru Cipayung",
  calendarDetails:
    "Pemberkatan (09.00 - 11.00 WIB) & Resepsi (12.00 - 14.00 WIB) pernikahan Frepti Nurul Setya Putri & Chrissye Trisaputro di Halaman Baru Cipayung.",

  quote: {
    text: "“Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.”",
    source: "(Matius 19 : 6)",
  },

  countdownText:
    "Dengan penuh rasa syukur atas kasih dan penyertaan Tuhan di waktu terbaik, kini kami menantikan hari istimewa kami.",

  bride: {
    nick: "Frepti",
    fullName: "Frepti Nurul Setya Putri",
    parentsLine1: "Putri Pertama dari Bapak Nipan Supratno",
    parentsLine2: "dan (Almh. Ratna Hastuti)",
    photo: "assets/photos/frepti-placeholder.webp",
    instagram: "",
  },

  groom: {
    nick: "Chrissye",
    fullName: "Chrissye Trisaputro",
    parentsLine1: "Putra Ketiga dari (Alm. PNT. Eddy Sudarsono",
    parentsLine2: "dan Ibu Sri Redjeki)",
    photo: "assets/photos/chrissye-placeholder.webp",
    instagram: "",
  },

  events: [
    {
      title: "Pemberkatan",
      date: "Sabtu, 30 Januari 2027",
      time: "Pukul : 09.00 – 11.00 WIB",
      venueTitle: "Halaman Baru Cipayung",
      venueNote: "",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Halaman+Baru+Cipayung",
    },
    {
      title: "Resepsi",
      date: "Sabtu, 30 Januari 2027",
      time: "Pukul : 12.00 – 14.00 WIB",
      venueTitle: "Halaman Baru Cipayung",
      venueNote: "",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Halaman+Baru+Cipayung",
    },
  ],

  loveStory: {
    enabled: true,
    photo: "assets/photos/couple-3.webp",
    chapters: [
      {
        title: "Awal Cerita",
        body: "Berawal dari pertemuan sederhana, kami saling mengenal dan mulai berbagi banyak cerita. Tanpa disadari, kebersamaan itu tumbuh menjadi rasa nyaman yang semakin kuat dari hari ke hari.",
      },
      {
        title: "Pertunangan",
        body: "Dengan niat yang tulus, doa, dan restu kedua keluarga besar, kami memutuskan melangkah ke tahap yang lebih serius menuju hari pemberkatan.",
      },
      {
        title: "Pernikahan",
        body: "Kini kami sampai pada hari yang kami nantikan, saat dua hati dipersatukan di hadapan Tuhan dalam ikatan suci pernikahan. Semoga langkah ini menjadi awal kehidupan baru yang penuh kasih dan sukacita.",
      },
    ],
  },

  photos: {
    cover: "assets/photos/couple-4.webp",
    quote: "assets/photos/couple-2.webp",
    countdown: "assets/photos/couple-4.webp",
    closing: "assets/photos/couple-2.webp",
    gallery: [
      { src: "assets/photos/couple-1.webp", alt: "Potret Contoh 1 — Siap Diganti Foto Mempelai" },
      { src: "assets/photos/couple-2.webp", alt: "Potret Contoh 2 — Siap Diganti Foto Mempelai" },
      { src: "assets/photos/couple-3.webp", alt: "Potret Contoh 3 — Siap Diganti Foto Mempelai" },
      { src: "assets/photos/couple-4.webp", alt: "Potret Contoh 4 — Siap Diganti Foto Mempelai" },
    ],
  },

  gift: {
    enabled: true,
    intro:
      "Doa restu Anda merupakan karunia yang sangat berarti bagi kami, dan jika memberi adalah ungkapan tanda kasih, Anda dapat memberi kado secara cashless.",
    accounts: [
      {
        bank: "BCA",
        number: "0000 0000 00",
        holder: "Contoh — Nama Penerima Mempelai",
        isPlaceholder: true,
      },
    ],
    shipping: {
      enabled: true,
      receiver: "Frepti & Chrissye (Contoh)",
      phone: "08xx-xxxx-xxxx",
      address: "Alamat pengiriman hadiah (siap diisi data klien)",
      isPlaceholder: true,
    },
  },

  audio: {
    src: "assets/audio/in-my-imagination.mp3",
    title: "In My Imagination",
  },

  closingText:
    "Merupakan suatu kehormatan dan kebahagiaan bagi kami, apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.",

  seedWishes: [
    {
      name: "Keluarga Besar",
      status: "Hadir",
      message:
        "Selamat menempuh hidup baru untuk Frepti & Chrissye. Tuhan senantiasa memberkati rumah tangga kalian dengan kasih dan damai sejahtera.",
      time: "Contoh ucapan",
    },
  ],
};
