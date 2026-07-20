import { useState, useEffect } from 'react';
import { FORM_TEMPLATES_DATABASE } from '../data/ruledDatabase';
import { FormTemplate } from '../types';
import { FileText, Info, Award, HelpCircle, CheckCircle } from 'lucide-react';

interface FormHelperProps {
  selectedFormCode: string;
  onSelectFormCode: (code: string) => void;
}

export default function FormHelper({ selectedFormCode, onSelectFormCode }: FormHelperProps) {
  const currentForm: FormTemplate = FORM_TEMPLATES_DATABASE.find(f => f.code === selectedFormCode) || FORM_TEMPLATES_DATABASE[1]; // default KEW.PA-2

  const [activeFieldInfo, setActiveFieldInfo] = useState<string | null>(null);

  // Sync state if prop changes
  useEffect(() => {
    setActiveFieldInfo(null);
  }, [selectedFormCode]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Sidebar: Form Selector List */}
      <div className="lg:col-span-1 space-y-3.5">
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl p-4">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">
            Senarai Rujukan Borang KEW.PA
          </h3>
          <div className="space-y-1.5">
            {FORM_TEMPLATES_DATABASE.map((form) => {
              const isSelected = form.code === currentForm.code;
              return (
                <button
                  key={form.id}
                  onClick={() => onSelectFormCode(form.code)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl border transition-all duration-100 flex items-start gap-2.5 cursor-pointer ${
                    isSelected
                      ? 'bg-amber-950/40 border-amber-900/50 text-amber-400 shadow-sm font-bold'
                      : 'bg-slate-950/40 border-slate-850 hover:bg-slate-800/30 text-slate-400'
                  }`}
                >
                  <FileText className={`w-4 h-4 shrink-0 mt-0.5 ${isSelected ? 'text-amber-500' : 'text-slate-500'}`} />
                  <div>
                    <div className="text-xs font-mono font-bold leading-tight">{form.code}</div>
                    <div className="text-xs font-sans mt-0.5 leading-normal truncate max-w-[200px]">{form.title}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Informative tips box */}
        <div className="bg-amber-950/20 border border-amber-900/40 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
            <Info className="w-4 h-4 text-amber-500" />
            <span>PETUNJUK BORANG INTERAKTIF:</span>
          </div>
          <p className="text-xs text-amber-300/85 leading-relaxed">
            Klik pada mana-mana medan/ruangan input di dalam draf visual di sebelah kanan untuk melihat penerangan rasmi, format yang dibenarkan, serta rujukan pekeliling berkaitan bidang tersebut.
          </p>
        </div>
      </div>

      {/* Main Panel: Interactive Form Visualizer */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl p-6 space-y-5">
          {/* Header metadata */}
          <div className="border-b border-slate-800 pb-4 space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center rounded-md bg-amber-950/40 px-2 py-0.5 text-xs font-bold text-amber-400 border border-amber-900/50 font-mono">
                {currentForm.code}
              </span>
              <span className="text-xs text-slate-500 font-mono">| {currentForm.referenceSection}</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-100 font-sans tracking-tight">
              {currentForm.title}
            </h3>
            <p className="text-xs text-slate-400">
              {currentForm.description}
            </p>
          </div>

          {/* Interactive Form Preview */}
          <div className="border-2 border-dashed border-slate-800 rounded-2xl p-5 bg-slate-950/60 relative">
            <div className="absolute top-2.5 right-2.5 bg-slate-800 text-slate-400 text-2xs font-mono rounded px-1.5 py-0.5 font-bold uppercase tracking-wider">
              Draf Visual Borang
            </div>

            <div className="space-y-4 max-w-xl mx-auto py-2">
              {/* Form Title block */}
              <div className="text-center py-2 border-b border-slate-800 mb-4">
                <div className="text-3xs font-mono font-bold text-slate-500">KEMENTERIAN KEWANGAN MALAYSIA</div>
                <div className="text-xs font-bold text-slate-300 mt-0.5 uppercase tracking-wide">{currentForm.title}</div>
                <div className="text-3xs font-mono text-slate-500">Rujukan Pekeliling Perbendaharaan Malaysia</div>
              </div>

              {/* Dynamic Field Rows */}
              <div className="space-y-3.5">
                {currentForm.fields.map((field) => {
                  const isActive = activeFieldInfo === field.name;
                  return (
                    <div
                      key={field.name}
                      onClick={() => setActiveFieldInfo(isActive ? null : field.name)}
                      className={`group border rounded-xl p-3.5 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-amber-950/30 border-amber-500/40 ring-1 ring-amber-500/20 text-slate-100'
                          : 'bg-slate-900 border-slate-805 hover:border-slate-700 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                          {field.label}
                        </label>
                        <span className={`text-2xs font-medium px-2 py-0.5 rounded ${
                          isActive ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-755'
                        }`}>
                          {isActive ? 'Sedang Dipapar' : 'Klik Info'}
                        </span>
                      </div>
                      <div className="mt-1 text-slate-500 font-sans text-xs italic font-normal bg-slate-950 border border-slate-850 rounded-lg py-2 px-3">
                        [Medan Input Pengguna]
                      </div>
                      
                      {/* Interactive Explanation Tooltip */}
                      {isActive && (
                        <div className="mt-3 text-xs bg-slate-950 border border-slate-800 text-slate-200 rounded-lg p-3 space-y-1 shadow-inner relative">
                          <div className="font-bold text-amber-500 flex items-center gap-1">
                            <Info className="w-3.5 h-3.5" />
                            Penerangan Manual Pengguna:
                          </div>
                          <p className="leading-relaxed text-slate-300">
                            {field.desc}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Guidelines notes */}
          <div className="border-t border-slate-800 pt-5 space-y-3">
            <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider block">
              Syarat & Nota Penting (Sistem):
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {currentForm.notes.map((note, idx) => (
                <div key={idx} className="flex gap-2 p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-300 leading-normal">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
