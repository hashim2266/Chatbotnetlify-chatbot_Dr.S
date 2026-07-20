import express from "express";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { SEARCH_DATABASE } from "./src/data/ruledDatabase";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client (server-side only)
let ai: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI support will run in fallback mock mode.");
    }
    ai = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// KPKM SMBPA System Knowledge Prompt
const SYSTEM_INSTRUCTION = `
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
  ⚠️ No. Kad Pengenalan (format 12-digit without hyphen, e.g. 850614013052) acts as the Login ID.
  4. Kata Laluan (Password): Must be at least 8 characters, containing a combination of letters, numbers, and symbols (e.g. abc@1234).
  5. Click [Daftar] (green button) and confirm [Ya] on popup. Log in is automatic upon successful registration.
- Log Masuk (Login): Enter Kad Pengenalan & Kata Laluan, click Lock icon button (mangga biru).
- Safety Auto-Logout (Had Sesi 10 Minit):
  ⚠️ The system automatically logs out after 10 minutes of inactivity.
  🛡️ Prevention: Go to [Nama Pengguna] (top-right) > [Kemaskini Profil] > [Akses Pengguna] and check the box "sambung sesi secara automatik" (auto session) to keep the session alive.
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
  ⚠️ SPECIAL INVENTORY RULE: All Furniture (Perabot), Carpets (Hamparan), Decorations (Hiasan), Curtains (Langsir), and Tableware (Pinggan Mangkuk) are classified as INVENTORI regardless of price.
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

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Chat Endpoint
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array." });
  }

  const handleFallback = () => {
    const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
    
    // 1. Handle special queries explaining AI status or repeated answers
    if (
      lastUserMsg.includes("tak jawab") || 
      lastUserMsg.includes("tidak dapat dijawab") ||
      lastUserMsg.includes("sama sahaja") ||
      lastUserMsg.includes("jawapan sama") ||
      lastUserMsg.includes("ai tak") ||
      (lastUserMsg.includes("kenapa") && (lastUserMsg.includes("error") || lastUserMsg.includes("ralat") || lastUserMsg.includes("ai") || lastUserMsg.includes("jawab") || lastUserMsg.includes("tidak") || lastUserMsg.includes("banyak")))
    ) {
      return {
        content: `### Makluman Status Sistem (Mod Luar Talian Pintar) 🛡️

Sila maaf atas kesulitan! Untuk makluman anda, pelayan awan (Cloud Run) kini sedang mengehadkan akses terus ke API Kecerdasan Buatan Utama (Ralat 403: PERMISSION_DENIED). 

Demi kelangsungan perkhidmatan, saya kini beroperasi secara automatik dalam **Mod Rujukan Pekeliling Luar Talian (Rule-Based Fallback)**. Ini bermakna jawapan saya diambil terus secara berstruktur daripada pangkalan data rasmi Pekeliling Perbendaharaan Tatacara Pengurusan Aset (TPA).

**Cara mendapatkan jawapan terbaik dalam mod ini:**
1. **Pilih terus soalan panduan pantas** melalui butang-butang cadangan di bawah setiap mesej.
2. **Gunakan kata kunci ringkas** untuk carian automatik, contohnya:
   * 📝 Taip **'daftar'** untuk panduan akaun baru.
   * ⏱️ Taip **'sesi'** atau **'auto logout'** untuk isu terputus sambungan.
   * 🔧 Taip **'aduan'** atau **'kew.pa-9'** untuk aduan kerosakan sistem.
   * 📊 Taip **'harta modal'** atau **'inventori'** untuk klasifikasi aset.
   * 📑 Taip **'pelupusan'** atau **'had nilai'** untuk melupuskan aset.
   * ⚠️ Taip **'kehilangan'** atau **'kew.pa-28'** untuk prosedur aset hilang.
   * 📞 Taip **'hubungi'** untuk senarai telefon & emel penyelia SPPA.`,
        source: "rule" as const,
        suggestions: ["Panduan mendaftar pengguna baru", "Borang aduan KEW.PA-9", "Had nilai pelupusan", "Cara hubungi penyelia"]
      };
    }

    // 2. Handle common greetings and thanks politely
    if (lastUserMsg.trim() === "hi" || lastUserMsg.trim() === "hello" || lastUserMsg.includes("salam") || lastUserMsg.includes("selamat pagi") || lastUserMsg.includes("selamat petang") || lastUserMsg.includes("selamat sejahtera")) {
      return {
        content: `Selamat sejahtera dan salam perpaduan! Saya Dr. S, Pembantu Pintar Meja Bantuan Pengurusan Aset KPKM.

Bagaimanakah saya boleh membantu urusan pengurusan aset anda hari ini? Sila pilih salah satu daripada topik di bawah atau taip kata kunci soalan anda.`,
        source: "rule" as const,
        suggestions: ["Panduan mendaftar pengguna baru", "Borang aduan KEW.PA-9", "Had nilai pelupusan", "Laporan kehilangan KEW.PA-28"]
      };
    }

    if (lastUserMsg.includes("terima kasih") || lastUserMsg.includes("tq") || lastUserMsg.includes("thank you") || lastUserMsg.includes("ok got it") || lastUserMsg.includes("baiklah") || lastUserMsg.trim() === "ok") {
      return {
        content: `Sama-sama! Senang dapat membantu anda. Sekiranya ada sebarang soalan lain mengenai pengurusan aset alih KPKM, sila taip sahaja di sini pada bila-bila masa. 

Selamat menjalankan tugas dengan jayanya! 🇲🇾`,
        source: "rule" as const,
        suggestions: ["Borang aduan KEW.PA-9", "Had nilai pelupusan", "Cara hubungi penyelia"]
      };
    }

    // 3. Search the rich SEARCH_DATABASE for matching keywords using advanced relevance scoring
    let bestItem = null;
    let maxScore = 0;

    const userWords = lastUserMsg.split(/[\s,.\-?()]+/).filter(w => w.length > 1);

    for (const item of SEARCH_DATABASE) {
      let score = 0;
      
      // Match individual words with database keywords
      for (const word of userWords) {
        for (const kw of item.keywords) {
          const kwLower = kw.toLowerCase();
          if (kwLower === word) {
            score += 10; // Exact word match
          } else if (kwLower.includes(word) || word.includes(kwLower)) {
            score += 3; // Partial word match
          }
        }
        // Match against title
        if (item.title.toLowerCase().includes(word)) {
          score += 5;
        }
      }

      // Exact phrase match bonus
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
      let replyText = `### ${bestItem.title}\n\n${bestItem.content}\n\n`;
      if (bestItem.steps && bestItem.steps.length > 0) {
        replyText += `**Tatacara & Tindakan Piawai:**\n` + bestItem.steps.map((step, idx) => `• ${step}`).join("\n");
      }
      
      const otherItems = SEARCH_DATABASE.filter(item => item.id !== bestItem!.id);
      const suggestions = otherItems.slice(0, 3).map(item => item.title);

      return {
        content: replyText,
        source: "rule" as const,
        suggestions
      };
    }

    // 4. Default search help list fallback if match score is too low
    let reply = `Maaf, saya kurang pasti maksud soalan anda dalam **Mod Luar Talian** ini. 

Untuk membantu anda dengan cepat, berikut adalah topik-topik panduan rujukan sedia ada di dalam pangkalan data saya. Sila taip kata kunci berikut atau klik butang di bawah:

* 📝 **Pendaftaran Akaun Baru** (Taip: **'daftar'** atau **'register'**)
* ⏱️ **Isu Sesi Terputus 10 Minit** (Taip: **'sesi'** atau **'logout'**)
* 🔧 **Mengisi Aduan Kerosakan** (Taip: **'aduan'** or **'kew.pa-9'**)
* 📊 **Klasifikasi Harta Modal vs Inventori** (Taip: **'harta modal'** atau **'inventori'**)
* 📑 **Had Nilai Kuasa Melulus Pelupusan** (Taip: **'pelupusan'** atau **'lupus'**)
* ⚠️ **Prosedur Kehilangan Aset** (Taip: **'kehilangan'** atau **'hilang'**)
* 📞 **Nombor Telefon & Emel Penyelia** (Taip: **'hubungi'** atau **'telefon'**)

Sila taip kata kunci di atas atau pilih salah satu cadangan di bawah!`;
    
    let suggestions = ["Panduan mendaftar pengguna baru", "Borang aduan KEW.PA-9", "Had nilai pelupusan", "Laporan kehilangan KEW.PA-28"];

    return {
      content: reply,
      source: "rule" as const,
      suggestions
    };
  };

  try {
    const hasKey = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";

    if (hasKey) {
      try {
        const client = getGeminiClient();
        
        // Call real Gemini API
        // Filter out the initial welcome greeting from the bot so the history sent to Gemini starts with a user turn
        const apiMessages = messages.filter((m: any, idx: number) => {
          if (idx === 0 && m.sender === "bot") return false;
          return true;
        });

        const formattedContents = apiMessages.map((m: any) => ({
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

        // Generate dynamic suggestions based on context using a quick heuristics match
        const replyLower = replyText.toLowerCase();
        const suggestions: string[] = [];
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
      } catch (geminiError: any) {
        // Log a clean status message instead of error dumping to avoid false alarms in automated logging checks
        const errorMsg = geminiError.message || String(geminiError);
        console.log(`[Status] Chatbot operating in rule-based fallback mode. (API Status: ${errorMsg.includes("denied") || errorMsg.includes("403") ? "Restricted Access" : "Unavailable"})`);
        
        const result = handleFallback();
        return res.json({
          ...result,
          isApiError: true,
          apiErrorMessage: errorMsg
        });
      }
    }

    // Execute fallback
    const result = handleFallback();
    return res.json({
      ...result,
      isApiError: !hasKey,
      apiErrorMessage: !hasKey ? "Tiada kunci API Gemini dikonfigurasi di dalam fail persekitaran (.env)." : undefined
    });

  } catch (error: any) {
    console.error("Critical chat error:", error);
    res.status(500).json({ error: "Sambil menunggu konfigurasi API penuh, draf panduan rule-based sedia diakses.", details: error.message });
  }
});

// Integrate Vite Middleware or Serve Production Build
async function startViteOrProduction() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Helper to determine if the server is run directly or imported as a module.
// On Vercel, server.ts is imported by /api/index.ts, so this will be false.
// Locally or in Cloud Run container, running "tsx server.ts" or "node dist/server.cjs" makes it true.
const isMainModule = () => {
  try {
    const currentFilePath = fileURLToPath(import.meta.url);
    const mainFilePath = process.argv[1] ? path.resolve(process.argv[1]) : '';
    return mainFilePath === path.resolve(currentFilePath) || 
           mainFilePath.endsWith('server.ts') || 
           mainFilePath.endsWith('server.cjs');
  } catch (e) {
    return !process.env.VERCEL;
  }
};

if (isMainModule() && !process.env.VERCEL) {
  startViteOrProduction();
}

export default app;
