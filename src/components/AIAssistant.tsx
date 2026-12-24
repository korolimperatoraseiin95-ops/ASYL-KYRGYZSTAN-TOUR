import {useEffect, useRef, useState, type FormEvent} from 'react';
import {Compass, Loader2, MessageSquareText, Send, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {UI} from '../data/translations';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

export function AIAssistant() {
  const {lang, isAssistantOpen, setIsAssistantOpen} = useApp();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages, loading]);

  useEffect(() => {
    if (!isAssistantOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAssistantOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isAssistantOpen, setIsAssistantOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;
    setError('');
    setInput('');
    const nextHistory = [...messages, {role: 'user' as const, text: trimmed}];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: messages.slice(-6),
        }),
      });
      const data = (await response.json()) as {reply?: string; error?: string};
      if (!response.ok || !data.reply) {
        setError(data.error || 'Unable to reach AI assistant right now.');
        return;
      }
      setMessages((prev) => [...prev, {role: 'assistant', text: data.reply!}]);
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <>
      {/* Compact Floating Toggle Button */}
      {!isAssistantOpen && (
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ethno-crimson text-white shadow-xl border border-gold-500/40 hover:bg-ethno-wine transition-colors cursor-pointer text-xs sm:text-sm font-semibold"
          aria-label={UI.assistant.buttonLabel[lang]}
        >
          <MessageSquareText className="w-4 h-4 text-gold-400 shrink-0" />
          <span>{UI.assistant.buttonLabel[lang]}</span>
        </button>
      )}

      {/* Slide-up Compact Chat Drawer */}
      {isAssistantOpen && (
        <div
          className="fixed bottom-4 end-4 z-50 w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[82vh] rounded-xl bg-white text-earth-900 shadow-2xl border border-earth-900/15 flex flex-col overflow-hidden asyl-modal-in"
          role="dialog"
          aria-label={UI.assistant.title[lang]}
        >
          <div className="px-4 py-3.5 bg-earth-900 text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4 text-gold-400" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{UI.assistant.title[lang]}</p>
                <p className="text-[11px] text-white/70 truncate">{UI.assistant.subtitle[lang]}</p>
              </div>
            </div>
            <button
              onClick={() => setIsAssistantOpen(false)}
              className="p-1.5 rounded-md text-white/75 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              aria-label={UI.nav.close[lang]}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-felt-wool">
            {/* Initial Greeting */}
            <div className="max-w-[90%] rounded-lg bg-white border border-earth-900/8 px-3.5 py-2.5 text-sm text-earth-900 leading-relaxed shadow-xs">
              {UI.assistant.greeting[lang]}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-col gap-1.5 pt-1">
                {UI.assistant.prompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => void sendMessage(prompt[lang])}
                    className="text-start text-xs font-medium text-earth-800 bg-white hover:bg-felt-warm border border-earth-900/10 rounded-md px-3 py-2 transition-colors cursor-pointer"
                  >
                    {prompt[lang]}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-earth-900 text-white'
                      : 'bg-white text-earth-900 border border-earth-900/8 shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-earth-800/70 px-1">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-gold-600" />
                <span>{UI.assistant.thinking[lang]}</span>
              </div>
            )}

            {error && (
              <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {error}
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-earth-900/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={UI.assistant.placeholder[lang]}
              className="flex-1 h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="h-10 w-10 rounded-md bg-ethno-crimson text-white flex items-center justify-center hover:bg-ethno-wine disabled:opacity-45 cursor-pointer shrink-0"
              aria-label={UI.assistant.send[lang]}
            >
              <Send className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
