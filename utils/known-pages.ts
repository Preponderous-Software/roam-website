// Which paths on a variable route name a page this site knows. Only those are kept
// as they are; any other is recorded as its route (footfall's `known`).
// No route here has a variable part, so there is nothing to list.
export const known = (_path: string): boolean => false;
