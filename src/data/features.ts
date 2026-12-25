/** GitHub Pages serves static files only, so the assistant has no server to talk to there. */
export const HAS_ASSISTANT_API = import.meta.env.MODE !== 'pages';
