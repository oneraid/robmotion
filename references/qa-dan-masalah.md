# QA still & masalah umum

## Daftar periksa per shot (lihat still di tengah shot)
- Tokoh utama utuh di frame 9:16 (kepala tidak terpotong, caption tidak menutupi wajah — wajah di atas 60 % tinggi).
- Tidak ada benda di depan kamera yang menutupi subjek (tiang bendera, pohon, tenda, tembok).
- Kamera tidak di bawah tanah/air (cek dengan fungsi tinggi medan).
- Tokoh menghadap ke arah yang benar (yaw) dan berdiri di lantai, bukan melayang/tenggelam.
- Kerumunan di belakang tokoh utama, bukan di depan.
- Interior tidak terlalu terang: lampu titik ≤ 20, glow ≤ 1, exposure 0,9.
- Efek terlihat pada detik yang benar (render still tepat di momen kata).
- Wajah tidak tertutup pose (think/point kadang menutupi; ubah pose atau sudut).
- Topi/sorban putih tidak "terbakar" (kurangi exposure shot `exposure: 0.92`).
- **Aksesori kepala**: tempelkan rapat di dalam grup kepala/mahkota atau pakai rambut/topi bawaan rig — jangan pakai offset perkiraan yang terpisah agar tidak terlihat mengambang.
- **Jarak pose lengan lebar** (`laugh`, `cheer`, `point`): beri jarak minimal `6,0` unit di sumbu X antar-tokoh (mis. `-3.0` dan `+3.0`) agar tangan dan senjata tidak saling bertabrakan/menembus.
- **Adegan malam** (`look: "night"`): tambahkan lampu bulan biru lembut (`pointLight` intensitas `30–65`) dan `exposure: 1.15` agar siluet karakter, naga, dan tembok tetap terbaca di layar HP.
- **Gerbang & lubang kunci (anti tembus tembok)**: jika makhluk raksasa diceritakan tidak muat melewati gerbang, render pintu gerbang **terbuka** dan posisikan makhluknya mentok di ambang batu luar; untuk masuk lubang kunci, beri kedalaman lorong gelap dan perkecil skala tokoh (`~0.22`) agar muat masuk ke dalam siluet lubang.
- **Api padam, semburan api, & kontras warna**: untuk api padam, nyalakan api besar di ±0,5 dtk awal lalu susutkan hingga mati; untuk semburan api, beri jarak ±2,5 unit dan pakai rangkaian lidah api memanjang (`FlameJet`); saat obor/cahaya besar menyala terang, geser tokoh kuning/emas ke samping agar warnanya tidak menyatu dengan bola api.
- **Makhluk raksasa / ancaman langit**: gunakan sudut kamera *low-angle* menengadah ke langit di atas garis tembok (tidak terhalang tembok) dengan siluet sayap dua segmen, tanduk, duri punggung, dan mata menyala.

## Sinkron VO
`ffmpeg -i <hasil.mp4> -af silencedetect=n=-35dB:d=0.25 -f null -` lalu bandingkan dengan VO asli:
akhir jeda hasil − akhir jeda asli ≈ `offset` (toleransi ±1 frame).

## Masalah yang pernah terjadi & solusinya
| Gejala | Penyebab | Solusi |
|---|---|---|
| faster-whisper error `metadata_errors` | PyAV tidak cocok | `transcribe.py` sudah membaca audio via ffmpeg |
| Komentar/teks jadi karakter aneh | Edit dengan PowerShell Set-Content | Selalu pakai Edit/Write |
| Frame hitam total | NaN dari shader | Sudah dijaga `SafeShader`; cek shader buatan sendiri |
| Render gagal sekali (makeError) | file terkunci / sementara | jalankan ulang; render-final melanjutkan segmen |
| Bayangan hilang di shot aerial | shadow box terlalu kecil | perbesar `shadow` di ShotDef |
| Air/efek transparan menghilangkan objek | depthWrite | material efek `transparent`, `depthWrite: false`, di `FX_LAYER` |
| Render sangat lambat | tanpa GPU | `GL=swangle` (lambat) atau pakai komputer ber-GPU |
| `transcribe.py` error `UnicodeEncodeError` di Windows | konsol cp1252 tidak bisa cetak `→` | jalankan dengan UTF-8 atau pastikan encoding konsol UTF-8 |

## Waktu render (patokan GPU laptop)
Pratinjau 540×960@30: ±2,5 dtk per detik film. Final 1080×1920@60: ±20 dtk per detik film.
