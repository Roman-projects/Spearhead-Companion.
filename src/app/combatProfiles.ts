export type CombatPhase = "hero" | "movement" | "shooting" | "charge" | "combat" | "end";
export type WeaponType = "ranged" | "melee";

export interface WeaponProfile {
  id: string;
  armyId: string;
  unit: string;
  name: string;
  type: WeaponType;
  range?: string;
  attacks: number | string;
  hit: string;
  wound: string;
  rend: string;
  damage: number | string;
  abilities: string[];
  sourceUrl: string;
}

export interface AbilityProfile {
  id: string;
  name: string;
  phase: CombatPhase | "any";
  timing: string;
  frequency: string;
  user: string;
  target: string;
  trigger?: string;
  declaration: string;
  effect: string;
  duration: string;
  restrictions: string[];
  keywords: string[];
  abilityType: "active" | "passive" | "reaction";
  sourceUrl: string;
}

// Verified from the official Spearhead: City of Ash Crixxit's Kill-Pack warscroll.
export const NIGHT_RUNNERS_RANGED_PROFILE: WeaponProfile = {
  id: "night-runners-slings-poisoned-stars",
  name: "Slings and Poisoned Stars",
  type: "ranged",
  range: '10"',
  attacks: 2,
  hit: "4+",
  wound: "4+",
  rend: "-",
  damage: 1,
  abilities: ["Crit (Auto-wound)", "Shoot in Combat"],
  sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf",
};
