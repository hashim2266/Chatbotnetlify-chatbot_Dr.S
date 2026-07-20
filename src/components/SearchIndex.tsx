import { useState, useMemo } from 'react';
import { SEARCH_DATABASE } from '../data/ruledDatabase';
import { SearchItem } from '../types';
import { Search, Hash, FileText, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';

interface SearchIndexProps {
  onSelectFormCode: (code: string) => void;
  onSetTab: (tab: string) => void;
}

const POPULAR_TAGS = [
  "Daftar Baru",
  "10 Minit",
  "KEW.PA-9",
  "Pelupusan",
  "KEW.PA-2",
  "Kehilangan",
  "Hubungi Kami"
];

export default function SearchIndex({ onSelectFormCode, onSetTab }: SearchIndexProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const handleTagClick = (tag: string) => {
    if (selectedTag === tag) {
      setSelectedTag(null);
      setSearchQuery('');
    } else {
      setSelectedTag(tag);
      setSearchQuery(tag);
    }
  };

  const filteredResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return SEARCH_DATABASE;

    return SEARCH_DATABASE.filter(item => {
      const matchTitle = item.title.toLowerCase().includes(query);
      const matchContent = item.content.toLowerCase().includes(query);
      const matchCode = item.formCode?.toLowerCase().includes(query) || false;
      const matchKeywords = item.keywords.some(kw => kw.toLowerCase().includes(query));
      
      return matchTitle || matchContent || matchCode || matchKeywords;
    });
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      {/* Search Input Card */}
      <div className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl p-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-slate-200 font-sans tracking-tight">
              Carian Pantas Borang & Prosedur Pekeliling
            </h3>
            <p className="text-xs text-slate-400">
              Cari panduan langkah-demi-langkah, rujukan borang KEW.PA, gred, had nilai, dan perhubungan meja bantuan.
            </p>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedTag(null);
              }}
              placeholder="Masukkan kata kunci carian (cth: 'KEW.PA-9', 'pelupusan', 'had sesi'..)"
              className="block w-full rounded-xl border border-slate-800 bg-slate-950 py-3.5 pl-11 pr-4 text-slate-100 placeholder:text-slate-500 focus:border-amber-500/50 focus:bg-slate-950/80 focus:outline-none focus:ring-1 focus:ring-amber-500/30 text-sm font-medium transition-all shadow-inner"
            />
          </div>

          {/* Quick Filters / Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider mr-1">Tag Popular:</span>
            {POPULAR_TAGS.map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition cursor-pointer ${
                    isSelected
                      ? 'bg-amber-950/40 text-amber-400 border-amber-900/50'
                      : 'bg-slate-800/40 hover:bg-slate-800/80 text-slate-300 border-slate-800/80'
                  }`}
                >
                  <Hash className="w-3 h-3 text-slate-400" />
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Hasil Carian ({filteredResults.length} Rujukan)
        </span>
        {searchQuery && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedTag(null);
            }}
            className="text-xs text-amber-500 font-semibold hover:text-amber-400"
          >
            Kosongkan Penapis
          </button>
        )}
      </div>

      {/* Results List */}
      <div className="space-y-4">
        {filteredResults.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl py-12 px-4 text-center">
            <HelpCircle className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-300">Tiada keputusan carian ditemui untuk "{searchQuery}"</p>
            <p className="text-xs text-slate-500 mt-1">Cuba masukkan kata kunci lain seperti 'SPA', 'aduan', atau 'PEP'.</p>
          </div>
        ) : (
          filteredResults.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900/40 rounded-2xl border border-slate-800 shadow-xl p-6 hover:shadow-2xl transition-all duration-150 space-y-4"
            >
              {/* Category, Title, Code Badge Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-400 border border-slate-700 font-mono uppercase">
                    {item.category}
                  </span>
                  <h4 className="text-base font-bold text-slate-100 font-sans tracking-tight">
                    {item.title}
                  </h4>
                </div>
                {item.formCode && (
                  <button
                    onClick={() => {
                      onSelectFormCode(item.formCode!);
                      onSetTab('forms');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-950/40 px-3 py-1.5 text-xs font-bold text-amber-400 border border-amber-900/50 hover:bg-amber-900/40 transition cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Rujukan {item.formCode}
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Summary Description */}
              <p className="text-slate-300 text-sm leading-relaxed">
                {item.content}
              </p>

              {/* Steps / Procedures checklist */}
              {item.steps && item.steps.length > 0 && (
                <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-850 space-y-2.5">
                  <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider block">
                    ALIRAN TINDAKAN / PROSEDUR:
                  </span>
                  <ul className="space-y-2">
                    {item.steps.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2.5 text-slate-300 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
