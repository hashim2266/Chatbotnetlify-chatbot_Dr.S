import { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { Send, Bot, User, Shield, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import drSAvatar from '../assets/images/dr_s_avatar_1784438917552.jpg';
import { supabase } from '../lib/supabase';

const STARTER_PROMPTS = [
  { text: "Daftar pengguna baru", label: "Pendaftaran" },
  { text: "Sesi terputus 10 minit", label: "Auto-logout" },
  { text: "Kategori Harta Modal vs Inventori", label: "Klasifikasi" },
  { text: "Borang aduan KEW.PA-9", label: "Aduan Kerosakan" },
  { text: "Had kuasa melulus pelupusan", label: "Had Pelupusan" },
  { text: "Laporan awal KEW.PA-28", label: "Aset Hilang" }
];

// High-tech holographic animated avatar component resembling the requested style
function DrSAnimatedAvatar({ size = "md", isTyping = false }: { size?: "sm" | "md" | "lg", isTyping?: boolean }) {
  const particles = Array.from({ length: 8 }, (_, i) => i);
  
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-24 h-24 sm:w-28 sm:h-28"
  };

  return (
    <div className="relative flex items-center justify-center shrink-0">
      {/* Outer spinning dash rings */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        className={`absolute rounded-full border border-dashed border-rose-500/35 ${
          size === "sm" ? "w-10 h-10" : size === "md" ? "w-13 h-13" : "w-32 h-32 sm:w-36 sm:h-36"
        }`}
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        className={`absolute rounded-full border border-double border-pink-500/20 ${
          size === "sm" ? "w-11 h-11" : size === "md" ? "w-15 h-15" : "w-36 h-36 sm:w-40 sm:h-40"
        }`}
      />

      {/* Floating particles rising upwards (always moving, matches user image concept) */}
      <div className="absolute inset-0 pointer-events-none overflow-visible">
        {particles.map((i) => {
          const delay = i * 0.35;
          const duration = 2.0 + (i % 3) * 0.4;
          const left = 20 + (i * 18) % 60; // Spread between 20% and 80%
          
          return (
            <motion.div
              key={i}
              initial={{ y: 15, x: 0, opacity: 0, scale: 0.4 }}
              animate={{ 
                y: -50, 
                x: (i % 2 === 0 ? 12 : -12) * Math.sin(i),
                opacity: [0, 0.7, 0.7, 0],
                scale: [0.3, 0.7, 0.3, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: duration,
                delay: delay,
                ease: "easeOut"
              }}
              className="absolute w-1 h-1 bg-rose-500 rounded-sm shadow-[0_0_6px_#f43f5e]"
              style={{ left: `${left}%`, bottom: "10%" }}
            />
          );
        })}
      </div>

      {/* Glowing Mesh Circle */}
      <div className={`relative rounded-full overflow-hidden border-2 border-rose-500/40 bg-slate-950 flex items-center justify-center ${sizeClasses[size]} shadow-[0_0_15px_rgba(244,63,94,0.35)]`}>
        {/* Color Correction / Cyber Hologram Filter Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-rose-950/30 via-transparent to-pink-900/10 mix-blend-color-dodge z-10 pointer-events-none" />
        
        {/* Scanning Laser Line (Always sweeps vertically) */}
        <motion.div 
          animate={{ y: ["-100%", "200%"] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent shadow-[0_0_8px_#f43f5e] z-20 pointer-events-none"
        />

        {/* Digital Grid Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0)_50%,rgba(244,63,94,0.12)_50%)] bg-[length:100%_4px] z-10 pointer-events-none" />

        {/* Static Avatar image customized with dynamic CSS filter to resemble a red digital hologram head */}
        <motion.img 
          src={drSAvatar} 
          alt="Dr. S Hologram" 
          animate={isTyping ? {
            scale: [1, 1.06, 1],
            filter: [
              "hue-rotate-[320deg] saturate(2.2) brightness(1.1) contrast(1.1)",
              "hue-rotate-[320deg] saturate(3.0) brightness(1.25) contrast(1.2)",
              "hue-rotate-[320deg] saturate(2.2) brightness(1.1) contrast(1.1)"
            ]
          } : {
            scale: [1, 1.02, 1],
            filter: "hue-rotate-[320deg] saturate(2.2) brightness(1.1) contrast(1.1)"
          }}
          transition={{ 
            repeat: Infinity, 
            duration: isTyping ? 1.2 : 3.8, 
            ease: "easeInOut" 
          }}
          className="w-full h-full object-cover select-none"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Online indicator dot */}
      {size !== "sm" && (
        <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-slate-950 shadow-[0_0_6px_#f43f5e] z-30 animate-pulse" />
      )}
    </div>
  );
}

export default function ChatInterface() {
  const [sessionId] = useState(() => {
    let id = localStorage.getItem('chat_session_id');
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem('chat_session_id', id);
    }
    return id;
  });

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      content: "Selamat sejahtera! Saya Dr. S, Pembantu Panduan Pintar SMBPA & SPA dari Bahagian Pentadbiran KPKM.\n\nSaya bersedia membantu anda menjawab sebarang kemusykilan mengenai manual pengurusan aduan, pendaftaran aset alih (TPA), pengisian borang KEW.PA, prosedur pelupusan, laporan kehilangan aset, serta cara menghubungi penyelia di KPKM.\n\nSila taip soalan anda atau klik mana-mana pilihan di bawah untuk memulakan perbualan!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      source: "rule",
      suggestions: [
        "Panduan mendaftar pengguna baru",
        "Masalah sesi auto-logout 10 minit",
        "Berapa had kuasa melulus pelupusan?"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load chat history from Supabase on mount
  useEffect(() => {
    const fetchHistory = async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('chat_id', sessionId)
        .order('created_at', { ascending: true });

      if (error) {
        console.warn('Failed to load chat history.', error);
        return;
      }

      if (data && data.length > 0) {
        const loadedMessages: Message[] = data.map((d: any) => ({
          id: d.id || Math.random().toString(),
          sender: d.role,
          content: d.content,
          timestamp: new Date(d.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }));
        
        // Keep the welcome message, then append history
        setMessages((prev) => [prev[0], ...loadedMessages]);
      }
    };
    fetchHistory();
  }, [sessionId]);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Save user message to Supabase (in background)
      supabase.from('messages').insert({
        chat_id: sessionId,
        role: userMsg.sender,
        content: userMsg.content,
      }).then(({ error }) => {
        if (error) console.warn('Supabase insert error (user):', error);
      });

      const chatHistory = [...messages, userMsg].map((m) => ({
        sender: m.sender,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatHistory })
      });

      if (!res.ok) {
        throw new Error("Ralat rangkaian semasa menghubungi pelayan.");
      }

      const data = await res.json();

      const botMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source,
        suggestions: data.suggestions,
        isApiError: data.isApiError,
        apiErrorMessage: data.apiErrorMessage
      };

      setMessages((prev) => [...prev, botMsg]);

      // Save bot message to Supabase
      supabase.from('messages').insert({
        chat_id: sessionId,
        role: botMsg.sender,
        content: botMsg.content,
      }).then(({ error }) => {
        if (error) console.warn('Supabase insert error (bot):', error);
      });

    } catch (err: any) {
      console.error(err);
      const errorMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        content: "Maaf, sistem tidak dapat memproses maklum balas pada masa ini. Sila hubungi meja bantuan sekiranya ralat berterusan.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: "rule"
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl h-[620px] flex flex-col overflow-hidden">
      {/* Sub Header of Chat with Hologram Theme */}
      <div className="bg-slate-950 border-b border-rose-500/20 py-3 px-5 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center space-x-3.5">
          <DrSAnimatedAvatar size="md" isTyping={isLoading} />
          <div>
            <h4 className="font-bold text-slate-100 text-sm font-sans tracking-tight">Dr. S (AI Support)</h4>
            <p className="text-3xs text-rose-500 font-mono uppercase tracking-widest font-bold">Hologram Pembantu SPPA KPKM</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-slate-400 text-3xs font-mono">
          <Shield className="w-3.5 h-3.5 text-rose-500/80" />
          <span>Sokongan Dwi-Sistem (AI + Rules)</span>
        </div>
      </div>

      {/* Messages Stream Pane */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-950/20">
        {/* Holographic Big Greeting (fronting earlier and beautifully visual, matching user uploaded image) */}
        {messages.length === 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center p-6 bg-slate-900/45 rounded-2xl border border-rose-950/20 mb-4 gap-4 relative overflow-hidden"
          >
            {/* Cybernetic Grid Backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-rose-950/10 via-transparent to-transparent pointer-events-none" />
            
            <DrSAnimatedAvatar size="lg" isTyping={false} />
            
            <div className="space-y-1.5 z-10">
              <h3 className="font-extrabold text-base sm:text-lg text-slate-100 tracking-tight">PROJEKSI PINTAR DR. S</h3>
              <p className="text-xs text-rose-400 font-bold font-mono tracking-wider uppercase">Sistem Meja Bantuan Pengurusan Aset KPKM</p>
              <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed pt-1.5">
                Selamat datang ke antaramuka kecerdasan buatan. Dr. S beroperasi sepenuhnya sebagai hologram digital dengan panduan pekeliling SPA/TPA secara real-time. Nyatakan soalan atau ketik butang panduan pantas di bawah.
              </p>
            </div>
          </motion.div>
        )}

        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 max-w-[85%] ${isBot ? 'mr-auto text-left' : 'ml-auto flex-row-reverse text-right'}`}
            >
              {/* Animated Avatar Icon for bot messages */}
              <div className="shrink-0">
                {isBot ? (
                  <DrSAnimatedAvatar size="sm" isTyping={isLoading && msg.id === messages[messages.length - 1]?.id} />
                ) : (
                  <div className="p-2 w-8 h-8 rounded-xl bg-amber-950/40 text-amber-400 border border-amber-900/40 flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>

              {/* Message bubble wrapper */}
              <div className="space-y-1.5">
                <div className={`rounded-2xl p-4 text-sm leading-relaxed shadow-sm font-sans relative whitespace-pre-line ${
                  isBot 
                    ? 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-sm' 
                    : 'bg-amber-600 text-white font-medium rounded-tr-sm border border-amber-500/20'
                }`}>
                  {/* Message Content */}
                  {msg.content}

                  {/* Dual Mode source tag inside the bubble */}
                  {isBot && msg.source && (
                    <div className="mt-3.5 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-4 text-3xs font-mono font-semibold text-slate-500">
                      <span>Rujukan: {msg.timestamp}</span>
                      <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded ${
                        msg.source === 'ai' 
                          ? 'bg-rose-950/40 text-rose-400 border border-rose-900/50' 
                          : 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/50'
                      }`}>
                        {msg.source === 'ai' ? (
                          <>
                            <Sparkles className="w-2.5 h-2.5" />
                            Kecerdasan Buatan (Gemini)
                          </>
                        ) : (
                          <>
                            <Shield className="w-2.5 h-2.5" />
                            Sistem Rujukan (Rule-Based)
                          </>
                        )}
                      </span>
                    </div>
                  )}
                </div>



                {/* Suggestions underneath bot message */}
                {isBot && msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1 pl-1">
                    {msg.suggestions.map((sug, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSendMessage(sug)}
                        className="text-xs bg-slate-850 text-slate-300 hover:bg-amber-950/40 hover:text-amber-400 border border-slate-800 hover:border-amber-900/50 rounded-lg py-1 px-2.5 transition cursor-pointer"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading / Typing Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3 max-w-[85%] mr-auto">
            <div className="shrink-0">
              <DrSAnimatedAvatar size="sm" isTyping={true} />
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-bounce"></span>
              <span className="text-xs font-mono font-medium text-slate-500 pl-2">Sistem sedang merujuk pekeliling...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input controls block */}
      <div className="bg-slate-950/85 border-t border-slate-800 p-4 shrink-0 space-y-3">
        {/* starter triggers */}
        {messages.length === 1 && (
          <div className="space-y-1.5">
            <span className="text-3xs font-bold text-slate-500 uppercase tracking-wider block pl-1">Idea soalan permulaan:</span>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pb-1">
              {STARTER_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt.text)}
                  className="text-2xs bg-slate-900 hover:bg-rose-950/40 text-slate-300 hover:text-rose-400 border border-slate-800 hover:border-rose-900/40 rounded-full py-1.5 px-3 transition cursor-pointer"
                >
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Send message textbar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex items-center space-x-3"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            placeholder="Tulis soalan di sini (cth: 'Bagaimana melapor aset hilang?')..."
            className="flex-1 rounded-xl border border-slate-800 py-3 px-4 text-sm text-slate-100 placeholder:text-slate-500 bg-slate-950 focus:border-rose-500/50 focus:bg-slate-950/80 focus:outline-none focus:ring-1 focus:ring-rose-500/30 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="p-3 rounded-xl bg-rose-950/50 hover:bg-rose-900/40 text-rose-400 hover:text-rose-300 border border-rose-900/50 transition disabled:opacity-40 cursor-pointer shadow-sm shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
