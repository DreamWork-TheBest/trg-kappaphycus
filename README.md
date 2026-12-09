# Situs TRG Aquatic Bioactive and Bioproduct Research Group

Situs Thematic Research Group Universitas Hasanuddin, ditetapkan dengan SK Rektor No. 03670/UN4.1/KEP/2026.

Alamat: https://dreamwork-thebest.github.io/trg-kappaphycus/

## Isi repositori

| Berkas | Isi |
| --- | --- |
| `index.html` | Tampilan halaman: desain, tata letak, grafik, dan detail Proyek 2026. |
| `data.js` | Semua data yang sering berubah: fokus riset, proyek, anggota, rekam jejak, mitra, dan kabar. |
| `img/` | Foto anggota. |

Untuk memperbarui isi situs, umumnya cukup mengubah `data.js`. Halaman membaca data itu setiap kali dibuka, sehingga hitungan di bagian atas (jumlah anggota, mitra, rekam jejak) ikut berubah sendiri.

## Cara memperbarui lewat GitHub

1. Buka `data.js` di repositori ini, lalu klik ikon pensil (Edit).
2. Salin satu blok yang sudah ada pada daftar yang ingin ditambah, tempel di bawahnya, lalu ganti isinya. Pastikan tiap blok dipisah tanda koma.
3. Klik **Commit changes**. Situs diperbarui dalam satu sampai dua menit.

### Menambah proyek

Tambahkan satu blok di `proyek`:

```js
{
  "id": "p2027",
  "status": "Berjalan",            // Berjalan, Selesai, atau Direncanakan
  "tahun": "2027",
  "periode": "Maret – November 2027",
  "judul": "Judul proyek",
  "skema": "Nama skema hibah",
  "ketua": "asmi",                 // id anggota
  "lokasi": "Lokasi penelitian",
  "dana": "Rp...",
  "fokus": ["bio", "prod"],        // id fokus: gen, bio, prod, eko, sos
  "ringkas": "Ringkasan dua sampai tiga kalimat.",
  "luaran": ["Luaran 1", "Luaran 2"]
}
```

Agar anggota tercatat di tim proyek baru, tambahkan peran mereka di bagian `proyek` milik anggota itu, misalnya `"p2027": {"tugas": ["..."], "jam": 10}`.

### Menambah anggota

Tambahkan satu blok di `anggota`. Kolom `grup`: `u` peneliti Unhas, `m` mahasiswa, `n` mitra nasional, `p` mitra internasional. Untuk foto, unggah berkas ke folder `img/` lalu isi `"foto": "img/nama-file.jpg"` (foto persegi, sekitar 400 × 400 piksel).

### Menambah rekam jejak atau kabar

- Rekam jejak: satu baris di `rekam` berisi `th`, `jenis` (Penelitian, Publikasi, HKI, Buku, Presentasi), `judul`, `oleh` (id anggota), `tempat`, dan `fokus`.
- Kabar: satu blok di `kabar` berisi `tgl` (format `YYYY-MM-DD` atau `YYYY-MM`), `label`, `judul`, `isi`, dan `link` (opsional, misalnya `#proyek`).

Nama ilmiah ditulis miring dengan `<i class="sp">Nama spesies</i>`.

## Catatan data

- Rekam jejak dihimpun dari biodata usulan TRG 2026 dan CV anggota. Daftar itu adalah karya anggota yang relevan, bukan luaran TRG.
- Anggota dan mitra mengikuti daftar Profil TRG di portal LPPM Unhas.
- NIP dan nomor telepon pribadi anggota sengaja tidak ditampilkan.
