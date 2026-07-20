import { ShieldCheck, HelpCircle, PhoneCall, FileText } from 'lucide-react';
import kpkmLogo from '../assets/images/kpkm_logo_1784438934294.jpg';

export default function Header() {
  return (
    <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Brand/Logo Section */}
          <div className="flex items-center space-x-3.5">
            <div className="p-1.5 bg-white border border-slate-700 rounded-xl flex items-center justify-center">
              <img 
                src={kpkmLogo} 
                alt="Logo KPKM" 
                className="w-9 h-9 object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold tracking-widest text-amber-500 uppercase">Kementerian Pertanian dan Keterjaminan Makanan</span>
                <span className="inline-flex items-center rounded-full bg-slate-800 px-1.5 py-0.5 text-3xs font-medium text-slate-400 ring-1 ring-inset ring-slate-700/50">Rasmi</span>
              </div>
              <h1 className="text-lg font-bold text-slate-100 font-sans tracking-tight">
                Sistem Meja Bantuan Pengurusan Aset <span className="text-amber-500 font-mono text-sm font-semibold">(SMBPA KPKM)</span>
              </h1>
            </div>
          </div>

          {/* Quick Stats / Info Rail */}
          <div className="flex items-center space-x-4 text-xs font-mono text-slate-400">
            <div className="flex items-center space-x-1.5 bg-slate-800/40 border border-slate-700 rounded-lg px-3 py-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-300">KPKM Helpdesk Online</span>
            </div>
            <div className="hidden md:flex items-center space-x-3 text-slate-500 border-l border-slate-800 pl-4">
              <span className="flex items-center gap-1 text-slate-400">
                <FileText className="w-3.5 h-3.5 text-amber-500/80" />
                TPA Pekeliling 5/2007
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
