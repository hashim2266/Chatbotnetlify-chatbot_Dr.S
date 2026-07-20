import { useState } from 'react';
import { RULE_DECISION_TREE } from '../data/ruledDatabase';
import { RuleNode, RuleOption } from '../types';
import { ArrowLeft, RotateCcw, HelpCircle, FileText, Phone, Award, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GuidanceTreeProps {
  onSelectFormCode: (code: string) => void;
  onSetTab: (tab: string) => void;
}

export default function GuidanceTree({ onSelectFormCode, onSetTab }: GuidanceTreeProps) {
  const [currentNodeId, setCurrentNodeId] = useState<string>('root');
  const [history, setHistory] = useState<string[]>([]);

  const currentNode: RuleNode = RULE_DECISION_TREE[currentNodeId] || RULE_DECISION_TREE['root'];

  const handleOptionSelect = (option: RuleOption) => {
    if (option.actionType === 'form') {
      onSelectFormCode('KEW.PA-9'); // default or mapped form
      onSetTab('forms');
      return;
    }

    if (option.nextNodeId) {
      setHistory((prev) => [...prev, currentNodeId]);
      setCurrentNodeId(option.nextNodeId);
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((prevHistory) => prevHistory.slice(0, -1));
      setCurrentNodeId(prev);
    } else if (currentNode.backNodeId) {
      setCurrentNodeId(currentNode.backNodeId);
    }
  };

  const handleReset = () => {
    setCurrentNodeId('root');
    setHistory([]);
  };

  return (
    <div className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl p-6 overflow-hidden">
      {/* Header bar of Wizard */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-amber-500/10 rounded-lg text-amber-500">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-slate-200 text-sm sm:text-base">
            Panduan Interaktif & Aliran Proses
          </h3>
        </div>
        <div className="flex space-x-2 text-xs font-medium">
          {history.length > 0 && (
            <button
              onClick={handleBack}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 border border-slate-700 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali
            </button>
          )}
          {currentNodeId !== 'root' && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-950/30 text-amber-400 rounded-lg hover:bg-amber-950/50 border border-amber-900/50 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Mula Semula
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Content Pane with AnimatePresence for transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentNodeId}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {/* Card Title and Text */}
          <div className="bg-slate-950 border border-slate-850 rounded-xl p-5">
            <h4 className="text-base sm:text-lg font-bold text-slate-100 mb-2 font-sans tracking-tight">
              {currentNode.title}
            </h4>
            <p className="text-slate-300 text-sm whitespace-pre-line leading-relaxed">
              {currentNode.text}
            </p>
          </div>

          {/* Options Menu Grid */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              PILIH PILIHAN TINDAKAN:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentNode.options.map((option, idx) => {
                let icon = <CheckCircle className="w-4 h-4 text-emerald-500" />;
                let bgColor = "bg-slate-900/80 hover:bg-slate-850 border-slate-800 hover:border-slate-700 text-slate-200";

                if (option.actionType === 'form') {
                  icon = <FileText className="w-4 h-4 text-amber-500" />;
                  bgColor = "bg-amber-950/20 border-amber-900/40 hover:bg-amber-950/45 text-amber-200";
                } else if (option.nextNodeId === 'contact_node') {
                  icon = <Phone className="w-4 h-4 text-sky-400" />;
                  bgColor = "bg-sky-950/20 border-sky-900/40 hover:bg-sky-950/45 text-sky-200";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(option)}
                    className={`flex items-start text-left gap-3 p-4 border rounded-xl transition-all duration-150 group font-sans text-sm font-medium shadow-sm hover:translate-y-[-1px] hover:shadow-md cursor-pointer ${bgColor}`}
                  >
                    <div className="mt-0.5 group-hover:scale-105 transition-transform">
                      {icon}
                    </div>
                    <div>
                      <div className="text-slate-100 font-bold group-hover:text-amber-400">
                        {option.label}
                      </div>
                      {option.info && (
                        <div className="text-xs text-slate-400 font-normal mt-1 leading-normal">
                          {option.info}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Quick Visual Progress Indicators */}
      <div className="mt-8 border-t border-slate-800 pt-4 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-4">
        <span className="font-mono">
          Fasa: {history.length + 1} langkah diteroka
        </span>
        <div className="flex gap-1">
          {Array.from({ length: Math.min(history.length + 1, 5) }).map((_, i) => (
            <span key={i} className="w-4 h-1.5 rounded-full bg-amber-500" />
          ))}
          {history.length < 4 && (
            <span className="w-4 h-1.5 rounded-full bg-slate-800" />
          )}
        </div>
      </div>
    </div>
  );
}
