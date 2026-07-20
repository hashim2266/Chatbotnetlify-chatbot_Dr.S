import { useState } from 'react';
import Header from './components/Header';
import GuidanceTree from './components/GuidanceTree';
import SearchIndex from './components/SearchIndex';
import FormHelper from './components/FormHelper';
import ChatInterface from './components/ChatInterface';
import { HelpCircle, FileText, Search, MessageSquare, Phone, Mail, Clock, MapPin, ExternalLink, ShieldCheck, Library } from 'lucide-react';
import kpkmLogo from './assets/images/kpkm_logo_1784438934294.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('chat');
  const [selectedFormCode, setSelectedFormCode] = useState<string>('KEW.PA-2');

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans antialiased text-slate-100 selection:bg-amber-500/20">
      {/* Branded Header */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Kata Pengantar / Preface */}
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
          <div className="flex-shrink-0 flex justify-center items-center bg-white p-2 rounded-2xl shadow-inner border border-slate-800">
            <img 
              src={kpkmLogo} 
              alt="Logo KPKM" 
              className="h-20 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <span className="text-3xs font-extrabold text-amber-500 tracking-widest uppercase bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md w-max mx-auto md:mx-0">
                KATA PENGANTAR (PREFACE)
              </span>
              <span className="text-3xs text-slate-500 font-mono">
                Sistem Meja Bantuan Pengurusan Aset KPKM
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-100 tracking-tight font-sans">
              Portal Interaktif Sokongan Sistem Pengurusan Aset (SPPA)
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
              Selamat datang ke portal meja bantuan pintar. Di sini anda boleh meneroka panduan aliran interaktif tatacara aset alih, melakukan carian rujukan pantas pekeliling perbendaharaan, memapar draf borang KEW.PA, serta bersembang secara langsung dengan kecerdasan buatan (AI) kami untuk sebarang maklum balas pantas.
            </p>
            <div className="pt-2 text-xs text-amber-500 font-semibold flex items-center justify-center md:justify-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              <span>Disediakan oleh Bahagian Pentadbiran KPKM</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* LEFT SIDEBAR: Navigation & Static Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Navigation Tabs Menu */}
            <div className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl p-4 space-y-1">
              <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider mb-3 block px-2.5">
                MODUL MEJA BANTUAN
              </span>
              
              <button
                onClick={() => setActiveTab('guided')}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'guided'
                    ? 'bg-amber-600/15 border-l-4 border-l-amber-500 text-amber-400 font-bold'
                    : 'text-slate-400 hover:bg-slate-800/40 border-l-4 border-l-transparent hover:text-slate-200'
                }`}
              >
                <HelpCircle className="w-5 h-5 shrink-0" />
                <span>Panduan Aliran</span>
              </button>

              <button
                onClick={() => setActiveTab('search')}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'search'
                    ? 'bg-amber-600/15 border-l-4 border-l-amber-500 text-amber-400 font-bold'
                    : 'text-slate-400 hover:bg-slate-800/40 border-l-4 border-l-transparent hover:text-slate-200'
                }`}
              >
                <Search className="w-5 h-5 shrink-0" />
                <span>Carian Prosedur</span>
              </button>

              <button
                onClick={() => setActiveTab('forms')}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'forms'
                    ? 'bg-amber-600/15 border-l-4 border-l-amber-500 text-amber-400 font-bold'
                    : 'text-slate-400 hover:bg-slate-800/40 border-l-4 border-l-transparent hover:text-slate-200'
                }`}
              >
                <FileText className="w-5 h-5 shrink-0" />
                <span>Rujukan Borang</span>
              </button>

              <button
                onClick={() => setActiveTab('chat')}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'chat'
                    ? 'bg-amber-600/15 border-l-4 border-l-amber-500 text-amber-400 font-bold'
                    : 'text-slate-400 hover:bg-slate-800/40 border-l-4 border-l-transparent hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-5 h-5 shrink-0" />
                <span>Tanya AI Support</span>
              </button>
            </div>

            {/* Helpdesk Static Contacts Info */}
            <div className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl p-5 space-y-4">
              <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider block border-b border-slate-800 pb-2">
                Hubungi Penyelia SPPA
              </span>
              
              <div className="space-y-3.5 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-slate-400 leading-normal">
                    Bahagian Pentadbiran, Kementerian Pertanian dan Keterjaminan Makanan (KPKM), Wisma Tani, No. 28, Persiaran Perdana, Presint 4, 62624 Putrajaya.
                  </span>
                </div>
                
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-slate-300 font-mono font-medium">012-528 2706 / 03-8870 1000</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-slate-300 font-mono font-medium">bantuansppa@kpkm.gov.my</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-slate-400 leading-normal">
                    Isnin - Jumaat<br />
                    8.00 pagi - 5.30 petang<br />
                    <span className="text-slate-500 italic">(Am & Weekend Tutup)</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Ministry references badge card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-xl">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-amber-500" />
                <span className="text-xs font-bold text-slate-200 tracking-wide font-sans">Kepatuhan Kebangsaan</span>
              </div>
              <p className="text-3xs text-slate-400 leading-relaxed font-mono uppercase">
                Tatacara Pengurusan Aset Alih Kerajaan (TPA) dijaga di bawah ketetapan Perbendaharaan Bil. 5 Tahun 2007.
              </p>
            </div>

          </div>

          {/* MAIN MODULE PANE */}
          <div className="lg:col-span-3">
            {activeTab === 'guided' && (
              <GuidanceTree
                onSelectFormCode={setSelectedFormCode}
                onSetTab={setActiveTab}
              />
            )}

            {activeTab === 'search' && (
              <SearchIndex
                onSelectFormCode={setSelectedFormCode}
                onSetTab={setActiveTab}
              />
            )}

            {activeTab === 'forms' && (
              <FormHelper
                selectedFormCode={selectedFormCode}
                onSelectFormCode={setSelectedFormCode}
              />
            )}

            {activeTab === 'chat' && (
              <ChatInterface />
            )}
          </div>

        </div>
      </main>

      {/* KPKM standard portal footer */}
      <footer className="bg-slate-950 text-slate-600 py-6 border-t border-slate-900 shrink-0 text-center text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="text-slate-500 font-sans font-medium">
            Hak Cipta Terpelihara © 2026 Bahagian Pentadbiran, Kementerian Pertanian dan Keterjaminan Makanan (KPKM).
          </p>
          <p className="text-3xs text-slate-600">
            Sistem Meja Bantuan Pengurusan Aset (SMBPA KPKM) • Disediakan oleh MHMH Bahagian Pentadbiran KPKM • SPPA Support Portal v2.0-Built
          </p>
        </div>
      </footer>
    </div>
  );
}
