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

