/*
  DATA SITUS TRG AQUATIC BIOACTIVE AND BIOPRODUCT RESEARCH GROUP
  Ubah isi situs dari berkas ini. Halaman index.html membaca semua data di bawah.

  Cara menambah:
  - Proyek baru   : salin satu blok di "proyek", ganti id, status (Berjalan, Selesai, Direncanakan), tahun, judul, dan isinya.
  - Anggota baru  : salin satu blok di "anggota". grup: u = peneliti Unhas, m = mahasiswa, n = mitra nasional, p = mitra internasional.
                    Foto: simpan di folder img/ lalu isi foto: 'img/nama-file.jpg'.
  - Rekam jejak   : tambahkan satu baris di "rekam" dengan th (tahun), jenis, judul, oleh (id anggota), tempat, fokus (id fokus).
  - Kabar         : tambahkan satu blok di "kabar" dengan tgl (YYYY-MM-DD), label, judul, isi.
  Teks boleh memakai <i class="sp">...</i> untuk nama ilmiah.
*/
window.TRG = {
  fokus: [
    {
      "id": "gen",
      "ikon": "i-dna",
      "judul": "Genomik dan bioteknologi rumput laut",
      "ringkas": "Membaca gen, transkrip, dan microRNA rumput laut tropis untuk memahami asal mutu produk dan menemukan biomarker molekuler.",
      "kata": [
        "Transkriptomik",
        "microRNA",
        "Karakterisasi molekuler",
        "Biomarker"
      ],
      "anggota": [
        "asmi",
        "irmawati",
        "haerul",
        "sulfahri",
        "eamens"
      ]
    },
    {
      "id": "bio",
      "ikon": "i-flask",
      "judul": "Senyawa bioaktif perairan",
      "ringkas": "Menggali senyawa dari alga, spons, dan mikroba simbionnya sebagai kandidat antivirus, antibakteri, dan bahan farmasi.",
      "kata": [
        "Antivirus",
        "Antibakteri",
        "Simbion spons",
        "Skrining in silico"
      ],
      "anggota": [
        "asmi",
        "gemini",
        "bunga",
        "sulfahri",
        "anshar"
      ]
    },
    {
      "id": "prod",
      "ikon": "i-gel",
      "judul": "Bioproduk dan biomaterial",
      "ringkas": "Mengubah biomassa perairan menjadi karaginan bermutu, biosugar, pangan fungsional, kemasan, dan material bernilai tambah.",
      "kata": [
        "Karaginan",
        "Biosugar",
        "Pascapanen",
        "Material"
      ],
      "anggota": [
        "gemini",
        "dirpan",
        "asmi",
        "anshar",
        "zulkharnaim"
      ]
    },
    {
      "id": "eko",
      "ikon": "i-wave",
      "judul": "Ekologi dan budidaya pesisir",
      "ringkas": "Menjaga sumber bahan baku tetap sehat: dinamika nutrien, serapan karbon, kualitas perairan, dan kesehatan ekosistem budidaya.",
      "kata": [
        "Dinamika nutrien",
        "Karbon biru",
        "Kualitas air",
        "Ekosistem pesisir"
      ],
      "anggota": [
        "jompa",
        "jfalam",
        "surya",
        "haerul",
        "paul"
      ]
    },
    {
      "id": "sos",
      "ikon": "i-users",
      "judul": "Sosial ekonomi dan hilirisasi",
      "ringkas": "Membaca rantai nilai, kemitraan industri, dan dampak program bagi pembudidaya agar riset sampai ke pasar dan masyarakat.",
      "kata": [
        "Rantai nilai",
        "Kemitraan",
        "Dampak program",
        "Komersialisasi"
      ],
      "anggota": [
        "alpiani",
        "jfalam",
        "jompa"
      ]
    }
  ],

  proyek: [
    {
      "id": "p2026",
      "status": "Berjalan",
      "tahun": "2026",
      "periode": "Maret – November 2026",
      "judul": "Kajian Transkriptomik terhadap Kualitas Karaginan selama Siklus Budidaya <i class=\"sp\">Kappaphycus</i> sp. di Perairan Kabupaten Takalar",
      "skema": "Hibah Thematic Research Group Unhas 2026",
      "ketua": "asmi",
      "lokasi": "Kabupaten Takalar dan pesisir Sulawesi Selatan",
      "dana": "Rp60.000.000",
      "fokus": [
        "gen",
        "prod",
        "eko"
      ],
      "ringkas": "Enam titik cuplik sepanjang satu siklus budidaya, tiga lokasi, tiga line, dan dua lapis data molekuler (RNA-Seq dan small RNA-seq) untuk menemukan kapan dan lewat gen yang mana karaginan bermutu tinggi terbentuk.",
      "luaran": [
        "Artikel jurnal internasional terindeks Scopus minimal Q2",
        "Hak cipta peta profil transkriptomik dinamis <i class=\"sp\">Kappaphycus</i>",
        "Database awal transkriptom <i class=\"sp\">Kappaphycus</i> Sulawesi Selatan"
      ],
      "detail": "#p2026"
    },
    {
      "id": "tahap2",
      "status": "Direncanakan",
      "tahun": "2027–2028",
      "periode": "Tahap 2 peta jalan",
      "judul": "Validasi molekuler dan pengembangan molecular marker kualitas karaginan",
      "skema": "Lanjutan peta jalan riset",
      "lokasi": "Sulawesi Selatan",
      "fokus": [
        "gen",
        "eko"
      ],
      "ringkas": "Validasi kandidat gen dengan qPCR, pengembangan molecular marker mutu karaginan, dan model <em>molecular-based cultivation management</em> yang menghubungkan ekspresi gen dengan lingkungan budidaya.",
      "luaran": [
        "Biomarker untuk memprediksi kualitas karaginan",
        "Penentuan fase panen optimum yang lebih presisi",
        "Database <em>molecular profiling</em> rumput laut tropis"
      ]
    },
    {
      "id": "tahap3",
      "status": "Direncanakan",
      "tahun": "2029–2030",
      "periode": "Tahap 3 peta jalan",
      "judul": "Molecular breeding dan precision seaweed aquaculture",
      "skema": "Lanjutan peta jalan riset",
      "lokasi": "Sulawesi Selatan",
      "fokus": [
        "gen",
        "eko",
        "prod",
        "sos"
      ],
      "ringkas": "Seleksi strain unggul berbasis penanda molekuler, optimasi waktu panen dengan biomarker, dan integrasi data molekuler dengan data lingkungan budidaya.",
      "luaran": [
        "Strain unggul berbasis <em>molecular selection</em>",
        "Sistem budidaya berbasis <em>molecular profiling</em>",
        "Hilirisasi inovasi molecular marine biotechnology"
      ]
    }
  ],

  anggota: [
    {
      "id": "asmi",
      "nama": "Asmi Citra Malina, S.Pi., M.Agr., Ph.D.",
      "inisial": "AC",
      "grup": "u",
      "peran": "Ketua TRG",
      "bidang": "Biologi molekuler dan bioteknologi kelautan",
      "unit": "Prodi Budidaya Perairan, FIKP Unhas · Lektor Kepala",
      "fakultas": "FIKP",
      "foto": "img/asmi-citra-malina.jpg",
      "proyek": {
        "p2026": {
          "tugas": [
            "Manajemen dan koordinasi",
            "Analisis bioinformatika lanjutan",
            "Validasi",
            "Hilirisasi, publikasi, dan pelaporan"
          ],
          "jam": 15
        }
      },
      "pendidikan": [
        "S1 Ilmu Perikanan, Universitas Hasanuddin (1996)",
        "S2 Biologi dan Bioteknologi Umum, Miyazaki University, Jepang (2002)",
        "S3 Budidaya Perairan, Kagoshima University, Jepang (2005)"
      ],
      "sorotan": [
        "Produksi biosugar dari <i class=\"sp\">Kappaphycus alvarezii</i> melalui hidrolisis asam (2021) dan dengan fungi <i class=\"sp\">Trichoderma harzianum</i> (2020)",
        "Identifikasi potensi bakteri simbion pendegradasi karaginan pada alga merah <i class=\"sp\">K. alvarezii</i> (2021)",
        "Komponen alga hijau <i class=\"sp\">Caulerpa racemosa</i> sebagai kandidat antivirus SARS-CoV-2 (2023)",
        "Anggota kajian kemitraan Indonesia–Australia untuk peluang pertumbuhan industri rumput laut Indonesia (2023)",
        "Tiga hak cipta nasional 2023, termasuk Masker Rumput Laut dan kajian senyawa bioaktif rumput laut terhadap protein VP26 virus WSSV"
      ]
    },
    {
      "id": "jompa",
      "nama": "Prof. Dr. Ir. Jamaluddin Jompa, M.Sc.",
      "inisial": "JJ",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Ekologi laut dan biologi kelautan",
      "unit": "FIKP Unhas · Guru Besar",
      "fakultas": "FIKP",
      "proyek": {
        "p2026": {
          "tugas": [
            "Identifikasi taksonomi",
            "Karakterisasi ekologis",
            "Justifikasi ilmiah",
            "Supervisi senior"
          ],
          "jam": 10
        }
      },
      "pendidikan": [
        "S1 Budidaya Laut, Universitas Hasanuddin",
        "S2 Marine Ecology and Management, McMaster University (1996)",
        "S3 Marine Biology, James Cook University (2003)"
      ],
      "sorotan": [
        "30 artikel jurnal dalam lima tahun terakhir, antara lain di PNAS, BioScience, Scientific Reports, Restoration Ecology, dan Biodiversity and Conservation",
        "Sarwono Memorial Lecture, BRIN (2023)",
        "Encouragement award, Hitachi Global Foundation Asia Innovation Award (2021)",
        "Pew Fellowship Award (2019) dan Outstanding Alumni JCU Chancellor Award (2018)",
        "Riset 4D Reef Consortium (Marie Skłodowska-Curie) dan konektivitas genetik terumbu karang Coral Triangle dengan e-DNA"
      ]
    },
    {
      "id": "irmawati",
      "nama": "Dr. Irmawati, S.Pi., M.Si.",
      "inisial": "IR",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Genetika ikan dan bioteknologi",
      "unit": "FIKP Unhas · Lektor Kepala · Kapuslitbang Bioteknologi LPPM Unhas",
      "fakultas": "FIKP",
      "proyek": {
        "p2026": {
          "tugas": [
            "Pengolahan data transkriptomik",
            "Analisis DGE temporal",
            "Komputasi bioinformatika",
            "Identifikasi gen kunci"
          ],
          "jam": 10
        }
      },
      "pendidikan": [
        "S1 Biologi Perikanan, Institut Pertanian Bogor (1994)",
        "S2 Genetika Ikan, Institut Pertanian Bogor (2003)",
        "S3 Genetika Ikan, Institut Pertanian Bogor (2013)"
      ],
      "sorotan": [
        "Silver Winner Anugerah DIKTISAINTEK 2024, Prioritas Nasional Bidang Ekonomi Biru",
        "Pelatihan RNA-Seq dan Microarray untuk analisis big data, INBIO (2025)",
        "Presentasi RAPD primer screening dan analisis filogenetik strain karagenofit yang dibudidayakan di Sulawesi Selatan (2024)",
        "Ketua riset karakteristik molekuler spesies Eucheumatoid di Teluk Bone dan Luwu Utara (2022–2023)",
        "22 artikel dalam lima tahun terakhir dan 14 hak cipta; h-index Scopus 5"
      ]
    },
    {
      "id": "gemini",
      "nama": "Prof. Dr. apt. Gemini Alam, M.Si.",
      "inisial": "GA",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Farmasi bahan alam",
      "unit": "Fakultas Farmasi Unhas",
      "fakultas": "Farmasi",
      "proyek": {
        "p2026": {
          "tugas": [
            "Ekstraksi bahan",
            "Standardisasi mutu",
            "Pengujian fisik",
            "Integrasi data"
          ],
          "jam": 10
        }
      },
      "pendidikan": [
        "S1 Farmasi, Universitas Hasanuddin (1989)",
        "S2 Farmasi, Universitas Gadjah Mada (1996)",
        "S3 Farmasi, Universitas Gadjah Mada (2005)"
      ],
      "sorotan": [
        "Optimasi ekstraksi karaginan dari <i class=\"sp\">Kappaphycus alvarezii</i> dengan microwave assisted extraction (2023)",
        "Paten granted komposisi obat mukolitik dari ekstrak tanaman (2018)",
        "Indonesian Top 5.000 Scientist, AD Scientific Index (2022)",
        "100 Apoteker Terbaik Indonesia, Ikatan Apoteker Indonesia (2021)",
        "Terlibat dalam penyusunan Farmakope Herbal Indonesia, Kementerian Kesehatan RI (2013)"
      ]
    },
    {
      "id": "jfalam",
      "nama": "Jamaluddin Fitrah Alam, S.Pi., M.Si., Ph.D.",
      "inisial": "JF",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Ekologi perairan dan pemodelan",
      "unit": "FIKP Unhas · Lektor",
      "fakultas": "FIKP",
      "proyek": {
        "p2026": {
          "tugas": [
            "Manajemen lapangan",
            "Monitoring pertumbuhan",
            "Sampling temporal",
            "Logistik sampel"
          ],
          "jam": 10
        }
      },
      "pendidikan": [
        "S1 Manajemen Sumber Daya Perairan, Universitas Hasanuddin (2012)",
        "S2 Ilmu Perikanan, Universitas Hasanuddin dan Ehime University (2015)",
        "S3 Environmental Dynamics and Management, Hiroshima University (2020)"
      ],
      "sorotan": [
        "Pemodelan dinamika nutrien di area budidaya rumput laut (2025)",
        "Dampak program bantuan bibit rumput laut terhadap produktivitas dan kesejahteraan petani di Takalar (2023)",
        "Potensi serapan karbon budidaya rumput laut di Kabupaten Takalar (International Journal of Agriculture and Biology, 2024)",
        "Pupuk organik lepas lambat untuk <i class=\"sp\">Kappaphycus alvarezii</i> di perairan rendah nutrien (2025)",
        "Rantai nilai industri rumput laut Indonesia (2023)"
      ]
    },
    {
      "id": "alpiani",
      "nama": "Dr. Alpiani, S.Pi., M.Si.",
      "inisial": "AL",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Sosial ekonomi perikanan; kajian komunitas dan dampak",
      "unit": "FIKP Unhas",
      "fakultas": "FIKP",
      "proyek": {
        "p2026": {
          "tugas": [
            "Pendekatan komunitas",
            "Mitigasi risiko sosial",
            "Formulasi komersialisasi",
            "Analisis dampak"
          ],
          "jam": 10
        }
      }
    },
    {
      "id": "haerul",
      "nama": "Andi Haerul, S.Kel., M.Si.",
      "inisial": "AH",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Ilmu kelautan dan genetika",
      "unit": "Prodi Manajemen Sumberdaya Perairan, FIKP Unhas",
      "fakultas": "FIKP",
      "proyek": {
        "p2026": {
          "tugas": [
            "Isolasi RNA total",
            "Optimasi ekstraksi",
            "Kontrol kualitas genomik",
            "Standardisasi sampel"
          ],
          "jam": 10
        }
      },
      "pendidikan": [
        "S1 Ilmu Kelautan, Universitas Hasanuddin (2011)",
        "S2 Ilmu Kelautan, Institut Pertanian Bogor (2014)"
      ],
      "sorotan": [
        "Data transkriptom gonad tilapia tumbuh cepat dan lambat (Data in Brief, 2026)",
        "Studi genetik dan genomik induk unggul tilapia, Riset Kolaborasi Indonesia (2025)",
        "Buku Iktiologi dan Bioindustri Kelautan (2025)",
        "Pengampu Genetika Populasi serta Ilmu Tumbuhan Air dan Makro Alga"
      ]
    },
    {
      "id": "bunga",
      "nama": "dr. Andi Bunga Aqilah Juniyazaki",
      "inisial": "AB",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Kedokteran dan aplikasi biomedis karaginan",
      "unit": "Dokter umum · Alumni Fakultas Kedokteran Unhas",
      "foto": "img/bunga-aqilah-juniyazaki.jpg",
      "proyek": {
        "p2026": {
          "tugas": [
            "Telaah keamanan dan relevansi kesehatan karaginan untuk produk pangan dan farmasi",
            "Kajian literatur klinis pemanfaatan karaginan sebagai hidrogel, pembalut luka, dan bahan penghantaran obat",
            "Penyusunan prosedur keselamatan dan kesehatan kerja (K3) untuk sampling lapangan dan kerja laboratorium, termasuk penanganan nitrogen cair dan bahan kimia",
            "Masukan arah hilirisasi biomedis kandidat biomarker dan kontribusi pada pembahasan artikel"
          ],
          "jam": 10
        }
      },
      "pendidikan": [
        "Pendidikan Dokter Umum, Fakultas Kedokteran Universitas Hasanuddin (2018–2022)",
        "Profesi Dokter, Fakultas Kedokteran Universitas Hasanuddin (2022–2024)"
      ],
      "sorotan": [
        "Skripsi: evaluasi potensi ekstrak alga hijau <i class=\"sp\">Caulerpa racemosa</i> sebagai kandidat antivirus SARS-CoV-2",
        "Sertifikat Hiperkes, Kemnaker RI (2025), dan sertifikat ACLS, PERKI (2025–2028)",
        "Surat Tanda Registrasi, Konsil Kedokteran Indonesia (2025)",
        "Dokter internship di RSUD dr. HLM Baharuddin, M.Kes, Raha: pelayanan IGD dan rawat inap (2025)",
        "Dokter internship di Puskesmas Batalaiworu, Raha: pelayanan primer serta program KIA, imunisasi, TB, HIV, dan gizi (2024–2025)"
      ]
    },
    {
      "id": "dirpan",
      "nama": "Prof. Dr. Andi Dirpan, S.TP., M.Si.",
      "inisial": "AD",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Teknologi pascapanen",
      "unit": "Fakultas Teknologi Pertanian Unhas",
      "fakultas": "Teknologi Pertanian"
    },
    {
      "id": "sulfahri",
      "nama": "Dr. Sulfahri, S.Si., M.Si.",
      "inisial": "SU",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Biologi dan bioteknologi umum",
      "unit": "FMIPA Unhas",
      "fakultas": "MIPA"
    },
    {
      "id": "anshar",
      "nama": "Andi Muhammad Anshar, AN, S.Si., M.Si.",
      "inisial": "AM",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Kimia fisika",
      "unit": "FMIPA Unhas",
      "fakultas": "MIPA"
    },
    {
      "id": "zulkharnaim",
      "nama": "Dr. Ir. Zulkharnaim, S.Pt., M.Si., IPM.",
      "inisial": "ZU",
      "grup": "u",
      "peran": "Anggota peneliti",
      "bidang": "Ilmu produksi ternak",
      "unit": "Fakultas Peternakan Unhas",
      "fakultas": "Peternakan"
    },
    {
      "id": "ulfi",
      "nama": "Ulfi Karim",
      "inisial": "UK",
      "grup": "m",
      "peran": "Mahasiswa S2",
      "bidang": "Ilmu Perikanan",
      "unit": "Program Magister Ilmu Perikanan, FIKP Unhas",
      "fakultas": "FIKP",
      "proyek": {
        "p2026": {
          "tugas": [
            "Membantu analisis laboratorium"
          ],
          "jam": 8
        }
      }
    },
    {
      "id": "surya",
      "nama": "Surya Hidayat",
      "inisial": "SH",
      "grup": "m",
      "peran": "Mahasiswa S2",
      "bidang": "Ilmu Perikanan",
      "unit": "Program Magister Ilmu Perikanan, FIKP Unhas",
      "fakultas": "FIKP",
      "proyek": {
        "p2026": {
          "tugas": [
            "Membantu analisis data parameter lingkungan"
          ],
          "jam": 8
        }
      }
    },
    {
      "id": "zaenab",
      "nama": "Dr. St. Zaenab, S.Pi., M.Si.",
      "inisial": "SZ",
      "grup": "n",
      "peran": "Mitra nasional",
      "bidang": "Mitra kolaborasi TRG",
      "unit": "Universitas Cokroaminoto Makassar"
    },
    {
      "id": "arham",
      "nama": "Prof. Dr. Arham Rusli, S.Pi., M.Si.",
      "inisial": "AR",
      "grup": "n",
      "peran": "Mitra nasional",
      "bidang": "Mitra kolaborasi TRG",
      "unit": "Politeknik Pertanian Negeri Pangkajene Kepulauan"
    },
    {
      "id": "paul",
      "nama": "Prof. Nicholas Paul",
      "inisial": "NP",
      "grup": "p",
      "peran": "Mitra internasional",
      "bidang": "Perencanaan lapangan dan desain eksperimen",
      "unit": "University of the Sunshine Coast, Queensland, Australia",
      "proyek": {
        "p2026": {
          "tugas": [
            "Memimpin sesi perencanaan kerja lapangan dan desain eksperimen",
            "Workshop daring ekstraksi dan pemrosesan RNA",
            "Workshop daring transkriptomik"
          ],
          "jam": 10
        }
      }
    },
    {
      "id": "eamens",
      "nama": "Dr. Andrew Eamens",
      "inisial": "AE",
      "grup": "p",
      "peran": "Mitra internasional",
      "bidang": "Transkriptomik",
      "unit": "University of the Sunshine Coast, Queensland, Australia",
      "proyek": {
        "p2026": {
          "tugas": [
            "Memimpin workshop daring transkriptomik",
            "Workshop daring ekstraksi dan pemrosesan RNA",
            "Uji lapangan dan desain eksperimen"
          ],
          "jam": 10
        }
      }
    },
    {
      "id": "cummins",
      "nama": "Prof. Scott Cummins",
      "inisial": "SC",
      "grup": "p",
      "peran": "Mitra internasional",
      "bidang": "Ekstraksi dan pemrosesan RNA",
      "unit": "University of the Sunshine Coast, Queensland, Australia",
      "proyek": {
        "p2026": {
          "tugas": [
            "Memimpin workshop daring ekstraksi dan pemrosesan RNA",
            "Workshop daring transkriptomik",
            "Uji lapangan dan desain eksperimen"
          ],
          "jam": 10
        }
      }
    }
  ],

  rekam: [
    {"th":2020,"jenis":"Penelitian","judul":"Produksi biosugar dari <i class=\"sp\">Kappaphycus alvarezii</i> dengan hidrolisis menggunakan fungi <i class=\"sp\">Trichoderma harzianum</i>","oleh":["asmi"],"tempat":"Universitas Hasanuddin","fokus":["prod"]},
    {"th":2021,"jenis":"Penelitian","judul":"Produksi biosugar dari <i class=\"sp\">Kappaphycus alvarezii</i> dengan hidrolisis asam","oleh":["asmi"],"tempat":"Universitas Hasanuddin","fokus":["prod"]},
    {"th":2021,"jenis":"Publikasi","judul":"Identification of the potential of degrading carrageenan in red algae <i class=\"sp\">Kappaphycus alvarezii</i> symbiotic bacteria","oleh":["asmi"],"tempat":"Jurnal internasional","fokus":["bio","gen"]},
    {"th":2021,"jenis":"Publikasi","judul":"Green-synthesized metal–organic frameworks for catalytic and environmental applications","oleh":["asmi","sulfahri","jfalam"],"tempat":"Arabian Journal of Chemistry","fokus":["prod"]},
    {"th":2021,"jenis":"Penelitian","judul":"Nori and immunostimulant production from high protein seaweed","oleh":["jfalam"],"tempat":"Kedaireka, Matching Fund Dikti","fokus":["prod","bio"]},
    {"th":2021,"jenis":"Penelitian","judul":"Development of high protein seaweed farming and products","oleh":["jfalam"],"tempat":"PT Kalbe Farma Tbk","fokus":["prod","sos"]},
    {"th":2021,"jenis":"Penelitian","judul":"The use of macroalgae for health and environment","oleh":["jfalam"],"tempat":"World Class University Unhas","fokus":["bio","eko"]},
    {"th":2022,"jenis":"Penelitian","judul":"Modeling the potential microplastics contribution of seaweed farming in South Sulawesi waters","oleh":["jfalam"],"tempat":"Kurita Overseas Research Grant","fokus":["eko"]},
    {"th":2022,"jenis":"Penelitian","judul":"Oceanographic conditions of <i class=\"sp\">Porphyra</i> sp. habitat in Indonesia","oleh":["jfalam"],"tempat":"BRIN","fokus":["eko"]},
    {"th":2022,"jenis":"Penelitian","judul":"Examining the potential Indonesia–Australia partnership for growth opportunities of the seaweed industry in Indonesia","oleh":["jfalam","asmi"],"tempat":"PAIR Program, The Australia-Indonesia Centre","fokus":["sos"]},
    {"th":2022,"jenis":"Penelitian","judul":"Karakteristik molekuler spesies Eucheumatoid di Luwu Utara","oleh":["irmawati"],"tempat":"Penelitian Dosen Penasehat Akademik Unhas","fokus":["gen"]},
    {"th":2022,"jenis":"Publikasi","judul":"Antimicrobial activity of <i class=\"sp\">Streptomyces</i> spp. sponge-associated isolated from Samalona Island of South Sulawesi","oleh":["gemini"],"tempat":"Biodiversitas","fokus":["bio"]},
    {"th":2022,"jenis":"Penelitian","judul":"Skripsi: evaluasi potensi ekstrak alga hijau <i class=\"sp\">Caulerpa racemosa</i> sebagai kandidat antivirus SARS-CoV-2","oleh":["bunga"],"tempat":"Fakultas Kedokteran Unhas","fokus":["bio"]},
    {"th":2023,"jenis":"Publikasi","judul":"Green alga <i class=\"sp\">Caulerpa racemosa</i> components as antiviral candidates against SARS-CoV-2","oleh":["asmi"],"tempat":"Jurnal internasional bereputasi","fokus":["bio"]},
    {"th":2023,"jenis":"Publikasi","judul":"Docking studies and molecular dynamics simulations of potential inhibitors from the brown seaweed <i class=\"sp\">Sargassum polycystum</i> against PLpro of SARS-CoV-2","oleh":["asmi","jfalam","sulfahri","jompa"],"tempat":"BioTech 12(2):46","fokus":["bio"]},
    {"th":2023,"jenis":"Penelitian","judul":"Evaluasi in silico berbagai jenis ekstrak rumput laut yang berpotensi sebagai antivirus dan antibakteri pada udang windu (<i class=\"sp\">Penaeus monodon</i>)","oleh":["asmi"],"tempat":"Bantuan dana perguruan tinggi","fokus":["bio"]},
    {"th":2023,"jenis":"HKI","judul":"Masker Rumput Laut","oleh":["asmi"],"tempat":"Hak cipta EC00202347860","fokus":["prod"]},
    {"th":2023,"jenis":"HKI","judul":"Bioactive compound of <i class=\"sp\">Sargassum polycystum</i> for the potential antiviral of WSSV main protease (VP26): an in silico approach","oleh":["asmi"],"tempat":"Hak cipta EC00202352957","fokus":["bio"]},
    {"th":2023,"jenis":"HKI","judul":"Molecular docking study of <i class=\"sp\">Halymenia durvillei</i> extract (Rhodophyta) against VP26 protein of white spot syndrome virus","oleh":["asmi"],"tempat":"Hak cipta EC00202323738","fokus":["bio"]},
    {"th":2023,"jenis":"Publikasi","judul":"Optimization of carrageenan extraction from <i class=\"sp\">Kappaphycus alvarezii</i> red algae using microwave assisted extraction with variation of solvent concentration","oleh":["gemini"],"tempat":"SCIREA Journal of Physics","fokus":["prod"]},
    {"th":2023,"jenis":"Penelitian","judul":"Karakteristik molekuler spesies Eucheumatoid di Kawasan Wallacea Teluk Bone","oleh":["irmawati"],"tempat":"Penelitian Fundamental Kolaboratif Unhas","fokus":["gen"]},
    {"th":2023,"jenis":"Penelitian","judul":"Value chain of seaweed industry in Indonesia","oleh":["jfalam"],"tempat":"Oxfam Indonesia","fokus":["sos"]},
    {"th":2023,"jenis":"Penelitian","judul":"The impact of the seaweed seed aid program on the productivity and welfare of seaweed farmers in Takalar District","oleh":["jfalam"],"tempat":"CSF–IPB","fokus":["sos"]},
    {"th":2024,"jenis":"Penelitian","judul":"Produksi dan karakterisasi kemasan antibakteri berbasis agarosa dari <i class=\"sp\">Gracilaria</i> sp. dengan penambahan nanopartikel logam","oleh":["irmawati"],"tempat":"Penelitian Fundamental Kolaboratif Unhas","fokus":["prod","bio"]},
    {"th":2024,"jenis":"Penelitian","judul":"Isolasi dan identifikasi fungi simbion spons sebagai penghasil senyawa antibakteri dari perairan Pulau Maginti, Sulawesi Tenggara","oleh":["gemini"],"tempat":"Hibah Internal Unhas","fokus":["bio"]},
    {"th":2024,"jenis":"Presentasi","judul":"RAPD primer screening and phylogenetic analysis of carragenophyte strains cultivated in South Sulawesi","oleh":["irmawati"],"tempat":"The 3rd International Conference on Environment and Sustainable Development, Makassar","fokus":["gen"]},
    {"th":2024,"jenis":"Publikasi","judul":"Assessing the potential of seaweed cultivation for carbon sequestration in coastal ecosystems: a case study at Takalar Regency","oleh":["jfalam"],"tempat":"International Journal of Agriculture and Biology 32(2)","fokus":["eko"]},
    {"th":2024,"jenis":"Publikasi","judul":"Seagrass ecosystems reduce disease risk and economic loss in marine farming production","oleh":["jompa"],"tempat":"Proceedings of the National Academy of Sciences 121(52)","fokus":["eko"]},
    {"th":2024,"jenis":"Publikasi","judul":"Opportunities for strengthening the Indonesian seaweed penta-helix through collaboration","oleh":["jompa"],"tempat":"Tropical Phyconomy Coalition Development","fokus":["sos"]},
    {"th":2025,"jenis":"Publikasi","judul":"The application of solid slow-release organic fertilizer on <i class=\"sp\">Kappaphycus alvarezii</i> in a low nutrient conditions seaweed farming area","oleh":["jfalam"],"tempat":"Fisheries and Aquatic Science (diterima)","fokus":["eko","prod"]},
    {"th":2025,"jenis":"Penelitian","judul":"Modeling the nutrient dynamics in seaweed farming area","oleh":["jfalam"],"tempat":"Universitas Hasanuddin","fokus":["eko"]},
    {"th":2025,"jenis":"Publikasi","judul":"Characterization of antibiotic actinomycin D isolated from <i class=\"sp\">Streptomyces parvulus</i> collected from marine sponge of Barrang Lompo Island, Makassar","oleh":["gemini"],"tempat":"Infectious Disorders-Drug Targets","fokus":["bio"]},
    {"th":2025,"jenis":"Buku","judul":"Bioindustri Kelautan: Pemanfaatan dan Pengolahan Sumberdaya Hayati Laut","oleh":["haerul"],"tempat":"CV. LSO Creative","fokus":["prod"]},
    {"th":2026,"jenis":"Publikasi","judul":"Gonadal transcriptome data of fast and slow growth of <i class=\"sp\">Oreochromis niloticus</i>","oleh":["haerul"],"tempat":"Data in Brief 65","fokus":["gen"]}
  ],

  mitra: [
    {
      "id": "usc",
      "nama": "University of the Sunshine Coast",
      "tempat": "Queensland, Australia",
      "jenis": "Internasional",
      "anggota": [
        "paul",
        "eamens",
        "cummins"
      ],
      "kegiatan": [
        "Perencanaan kerja lapangan dan desain eksperimen",
        "Workshop daring ekstraksi dan pemrosesan RNA",
        "Workshop daring transkriptomik",
        "Pengolahan data bioinformatika dan konsultasi analisis molekuler",
        "Joint publication"
      ]
    },
    {
      "id": "ucm",
      "nama": "Universitas Cokroaminoto Makassar",
      "tempat": "Makassar, Sulawesi Selatan",
      "jenis": "Nasional",
      "anggota": [
        "zaenab"
      ],
      "kegiatan": []
    },
    {
      "id": "politani",
      "nama": "Politeknik Pertanian Negeri Pangkajene Kepulauan",
      "tempat": "Pangkep, Sulawesi Selatan",
      "jenis": "Nasional",
      "anggota": [
        "arham"
      ],
      "kegiatan": []
    }
  ],

  kabar: [
    {
      "tgl": "2026-02-19",
      "label": "Penetapan",
      "judul": "TRG ditetapkan melalui SK Rektor",
      "isi": "Keputusan Rektor Universitas Hasanuddin No. 03670/UN4.1/KEP/2026 menetapkan Aquatic Bioactive and Bioproduct Research Group sebagai Thematic Research Group dan mengangkat Asmi Citra Malina, S.Pi., M.Agr., Ph.D. sebagai ketua."
    },
    {
      "tgl": "2026-03",
      "label": "Proyek",
      "judul": "Proyek TRG 2026 dimulai",
      "isi": "Kajian transkriptomik kualitas karaginan selama siklus budidaya <i class=\"sp\">Kappaphycus</i> sp. di Takalar berjalan Maret sampai November 2026.",
      "link": "#p2026"
    },
    {
      "tgl": "2026-12-09",
      "label": "Keanggotaan",
      "judul": "19 anggota tercatat",
      "isi": "Dosen Unhas dari lima fakultas, dua mahasiswa magister, dua mitra nasional, dan tiga mitra internasional kini tercantum di halaman tim.",
      "link": "#tim"
    },
    {
      "tgl": "2026-12-09",
      "label": "Situs",
      "judul": "Situs TRG diluncurkan",
      "isi": "Halaman ini menjadi rumah bagi proyek, rekam jejak, dan kabar TRG. Isinya akan terus bertambah seiring kegiatan baru."
    }
  ]
};
