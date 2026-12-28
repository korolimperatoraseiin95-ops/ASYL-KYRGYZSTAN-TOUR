import {Instagram} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {UI} from '../data/translations';

export function InstagramContactLink() {
  const {lang, adminState} = useApp();
  return (
    <a
      href={adminState.settings.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors"
    >
      <Instagram className="w-4 h-4 text-gold-400" />
      <span>{UI.contacts.writeInstagram[lang]}</span>
    </a>
  );
}
