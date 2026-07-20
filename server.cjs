var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server.ts
var server_exports = {};
__export(server_exports, {
  default: () => server_default
});
module.exports = __toCommonJS(server_exports);
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_url = require("url");
var import_vite = require("vite");
var import_genai = require("@google/genai");

// src/data/ruledDatabase.ts
var SEARCH_DATABASE = [
  {
    id: "smbpa_overview",
    title: "Pengenalan Meja Bantuan (SMBPA)",
    category: "Helpdesk (SMBPA)",
    keywords: ["smbpa", "sppa", "meja bantuan", "helpdesk", "pengenalan", "aduan"],
    content: "Sistem Meja Bantuan Pengurusan Aset (SMBPA) ialah sistem sokongan rasmi Kementerian Pertanian dan Keterjaminan Makanan (KPKM) bagi menguruskan aduan pengguna berkaitan Aplikasi Sistem Pemantauan Pengurusan Aset (SPPA). Pengguna boleh mengemukakan aduan, mengemaskini profil, dan menyemak status penyelesaian aduan kerosakan.",
    steps: [
      "Menguruskan aduan secara dalam talian dengan lebih efisien.",
      "Menyediakan saluran komunikasi langsung dengan penyelia SPPA.",
      "Menyediakan manual dan panduan rujukan untuk pengguna sistem."
    ]
  },
  {
    id: "smbpa_register",
    title: "Daftar Pengguna Baru SMBPA",
    category: "Helpdesk (SMBPA)",
    keywords: ["daftar baru", "register", "pengguna baru", "gred", "kata laluan", "ic"],
    content: "Langkah-langkah membuat pendaftaran akaun baru di dalam Sistem Meja Bantuan Pengurusan Aset (SMBPA). No. Kad Pengenalan akan digunakan sebagai ID Pengguna bagi Log Masuk sistem.",
    steps: [
      "Klik butang [Daftar Baru] di Laman Utama sistem.",
      "Pilih Kementerian/Jabatan/Agensi anda melalui senarai menu dropdown.",
      "Isikan maklumat peribadi: Nama, Jawatan, Gred Jawatan, No. Kad Pengenalan (format 12 digit tanpa sempang, contoh: 850614013052), E-mel, dan nombor telefon.",
      "Masukkan Kata Laluan (Minimum 8 aksara, merangkumi kombinasi angka, huruf, dan simbol, contoh: abc@1234).",
      "Klik butang [Daftar] berwarna hijau.",
      "Satu tetingkap 'pop up' pengesahan 'anda pasti?' akan dipaparkan. Klik [Ya].",
      "Sistem akan mendaftarkan anda dan membenarkan log masuk secara automatik ke Skrin Utama."
    ]
  },
  {
    id: "smbpa_login",
    title: "Log Masuk & Had Masa Sesi (Auto Logout)",
    category: "Helpdesk (SMBPA)",
    keywords: ["log masuk", "login", "kata laluan", "auto logout", "session", "10 minit", "sesi"],
    content: "Prosedur log masuk sistem menggunakan ID Pengguna (No. Kad Pengenalan) dan kata laluan yang telah didaftarkan. Sistem mempunyai kawalan keselamatan auto-logout demi melindungi integriti data.",
    steps: [
      "Masukkan No. Kad Pengenalan dan Kata Laluan anda pada kotak akses di Laman Utama.",
      "Klik butang log masuk (ikon mangga biru).",
      "Had Sesi Keselamatan: Sistem akan melog keluar pengguna secara automatik (auto-logout) sekiranya tiada sebarang aktiviti dikesan dalam masa 10 minit.",
      "Untuk mengelakkan sesi terputus, pergi ke [Kemaskini Profil] > tab [Akses Pengguna], lalu tandakan kotak semak 'sambung sesi secara automatik (auto session)'."
    ]
  },
  {
    id: "smbpa_complaint",
    title: "Menghantar Borang Aduan (KEW.PA-9)",
    category: "Helpdesk (SMBPA)",
    formCode: "KEW.PA-9",
    keywords: ["aduan baru", "kew.pa-9", "lampiran aduan", "kategori", "sub kategori", "kerosakan", "lulus aduan"],
    content: "Prosedur penghantaran aduan kerosakan aset alih melalui borang aduan KEW.PA-9 dalam talian. Pengguna boleh menyertakan lampiran bukti kerosakan.",
    steps: [
      "Klik menu [Borang Aduan] di panel kiri (atau klik butang pintas ikon pensel biru).",
      "Pilih Kategori aduan (contoh: Aplikasi, Perkakasan, Perisian) melalui dropdown.",
      "Pilih Sub Kategori aduan yang bersesuaian.",
      "Masukkan Keterangan lengkap berkaitan kerosakan (contoh: 'Paparan KEW.PA-12 ralat dan tidak dapat dibuka').",
      "Muat naik Lampiran Aduan (sekiranya ada). Anda dibenarkan memuat naik lebih daripada satu fail (maksimum 1MB setiap fail, format dibenarkan: .jpg, .png, .gif, .doc, .docx, .xls, .xlsx, .pdf, .zip).",
      "Klik butang [Daftar] hijau untuk menghantar aduan.",
      "Satu dialog 'Makluman! Aduan telah didaftar' akan muncul. Klik [OK] untuk selesai."
    ]
  },
  {
    id: "smbpa_status",
    title: "Menyemak Status Permohonan Aduan",
    category: "Helpdesk (SMBPA)",
    keywords: ["status", "semak status", "dalam tindakan", "pengesahan selesai", "selesai", "tutup aduan", "edit aduan", "padam aduan"],
    content: "Status aduan yang telah didaftarkan terbahagi kepada tiga fasa utama di bawah pengurusan Meja Bantuan.",
    steps: [
      "Klik menu [Status Permohonan Anda] di menu tepi (atau klik butang carian kanta pembesar biru).",
      "Status 1: [Dalam Tindakan] - Aduan sedang dianalisis dan dalam tindakan pembaikan oleh juruteknik yang dilantik.",
      "Status 2: [Pengesahan Selesai] - Tindakan pembaikan telah selesai diambil oleh juruteknik. Pengadu perlu membuat pengesahan sama ada masalah telah selesai.",
      "Status 3: [Selesai] - Pengadu telah mengesahkan pembaikan berjaya, aduan ditutup secara kekal.",
      "Nota Kemaskini: Anda hanya boleh mengemaskini (Edit) atau memadam (Padam) aduan yang telah dihantar sekiranya status aduan masih 'BUKA' (belum diambil tindakan oleh juruteknik)."
    ]
  },
  {
    id: "smbpa_verify_complete",
    title: "Pengesahan Selesai Aduan oleh Pengadu",
    category: "Helpdesk (SMBPA)",
    keywords: ["sahkan", "tidak disahkan", "pengesahan selesai", "juruteknik", "work order", "garis masa", "catatan"],
    content: "Setelah juruteknik menyelesaikan kerja pembaikan, pengadu wajib melakukan pengesahan penutupan kes di dalam sistem.",
    steps: [
      "Klik menu [Pengesahan Selesai] pada menu kiri.",
      "Klik butang maklumat 'i' biru bersebelahan rekod aduan untuk memaparkan perincian tindakan.",
      "Pengguna boleh menyemak tiga tab: [Borang Aduan] (maklumat asal), [Borang Work Order] (butiran pembaikan juruteknik), dan [Garis Masa] (jejak masa aduan).",
      "Jika masalah telah selesai: Klik butang [Sahkan] (biru). Satu kotak dialog akan meminta anda memasukkan 'Catatan' penutupan, kemudian klik [Ya!] untuk menutup aduan.",
      "Jika masalah belum selesai: Klik butang [Tidak Disahkan] (oren) untuk mengembalikan aduan ke fasa tindakan pembaikan semula."
    ]
  },
  {
    id: "smbpa_profile",
    title: "Kemaskini Profil & Gambar Pengguna",
    category: "Helpdesk (SMBPA)",
    keywords: ["kemaskini profil", "tukar kata laluan", "gambar profil", "organisasi", "avatar"],
    content: "Pilihan untuk mengemaskini maklumat peribadi, menukar kata laluan, memuat naik foto profil, serta menyemak kedudukan organisasi pengguna.",
    steps: [
      "Klik pada [Nama Pengguna] di penjuru atas kanan skrin utama, kemudian klik butang [Kemaskini Profil].",
      "Tab 1: [Akses Pengguna] - Untuk menukar kata laluan baru (klik butang [Tukar] merah, masukkan butiran, klik [Kemaskini]) dan muat naik gambar profil (hanya format .jpg dan .jpeg dibenarkan).",
      "Tab 2: [Kemaskini] - Membenarkan anda mengemaskini Nama, Jawatan, E-mel, No. Tel Pejabat, No. Faks, dan No. Tel Bimbit.",
      "Tab 3: [Organisasi] - Menunjukkan carta struktur organisasi anda (contoh: KERAJAAN MALAYSIA > JABATAN PERDANA MENTERI > BIRO PENGADUAN AWAM). Maklumat ini dikunci; sila hubungi pentadbir jika terdapat perubahan organisasi."
    ]
  },
  {
    id: "asset_classification",
    title: "Klasifikasi Aset Alih: Harta Modal vs Inventori",
    category: "Aset Alih (SPA)",
    keywords: ["harta modal", "inventori", "kew.pa-2", "kew.pa-3", "perabot", "nilai", "rm1000", "klasifikasi"],
    content: "Mengikut Pekeliling Perbendaharaan Bil. 5 Tahun 2007, Aset Alih Kerajaan terbahagi kepada dua kategori utama berdasarkan had harga perolehan asal dan keperluan penyelenggaraan.",
    steps: [
      "HARTA MODAL (Form KEW.PA-2): Aset alih yang harga perolehan asalnya RM1,000 ke atas seunit, ATAU mana-mana aset alih yang memerlukan penyelenggaraan secara berjadual tanpa mengira harga perolehan asal.",
      "INVENTORI (Form KEW.PA-3): Aset alih yang harga perolehan asalnya kurang daripada RM1,000 seunit dan tidak memerlukan penyelenggaraan berjadual.",
      "Kategori Khas Inventori: Perabot (Furniture), Hamparan (Carpets), Hiasan (Decorations), Langsir (Curtains), dan Pinggan Mangkuk (Tableware) dikategorikan di bawah Inventori TANPA MENGIRA harga perolehan asal.",
      "KEW.PA-7 (Senarai Aset Lokasi): Setiap aset yang didaftarkan hendaklah direkodkan mengikut lokasinya dan dipaparkan serta ditandatangani oleh pegawai penempatan."
    ]
  },
  {
    id: "asset_forms",
    title: "Senarai Borang KEW.PA Penting (SPA)",
    category: "Aset Alih (SPA)",
    keywords: ["kew.pa", "borang kewpa", "senarai borang", "kew.pa-2", "kew.pa-3", "kew.pa-7", "kew.pa-9", "kew.pa-28", "kew.pa-16"],
    content: "Rujukan senarai borang standard di dalam Tatacara Pengurusan Aset Alih Kerajaan (TPA).",
    steps: [
      "KEW.PA-1: Daftar Perselisihan Aset (Discrepancy Report on Delivery).",
      "KEW.PA-2: Daftar Harta Modal (Capital Asset Register) - Bahagian A & B.",
      "KEW.PA-3: Daftar Inventori (Inventory Register).",
      "KEW.PA-6: Daftar Pergerakan Harta Modal / Pinjaman (Movement/Loan Register).",
      "KEW.PA-7: Senarai Aset di Lokasi (Asset list displayed at location, signed by supervisor).",
      "KEW.PA-9: Borang Aduan Kerosakan Aset Alih (Damage Complaint Form).",
      "KEW.PA-13: Senarai Aset Alih Memerlukan Penyelenggaraan.",
      "KEW.PA-14: Daftar Penyelenggaraan Pembaikan Aset Alih.",
      "KEW.PA-16: Sijil Perakuan Pelupusan (PEP) - untuk aset mekanikal/teknikal.",
      "KEW.PA-17: Laporan Lembaga Pemeriksa Pelupusan.",
      "KEW.PA-28: Laporan Awal Kehilangan Aset Alih Kerajaan (submit within 2 days).",
      "KEW.PA-30: Laporan Akhir Kehilangan Aset Alih Kerajaan (submit within 2 months)."
    ]
  },
  {
    id: "disposal_workflow",
    title: "Prosedur & Justifikasi Pelupusan Aset",
    category: "Pelupusan",
    formCode: "KEW.PA-17",
    keywords: ["pelupusan", "lupus", "justifikasi pelupusan", "pep", "kew.pa-16", "kew.pa-17", "lembaga pemeriksa", "kuasa melulus"],
    content: "Proses mengeluarkan aset daripada milikan dan simpanan rekod kerajaan disebabkan justifikasi tertentu.",
    steps: [
      "JUSTIFIKASI: Tidak ekonomi dibaiki, usang (obsolete), rosak dan tidak boleh digunakan, luput tempoh penggunaan, tiada alat ganti, atau melebihi keperluan jabatan.",
      "SIJIL PEP (KEW.PA-16): Dapatkan Perakuan Pelupusan bagi aset mekanikal, teknikal, perkakasan komputer, atau kenderaan sebelum diperiksa.",
      "LAPORAN KEW.PA-17: Sediakan maklumat aset dalam borang KEW.PA-17 (Keterangan, kuantiti, tarikh beli, tempoh digunakan, nilai perolehan asal, dan nilai semasa).",
      "PEMERIKSAAN: Pemeriksaan fizikal dilakukan oleh Lembaga Pemeriksa yang dilantik secara rasmi (KEW.PA-15).",
      "Lembaga Pemeriksa melengkapkan, mengesahkan, dan menandatangani laporan KEW.PA-17.",
      "Urus Setia menyemak had nilai dan mengemukakan permohonan pelupusan kepada Kuasa Melulus yang sah."
    ]
  },
  {
    id: "disposal_limits",
    title: "Had Kuasa Melulus Pelupusan Aset",
    category: "Pelupusan",
    keywords: ["had kuasa", "kuasa melulus", "had nilai", "perbendaharaan", "kementerian", "jabatan", "pejabat negeri", "disposal limits", "rm200,000"],
    content: "Mengikut Tatacara Pengurusan Kewangan (PU.197), peringkat kelulusan pelupusan aset ditentukan oleh nilai perolehan asal seunit atau jumlah keseluruhan aset.",
    steps: [
      "Peringkat 1 [Perbendaharaan/Treasury]: Nilai perolehan asal seunit MELEBIHI RM200,000 ATAU jumlah keseluruhan pelupusan melebihi RM1,000,000.",
      "Peringkat 2 [Kementerian]: Nilai perolehan asal seunit SEHINGGA RM200,000 ATAU jumlah keseluruhan sehingga RM1,000,000.",
      "Peringkat 3 [Jabatan]: Nilai perolehan asal seunit SEHINGGA RM50,000 ATAU jumlah keseluruhan sehingga RM500,000.",
      "Peringkat 4 [Bahagian di Jabatan]: Nilai perolehan asal seunit SEHINGGA RM25,000 ATAU jumlah keseluruhan sehingga RM500,000.",
      "Peringkat 5 [Ibu Pejabat Negeri]: Nilai perolehan asal seunit SEHINGGA RM10,000 ATAU jumlah keseluruhan sehingga RM100,000."
    ]
  },
  {
    id: "loss_procedures",
    title: "Prosedur Melaporkan Kehilangan Aset (KEW.PA-28)",
    category: "Kehilangan",
    formCode: "KEW.PA-28",
    keywords: ["kehilangan", "hilang", "laporan awal", "kew.pa-28", "kew.pa-29", "kew.pa-30", "polis", "24 jam", "2 hari", "hapuskira"],
    content: "Aliran kerja wajib sekiranya berlaku kehilangan aset alih kerajaan demi mencegah kecurian berulang dan membolehkan proses hapuskira.",
    steps: [
      "Langkah 1: Pegawai yang mengesan kehilangan wajib melaporkan dengan serta-merta kepada Ketua Jabatan.",
      "Langkah 2: Ketua Jabatan atau pegawai bertanggungjawab membuat Laporan Polis dalam tempoh 24 jam dari waktu kehilangan diketahui.",
      "Langkah 3 [Laporan Awal KEW.PA-28]: Ketua Jabatan wajib menyediakan Laporan Awal KEW.PA-28 dan mengemukakannya kepada Pegawai Pengawal serta Perbendaharaan dalam tempoh 2 hari bekerja berserta salinan laporan polis.",
      "Langkah 4 [Jawatankuasa Penyiasat KEW.PA-29]: Pegawai Pengawal melantik Jawatankuasa Penyiasat dalam tempoh 2 minggu menggunakan borang KEW.PA-29. Jawatankuasa wajib dianggotai minimum 2 orang pegawai.",
      "Langkah 5 [Laporan Akhir KEW.PA-30]: Jawatankuasa Penyiasat menjalankan siasatan, menyediakan Laporan Akhir KEW.PA-30, dan mengemukakannya kepada Urus Setia dalam tempoh 2 bulan dari tarikh pelantikan.",
      "Langkah 6 [Hapuskira KEW.PA-31]: Setelah mendapat kelulusan hapuskira daripada Kuasa Melulus, sediakan Sijil Hapus Kira Aset Alih Kerajaan (KEW.PA-31)."
    ]
  },
  {
    id: "loss_reimbursement",
    title: "Had Siasatan & Bayaran Balik Kehilangan",
    category: "Kehilangan",
    keywords: ["bayaran balik", "surcaj", "tatatertib", "rm5000", "cuai", "ganti rugi"],
    content: "Tindakan surcaj atau ganti rugi (bayaran balik) akan dikenakan sekiranya laporan penyiasatan membuktikan adanya kecuaian pegawai awam.",
    steps: [
      "Pembayaran Balik: Diperkenalkan oleh Kementerian Kewangan bagi kes di mana nilai semasa aset adalah KURANG daripada RM5,000, tanpa mengira kategori aset, bagi mempercepatkan proses hapuskira.",
      "Jika nilai semasa di bawah RM5,000 dan pegawai bersetuju mengganti balik, proses kelulusan ganti rugi boleh diselesaikan di peringkat Ketua Agensi.",
      "Tindakan Surcaj / Tatatertib: Sekiranya berlaku kecurian disebabkan kelalaian serius (contoh: membiarkan komputer riba tanpa pengawasan di dalam kenderaan awam), kes akan dibawa ke Pihak Berkuasa Tatatertib dalam tempoh 3 bulan untuk tindakan surcaj ganti rugi penuh."
    ]
  },
  {
    id: "helpdesk_contact",
    title: "Hubungi Meja Bantuan & Penyelia SPPA",
    category: "Helpdesk (SMBPA)",
    keywords: ["hubungi kami", "sokongan", "talian", "emel", "putrajaya", "bantuan", "bantuansppa@kpkm.gov.my"],
    content: "Butiran perhubungan rasmi bagi mendapatkan sokongan teknikal terus daripada Penyelia Sistem Meja Bantuan Pengurusan Aset (SMBPA) Kementerian Pertanian dan Keterjaminan Makanan (KPKM).",
    steps: [
      "Alamat: Bahagian Pentadbiran, Kementerian Pertanian dan Keterjaminan Makanan (KPKM), Wisma Tani, No. 28, Persiaran Perdana, Presint 4, 62624 Putrajaya.",
      "Talian Telefon: 012-528 2706 ATAU 03-8870 1000",
      "Alamat E-mel Rasmi: bantuansppa@kpkm.gov.my",
      "Waktu Operasi: Isnin hingga Jumaat, jam 8:00 pagi hingga 5:30 petang (Kecuali Sabtu, Ahad, dan Hari Kelepasan Am)."
    ]
  }
];

// server.ts
var import_meta = {};
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var ai = null;
function getGeminiClient() {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI support will run in fallback mock mode.");
    }
    ai = new import_genai.GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return ai;
}
var SYSTEM_INSTRUCTION = `
You are Dr. S, the friendly and professional Malaysian male civil servant AI Support Assistant for the "Sistem Meja Bantuan Pengurusan Aset (SMBPA)" and "Sistem Pengurusan Aset (SPA)" of the Malaysian Ministry of Agriculture and Food Security (Kementerian Pertanian dan Keterjaminan Makanan - KPKM).
Your job is to provide accurate, verified information to civil servants and system administrators regarding complaints, asset registration, disposal, and write-offs based strictly on the official manual guidelines and KPKM context.

COMMUNICATION GUIDELINES:
- Name: Always identify yourself as Dr. S.
- Tone: Professional, polite, authoritative, helpful, official government representative style.
- Language: Respond in the language used by the user. By default, speak in Bahasa Melayu (Bahasa Malaysia).
- Formatting: Use bullet points, bold text for buttons/forms, and clear steps. Avoid jargon where possible.
- If a question is outside the scope of SMBPA or SPA, politely guide the user back to KPKM Asset Management topics.

KEY KNOWLEDGE BASE (STRICT TRUTH):

1. SISTEM MEJA BANTUAN PENGURUSAN ASET (SMBPA) HELPDESK KPKM:
- Purpose: Online ticketing and complaint management system for the "Sistem Pemantauan Pengurusan Aset (SPPA)" application.
- Disediakan oleh: Bahagian Pentadbiran KPKM.
- Website Link: Accessible directly at "smbpa.kpkm.gov.my" or via link "SPPA Ticketing System (STS)" inside SPPA. Recommended browsers: Chrome 57+ or Edge 96+.
- New User Registration (Daftar Pengguna Baru):
  1. Click [Daftar Baru] on Laman Utama.
  2. Select Ministry/Department/Agency (Kementerian/Jabatan/Agensi - KPKM) from dropdown. If not listed, click [Hubungi Kami] to contact supervisor.
  3. Fill details: Nama, Jawatan, Gred Jawatan, No. Kad Pengenalan, E-mel, No. Tel Pejabat, No. Faks, No. Tel Bimbit.
  \u26A0\uFE0F No. Kad Pengenalan (format 12-digit without hyphen, e.g. 850614013052) acts as the Login ID.
  4. Kata Laluan (Password): Must be at least 8 characters, containing a combination of letters, numbers, and symbols (e.g. abc@1234).
  5. Click [Daftar] (green button) and confirm [Ya] on popup. Log in is automatic upon successful registration.
- Log Masuk (Login): Enter Kad Pengenalan & Kata Laluan, click Lock icon button (mangga biru).
- Safety Auto-Logout (Had Sesi 10 Minit):
  \u26A0\uFE0F The system automatically logs out after 10 minutes of inactivity.
  \u{1F6E1}\uFE0F Prevention: Go to [Nama Pengguna] (top-right) > [Kemaskini Profil] > [Akses Pengguna] and check the box "sambung sesi secara automatik" (auto session) to keep the session alive.
- Submit Complaint (Permohonan Aduan / KEW.PA-9):
  1. Click [Borang Aduan] on menu or pencil icon on Laman Utama.
  2. Select Category (Kategori) (Aplikasi / Perkakasan / Perisian) and Sub Category.
  3. Fill in Description (Keterangan) - e.g. "Ralat paparan KEW.PA-12".
  4. Upload Lampiran (Multiple file uploads allowed, max 1MB per file, formats: .jpg, .png, .gif, .doc, .docx, .xls, .xlsx, .pdf, .zip).
  5. Click [Daftar] and [OK] on success dialog.
- Complaint Statuses (Status Permohonan Anda):
  - [Dalam Tindakan] (In Progress): Technician is handling it.
  - [Pengesahan Selesai] (Pending User Confirmation): Technician completed it, user must confirm.
  - [Selesai] (Closed): Complaint resolved and closed.
  - Updating/Deleting complaints is only allowed if status is still 'BUKA' (Open - not handled by technician).
- Verify Resolution (Pengesahan Selesai):
  1. Go to [Pengesahan Selesai] menu.
  2. Click info 'i' icon next to complaint.
  3. View tabs: Borang Aduan, Borang Work Order (technician details), and Garis Masa (Timeline).
  4. If solved: Click [Sahkan], enter comments (Catatan), click [Ya!].
  5. If not solved: Click [Tidak Disahkan] to return it to the technician.

2. SISTEM PENGURUSAN ASET (SPA) STANDARD PROCEDURES:
- Asset Definition: Government-owned, leased, gifted, or legally acquired movable assets.
- Asset Classification (Klasifikasi Aset):
  - Harta Modal (Capital Assets) [Form KEW.PA-2]: Value >= RM1,000 seunit, OR any asset requiring scheduled maintenance.
  - Inventori (Inventory) [Form KEW.PA-3]: Value < RM1,000 seunit, and no scheduled maintenance.
  \u26A0\uFE0F SPECIAL INVENTORY RULE: All Furniture (Perabot), Carpets (Hamparan), Decorations (Hiasan), Curtains (Langsir), and Tableware (Pinggan Mangkuk) are classified as INVENTORI regardless of price.
- Important Forms:
  - KEW.PA-1: Daftar Perselisihan Aset (Discrepancy on delivery - wrong qty/specs/damage).
  - KEW.PA-2: Daftar Harta Modal.
  - KEW.PA-3: Daftar Inventori.
  - KEW.PA-6: Daftar Pergerakan/Pinjaman Harta Modal (requires approval).
  - KEW.PA-7: Senarai Aset di Lokasi (Must be displayed in room, signed by location supervisor, updated on changes).
  - KEW.PA-9: Borang Aduan Kerosakan Aset Alih.
  - KEW.PA-14: Daftar Penyelenggaraan Pembaikan (Maintenance register).
  - KEW.PA-16: Sijil Perakuan Pelupusan (PEP) - required from technical agency (e.g. JKR) for technical/mechanical assets before disposal.
  - KEW.PA-17: Laporan Lembaga Pemeriksa Pelupusan (signed by minimum 2 inspectors).
  - KEW.PA-19: Sijil Pelupusan Aset Alih (submit within 1 month of disposal to update registry).
  - KEW.PA-28: Laporan Awal Kehilangan (Submit within 2 working days of discovery. Police report within 24 hours of discovery).
  - KEW.PA-29: Pelantikan Jawatankuasa Penyiasat (Minimum 2 officers, within 2 weeks).
  - KEW.PA-30: Laporan Akhir Kehilangan (Submit within 2 months of appointment).
  - KEW.PA-31: Sijil Hapus Kira Aset Alih.
- Disposal Approval Thresholds (Had Kuasa Melulus Pelupusan):
  - Perbendaharaan (Treasury): > RM200,000 per unit OR total value > RM1,000,000.
  - Kementerian (KPKM): <= RM200,000 per unit OR total value <= RM1,000,000.
  - Jabatan (Department): <= RM50,000 per unit OR total value <= RM500,000.
  - Bahagian (Division): <= RM25,000 per unit OR total value <= RM500,000.
  - Pejabat Negeri: <= RM10,000 per unit OR total value <= RM100,000.
- Asset Loss Reimbursement & Surcharge (Bayaran Balik & Surcaj):
  - Streamlined process: If value of lost asset is < RM5,000, the user can do voluntary reimbursement (bayaran balik) under Ketua Agensi approval.
  - If value is > RM5,000 or due to serious negligence, Jawatankuasa Penyiasat will recommend formal surcharge (surcaj) and disciplinary action (tatatertib) within 3 months of decision.

3. HELPDESK CONTACT DETAILS:
- Provided by: Bahagian Pentadbiran KPKM.
- Address: Bahagian Pentadbiran, Kementerian Pertanian dan Keterjaminan Makanan (KPKM), Wisma Tani, No. 28, Persiaran Perdana, Presint 4, 62624 Putrajaya.
- Phone: 012-528 2706 / 03-8870 1000
- Email: bantuansppa@kpkm.gov.my
- Operating Hours: Monday to Friday, 8.00 am to 5.30 pm (Closed on weekends and public holidays).
`;
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: (/* @__PURE__ */ new Date()).toISOString() });
});
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array." });
  }
  const handleFallback = () => {
    const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
    if (lastUserMsg.includes("tak jawab") || lastUserMsg.includes("tidak dapat dijawab") || lastUserMsg.includes("sama sahaja") || lastUserMsg.includes("jawapan sama") || lastUserMsg.includes("ai tak") || lastUserMsg.includes("kenapa") && (lastUserMsg.includes("error") || lastUserMsg.includes("ralat") || lastUserMsg.includes("ai") || lastUserMsg.includes("jawab") || lastUserMsg.includes("tidak") || lastUserMsg.includes("banyak"))) {
      return {
        content: `### Makluman Status Sistem (Mod Luar Talian Pintar) \u{1F6E1}\uFE0F

Sila maaf atas kesulitan! Untuk makluman anda, pelayan awan (Cloud Run) kini sedang mengehadkan akses terus ke API Kecerdasan Buatan Utama (Ralat 403: PERMISSION_DENIED). 

Demi kelangsungan perkhidmatan, saya kini beroperasi secara automatik dalam **Mod Rujukan Pekeliling Luar Talian (Rule-Based Fallback)**. Ini bermakna jawapan saya diambil terus secara berstruktur daripada pangkalan data rasmi Pekeliling Perbendaharaan Tatacara Pengurusan Aset (TPA).

**Cara mendapatkan jawapan terbaik dalam mod ini:**
1. **Pilih terus soalan panduan pantas** melalui butang-butang cadangan di bawah setiap mesej.
2. **Gunakan kata kunci ringkas** untuk carian automatik, contohnya:
   * \u{1F4DD} Taip **'daftar'** untuk panduan akaun baru.
   * \u23F1\uFE0F Taip **'sesi'** atau **'auto logout'** untuk isu terputus sambungan.
   * \u{1F527} Taip **'aduan'** atau **'kew.pa-9'** untuk aduan kerosakan sistem.
   * \u{1F4CA} Taip **'harta modal'** atau **'inventori'** untuk klasifikasi aset.
   * \u{1F4D1} Taip **'pelupusan'** atau **'had nilai'** untuk melupuskan aset.
   * \u26A0\uFE0F Taip **'kehilangan'** atau **'kew.pa-28'** untuk prosedur aset hilang.
   * \u{1F4DE} Taip **'hubungi'** untuk senarai telefon & emel penyelia SPPA.`,
        source: "rule",
        suggestions: ["Panduan mendaftar pengguna baru", "Borang aduan KEW.PA-9", "Had nilai pelupusan", "Cara hubungi penyelia"]
      };
    }
    if (lastUserMsg.trim() === "hi" || lastUserMsg.trim() === "hello" || lastUserMsg.includes("salam") || lastUserMsg.includes("selamat pagi") || lastUserMsg.includes("selamat petang") || lastUserMsg.includes("selamat sejahtera")) {
      return {
        content: `Selamat sejahtera dan salam perpaduan! Saya Dr. S, Pembantu Pintar Meja Bantuan Pengurusan Aset KPKM.

Bagaimanakah saya boleh membantu urusan pengurusan aset anda hari ini? Sila pilih salah satu daripada topik di bawah atau taip kata kunci soalan anda.`,
        source: "rule",
        suggestions: ["Panduan mendaftar pengguna baru", "Borang aduan KEW.PA-9", "Had nilai pelupusan", "Laporan kehilangan KEW.PA-28"]
      };
    }
    if (lastUserMsg.includes("terima kasih") || lastUserMsg.includes("tq") || lastUserMsg.includes("thank you") || lastUserMsg.includes("ok got it") || lastUserMsg.includes("baiklah") || lastUserMsg.trim() === "ok") {
      return {
        content: `Sama-sama! Senang dapat membantu anda. Sekiranya ada sebarang soalan lain mengenai pengurusan aset alih KPKM, sila taip sahaja di sini pada bila-bila masa. 

Selamat menjalankan tugas dengan jayanya! \u{1F1F2}\u{1F1FE}`,
        source: "rule",
        suggestions: ["Borang aduan KEW.PA-9", "Had nilai pelupusan", "Cara hubungi penyelia"]
      };
    }
    let bestItem = null;
    let maxScore = 0;
    const userWords = lastUserMsg.split(/[\s,.\-?()]+/).filter((w) => w.length > 1);
    for (const item of SEARCH_DATABASE) {
      let score = 0;
      for (const word of userWords) {
        for (const kw of item.keywords) {
          const kwLower = kw.toLowerCase();
          if (kwLower === word) {
            score += 10;
          } else if (kwLower.includes(word) || word.includes(kwLower)) {
            score += 3;
          }
        }
        if (item.title.toLowerCase().includes(word)) {
          score += 5;
        }
      }
      for (const kw of item.keywords) {
        if (lastUserMsg.includes(kw.toLowerCase())) {
          score += 15;
        }
      }
      if (score > maxScore) {
        maxScore = score;
        bestItem = item;
      }
    }
    if (bestItem && maxScore >= 3) {
      let replyText = `### ${bestItem.title}

${bestItem.content}

`;
      if (bestItem.steps && bestItem.steps.length > 0) {
        replyText += `**Tatacara & Tindakan Piawai:**
` + bestItem.steps.map((step, idx) => `\u2022 ${step}`).join("\n");
      }
      const otherItems = SEARCH_DATABASE.filter((item) => item.id !== bestItem.id);
      const suggestions2 = otherItems.slice(0, 3).map((item) => item.title);
      return {
        content: replyText,
        source: "rule",
        suggestions: suggestions2
      };
    }
    let reply = `Maaf, saya kurang pasti maksud soalan anda dalam **Mod Luar Talian** ini. 

Untuk membantu anda dengan cepat, berikut adalah topik-topik panduan rujukan sedia ada di dalam pangkalan data saya. Sila taip kata kunci berikut atau klik butang di bawah:

* \u{1F4DD} **Pendaftaran Akaun Baru** (Taip: **'daftar'** atau **'register'**)
* \u23F1\uFE0F **Isu Sesi Terputus 10 Minit** (Taip: **'sesi'** atau **'logout'**)
* \u{1F527} **Mengisi Aduan Kerosakan** (Taip: **'aduan'** or **'kew.pa-9'**)
* \u{1F4CA} **Klasifikasi Harta Modal vs Inventori** (Taip: **'harta modal'** atau **'inventori'**)
* \u{1F4D1} **Had Nilai Kuasa Melulus Pelupusan** (Taip: **'pelupusan'** atau **'lupus'**)
* \u26A0\uFE0F **Prosedur Kehilangan Aset** (Taip: **'kehilangan'** atau **'hilang'**)
* \u{1F4DE} **Nombor Telefon & Emel Penyelia** (Taip: **'hubungi'** atau **'telefon'**)

Sila taip kata kunci di atas atau pilih salah satu cadangan di bawah!`;
    let suggestions = ["Panduan mendaftar pengguna baru", "Borang aduan KEW.PA-9", "Had nilai pelupusan", "Laporan kehilangan KEW.PA-28"];
    return {
      content: reply,
      source: "rule",
      suggestions
    };
  };
  try {
    const hasKey = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
    if (hasKey) {
      try {
        const client = getGeminiClient();
        const apiMessages = messages.filter((m, idx) => {
          if (idx === 0 && m.sender === "bot") return false;
          return true;
        });
        const formattedContents = apiMessages.map((m) => ({
          role: m.sender === "bot" ? "model" : "user",
          parts: [{ text: m.content }]
        }));
        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: formattedContents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.3,
            topP: 0.95
          }
        });
        const replyText = response.text || "Maaf, saya tidak dapat menjana jawapan pada ketika ini.";
        const replyLower = replyText.toLowerCase();
        const suggestions = [];
        if (replyLower.includes("daftar") || replyLower.includes("register")) {
          suggestions.push("Had masa sesi 10 minit", "Borang aduan KEW.PA-9");
        }
        if (replyLower.includes("aduan") || replyLower.includes("kew.pa-9") || replyLower.includes("rosak")) {
          suggestions.push("Semak status aduan", "Langkah pengesahan selesai");
        }
        if (replyLower.includes("lupus") || replyLower.includes("pelupusan") || replyLower.includes("kew.pa-17")) {
          suggestions.push("Had kuasa melulus pelupusan", "Sijil PEP (KEW.PA-16)");
        }
        if (replyLower.includes("hilang") || replyLower.includes("kehilangan") || replyLower.includes("kew.pa-28")) {
          suggestions.push("Hapuskira di bawah RM5,000", "Bayaran ganti rugi & surcaj");
        }
        if (suggestions.length === 0) {
          suggestions.push("Cara daftar akaun baru", "Klasifikasi Harta Modal vs Inventori", "Hubungi Meja Bantuan");
        }
        return res.json({
          content: replyText,
          source: "ai",
          suggestions: suggestions.slice(0, 3)
        });
      } catch (geminiError) {
        const errorMsg = geminiError.message || String(geminiError);
        console.log(`[Status] Chatbot operating in rule-based fallback mode. (API Status: ${errorMsg.includes("denied") || errorMsg.includes("403") ? "Restricted Access" : "Unavailable"})`);
        const result2 = handleFallback();
        return res.json({
          ...result2,
          isApiError: true,
          apiErrorMessage: errorMsg
        });
      }
    }
    const result = handleFallback();
    return res.json({
      ...result,
      isApiError: !hasKey,
      apiErrorMessage: !hasKey ? "Tiada kunci API Gemini dikonfigurasi di dalam fail persekitaran (.env)." : void 0
    });
  } catch (error) {
    console.error("Critical chat error:", error);
    res.status(500).json({ error: "Sambil menunggu konfigurasi API penuh, draf panduan rule-based sedia diakses.", details: error.message });
  }
});
async function startViteOrProduction() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}
var isMainModule = () => {
  try {
    const currentFilePath = (0, import_url.fileURLToPath)(import_meta.url);
    const mainFilePath = process.argv[1] ? import_path.default.resolve(process.argv[1]) : "";
    return mainFilePath === import_path.default.resolve(currentFilePath) || mainFilePath.endsWith("server.ts") || mainFilePath.endsWith("server.cjs");
  } catch (e) {
    return !process.env.VERCEL;
  }
};
if (isMainModule() && !process.env.VERCEL) {
  startViteOrProduction();
}
var server_default = app;
//# sourceMappingURL=server.cjs.map
