/* =====================================================
   INDONESIAN TOURISM
   Berisi: data, fungsi umum, tiap halaman, dan transaksi
   ===================================================== */


/* =====================================================
   1. DATA
   ===================================================== */

// Kebudayaan: k = kategori, n = nama, e = etnik, d = daerah,
// w = warna kartu, t = deskripsi, u = keistimewaan
const budaya = [
  {
    k: "Tarian",
    n: "Tari Kecak",
    e: "Bali",
    d: "Bali",
    w: "#8a3b12",
    t: "Tarian massal puluhan penari laki-laki yang duduk melingkar dan menyerukan “cak” tanpa alat musik.",
    u: "Menceritakan epos Ramayana; dipentaskan sore hari di Pura Uluwatu."
  },
  {
    k: "Tarian",
    n: "Tari Saman",
    e: "Gayo",
    d: "Aceh",
    w: "#1f5f4a",
    t: "Tarian duduk dengan gerakan tangan dan tepukan dada yang cepat serta kompak.",
    u: "Diakui UNESCO sebagai warisan budaya tak benda; diiringi syair."
  },
  {
    k: "Tarian",
    n: "Tari Pendet",
    e: "Bali",
    d: "Bali",
    w: "#a06a10",
    t: "Tarian penyambutan yang dibawakan penari putri sambil menaburkan bunga dari wadah bokor.",
    u: "Awalnya tarian sesaji di pura, kini sering menyambut tamu."
  },
  {
    k: "Tarian",
    n: "Reog Ponorogo",
    e: "Jawa",
    d: "Ponorogo, Jawa Timur",
    w: "#7a1f1f",
    t: "Pertunjukan dengan topeng singa raksasa berhias bulu merak yang dibawa penari dengan kekuatan gigitan.",
    u: "Dipentaskan rutin pada Grebeg Suro."
  },
  {
    k: "Upacara",
    n: "Rambu Solo’",
    e: "Toraja",
    d: "Tana Toraja, Sulawesi Selatan",
    w: "#5a2a5a",
    t: "Upacara pemakaman adat yang berlangsung beberapa hari dan melibatkan keluarga besar.",
    u: "Ada penyembelihan kerbau; wisatawan boleh menonton dengan berpakaian sopan."
  },
  {
    k: "Upacara",
    n: "Ngaben",
    e: "Bali",
    d: "Bali",
    w: "#6b3f12",
    t: "Upacara kremasi umat Hindu Bali untuk mengantar roh ke alam berikutnya.",
    u: "Ada arak-arakan bade (menara jenazah) dan lembu hias."
  },
  {
    k: "Upacara",
    n: "Sekaten",
    e: "Jawa",
    d: "Yogyakarta dan Surakarta",
    w: "#3b4a1c",
    t: "Perayaan Maulid Nabi di lingkungan keraton dengan gamelan pusaka dan pasar malam.",
    u: "Ditutup dengan Grebeg Maulud, gunungan hasil bumi dibagikan ke warga."
  },
  {
    k: "Upacara",
    n: "Kasada",
    e: "Tengger",
    d: "Gunung Bromo, Jawa Timur",
    w: "#52524a",
    t: "Upacara masyarakat Tengger melempar sesaji hasil bumi ke kawah Bromo.",
    u: "Dilakukan setiap bulan Kasada penanggalan Tengger."
  },
  {
    k: "Tradisi",
    n: "Pasola",
    e: "Sumba",
    d: "Sumba, Nusa Tenggara Timur",
    w: "#2d4a1c",
    t: "Perang berkuda dengan saling melempar lembing kayu.",
    u: "Diadakan sekitar Februari–Maret, waktunya ditentukan tetua adat."
  },
  {
    k: "Tradisi",
    n: "Lompat Batu (Fahombo)",
    e: "Nias",
    d: "Nias Selatan, Sumatera Utara",
    w: "#0f5d78",
    t: "Pemuda melompati susunan batu setinggi sekitar dua meter sebagai tanda kedewasaan.",
    u: "Dilakukan di desa adat Bawomataluo."
  },
  {
    k: "Tradisi",
    n: "Karapan Sapi",
    e: "Madura",
    d: "Madura, Jawa Timur",
    w: "#8c4a1a",
    t: "Balapan sepasang sapi yang menarik kereta kayu dengan joki di atasnya.",
    u: "Final tingkat Madura biasanya jatuh pada musim kemarau."
  },
  {
    k: "Tradisi",
    n: "Tenun Ikat",
    e: "Sumba dan Flores",
    d: "Nusa Tenggara Timur",
    w: "#6a1f4a",
    t: "Kain ditenun dengan benang yang diikat dan dicelup lebih dulu sehingga motif terbentuk.",
    u: "Tiap motif punya arti adat dan sering dipakai dalam upacara."
  }
];

// Tempat wisata: s = waktu terbaik, h = harga paket per orang
const wisata = [
  {
    k: "Budaya",
    n: "Candi Borobudur",
    d: "Magelang, Jawa Tengah",
    w: "#6b5b45",
    t: "Candi Buddha terbesar di dunia dari abad ke-9 dengan relief sepanjang ribuan meter.",
    s: "Sunrise dan kunjungan pagi",
    h: 150000
  },
  {
    k: "Bahari",
    n: "Raja Ampat",
    d: "Papua Barat Daya",
    w: "#0f5d78",
    t: "Gugusan pulau dengan keanekaragaman terumbu karang yang sangat tinggi.",
    s: "Oktober sampai April",
    h: 4500000
  },
  {
    k: "Alam",
    n: "Danau Toba",
    d: "Sumatera Utara",
    w: "#2d6a4f",
    t: "Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir dan budaya Batak.",
    s: "Juni sampai September",
    h: 1200000
  },
  {
    k: "Bahari",
    n: "Pulau Komodo",
    d: "Nusa Tenggara Timur",
    w: "#8c4a1a",
    t: "Habitat asli komodo di Taman Nasional Komodo, ada pantai pink dan snorkeling.",
    s: "April sampai November",
    h: 2800000
  },
  {
    k: "Alam",
    n: "Gunung Bromo",
    d: "Jawa Timur",
    w: "#52524a",
    t: "Gunung berapi aktif dengan lautan pasir; wisatawan datang melihat sunrise dari Penanjakan.",
    s: "Musim kemarau",
    h: 900000
  },
  {
    k: "Budaya",
    n: "Ubud",
    d: "Bali",
    w: "#3a6b2b",
    t: "Pusat seni dan kerajinan Bali dengan sawah terasering Tegallalang dan Monkey Forest.",
    s: "April sampai Oktober",
    h: 750000
  },
  {
    k: "Budaya",
    n: "Tana Toraja",
    d: "Sulawesi Selatan",
    w: "#5a2a5a",
    t: "Rumah adat tongkonan, kuburan di tebing batu dan upacara adat yang khas.",
    s: "Juni sampai September",
    h: 1800000
  },
  {
    k: "Bahari",
    n: "Labuan Bajo",
    d: "Nusa Tenggara Timur",
    w: "#14587a",
    t: "Pintu masuk ke Komodo, terkenal untuk pelayaran antar pulau dan matahari terbenam.",
    s: "April sampai November",
    h: 2200000
  }
];

// Hotel: k = kota, b = bintang, a = alamat, h = harga per malam,
// f = daftar fasilitas, i = informasi penting
const hotels = [
  {
    n: "Hotel Indonesia Kempinski",
    k: "Jakarta",
    b: 5,
    a: "Jl. M.H. Thamrin No. 1, Jakarta Pusat",
    h: 2800000,
    f: ["Kolam renang", "Spa dan pusat kebugaran", "Restoran", "Wi-Fi gratis", "Antar-jemput bandara"],
    i: "Dekat Bundaran HI dan stasiun MRT. Check-in 14.00, check-out 12.00."
  },
  {
    n: "Padma Hotel Bandung",
    k: "Bandung",
    b: 5,
    a: "Jl. Ranca Bentang No. 56–58, Ciumbuleuit",
    h: 1500000,
    f: ["Kolam renang", "Restoran", "Wi-Fi gratis", "Pemandangan perbukitan", "Parkir"],
    i: "Cocok untuk liburan keluarga. Check-in 14.00, check-out 12.00."
  },
  {
    n: "Hotel Tentrem Yogyakarta",
    k: "Yogyakarta",
    b: 5,
    a: "Jl. P. Mangkubumi No. 72A",
    h: 1700000,
    f: ["Kolam renang", "Spa", "Sarapan", "Wi-Fi gratis", "Restoran"],
    i: "Sekitar 15 menit ke Malioboro. Check-in 14.00, check-out 12.00."
  },
  {
    n: "Hotel Majapahit",
    k: "Surabaya",
    b: 5,
    a: "Jl. Tunjungan No. 65",
    h: 1300000,
    f: ["Kolam renang", "Restoran", "Wi-Fi gratis", "Ruang pertemuan"],
    i: "Hotel bersejarah, berdiri sejak 1910. Check-in 14.00, check-out 12.00."
  },
  {
    n: "The Mulia Nusa Dua",
    k: "Bali",
    b: 5,
    a: "Jl. Raya Nusa Dua Selatan, Benoa, Kuta Selatan",
    h: 4500000,
    f: ["Akses pantai", "Kolam renang", "Spa", "Kids club", "Restoran"],
    i: "Sekitar 30 menit dari Bandara Ngurah Rai. Check-in 15.00, check-out 12.00."
  },
  {
    n: "Mandapa Ritz-Carlton Reserve",
    k: "Bali",
    b: 5,
    a: "Jl. Kedewatan, Ubud",
    h: 9000000,
    f: ["Vila", "Spa", "Restoran", "Wi-Fi gratis", "Kolam renang"],
    i: "Di tepi Sungai Ayung, cocok untuk liburan tenang. Check-in 15.00, check-out 12.00."
  }
];

// Layanan tambahan. durasi = true berarti dihitung per hari
const layanan = [
  { n: "Antar-jemput bandara (per kendaraan)",        h: 400000, u: "kendaraan", durasi: false },
  { n: "Sewa mobil dengan sopir (per hari)",          h: 900000, u: "mobil",     durasi: true  },
  { n: "Tiket kereta Jakarta–Yogyakarta (eksekutif)", h: 450000, u: "tiket",     durasi: false },
  { n: "Tiket masuk Candi Borobudur",                 h: 150000, u: "tiket",     durasi: false }
];

// Kurs perkiraan terhadap rupiah
const kurs = {
  IDR: 1,
  USD: 16300,
  EUR: 17800,
  SGD: 12100,
  AUD: 10600
};


/* =====================================================
   2. FUNGSI UMUM
   ===================================================== */

// Singkatan untuk document.getElementById
function $(id) {
  return document.getElementById(id);
}

// Format angka ke rupiah, contoh: Rp1.500.000
function rp(x) {
  return "Rp" + Math.round(x).toLocaleString("id-ID");
}

// Mengamankan teks yang diketik pengguna sebelum masuk ke HTML
function esc(teks) {
  const div = document.createElement("div");
  div.textContent = teks;
  return div.innerHTML;
}

// Mengubah nilai rupiah ke mata uang pilihan
function uang(idr, mata) {
  const nilai = idr / kurs[mata];

  if (mata === "IDR") {
    return rp(nilai);
  }

  return nilai.toLocaleString("en-US", { style: "currency", currency: mata });
}

// Membuat nama file foto dari nama objek, contoh: "Tari Kecak" -> gambar/tari-kecak.jpg
function fotoUrl(nama) {
  const slug = nama.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return "gambar/" + slug + ".jpg";
}

// Bagian atas kartu: foto dengan nama di bawahnya.
// Kalau file foto belum ada, foto dibuang dan yang tampil hanya blok warna.
function kartuFoto(nama, warna) {
  return `
    <div class="foto" style="background:${warna}">
      <img src="${fotoUrl(nama)}" alt="${nama}" loading="lazy" onerror="this.remove()">
      <span>${nama}</span>
    </div>`;
}

// Membuat header (judul + menu) dan footer di setiap halaman
function buatLayout(aktif) {
  const menu = [
    ["index.html",     "Beranda",       "index"],
    ["budaya.html",    "Kebudayaan",    "budaya"],
    ["wisata.html",    "Tempat Wisata", "wisata"],
    ["hotel.html",     "Hotel",         "hotel"],
    ["transaksi.html", "Transaksi",     "transaksi"]
  ];

  let links = "";
  menu.forEach(function (m) {
    const kelas = (m[2] === aktif) ? ' class="on"' : "";
    links += `<a href="${m[0]}"${kelas}>${m[1]}</a>`;
  });

  $("hdr").innerHTML = `<h1>Indonesian Tourism</h1><nav>${links}</nav>`;
  $("ftr").innerHTML = "Indonesian Tourism &middot; Tugas Pemrograman Web 1 &middot; Rangga Dian Anggraita";
}

// Membuat tombol filter kategori di atas daftar kartu
function bikinFilter(daftar, kunci, render) {
  const kategori = ["Semua"];
  daftar.forEach(function (d) {
    if (kategori.indexOf(d[kunci]) < 0) {
      kategori.push(d[kunci]);
    }
  });

  const bar = $("filter");
  bar.innerHTML = "";

  kategori.forEach(function (nama, i) {
    const tombol = document.createElement("button");
    tombol.textContent = nama;
    if (i === 0) tombol.className = "on";

    tombol.onclick = function () {
      Array.prototype.forEach.call(bar.children, function (x) {
        x.className = "";
      });
      tombol.className = "on";
      render(nama === "Semua" ? "" : nama);
    };

    bar.appendChild(tombol);
  });
}


/* =====================================================
   3. HALAMAN KEBUDAYAAN, WISATA, HOTEL
   ===================================================== */

function halamanBeranda() {
  // Foto latar beranda dipakai kalau file gambar/hero.jpg ada
  const tes = new Image();
  tes.onload = function () {
    $("hero").classList.add("foto-latar");
  };
  tes.src = "gambar/hero.jpg";
}

function halamanBudaya() {
  function render(kategori) {
    let isi = "";

    budaya.forEach(function (b) {
      if (kategori && b.k !== kategori) return;

      isi += `
        <div class="card">
          ${kartuFoto(b.n, b.w)}
          <div class="body">
            <div class="tag">${b.k} &middot; Etnik ${b.e} &middot; ${b.d}</div>
            <p>${b.t}</p>
            <p><b>Keistimewaan:</b> ${b.u}</p>
          </div>
        </div>`;
    });

    $("daftar").innerHTML = isi;
  }

  bikinFilter(budaya, "k", render);
  render("");
  $("catatan").textContent = "Jadwal upacara dan tradisi bisa berubah mengikuti kalender adat setempat.";
}

function halamanWisata() {
  function render(kategori) {
    let isi = "";

    wisata.forEach(function (w, i) {
      if (kategori && w.k !== kategori) return;

      isi += `
        <div class="card">
          ${kartuFoto(w.n, w.w)}
          <div class="body">
            <div class="tag">${w.k} &middot; ${w.d}</div>
            <p>${w.t}</p>
            <p class="tag">Waktu terbaik: ${w.s}</p>
            <div class="price">Paket mulai ${rp(w.h)} / orang</div>
            <p><a class="btn" href="transaksi.html?jenis=paket&i=${i}">Pesan paket</a></p>
          </div>
        </div>`;
    });

    $("daftar").innerHTML = isi;
  }

  bikinFilter(wisata, "k", render);
  render("");
  $("catatan").textContent = "Harga paket adalah perkiraan per orang dan bisa berubah.";
}

function halamanHotel() {
  function render(kota) {
    let isi = "";

    hotels.forEach(function (h, i) {
      if (kota && h.k !== kota) return;

      const fasilitas = h.f.map(function (f) {
        return `<li>${f}</li>`;
      }).join("");

      isi += `
        <div class="card">
          ${kartuFoto(h.n, "#1f3a5f")}
          <div class="body">
            <div class="tag">${h.k} &middot; Bintang ${h.b}</div>
            <p><b>Alamat:</b> ${h.a}</p>
            <b>Fasilitas:</b>
            <ul>${fasilitas}</ul>
            <p class="tag">${h.i}</p>
            <div class="price">${rp(h.h)} / malam</div>
            <p><a class="btn" href="transaksi.html?jenis=hotel&i=${i}">Pesan kamar</a></p>
          </div>
        </div>`;
    });

    $("daftar").innerHTML = isi;
  }

  bikinFilter(hotels, "k", render);
  render("");
  $("catatan").textContent = "Harga adalah perkiraan per malam sebelum pajak dan biaya layanan.";
}


/* =====================================================
   4. TRANSAKSI
   ===================================================== */

let keranjang = [];

// Mengambil daftar data sesuai jenis layanan yang dipilih
function dataJenis(jenis) {
  if (jenis === "hotel") return hotels;
  if (jenis === "paket") return wisata;
  return layanan;
}

// Mengisi pilihan item sesuai jenis layanan
function isiItem() {
  const jenis = $("jenis").value;
  let opsi = "";

  dataJenis(jenis).forEach(function (d, i) {
    opsi += `<option value="${i}">${d.n} (${rp(d.h)})</option>`;
  });

  $("item").innerHTML = opsi;
  ubahLabel();
}

// Mengatur label dan kolom durasi sesuai layanan
function ubahLabel() {
  const jenis = $("jenis").value;
  const item = dataJenis(jenis)[$("item").value];
  const pakaiDurasi = (jenis === "hotel") || (jenis === "layanan" && item && item.durasi);

  $("boxDurasi").style.display = pakaiDurasi ? "block" : "none";
  $("lblDurasi").textContent = (jenis === "hotel") ? "Jumlah malam" : "Jumlah hari";

  if (jenis === "hotel") {
    $("lblQty").textContent = "Jumlah kamar";
  } else if (jenis === "paket") {
    $("lblQty").textContent = "Jumlah orang";
  } else {
    $("lblQty").textContent = "Jumlah unit";
  }
}

// Menambahkan layanan ke keranjang setelah divalidasi
function tambahKeranjang(e) {
  e.preventDefault();

  const jenis = $("jenis").value;
  const item = dataJenis(jenis)[$("item").value];
  const tgl = $("tgl").value;
  const qty = parseInt($("qty").value);
  const pakaiDurasi = (jenis === "hotel") || (jenis === "layanan" && item.durasi);
  const durasi = pakaiDurasi ? parseInt($("durasi").value) : 1;

  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);

  $("errItem").textContent = "";

  if (!tgl || new Date(tgl) < hariIni) {
    $("errItem").textContent = "Tanggal mulai tidak boleh kosong atau sudah lewat.";
    return;
  }

  if (!(qty >= 1) || !(durasi >= 1)) {
    $("errItem").textContent = "Jumlah harus minimal 1.";
    return;
  }

  keranjang.push({
    jenis: jenis,
    nama: item.n,
    harga: item.h,
    tgl: tgl,
    durasi: durasi,
    qty: qty,
    pakaiDurasi: pakaiDurasi
  });

  tampilKeranjang();
}

function hapusItem(i) {
  keranjang.splice(i, 1);
  tampilKeranjang();
}

// Menghitung subtotal, PPN 11%, dan biaya layanan hotel 10%
function hitungTotal(list) {
  let sub = 0;
  let subHotel = 0;

  list.forEach(function (x) {
    const subItem = x.harga * x.qty * (x.pakaiDurasi ? x.durasi : 1);
    sub += subItem;
    if (x.jenis === "hotel") subHotel += subItem;
  });

  const pajak = Math.round(sub * 0.11);
  const layananHotel = Math.round(subHotel * 0.10);

  return {
    sub: sub,
    pajak: pajak,
    layanan: layananHotel,
    total: sub + pajak + layananHotel
  };
}

// Menampilkan isi keranjang dalam bentuk tabel
function tampilKeranjang() {
  if (keranjang.length === 0) {
    $("isiKeranjang").innerHTML = '<p class="tag">Keranjang masih kosong.</p>';
    return;
  }

  let baris = "";

  keranjang.forEach(function (x, i) {
    let rincian = String(x.qty);
    if (x.pakaiDurasi) {
      rincian += " x " + x.durasi + (x.jenis === "hotel" ? " malam" : " hari");
    }

    const subItem = x.harga * x.qty * (x.pakaiDurasi ? x.durasi : 1);

    baris += `
      <tr>
        <td>${esc(x.nama)}</td>
        <td>${x.tgl}</td>
        <td>${rincian}</td>
        <td class="r">${rp(subItem)}</td>
        <td><button type="button" class="btn abu" onclick="hapusItem(${i})">Hapus</button></td>
      </tr>`;
  });

  const t = hitungTotal(keranjang);

  const barisLayanan = t.layanan
    ? `<tr><td colspan="3">Biaya layanan hotel 10%</td><td class="r">${rp(t.layanan)}</td><td></td></tr>`
    : "";

  $("isiKeranjang").innerHTML = `
    <table>
      <tr>
        <th>Layanan</th>
        <th>Tanggal</th>
        <th>Rincian</th>
        <th class="r">Subtotal</th>
        <th></th>
      </tr>
      ${baris}
      <tr><td colspan="3">Subtotal</td><td class="r">${rp(t.sub)}</td><td></td></tr>
      <tr><td colspan="3">PPN 11%</td><td class="r">${rp(t.pajak)}</td><td></td></tr>
      ${barisLayanan}
      <tr><td colspan="3"><b>Total</b></td><td class="r"><b>${rp(t.total)}</b></td><td></td></tr>
    </table>`;
}

// Memvalidasi data pemesan lalu membuat bukti transaksi
function prosesTransaksi(e) {
  e.preventDefault();

  const nama = $("nama").value.trim();
  const email = $("email").value.trim();
  const negara = $("negara").value.trim();
  const mata = $("mata").value;
  const err = $("errBayar");

  err.textContent = "";

  if (keranjang.length === 0) {
    err.textContent = "Keranjang masih kosong, tambahkan layanan dulu.";
    return;
  }
  if (nama.length < 3) {
    err.textContent = "Nama minimal 3 karakter.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    err.textContent = "Format email belum benar.";
    return;
  }
  if (negara.length < 2) {
    err.textContent = "Asal negara wajib diisi.";
    return;
  }

  const t = hitungTotal(keranjang);
  const kode = "IT" + Date.now().toString().slice(-7);

  let daftarPesanan = "";
  keranjang.forEach(function (x) {
    daftarPesanan += `<tr><td>${esc(x.nama)}</td><td>${x.tgl}</td></tr>`;
  });

  const barisMataUang = (mata !== "IDR")
    ? `<tr><td>Total (${mata})</td><td><b>${uang(t.total, mata)}</b></td></tr>`
    : "";

  $("nota").innerHTML = `
    <div class="nota">
      <h3>Bukti Transaksi</h3>
      <table>
        <tr><td>Kode</td><td>${kode}</td></tr>
        <tr><td>Nama</td><td>${esc(nama)} (${esc(negara)})</td></tr>
        <tr><td>Email</td><td>${esc(email)}</td></tr>
        ${daftarPesanan}
        <tr><td>Total (IDR)</td><td>${rp(t.total)}</td></tr>
        ${barisMataUang}
        <tr><td>Pembayaran</td><td>${$("bayar").value}</td></tr>
      </table>
      <p class="tag">Simpan kode transaksi ini. Kurs mata uang adalah perkiraan.</p>
    </div>`;

  keranjang = [];
  tampilKeranjang();
  $("nota").scrollIntoView({ behavior: "smooth" });
}

function halamanTransaksi() {
  // Isi pilihan mata uang
  let opsiMata = "";
  Object.keys(kurs).forEach(function (k) {
    opsiMata += `<option>${k}</option>`;
  });
  $("mata").innerHTML = opsiMata;

  // Tanggal paling awal adalah hari ini
  $("tgl").min = new Date().toISOString().split("T")[0];

  // Kalau dibuka dari tombol "Pesan" di halaman lain, pilihan terisi otomatis
  const q = new URLSearchParams(location.search);
  if (q.get("jenis")) $("jenis").value = q.get("jenis");

  isiItem();

  if (q.get("i")) {
    $("item").value = q.get("i");
    ubahLabel();
  }

  $("jenis").addEventListener("change", isiItem);
  $("item").addEventListener("change", ubahLabel);
  $("formItem").addEventListener("submit", tambahKeranjang);
  $("formBayar").addEventListener("submit", prosesTransaksi);

  tampilKeranjang();
}


/* =====================================================
   5. JALANKAN SESUAI HALAMAN
   ===================================================== */

const halaman = document.body.getAttribute("data-page");

buatLayout(halaman);

if (halaman === "index")     halamanBeranda();
if (halaman === "budaya")    halamanBudaya();
if (halaman === "wisata")    halamanWisata();
if (halaman === "hotel")     halamanHotel();
if (halaman === "transaksi") halamanTransaksi();
