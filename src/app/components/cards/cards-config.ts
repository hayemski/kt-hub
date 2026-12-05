export const backgroundImages: any[]= [
  { "value": "", "label": "No faction" },
  { "value": "kill-team", "label": "Default" },
  { "value": "brood-covens", "label": "Brood Covens" },
  { "value": "cadre-mercenary", "label": "Cadre Mercenary" },
  { "value": "chaos-daemons", "label": "Chaos Daemons" },
  { "value": "commorrites", "label": "Commorrites" },
  { "value": "craftworlds", "label": "Craftworlds" },
  { "value": "death-guard", "label": "Death Guard" },
  { "value": "ecclesiarchy", "label": "Ecclesiarchy" },
  { "value": "forge-world", "label": "Forge World" },
  { "value": "galactic-empire", "label": "Galactic Empire" },  
  { "value": "galactic-republic", "label": "Galactic Republic" },
  { "value": "grey-knights", "label": "Grey Knights" },
  { "value": "greenskins", "label": "Greenskins" },
  { "value": "hive-fleets", "label": "Hive Fleets" },
  { "value": "hunter-cadres", "label": "Hunter Cadres" },
  { "value": "imperial-guard", "label": "Imperial Guard" },
  { "value": "jedi-order", "label": "Jedi Order" },
  { "value": "kommandos", "label": "Kommandos" },
  { "value": "space-marines", "label": "Space Marines" },
  { "value": "talons-of-the-emperor", "label": "Talons of the Emperor" },
  { "value": "thousand-sons", "label": "Thousand Sons" },
  { "value": "tomb-worlds", "label": "Tomb Worlds" },
  { "value": "traitor-space-marines", "label": "Traitor Space Marines" },
  { "value": "troupes", "label": "Troupes" },
  { "value": "veteran-guardsman", "label": "Veteran Guardsman" }
]

export type CardType = 'operative' | 'ploy' | 'equipment' | 'tacops';

export interface Swatch {
  label: string;
  value: string;
}

/** Preset header backgrounds; any hex can still be typed or picked. */
export const HEADER_SWATCHES: Swatch[] = [
  { label: 'Burnt orange', value: '#c54c21' },
  { label: 'Oxblood', value: '#7e2a22' },
  { label: 'Olive drab', value: '#4a5631' },
  { label: 'Navy steel', value: '#2c4562' },
  { label: 'Gunmetal', value: '#2a2e33' },
];

export const TEXT_SWATCHES: Swatch[] = [
  { label: 'White', value: '#ffffff' },
  { label: 'Black', value: '#111111' },
];

export interface Archetype {
  key: string;
  label: string;
  color: string;
}

/** The four core Tac Op archetypes, each with a fixed band colour. */
export const ARCHETYPES: Archetype[] = [
  { key: 'seek', label: 'Seek & Destroy', color: '#7e2a22' },
  { key: 'security', label: 'Security', color: '#2c4562' },
  { key: 'infiltration', label: 'Infiltration', color: '#5b4a7a' },
  { key: 'recon', label: 'Recon', color: '#4a5631' },
];

/** Band colour for an archetype string such as "Seek And Destroy/Security" (first one wins). */
export function archetypeColor(archetype: string | undefined | null): string {
  const first = (archetype ?? '').toLowerCase().split('/')[0].trim();
  return ARCHETYPES.find((a) => first.startsWith(a.key))?.color ?? '#2a2e33';
}

/** Whether an archetype string includes the given core archetype key. */
export function hasArchetype(archetype: string | undefined | null, key: string): boolean {
  return (archetype ?? '').toLowerCase().includes(key);
}

/** "Seek And Destroy" -> "Seek & Destroy", for display. */
export function archetypeLabel(archetype: string | undefined | null): string {
  return (archetype ?? '').replace(/\s+and\s+/gi, ' & ').replace(/\//g, ' / ');
}
