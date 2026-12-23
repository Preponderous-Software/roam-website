// What footfall records on this site. The route list is the one page-view
// reporting uses (utils/page-view-policy.ts), so there is one list to keep.
import pkg from '../package.json';
import { known } from './known-pages';
import { NORMALISED_ROUTES, PAGE_ROUTES } from './page-view-policy';

/** The site's own action names. `outbound` and `download` are the recorder's own and are not listed. */
export const FOOTFALL_ACTIONS = [
    'play-in-browser', // components/Hero.tsx:38 and pages/download.tsx "Or play in browser" (/play is the game, not a page of this site)
    'play-in-3d', // components/WorldDiptych.tsx, the link to PLAY_3D_URL
] as const;

export type FootfallAction = typeof FOOTFALL_ACTIONS[number];

export const footfallOptions = {
    site: 'roam',
    build: (typeof pkg.version === 'string' && pkg.version.trim()) || 'unknown',
    routes: PAGE_ROUTES,
    normalised: NORMALISED_ROUTES,
    known,
    actions: FOOTFALL_ACTIONS,
} as const;
