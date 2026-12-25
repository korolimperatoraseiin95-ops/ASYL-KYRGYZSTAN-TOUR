import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {FAQ_ITEMS, GUIDE_TOPICS} from '../data/content';
import {HAS_ASSISTANT_API} from '../data/features';
import {UI} from '../data/translations';

export function GuidePage() {
  const {lang, setIsAssistantOpen} = useApp();
  const [openTopic, setOpenTopic] = useState<string>(GUIDE_TOPICS[0].id);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="pt-24 pb-20 ethno-felt-light min-h-screen">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="pb-10 border-b border-earth-900/10">
          <h1 className="ethno-title font-display text-4xl sm:text-5xl font-semibold text-earth-900">
            {UI.guide.title[lang]}
          </h1>
          <p className="mt-3 text-base text-earth-800/75 max-w-2xl">
            {UI.guide.subtitle[lang]}
          </p>
        </div>

        {/* Compact Expandable Topics */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {GUIDE_TOPICS.map((topic, index) => {
            const isOpen = openTopic === topic.id;
            return (
              <div
                key={topic.id}
                className={`rounded-lg border transition-colors ${
                  isOpen
                    ? 'border-earth-900/25 bg-felt-wool md:col-span-2'
                    : 'border-earth-900/10 bg-white hover:border-earth-900/20'
                }`}
              >
                <button
                  onClick={() => setOpenTopic(isOpen ? '' : topic.id)}
                  className="w-full p-5 flex items-start justify-between gap-4 text-start cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div>
                    <p className="text-xs font-semibold text-gold-600 tabular-nums mb-1">
                      0{index + 1}.
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-earth-900 leading-snug">
                      {topic.title[lang]}
                    </h2>
                    <p className="mt-1 text-sm text-earth-800/70">{topic.summary[lang]}</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 mt-1 text-earth-800/60 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-earth-900/8">
                    <ul className="space-y-2.5 mt-3 text-sm text-earth-800/85 leading-relaxed">
                      {topic.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" aria-hidden="true" />
                          <span>{pt[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <section className="mt-16 pt-12 border-t border-earth-900/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-earth-900">
              {UI.guide.faqTitle[lang]}
            </h2>
            {HAS_ASSISTANT_API && (
              <button
                onClick={() => setIsAssistantOpen(true)}
                className="text-sm font-semibold text-ethno-indigo hover:text-earth-900 transition-colors cursor-pointer"
              >
                {UI.assistant.buttonLabel[lang]} →
              </button>
            )}
          </div>
          <div className="divide-y divide-earth-900/10 border-y border-earth-900/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div key={item.id}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-start cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-earth-900">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-earth-800/60 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-earth-800/80 leading-relaxed max-w-3xl">
                      {item.answer[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
