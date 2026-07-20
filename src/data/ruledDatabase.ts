import { RuleNode, FormTemplate, SearchItem } from '../types';

export const SEARCH_DATABASE: SearchItem[] = [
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

export const RULE_DECISION_TREE: Record<string, RuleNode> = {
  root: {
    id: "root",
    title: "Pusat Bantuan SMBPA & SPA",
    text: "Selamat datang ke Pembantu Panduan Pintar Sistem Meja Bantuan Pengurusan Aset (SMBPA). Sila pilih topik utama yang anda perlukan rujukan bantuan:",
    options: [
      { label: "Sistem Meja Bantuan (SMBPA)", nextNodeId: "smbpa_root" },
      { label: "Pendaftaran Aset Alih (SPA)", nextNodeId: "asset_reg_root" },
      { label: "Penyelenggaraan Aset (KEW.PA-9)", nextNodeId: "maint_root" },
      { label: "Pelupusan Aset Alih", nextNodeId: "disposal_root" },
      { label: "Kehilangan & Hapuskira", nextNodeId: "loss_root" },
      { label: "Hubungi Meja Bantuan", nextNodeId: "contact_node" }
    ]
  },
  contact_node: {
    id: "contact_node",
    title: "Hubungi Kami (KPKM Helpdesk)",
    text: "Sekiranya anda menghadapi masalah teknikal yang tidak tersenarai atau agensi/jabatan anda tiada dalam menu pendaftaran, sila hubungi Penyelia SMBPA Bahagian Pentadbiran Kementerian Pertanian dan Keterjaminan Makanan (KPKM):\n\n📍 Alamat:\nBahagian Pentadbiran, Kementerian Pertanian dan Keterjaminan Makanan (KPKM), Wisma Tani, No. 28, Persiaran Perdana, Presint 4, 62624 Putrajaya.\n\n📞 Telefon: 012-528 2706 / 03-8870 1000\n📧 Emel: bantuansppa@kpkm.gov.my\n⏰ Waktu Operasi: Isnin-Jumaat (8.00 pagi - 5.30 petang)",
    backNodeId: "root",
    options: [
      { label: "Kembali ke Menu Utama", nextNodeId: "root" }
    ]
  },
  smbpa_root: {
    id: "smbpa_root",
    title: "Sistem Meja Bantuan (SMBPA) Helpdesk",
    text: "Sistem SMBPA digunakan khas untuk mengurus aduan kerosakan sistem SPPA. Pilih tindakan yang ingin anda ketahui prosedurnya:",
    backNodeId: "root",
    options: [
      { label: "Pendaftaran Akaun Baru", nextNodeId: "smbpa_reg_details" },
      { label: "Log Masuk & Isu Sesi Terputus (10 Minit)", nextNodeId: "smbpa_login_details" },
      { label: "Menghantar Aduan Kerosakan (Borang)", nextNodeId: "smbpa_sub_details" },
      { label: "Menyemak & Mengemas kini Status Aduan", nextNodeId: "smbpa_status_details" },
      { label: "Membuat Pengesahan Selesai Pembaikan", nextNodeId: "smbpa_confirm_details" },
      { label: "Kembali", nextNodeId: "root" }
    ]
  },
  smbpa_reg_details: {
    id: "smbpa_reg_details",
    title: "Panduan Mendaftar Pengguna Baru",
    text: "Ikuti langkah berikut untuk pendaftaran akaun:\n\n1. Klik butang [Daftar Baru] di skrin utama SMBPA.\n2. Pilih Kementerian, Jabatan, dan Agensi melalui senarai dropdown (jika tiada dalam senarai, klik [Hubungi Kami]).\n3. Lengkapkan borang dengan Nama, Jawatan, Gred, dan No. Kad Pengenalan.\n⚠️ NOTA: No. Kad Pengenalan anda (contoh: 850614013052) akan digunakan secara kekal sebagai ID Log Masuk.\n4. Masukkan Kata Laluan (Wajib minimum 8 aksara, gabungan angka, huruf, dan simbol, contoh: abc@1234).\n5. Klik [Daftar], kemudian klik [Ya] pada dialog 'Anda pasti?' yang muncul.\n6. Log masuk akan dilakukan secara automatik sebaik sahaja pendaftaran berjaya.",
    backNodeId: "smbpa_root",
    options: [
      { label: "Lihat Borang Rujukan", nextNodeId: "root", actionType: "form" },
      { label: "Kembali ke Menu SMBPA", nextNodeId: "smbpa_root" }
    ]
  },
  smbpa_login_details: {
    id: "smbpa_login_details",
    title: "Had Sesi Sesi Keselamatan & Log Masuk",
    text: "Langkah Log Masuk:\n1. Masukkan No. Kad Pengenalan (tanpa tanda sempang) dan Kata Laluan di Laman Utama.\n2. Klik butang log masuk (ikon mangga biru).\n\n⚠️ MASALAH SESI KELUAR AUTOMATIK (10 MINIT):\nSistem dibina dengan ciri keselamatan yang melog keluar sesi secara automatik sekiranya tiada aktiviti dalam masa 10 minit.\n\n🛡️ CARA MENGELAKKAN AUTO LOGOUT:\nPergi ke menu [Nama Anda] (top-right) > klik [Kemaskini Profil] > klik tab [Akses Pengguna] > TANDAKAN kotak semak 'sambung sesi secara automatik (auto session)'. Ciri ini akan mengekalkan sesi log masuk anda aktif.",
    backNodeId: "smbpa_root",
    options: [
      { label: "Kembali ke Menu SMBPA", nextNodeId: "smbpa_root" }
    ]
  },
  smbpa_sub_details: {
    id: "smbpa_sub_details",
    title: "Panduan Penghantaran Aduan Kerosakan",
    text: "Untuk menghantar aduan baharu berkaitan sistem SPPA:\n\n1. Klik menu [Borang Aduan] di sebelah kiri (atau butang pintas ikon pensel biru).\n2. Pilih Kategori (dropdown: contoh 'Aplikasi') & Sub Kategori (contoh 'Sistem Pengurusan Aset').\n3. Isikan kotak Keterangan secara terperinci (contoh: 'Ralat paparan semasa menjana laporan KEW.PA-4').\n4. Sertakan Lampiran Aduan sekiranya ada. Anda boleh memuat naik LEBIH daripada satu fail (Format dibenarkan: .jpg, .png, .gif, .doc, .docx, .xls, .xlsx, .pdf, .zip. Saiz had maksimum: 1MB setiap fail).\n5. Klik [Daftar] untuk menghantar aduan. Dialog 'Aduan telah didaftar' akan dipaparkan. Klik [OK].",
    backNodeId: "smbpa_root",
    options: [
      { label: "Lihat Borang Rujukan KEW.PA-9", nextNodeId: "root", actionType: "form" },
      { label: "Kembali ke Menu SMBPA", nextNodeId: "smbpa_root" }
    ]
  },
  smbpa_status_details: {
    id: "smbpa_status_details",
    title: "Status Tindakan & Pengemaskinian Aduan",
    text: "Status aduan dipaparkan dalam tiga fasa utama di bawah menu [Status Permohonan Anda]:\n\n1. 🛠️ [Dalam Tindakan] - Aduan sedang disemak dan dalam tindakan juruteknik.\n2. 🔔 [Pengesahan Selesai] - Kerja pembaikan selesai. Menunggu pengesahan daripada anda selaku pengadu.\n3. ✅ [Selesai] - Aduan disahkan selesai dan ditutup secara rasmi.\n\n⚙️ PENGEMASKINIAN & PEMADAMAN ADUAN:\nJika anda tersalah memasukkan maklumat, anda hanya dibenarkan mengemaskini (Edit) atau memadam (Padam) aduan sekiranya status kes aduan adalah 'BUKA' (iaitu belum diambil tindakan oleh pihak juruteknik). Klik ikon Edit oren pada baris aduan anda untuk bertindak.",
    backNodeId: "smbpa_root",
    options: [
      { label: "Kembali ke Menu SMBPA", nextNodeId: "smbpa_root" }
    ]
  },
  smbpa_confirm_details: {
    id: "smbpa_confirm_details",
    title: "Langkah Membuat Pengesahan Selesai",
    text: "Apabila aduan anda bertukar status kepada [Pengesahan Selesai]:\n\n1. Pergi ke menu [Pengesahan Selesai] di menu kiri.\n2. Klik butang info 'i' biru di lajur tindakan.\n3. Periksa tiga tab utama maklumat: [Borang Aduan] (aduan anda), [Borang Work Order] (tindakan juruteknik), dan [Garis Masa] (sejarah aktiviti).\n4. Jika aduan selesai dengan sempurna: Klik butang [Sahkan] biru. Masukkan Catatan penutupan aduan anda, kemudian klik butang [Ya!] untuk pengesahan penutupan muktamad.\n5. Sekiranya masalah masih berlarutan: Klik butang [Tidak Disahkan] oren untuk memulangkan semula aduan kepada juruteknik.",
    backNodeId: "smbpa_root",
    options: [
      { label: "Kembali ke Menu SMBPA", nextNodeId: "smbpa_root" }
    ]
  },
  asset_reg_root: {
    id: "asset_reg_root",
    title: "Pengurusan Pendaftaran Aset (SPA)",
    text: "Aset Alih Kerajaan adalah semua aset yang boleh dipindahkan dari satu lokasi ke lokasi lain. Mengikut Pekeliling Perbendaharaan Bil. 5 Tahun 2007, ia terbahagi kepada dua:",
    backNodeId: "root",
    options: [
      { label: "Harta Modal (Capital Assets)", nextNodeId: "asset_capital_details" },
      { label: "Inventori (Inventory)", nextNodeId: "asset_inventory_details" },
      { label: "Daftar Perselisihan Penerimaan (KEW.PA-1)", nextNodeId: "asset_discrepancy_details" },
      { label: "Senarai Aset Lokasi (KEW.PA-7)", nextNodeId: "asset_location_details" },
      { label: "Kembali", nextNodeId: "root" }
    ]
  },
  asset_capital_details: {
    id: "asset_capital_details",
    title: "Rujukan Harta Modal (Capital Assets)",
    text: "Harta Modal merujuk kepada:\n\n• Aset alih yang harga perolehan asalnya RM1,000 ke atas setiap satu; ATAU\n• Aset alih yang memerlukan penyelenggaraan berjadual tanpa mengira harga perolehan asal.\n\n📝 Borang Daftar: KEW.PA-2 (Daftar Harta Modal).\nBorang ini terbahagi kepada:\n- Bahagian A: Butiran spesifikasi, perolehan, waranti, penempatan, dan pegawai bertanggungjawab.\n- Bahagian B: Rekod penyelenggaraan pembaikan (KEW.PA-14) dan penambahan/naiktaraf (KEW.PA-2B).\n\n⚠️ PERHATIAN: Pastikan Kategori dan Jenis Aset dipilih dengan tepat semasa pendaftaran kerana ia tidak boleh diubah selepas rekod disimpan ke pangkalan data.",
    backNodeId: "asset_reg_root",
    options: [
      { label: "Lihat Templat Borang KEW.PA-2", nextNodeId: "root", actionType: "form" },
      { label: "Kembali ke Menu Pendaftaran", nextNodeId: "asset_reg_root" }
    ]
  },
  asset_inventory_details: {
    id: "asset_inventory_details",
    title: "Rujukan Aset Inventori (Inventory)",
    text: "Aset Inventori merujuk kepada:\n\n• Aset alih yang harga perolehan asalnya kurang daripada RM1,000 seunit dan tidak memerlukan penyelenggaraan berjadual.\n• KATEGORI KHAS: Semua jenis Perabot (Furniture), Hamparan (Carpets), Hiasan (Decorations), Langsir (Curtains), dan Pinggan Mangkuk (Tableware) didaftarkan sebagai INVENTORI TANPA MENGIRA HARGA perolehan asal seunit.\n\n📝 Borang Daftar: KEW.PA-3 (Daftar Inventori).\n👥 Penempatan Berasingan: Sekiranya anda mendaftarkan inventori yang sama dalam kuantiti banyak (contoh: 10 buah kerusi), anda dibenarkan mendaftarkannya dalam satu borang tunggal KEW.PA-3, tetapi agihan penempatan lokasi bagi setiap unit boleh dikemaskini secara berasingan.",
    backNodeId: "asset_reg_root",
    options: [
      { label: "Lihat Templat Borang KEW.PA-3", nextNodeId: "root", actionType: "form" },
      { label: "Kembali ke Menu Pendaftaran", nextNodeId: "asset_reg_root" }
    ]
  },
  asset_discrepancy_details: {
    id: "asset_discrepancy_details",
    title: "Daftar Perselisihan Aset (KEW.PA-1)",
    text: "Daftar Perselisihan Aset KEW.PA-1 hanya perlu direkodkan apabila berlaku perselisihan semasa penerimaan aset baharu daripada pembekal. Keadaan ini melibatkan:\n\n1. Kuantiti yang kurang daripada kuantiti pesanan.\n2. Spesifikasi aset tidak mengikut kontrak/pesanan perolehan.\n3. Aset didapati rosak, cacat, atau pecah semasa diterima.\n\nLangkah-langkah:\n• Klik modul [Daftar Aset] > [Daftar Perselisihan].\n• Masukkan maklumat No. LO, maklumat Pembekal, Nota Hantaran, dan perihal kerosakan/selisih.\n• Cetak borang KEW.PA-1 untuk dihantar kepada pembekal/pihak pentadbir.\n• Klik butang semak (tanda rait hijau) setelah perselisihan diatasi untuk memasukkan rekod ke dalam arkib selesai.",
    backNodeId: "asset_reg_root",
    options: [
      { label: "Kembali ke Menu Pendaftaran", nextNodeId: "asset_reg_root" }
    ]
  },
  asset_location_details: {
    id: "asset_location_details",
    title: "Senarai Aset di Lokasi (KEW.PA-7)",
    text: "KEW.PA-7 ialah borang yang menyenaraikan semua aset alih kerajaan (Harta Modal dan Inventori) yang ditempatkan di sesebuah lokasi khusus (bilik, makmal, atau dewan).\n\nPeraturan Penting:\n• Borang KEW.PA-7 wajib dicetak dan dipaparkan secara jelas di dalam lokasi berkenaan (biasanya ditampal di belakang pintu bilik).\n• Borang ini mestilah ditandatangani oleh Pegawai Penempatan/Penyelia Lokasi yang bertanggungjawab ke atas keselamatan aset di dalam bilik tersebut.\n• Sekiranya berlaku sebarang penambahan, pengurangan, atau perpindahan aset keluar dari lokasi, borang KEW.PA-7 mestilah dikemaskini, dicetak semula, dan ditandatangani semula dengan kadar segera.",
    backNodeId: "asset_reg_root",
    options: [
      { label: "Kembali ke Menu Pendaftaran", nextNodeId: "asset_reg_root" }
    ]
  },
  maint_root: {
    id: "maint_root",
    title: "Penyelenggaraan & Pembaikan (KEW.PA-9 & KEW.PA-14)",
    text: "Penyelenggaraan aset terbahagi kepada Penyelenggaraan Pencegahan (Preventive - KEW.PA-13) dan Penyelenggaraan Pemulihan (Corrective - KEW.PA-14). Sila pilih topik rujukan kerosakan:",
    backNodeId: "root",
    options: [
      { label: "Aduan Kerosakan Peralatan (KEW.PA-9)", nextNodeId: "maint_complain_flow" },
      { label: "Penyelenggaraan Pemulihan (KEW.PA-14)", nextNodeId: "maint_corrective" },
      { label: "Kembali", nextNodeId: "root" }
    ]
  },
  maint_complain_flow: {
    id: "maint_complain_flow",
    title: "Borang Aduan Kerosakan Peralatan (KEW.PA-9)",
    text: "Borang KEW.PA-9 digunakan oleh kakitangan awam untuk melaporkan kerosakan fizikal pada mana-mana aset alih kerajaan kepada Unit Penyelenggaraan.\n\nAliran Proses:\n1. Kakitangan mengesan kerosakan aset alih (contoh: pendingin hawa bocor, komputer riba rosak skrin).\n2. Log masuk ke sistem SPA > [Modul Penyelenggaraan] > [Selenggara Harta] > Cari aset terbabit menggunakan No. Siri atau Kod Jalur.\n3. Klik tab [Aduan] > Klik [Daftar KEW.PA-9].\n4. Masukkan nama pengguna terakhir, perihal kerosakan secara jelas, syor pegawai aset, dan pilih Nama Pegawai Pelulus (Ketua Jabatan).\n5. Klik [Simpan]. Status aduan akan ditandakan 'Sedang Diproses' sehinggalah diluluskan oleh Pegawai Pelulus.\n6. Setelah diluluskan, borang KEW.PA-9 boleh dicetak dalam format PDF untuk diserahkan kepada juruteknik pembaikan.",
    backNodeId: "maint_root",
    options: [
      { label: "Lihat Borang Rujukan KEW.PA-9", nextNodeId: "root", actionType: "form" },
      { label: "Kembali ke Menu Penyelenggaraan", nextNodeId: "maint_root" }
    ]
  },
  maint_corrective: {
    id: "maint_corrective",
    title: "Daftar Penyelenggaraan Pembaikan (KEW.PA-14)",
    text: "Setiap kerja penyelenggaraan pemulihan atau servis berjadual yang telah selesai dilaksanakan oleh juruteknik luar atau dalaman wajib direkodkan di dalam Daftar KEW.PA-14.\n\nLangkah-langkah Merekod Pembaikan:\n• Pergi ke modul [Penyelenggaraan] > [Selenggara Harta].\n• Pilih aset yang telah diselenggara, klik tab [Penyelenggaraan] > [Daftar Penyelenggaraan] > Klik [Tambah Rekod Penyelenggaraan].\n• Masukkan butiran pembaikan: No. Pesanan Kerajaan, Tarikh Hantar, Tarikh Siap, Kos Penyelenggaraan (RM), Butir-butir Servis/Pembaikan, dan nama Pegawai Bertanggungjawab.\n• Klik [Simpan]. Status aset akan dikemaskini sebagai 'Siap'. Rekod pembaikan ini akan dipaparkan secara automatik di dalam KEW.PA-2 Bahagian B semasa cetakan kad.",
    backNodeId: "maint_root",
    options: [
      { label: "Kembali ke Menu Penyelenggaraan", nextNodeId: "maint_root" }
    ]
  },
  disposal_root: {
    id: "disposal_root",
    title: "Pelupusan Aset Alih Kerajaan",
    text: "Pelupusan bertujuan mengeluarkan aset dari kawalan, simpanan, dan rekod kerajaan mengikut peraturan kewangan. Sila pilih maklumat pelupusan yang diperlukan:",
    backNodeId: "root",
    options: [
      { label: "Justifikasi Pelupusan", nextNodeId: "disposal_justification" },
      { label: "Aliran Kerja Pelupusan (Sijil PEP / KEW.PA-17)", nextNodeId: "disposal_workflow_node" },
      { label: "Had Nilai Kelulusan Pelupusan", nextNodeId: "disposal_limits_node" },
      { label: "Kembali", nextNodeId: "root" }
    ]
  },
  disposal_justification: {
    id: "disposal_justification",
    title: "Justifikasi Pelupusan Aset yang Dibenarkan",
    text: "Aset alih kerajaan hanya boleh dicalonkan untuk pelupusan sekiranya memenuhi sekurang-kurangnya satu daripada kriteria justifikasi berikut:\n\n• Tidak ekonomi dibaiki (kos membaiki terlalu tinggi berbanding nilai semasa aset).\n• Usang atau ketinggalan zaman (obsolete/outdated).\n• Mengalami kerosakan kekal dan tidak boleh digunakan lagi.\n• Melebihi tempoh hayat optimum penggunaan.\n• Tiada sokongan alat ganti di pasaran atau pembekal tidak lagi memberi khidmat sokongan.\n• Disyorkan lupus selepas pemeriksaan aset tahunan (KEW.PA-12).\n• Tidak lagi diperlukan oleh jabatan disebabkan perubahan fungsi kerja atau perubahan teknologi.",
    backNodeId: "disposal_root",
    options: [
      { label: "Kembali ke Menu Pelupusan", nextNodeId: "disposal_root" }
    ]
  },
  disposal_workflow_node: {
    id: "disposal_workflow_node",
    title: "Aliran Kerja Proses Pelupusan Aset",
    text: "Aliran kerja pendaftaran pelupusan oleh Penyelia Pelupusan:\n\n1. KENAL PASTI: Kenal pasti aset yang layak dilupuskan mengikut justifikasi.\n2. PEP (KEW.PA-16): Bagi aset mekanikal, teknikal, dan komputer, Penyelia wajib memohon Perakuan Pelupusan KEW.PA-16 daripada jabatan teknikal yang berkelayakan (contoh: JKR atau Unit ICT).\n3. SENARAI CADANGAN (KEW.PA-17): Sediakan maklumat aset dalam draf Laporan Lembaga Pemeriksa KEW.PA-17.\n4. PEMERIKSAAN FIZIKAL: Lembaga Pemeriksa (minimum 2 orang yang dilantik - KEW.PA-15) melakukan pemeriksaan fizikal ke atas aset, mengesahkan keadaan, dan menandatangani KEW.PA-17.\n5. KEMUKAKAN: Kemukakan laporan KEW.PA-17 lengkap berserta dokumen sokongan (gambar, salinan PEP) kepada Urus Setia Pelupusan Agensi.\n6. KELULUSAN: Urus Setia menentukan Kuasa Melulus berdasarkan had nilai perolehan asal seunit, kemudian memohon kelulusan.\n7. SIJIL PELUPUSAN (KEW.PA-19): Selepas tindakan pelupusan selesai dilaksanakan (jualan, pemusnahan, atau hadiah), sediakan Sijil Pelupusan KEW.PA-19 dalam tempoh 1 bulan untuk dikemukakan kepada Kuasa Melulus bagi tujuan kemaskini rekod pendaftaran aset.",
    backNodeId: "disposal_root",
    options: [
      { label: "Kembali ke Menu Pelupusan", nextNodeId: "disposal_root" }
    ]
  },
  disposal_limits_node: {
    id: "disposal_limits_node",
    title: "Had Peringkat Nilai Kelulusan Pelupusan",
    text: "Peringkat kuasa melulus pelupusan aset alih ditentukan secara ketat mengikut had nilai perolehan asal seunit seperti berikut:\n\n💰 MELEBIHI RM200,000 seunit (atau jumlah pelupusan melebihi RM1,000,000):\n• Kelulusan wajib diperolehi daripada PERBENDAHARAAN MALAYSIA (Kementerian Kewangan).\n\n💰 SEHINGGA RM200,000 seunit (atau jumlah pelupusan sehingga RM1,000,000):\n• Kelulusan diperolehi di peringkat KEMENTERIAN masing-masing (contoh: Ketua Setiausaha Kementerian).\n\n💰 SEHINGGA RM50,000 seunit (atau jumlah pelupusan sehingga RM500,000):\n• Kelulusan diperolehi di peringkat KETUA JABATAN.\n\n💰 SEHINGGA RM25,000 seunit (atau jumlah pelupusan sehingga RM500,000):\n• Kelulusan diperolehi di peringkat KETUA BAHAGIAN di Jabatan.\n\n💰 SEHINGGA RM10,000 seunit (atau jumlah pelupusan sehingga RM100,000):\n• Kelulusan diperolehi di peringkat PENGARAH PEJABAT NEGERI.",
    backNodeId: "disposal_root",
    options: [
      { label: "Kembali ke Menu Pelupusan", nextNodeId: "disposal_root" }
    ]
  },
  loss_root: {
    id: "loss_root",
    title: "Kehilangan & Hapuskira Aset Alih",
    text: "Prosedur wajib yang mesti diambil apabila didapati berlaku kehilangan aset alih kerajaan akibat kecurian, kebakaran, malapetaka, atau kelalaian pegawai:",
    backNodeId: "root",
    options: [
      { label: "Tindakan Awal & Laporan Polis (24 Jam)", nextNodeId: "loss_initial_action" },
      { label: "Laporan Awal KEW.PA-28 (2 Hari Bekerja)", nextNodeId: "loss_kewpa28" },
      { label: "Jawatankuasa Penyiasat & Laporan Akhir (KEW.PA-30)", nextNodeId: "loss_investigation" },
      { label: "Hapuskira & Bayaran Balik Di Bawah RM5,000", nextNodeId: "loss_reimbursement_details" },
      { label: "Kembali", nextNodeId: "root" }
    ]
  },
  loss_initial_action: {
    id: "loss_initial_action",
    title: "Tindakan Awal & Laporan Polis Segera",
    text: "Apabila kehilangan dikesan, tindakan segera berikut mestilah diambil:\n\n1. LAPOR SERTA-MERTA: Pegawai yang mengesan kehilangan aset wajib melaporkan perkara itu secara lisan atau bertulis dengan serta-merta kepada Ketua Jabatan.\n2. LAPORAN POLIS (24 JAM): Ketua Jabatan atau wakil yang diberi kuasa hendaklah membuat laporan polis dalam tempoh 24 jam dari waktu kehilangan mula-mula diketahui.\n3. PENYIASATAN AWAL: Kunci lokasi, ambil gambar tempat kejadian, dan simpan rekod fizikal yang boleh dijadikan bahan bukti siasatan.",
    backNodeId: "loss_root",
    options: [
      { label: "Kembali ke Menu Kehilangan", nextNodeId: "loss_root" }
    ]
  },
  loss_kewpa28: {
    id: "loss_kewpa28",
    title: "Laporan Awal Kehilangan KEW.PA-28",
    text: "Laporan Awal Kehilangan KEW.PA-28 adalah borang rasmi untuk memaklumkan kehilangan aset kepada pihak pengurusan tertinggi Kementerian Kewangan.\n\nHad Masa Wajib:\n• Ketua Jabatan mestilah menyediakan borang KEW.PA-28 lengkap dan mengemukakannya kepada Pegawai Pengawal Kementerian serta Urus Setia Perbendaharaan Malaysia (Bahagian Pengurusan Aset Awam) dalam tempoh 2 hari bekerja selepas kehilangan dikesan.\n• Borang KEW.PA-28 mestilah disertakan dengan salinan laporan polis yang telah dibuat.\n\n⚠️ NOTA SMBPA: Sistem akan memberi isyarat amaran berwarna merah pada senarai sekiranya penyediaan laporan awal melebihi tempoh 24 jam dari aduan pertama dilaporkan oleh kakitangan.",
    backNodeId: "loss_root",
    options: [
      { label: "Lihat Templat KEW.PA-28", nextNodeId: "root", actionType: "form" },
      { label: "Kembali ke Menu Kehilangan", nextNodeId: "loss_root" }
    ]
  },
  loss_investigation: {
    id: "loss_investigation",
    title: "Lantikan Jawatankuasa Penyiasat (KEW.PA-29 & 30)",
    text: "Penyiasatan formal wajib dilakukan untuk mengenalpasti punca kehilangan dan pegawai bertanggungjawab:\n\n1. LANTIKAN (KEW.PA-29):\nPegawai Pengawal Kementerian hendaklah melantik Jawatankuasa Penyiasat dalam tempoh 2 minggu dari tarikh laporan awal diterima, menggunakan borang KEW.PA-29.\n📌 Syarat Keanggotaan: Jawatankuasa wajib dianggotai oleh sekurang-kurangnya 2 orang pegawai awam yang tidak terlibat secara langsung dalam pengurusan aset terbabit.\n\n2. LAPORAN AKHIR (KEW.PA-30):\nJawatankuasa Penyiasat hendaklah menjalankan siasatan penuh (melawat lokasi, menemu bual saksi) dan mengemukakan Laporan Akhir Kehilangan KEW.PA-30 kepada Urus Setia Kehilangan dalam tempoh 2 bulan dari tarikh pelantikan.\n📌 Laporan Akhir ini akan mengandungi kesimpulan punca kehilangan serta syor sama ada pegawai yang cuai patut dikenakan tindakan surcaj/ganti rugi.",
    backNodeId: "loss_root",
    options: [
      { label: "Kembali ke Menu Kehilangan", nextNodeId: "loss_root" }
    ]
  },
  loss_reimbursement_details: {
    id: "loss_reimbursement_details",
    title: "Had Hapuskira & Pembayaran Balik Di Bawah RM5,000",
    text: "Peraturan hapuskira dan kaedah ganti rugi (pembayaran balik):\n\n💰 PENINGKATAN PROSES (DI BAWAH RM5,000):\nKementerian Kewangan Malaysia memperkenalkan kaedah hapuskira pantas bagi kes kehilangan yang nilai semasa asetnya adalah KURANG daripada RM5,000 seunit. Sekiranya siasatan awal membuktikan ada kecuaian ringan dan pegawai bersetuju membuat bayaran ganti rugi mengikut nilai semasa, kelulusan hapuskira dan pembayaran balik boleh diselesaikan terus di peringkat Ketua Agensi/Ketua Pengarah tanpa perlu melalui jawatankuasa panjang.\n\n⚖️ TINDAKAN SURCAJ (CUAI SERIUS):\nSekiranya nilai semasa aset melebihi RM5,000 seunit, ATAU pegawai menolak bayaran ganti rugi sukarela walaupun bukti kelalaian adalah jelas, kes akan dibawa ke Pihak Berkuasa Tatatertib untuk tindakan surcaj rasmi. Sijil Hapus Kira KEW.PA-31 hanya akan dikeluarkan selepas pembayaran balik disahkan diterima atau surcaj diluluskan.",
    backNodeId: "loss_root",
    options: [
      { label: "Kembali ke Menu Kehilangan", nextNodeId: "loss_root" }
    ]
  }
};

export const FORM_TEMPLATES_DATABASE: FormTemplate[] = [
  {
    id: "kew_pa_1",
    code: "KEW.PA-1",
    title: "Daftar Perselisihan Aset Alih",
    description: "Digunakan bagi melaporkan perselisihan kuantiti, kerosakan fizikal, atau spesifikasi tidak sepadan semasa menerima aset baharu daripada pembekal.",
    fields: [
      { name: "no_lo", label: "No. Pesanan Kerajaan (L.O.)", desc: "Nombor rujukan pesanan kerajaan rasmi yang dikeluarkan." },
      { name: "tarikh_lo", label: "Tarikh LO", desc: "Tarikh pesanan kerajaan dikeluarkan kepada pembekal." },
      { name: "pembekal", label: "Nama Pembekal", desc: "Nama syarikat/kontraktor yang membekalkan aset alih." },
      { name: "butiran_aset", label: "Butiran Terimaan Aset", desc: "Nama aset, kuantiti dipesan, kuantiti diterima, dan jenis perselisihan dikesan." },
      { name: "catatan_kerosakan", label: "Sebab Perselisihan / Perihal Kerosakan", desc: "Keterangan kerosakan fizikal atau perbezaan spesifikasi dengan LO." }
    ],
    notes: [
      "Wajib didaftarkan oleh kerani aset sekiranya penerimaan barang tidak menepati pesanan.",
      "Mesti ditandatangani oleh Pegawai Penerima dan disahkan oleh Ketua Jabatan.",
      "Setelah tindakan pembetulan (gantian aset) diselesaikan oleh pembekal, rekod dipindahkan ke arkib."
    ],
    referenceSection: "Manual SPA Bab C - Perkara 2.4 (Muka Surat 20)"
  },
  {
    id: "kew_pa_2",
    code: "KEW.PA-2",
    title: "Daftar Harta Modal (Capital Assets)",
    description: "Borang daftar induk bagi aset alih kerajaan bernilai RM1,000 ke atas seunit atau aset yang memerlukan penyelenggaraan berjadual.",
    fields: [
      { name: "no_siri_daftar", label: "No. Siri Pendaftaran", desc: "Nombor siri unik aset dijana oleh sistem (Contoh: KKM/BBP09/H/07/123)." },
      { name: "kategori", label: "Kategori / Sub Kategori", desc: "Klasifikasi kumpulan aset (contoh: Peralatan ICT / Komputer Meja)." },
      { name: "jenama_model", label: "Jenama dan Model", desc: "Jenama dan kod model aset (contoh: DELL OPTIPLEX 5100)." },
      { name: "kos", label: "Kos Perolehan (RM)", desc: "Harga perolehan asal seunit dalam Ringgit Malaysia (hanya angka)." },
      { name: "pegawai_bertanggungjawab", label: "Pegawai Bertanggungjawab", desc: "Pegawai yang dilantik menyelia aset alih berkenaan." },
      { name: "penempatan", label: "Penempatan Semasa", desc: "Lokasi fizikal aset (kod lokasi) dan tarikh ditempatkan." }
    ],
    notes: [
      "Aset bernilai RM1,000 dan ke atas wajib menggunakan borang KEW.PA-2.",
      "Terbahagi kepada Bahagian A (Butiran Am) dan Bahagian B (Rekod Penyelenggaraan Pembaikan & Servis).",
      "Kategori dan jenis aset tidak boleh dipinda setelah disahkan oleh Pegawai Pengesah Daftar Aset."
    ],
    referenceSection: "Manual SPA Bab C - Perkara 2.5 (Muka Surat 22)"
  },
  {
    id: "kew_pa_3",
    code: "KEW.PA-3",
    title: "Daftar Inventori (Inventory Register)",
    description: "Borang pendaftaran bagi aset alih kerajaan bernilai kurang daripada RM1,000 seunit, serta semua jenis perabot dan hiasan tanpa mengira kos.",
    fields: [
      { name: "butiran_barang", label: "Butiran Barangan", desc: "Nama aset atau barangan inventori (contoh: Kerusi Pejabat Beroda)." },
      { name: "kos_seunit", label: "Kos Seunit (RM)", desc: "Kos pembelian bagi satu unit inventori." },
      { name: "kuantiti_aset", label: "Kuantiti Diinventorikan", desc: "Jumlah kuantiti aset yang didaftarkan di dalam satu borang penerimaan." },
      { name: "tarikh_terima", label: "Tarikh Terima", desc: "Tarikh barangan diterima secara fizikal daripada pembekal." },
      { name: "lokasi", label: "Lokasi / Penempatan", desc: "Lokasi bilik/ruangan tempat inventori diletakkan." }
    ],
    notes: [
      "Inventori bernilai di bawah RM1,000 menggunakan borang KEW.PA-3.",
      "Perabot, langsir, hamparan, dan pinggan mangkuk didaftarkan sebagai INVENTORI tanpa mengira harga perolehan.",
      "Boleh didaftarkan secara kumpulan (kuantiti banyak) dalam satu borang tetapi agihan lokasi berasingan dibenarkan."
    ],
    referenceSection: "Manual SPA Bab C - Perkara 2.7 (Muka Surat 25)"
  },
  {
    id: "kew_pa_9",
    code: "KEW.PA-9",
    title: "Borang Aduan Kerosakan Aset Alih",
    description: "Digunakan oleh pengguna/kakitangan untuk melaporkan kerosakan fizikal aset alih kepada unit penyelenggaraan demi pembaikan segera.",
    fields: [
      { name: "nama_pengadu", label: "Nama Kakitangan Pengadu", desc: "Nama kakitangan awam yang melaporkan kerosakan." },
      { name: "no_siri_aset", label: "No. Siri Pendaftaran Aset", desc: "No. siri daftar KEW.PA-2 atau KEW.PA-3 bagi aset yang rosak." },
      { name: "perihal_kerosakan", label: "Perihal Kerosakan", desc: "Keterangan keadaan kerosakan (contoh: 'Skrin berkelip-kelip dan tiada paparan keluar')." },
      { name: "syor_pegawai", label: "Syor Pegawai Aset", desc: "Cadangan tindakan awal pembaikan oleh Pegawai Aset." },
      { name: "nama_pelulus", label: "Nama Pegawai Pelulus", desc: "Ketua Jabatan yang diberi kuasa meluluskan perbelanjaan pembaikan." }
    ],
    notes: [
      "Mesti diisi oleh pengadu sebaik sahaja menyedari kerosakan.",
      "Aduan dihantar secara digital melalui sistem SMBPA.",
      "Status aduan bertukar daripada 'Sedang Diproses' kepada 'Lulus' sebelum tindakan pembaikan fizikal dimulakan."
    ],
    referenceSection: "Manual SMBPA Bab 7 (Muka Surat 10) / Manual SPA Bab F - Perkara 5 (Muka Surat 53)"
  },
  {
    id: "kew_pa_16",
    code: "KEW.PA-16",
    title: "Sijil Perakuan Pelupusan (PEP)",
    description: "Sijil Perakuan Teknikal yang wajib disediakan bagi melupuskan aset mekanikal, teknikal, perkakasan ICT, elektrikal, atau kenderaan.",
    fields: [
      { name: "no_rujukan_pep", label: "No. Rujukan PEP", desc: "No rujukan sijil rasmi yang dikeluarkan oleh agensi teknikal bertauliah (contoh: JKR atau Unit ICT)." },
      { name: "jarak_km", label: "Had Penggunaan (Jarak KM / Jam)", desc: "Jumlah had jarak (KM) bagi kenderaan atau jam penggunaan bagi enjin teknikal." },
      { name: "kos_penyelenggaraan_lepas", label: "Jumlah Kos Penyelenggaraan Terdahulu", desc: "Jumlah kos kumulatif pembaikan yang telah dibelanjakan ke atas aset ini (dijana auto dari sistem)." },
      { name: "anggaran_kos_sekarang", label: "Anggaran Kos Pembaikan Semasa", desc: "Kos yang diperlukan sekiranya aset ingin dibaiki sekarang." },
      { name: "sebab_lupus", label: "Sebab Diperakukan Lupus", desc: "Justifikasi teknikal mengapa aset tidak lagi selamat/ekonomi digunakan." }
    ],
    notes: [
      "Wajib untuk pelupusan aset teknikal, mekanikal, perkakasan ICT, dan kenderaan.",
      "Sijil PEP dikeluarkan oleh dua orang Pegawai Peraku Teknikal daripada agensi teknikal kerajaan (contoh: JKR, Jabatan Multimedia).",
      "PEP mestilah masih sah tempoh semasa permohonan pelupusan dikemukakan."
    ],
    referenceSection: "Manual SPA Bab H - Perkara 4.3 (Muka Surat 79)"
  },
  {
    id: "kew_pa_28",
    code: "KEW.PA-28",
    title: "Laporan Awal Kehilangan Aset Alih Kerajaan",
    description: "Borang wajib diisi bagi memaklumkan kehilangan aset alih kerajaan kepada Pegawai Pengawal dan Urus Setia Perbendaharaan Malaysia.",
    fields: [
      { name: "nama_pengadu", label: "Nama Pegawai / Kakitangan", desc: "Nama pengadu yang mula-mula menyedari kehilangan aset." },
      { name: "tarikh_hilang", label: "Tarikh & Masa Kejadian", desc: "Tarikh dan masa anggaran kehilangan berlaku." },
      { name: "tempat_kejadian", label: "Tempat Kejadian", desc: "Lokasi fizikal kejadian kecurian/kehilangan berlaku (contoh: Bilik Mesyuarat Utama)." },
      { name: "bagaimana_berlaku", label: "Bagaimana Kejadian Berlaku", desc: "Kronologi ringkas atau penerangan bagaimana kehilangan dikesan." },
      { name: "laporan_polis", label: "No. Rujukan Laporan Polis", desc: "No rujukan laporan polis yang dibuat dalam tempoh 24 jam." }
    ],
    notes: [
      "Mesti disediakan oleh Ketua Jabatan dan dihantar dalam tempoh 2 hari bekerja dari tarikh kehilangan dikesan.",
      "Wajib disertakan bersama salinan laporan polis asal.",
      "Sistem akan memberi amaran merah sekiranya laporan awal lambat difailkan."
    ],
    referenceSection: "Manual SPA Bab I - Perkara 2.1 (Muka Surat 103) / Manual SPA Bab I - Perkara 10.1 (Muka Surat 119)"
  }
];
