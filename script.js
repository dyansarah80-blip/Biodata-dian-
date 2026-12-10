/* Biodata simpel: umur dihitung otomatis dari tanggal lahir */

const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
                    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

// Tanggal lahir asli.
const LAHIR_ASLI = new Date(2007, 6, 27);
let lahir = LAHIR_ASLI;                 // tanggal lahir yang sedang dipakai

// Mengambil elemen dari halaman
const elTanggal = document.getElementById('tanggalLahir');
const elUmur = document.getElementById('umurTahun');
const elRinci = document.getElementById('umurRinci');
const elGalat = document.getElementById('galat');
const tombolKalender = document.getElementById('tombolKalender');
const inputTanggal = document.getElementById('inputTanggal');
const tombolUlang = document.getElementById('aturUlang');

// Menghapus jam, menit, detik supaya yang dibandingkan hanya tanggalnya
function awalHari(tgl) {
  const d = new Date(tgl);
  d.setHours(0, 0, 0, 0);
  return d;
}

// Mengubah tanggal menjadi teks YYYY-MM-DD
function keIso(tgl) {
  const bulan = String(tgl.getMonth() + 1).padStart(2, '0');
  const hari = String(tgl.getDate()).padStart(2, '0');
  return tgl.getFullYear() + '-' + bulan + '-' + hari;
}

// Menambah n bulan pada tanggal (kalau tanggalnya tidak ada, dipakai akhir bulan)
function tambahBulan(tgl, n) {
  const hasil = new Date(tgl.getFullYear(), tgl.getMonth() + n, 1);
  const akhirBulan = new Date(hasil.getFullYear(), hasil.getMonth() + 1, 0).getDate();
  hasil.setDate(Math.min(tgl.getDate(), akhirBulan));
  return hasil;
}

// Menghitung umur dalam tahun, bulan, dan hari
function hitungUmur(tanggalLahir, hariIni) {
  const l = awalHari(tanggalLahir);
  const t = awalHari(hariIni);
  if (l > t) return null;                                   // belum lahir

  // jumlah bulan penuh antara tanggal lahir dan hari ini
  let bulanPenuh = (t.getFullYear() - l.getFullYear()) * 12 + (t.getMonth() - l.getMonth());
  if (tambahBulan(l, bulanPenuh) > t) bulanPenuh--;         // bulan terakhir belum genap

  const sisaHari = Math.round((t - tambahBulan(l, bulanPenuh)) / 86400000);
  return {
    tahun: Math.floor(bulanPenuh / 12),
    bulan: bulanPenuh % 12,
    hari: sisaHari
  };
}

// Menampilkan tanggal lahir dan umur di halaman
function tampil() {
  const umur = hitungUmur(lahir, new Date());

  elTanggal.textContent = lahir.getDate() + ' ' + NAMA_BULAN[lahir.getMonth()] + ' ' + lahir.getFullYear();
  elUmur.textContent = umur.tahun + ' tahun';
  elRinci.textContent = umur.bulan + ' bulan ' + umur.hari + ' hari';

  inputTanggal.value = keIso(lahir);
  inputTanggal.max = keIso(new Date());                     // tidak boleh memilih tanggal masa depan
  tombolUlang.hidden = awalHari(lahir).getTime() === LAHIR_ASLI.getTime();
}

// Klik gambar kalender: buka jendela kalender
tombolKalender.addEventListener('click', function () {
  try {
    inputTanggal.showPicker();
  } catch (e) {
    inputTanggal.classList.add('terlihat');                
    inputTanggal.focus();
  }
});

// Saat tanggal dipilih di kalender, umur langsung dihitung ulang
inputTanggal.addEventListener('change', function () {
  if (!inputTanggal.value) return;

  const bagian = inputTanggal.value.split('-').map(Number);
  const baru = new Date(bagian[0], bagian[1] - 1, bagian[2]);

  if (baru > new Date()) {
    elGalat.textContent = 'Tanggal lahir tidak boleh di masa depan.';
    inputTanggal.value = keIso(lahir);
    return;
  }

  elGalat.textContent = '';
  lahir = baru;
  tampil();
});

// Tombol "Kembalikan": kembali ke tanggal lahir asli
tombolUlang.addEventListener('click', function () {
  lahir = LAHIR_ASLI;
  elGalat.textContent = '';
  tampil();
});

tampil();

// Kalau halaman dibiarkan terbuka sampai ganti hari, umur ikut diperbarui
let hariTerakhir = new Date().toDateString();
setInterval(function () {
  const sekarang = new Date().toDateString();
  if (sekarang !== hariTerakhir) {
    hariTerakhir = sekarang;
    tampil();
  }
}, 60000);
