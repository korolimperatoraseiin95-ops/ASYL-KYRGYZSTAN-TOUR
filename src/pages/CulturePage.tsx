import {useApp} from '../context/AppContext';
import {CULTURE_SECTIONS} from '../data/content';
import {UI} from '../data/translations';
import {SafeImage} from '../components/SafeImage';
import {EthnoCardCorners, KyrgyzDivider, TundukEmblem} from '../components/KyrgyzOrnament';

export function CulturePage() {
  const {lang, navigate} = useApp();

  return (
    <div className="pt-24 pb-20 ethno-felt-light min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="pb-10 border-b border-gold-500/25 max-w-3xl">
          <div className="flex items-center gap-2.5 text-ethno-crimson mb-3">
            <TundukEmblem className="w-6 h-6 text-gold-600" />
            <span className="text-xs font-semibold tracking-wider">Кыргыз мурасы · Heritage</span>
          </div>
          <h1 className="ethno-title font-display text-4xl sm:text-5xl font-semibold text-earth-900">
            {UI.culture.title[lang]}
          </h1>
          <p className="mt-3 text-base text-earth-800/75 leading-relaxed">
            {UI.culture.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {CULTURE_SECTIONS.map((section) => (
            <article
              key={section.id}
              className="relative flex flex-col border border-gold-500/25 bg-white rounded-lg p-5 sm:p-6"
            >
              <EthnoCardCorners />
              <div className="aspect-[16/10] overflow-hidden rounded-md bg-felt-wool mb-5">
                <SafeImage
                  src={section.image}
                  alt={section.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-semibold text-ethno-crimson tabular-nums mb-1.5">
                {section.number}.
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-earth-900 leading-snug">
                {section.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-earth-800/80 leading-relaxed flex-1">
                {section.description[lang]}
              </p>
              <p className="mt-4 pt-3 border-t border-gold-500/20 text-xs text-earth-800/65 leading-relaxed">
                <span className="font-semibold text-earth-900">{UI.culture.factLabel[lang]}: </span>
                {section.fact[lang]}
              </p>
            </article>
          ))}
        </div>

        <KyrgyzDivider className="my-14" />

        <div className="text-center max-w-xl mx-auto">
          <p className="font-display text-3xl text-earth-900 font-semibold">
            {UI.discover.endTitle[lang]}
          </p>
          <button
            onClick={() => navigate('tours')}
            className="mt-5 px-6 py-3 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer"
          >
            {UI.hero.ctaTours[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
