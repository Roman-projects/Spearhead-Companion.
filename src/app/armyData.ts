export interface ArmyUnitRecord {
  id: string;
  name: string;
  role: "hero" | "infantry" | "cavalry" | "monster" | "other";
  countLabel: string;
  movement?: string;
  sourceUrl: string;
}

export interface ArmyRecord {
  id: string;
  faction: string;
  name: string;
  sourceUrl: string;
  dataStatus: "verified" | "partial" | "not-imported";
  units: ArmyUnitRecord[];
}

// Army-specific facts live here as data. The rendering and phase logic are shared.
export const ARMY_RECORDS: Record<string, ArmyRecord> = {
  "skaven-crixxit": {
    id: "skaven-crixxit",
    faction: "Skaven",
    name: "Crixxit's Kill-Pack",
    sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf",
    dataStatus: "partial",
    units: [
      { id: "deathmaster-crixxit", name: "Deathmaster Crixxit", role: "hero", countLabel: "1 model", movement: '7"', sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf" },
      { id: "deathmaster", name: "Deathmaster", role: "hero", countLabel: "1 model", movement: '7"', sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf" },
      { id: "gutter-runners-1", name: "Gutter Runners 1", role: "infantry", countLabel: "1 unit", movement: '7"', sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf" },
      { id: "gutter-runners-2", name: "Gutter Runners 2", role: "infantry", countLabel: "1 unit", movement: '7"', sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf" },
      { id: "night-runners", name: "Night Runners", role: "infantry", countLabel: "1 unit", movement: '7"', sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf" },
    ],
  },
  "nighthaunt-cursed": {
    id: "nighthaunt-cursed",
    faction: "Nighthaunt",
    name: "Cursed Shacklehorde",
    sourceUrl: "https://assets.warhammer-community.com/eng_29-04_aos_spearhead_nighthaunt_cursed_shacklehorde-br9d6bfwzt-4k0qp3is9x.pdf",
    dataStatus: "partial",
    units: [],
  },
};

export function getArmyRecord(armyId: string): ArmyRecord | undefined {
  return ARMY_RECORDS[armyId];
}

export function getArmyRoster(armyId: string): ArmyUnitRecord[] {
  return getArmyRecord(armyId)?.units ?? [];
}
