export const INTRO_SEEN = 'panacea:intro-seen'
export const REPLAY_INTRO = 'panacea:replay-intro'

/** Runs in <head>, before first paint: decides whether this visit opens with the intro. */
export const introGate = `try{if(location.pathname==='/'&&!location.hash&&!sessionStorage.getItem('${INTRO_SEEN}')&&matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.dataset.intro='play'}catch(e){}`
