/** GitHub Pages serves static files only, so the assistant has no server to talk to there. */
export const HAS_ASSISTANT_API = import.meta.env.MODE !== 'pages';

/** Stand-in used until the owner supplies the real number. It may belong to a stranger. */
export const PLACEHOLDER_WHATSAPP = '996555000000';
