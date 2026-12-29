/**
 * Keywords that say when an icon is used, not what it shows. Search keeps them;
 * related icons ignore them, or a bell and a dove match over "christmas".
 */
const SEASON_TAGS: ReadonlySet<string> = new Set([
  "christmas",
  "easter",
  "halloween",
  "holiday",
  "lunar new year",
  "new year",
  "thanksgiving",
  "valentine",
  "xmas",
]);

export { SEASON_TAGS };
