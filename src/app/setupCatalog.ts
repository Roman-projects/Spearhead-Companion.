export type PlayerSide = "own" | "opponent";

export interface SpearheadOption {
  id: string;
  faction: string;
  name: string;
  sourceUrl: string;
}

export type BattlepackId = "city-of-ash" | "sand-and-bone" | "fire-and-jade";
export type RealmBattlefieldId = "shattered-crossroads" | "ashen-bastion" | "ossia" | "dolorum" | "aqshy" | "ghyran";

export interface BattleSetup {
  leftArmy: SpearheadOption;
  rightArmy: SpearheadOption;
  battlepack: BattlepackId;
  realm: RealmBattlefieldId;
  battlefield: string;
  underdog: PlayerSide;
  attacker: PlayerSide;
}

export const SPEARHEAD_CATALOG: SpearheadOption[] = [
  { id: "skaven-crixxit", faction: "Skaven", name: "Crixxit’s Kill-Pack", sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf" },
  { id: "cities-sentinels", faction: "Cities of Sigmar", name: "Sentinels of Embergard", sourceUrl: "https://assets.warhammer-community.com/eng_15-04_aos_spearhead_city_of_ash_gaming_pack-0mp6ikgdep-heefiiargp.pdf" },
  { id: "nighthaunt-cursed", faction: "Nighthaunt", name: "Cursed Shacklehorde", sourceUrl: "https://assets.warhammer-community.com/eng_01-04_aos_spearhead_nighthaunt_cursed_shacklehorde-7e7mz0or9l-nu7oxcot9j.pdf" },
  { id: "nighthaunt-slasher", faction: "Nighthaunt", name: "Slasher Host", sourceUrl: "https://www.warhammer-community.com/en-gb/articles/rqs5cgwb/sunday-preview-ghouls-and-gheists/" },
  { id: "fec-charnel", faction: "Flesh-eater Courts", name: "Charnel Watch", sourceUrl: "https://www.warhammer-community.com/en-gb/articles/rqs5cgwb/sunday-preview-ghouls-and-gheists/" },
  { id: "fec-carrion", faction: "Flesh-eater Courts", name: "Carrion Retainers", sourceUrl: "https://www.warhammer-community.com/en-gb/articles/h10nf8mw/saturday-pre-orders-cannibal-courts-and-restless-spirits/" },
  { id: "hedonites-epicurean", faction: "Hedonites of Slaanesh", name: "Epicurean Revellers", sourceUrl: "https://www.warhammer-community.com/en-gb/articles/0y4dh0xg/sunday-preview-hedonites-head-into-battle-along-with-a-new-generals-handbook/" },
  { id: "seraphon-claws", faction: "Seraphon", name: "Claws of Tepok", sourceUrl: "https://www.warhammer-community.com/en-gb/articles/4alvkmwb/the-big-autumn-preview-new-seraphon-sighted/" },
];

export const BATTLEPACKS = [
  { id: "city-of-ash", label: "City of Ash", locations: [
    { id: "shattered-crossroads", label: "Shattered Crossroads" },
    { id: "ashen-bastion", label: "Ashen Bastion" },
  ] },
  { id: "sand-and-bone", label: "Sand and Bone", locations: [
    { id: "ossia", label: "Ósia" },
    { id: "dolorum", label: "Dolorum" },
  ] },
  { id: "fire-and-jade", label: "Fire and Jade", locations: [
    { id: "aqshy", label: "Aqshy" },
    { id: "ghyran", label: "Ghyran" },
  ] },
] as const;
