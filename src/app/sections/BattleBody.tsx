import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { PHASES, type PhaseId, type TurnSide } from "../battleState";
import { PHASE_ABILITIES, WEAPON_PROFILES } from "../phaseCatalog";

type LayoutPreset = "closed" | "tactical" | "complete";
type ContentBlock = { heading: string; items: string[] };
type ScoreDraft = { objectives: number; tactics: number; twist: number };
type RoundSetupResult = {
  priorityWinner: TurnSide | null;
  seizedInitiative: boolean;
  doubleTurn: boolean;
  tacticsDrawBlocked: boolean;
  tacticsCardsRecovered: number;
  underdog: TurnSide;
};

const phases = PHASES;
const phaseContent: Record<PhaseId, { own: ContentBlock[]; opponent: ContentBlock[]; fullOwn: ContentBlock[]; fullOpponent: ContentBlock[] }> = {
  hero: {
    own: [{ heading: "Abilities", items: ["Go-Go, Hunt Them Down"] }],
    opponent: [],
    fullOwn: [{ heading: "Abilities", items: ["Go-Go, Hunt Them Down"] }, { heading: "Rules", items: ["General Hero Phase rules"] }],
    fullOpponent: [{ heading: "Rules", items: ["No Crixxit’s Kill-Pack Hero Phase abilities apply during the opponent’s turn."] }],
  },
  movement: {
    own: [
      { heading: "Reinforcement", items: ["Gutter Runners 1", "Gutter Runners 2", "Night Runners"] },
      { heading: "Movement", items: ["Deathmaster Crixxit · Move 7”", "Deathmaster · Move 7”", "Gutter Runners 1 · Move 7”", "Gutter Runners 2 · Move 7”", "Night Runners · Move 7”"] },
    ],
    opponent: [],
    fullOwn: [
      { heading: "Reinforcement", items: ["Gutter Runners 1", "Gutter Runners 2", "Night Runners"] },
      { heading: "Movement", items: ["Deathmaster Crixxit · Move 7”", "Deathmaster · Move 7”", "Gutter Runners 1 · Move 7”", "Gutter Runners 2 · Move 7”", "Night Runners · Move 7”"] },
      { heading: "Rules", items: ["Normal Move", "Run", "Retreat", "Call for Reinforcements"] },
    ],
    fullOpponent: [{ heading: "Movement", items: ["Deathmaster Crixxit · Move 7” (unavailable)", "Deathmaster · Move 7” (unavailable)", "Gutter Runners 1 · Move 7” (unavailable)", "Gutter Runners 2 · Move 7” (unavailable)", "Night Runners · Move 7” (unavailable)"] }],
  },
  shooting: {
    own: [{ heading: "Weapons", items: ["Night Runners · Slings and Poisoned Stars"] }],
    opponent: [],
    fullOwn: [{ heading: "Weapons", items: ["Night Runners · Slings and Poisoned Stars"] }, { heading: "Rules", items: ["Shoot", "Shoot in Combat"] }],
    fullOpponent: [{ heading: "Weapons", items: ["Night Runners · Slings and Poisoned Stars (unavailable)"] }],
  },
  charge: {
    own: [{ heading: "Abilities", items: ["Gutter Runners 1 · Bomb Rats", "Gutter Runners 2 · Bomb Rats"] }, { heading: "Charge", items: ["Deathmaster Crixxit · 2D6", "Deathmaster · 2D6", "Gutter Runners 1 · 2D6", "Gutter Runners 2 · 2D6", "Night Runners · 2D6"] }],
    opponent: [],
    fullOwn: [{ heading: "Abilities", items: ["Gutter Runners 1 · Bomb Rats", "Gutter Runners 2 · Bomb Rats"] }, { heading: "Charge", items: ["Deathmaster Crixxit · 2D6", "Deathmaster · 2D6", "Gutter Runners 1 · 2D6", "Gutter Runners 2 · 2D6", "Night Runners · 2D6"] }, { heading: "Rules", items: ["Charge"] }],
    fullOpponent: [{ heading: "Charge", items: ["All units · Charge actions unavailable"] }],
  },
  combat: {
    own: [
      { heading: "Abilities", items: ["Cloaked in Shadow", "Way of the Fiendish Claw", "Smoke Bombs"] },
      { heading: "Passive abilities", items: ["Shadowy Killers", "Master of Shadows · modifies Cloaked in Shadow"] },
      { heading: "Weapons", items: ["Deathmaster Crixxit · Blades of Thirteen Cuts", "Deathmaster · Weeping Blade", "Gutter Runners 1 and 2 · Eshin Specialist Blades", "Night Runners · Poisoned Blades"] },
      { heading: "Rules", items: ["Fight", "Pile-in"] },
    ],
    opponent: [
      { heading: "Abilities", items: ["Cloaked in Shadow", "Way of the Fiendish Claw", "Smoke Bombs"] },
      { heading: "Passive abilities", items: ["Shadowy Killers", "Master of Shadows · modifies Cloaked in Shadow"] },
      { heading: "Weapons", items: ["All melee profiles"] },
      { heading: "Rules", items: ["Fight", "Pile-in"] },
    ],
    fullOwn: [
      { heading: "Abilities", items: ["Cloaked in Shadow", "Way of the Fiendish Claw", "Smoke Bombs"] },
      { heading: "Passive abilities", items: ["Shadowy Killers", "Master of Shadows · modifies Cloaked in Shadow"] },
      { heading: "Weapons", items: ["All units and melee weapon profiles"] },
      { heading: "Rules", items: ["Fight", "Pile-in"] },
    ],
    fullOpponent: [
      { heading: "Abilities", items: ["Cloaked in Shadow", "Way of the Fiendish Claw", "Smoke Bombs"] },
      { heading: "Passive abilities", items: ["Shadowy Killers", "Master of Shadows · modifies Cloaked in Shadow"] },
      { heading: "Weapons", items: ["All units and melee weapon profiles"] },
      { heading: "Rules", items: ["Fight", "Pile-in"] },
    ],
  },
  end: {
    own: [{ heading: "Abilities", items: ["End of Turn abilities"] }],
    opponent: [{ heading: "Abilities", items: ["End of Turn abilities"] }],
    fullOwn: [{ heading: "Abilities", items: ["End of Turn abilities"] }, { heading: "Rules", items: ["Resolve applicable end-of-turn effects"] }],
    fullOpponent: [{ heading: "Abilities", items: ["End of Turn abilities"] }, { heading: "Rules", items: ["Resolve applicable end-of-turn effects"] }],
  },
};

function BookIcon({ preset }: { preset: LayoutPreset }) {
  if (preset === "closed") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C9.5 4.8 6.5 4.5 3 5.5v13c3.5-1 6.5-.7 9 1 2.5-1.7 5.5-2 9-1v-13c-3.5-1-6.5-.7-9 1Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 6.5v13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>;
  }
  if (preset === "tactical") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C9.5 4.8 6.5 4.5 3 5.5v13c3.5-1 6.5-.7 9 1 2.5-1.7 5.5-2 9-1v-13c-3.5-1-6.5-.7-9 1Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 9h3M15 9h3M6 12h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C9.5 4.8 6.5 4.5 3 5.5v13c3.5-1 6.5-.7 9 1 2.5-1.7 5.5-2 9-1v-13c-3.5-1-6.5-.7-9 1Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 9h3M6 12h3M6 15h3M15 9h3M15 12h3M15 15h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
}

function PhaseContent({ phase, currentPhase, turn, viewedArmy, armyId, turnNumber, layoutPreset, battleRound, roundStarter, leftScore, rightScore, usedActions, setUsedActions, onScore, onFinishTurn, onCompleteRound }: {
  phase: PhaseId; currentPhase: PhaseId; turn: TurnSide; viewedArmy: TurnSide; armyId: string; turnNumber: number; layoutPreset: LayoutPreset; battleRound: number; roundStarter: TurnSide; leftScore: number; rightScore: number; usedActions: Record<string, boolean>; setUsedActions: Dispatch<SetStateAction<Record<string, boolean>>>; onScore: (total: number) => void; onFinishTurn: () => void; onCompleteRound: (nextTurn: TurnSide, result: RoundSetupResult) => void;
}) {
  const previousSecond: TurnSide = roundStarter === "own" ? "opponent" : "own";
  const data = phaseContent[phase];
  const viewingActiveArmy = viewedArmy === turn;
  const viewedRole = viewingActiveArmy ? "attacker" : "defender";
  const armyLists = {
    own: { attacker: data.fullOwn, defender: data.fullOpponent },
    opponent: { attacker: [] as ContentBlock[], defender: [] as ContentBlock[] },
  };
  const baseBlocks = armyLists[viewedArmy][viewedRole];
  const structuredAbilities = PHASE_ABILITIES.filter((ability) => ability.armyId === armyId);
  const phaseAbilities = structuredAbilities.filter((ability) => {
    if (phase === "charge") return ability.phase === "charge";
    if (phase === "combat") return ability.phase === "combat" || (ability.phase === "any" && ability.abilityType === "passive");
    if (phase === "end") return ability.phase === "end";
    return false;
  });
  const activeAbilityItems = phaseAbilities.filter((ability) => ability.abilityType !== "passive").map((ability) => ability.name);
  const passiveAbilityItems = phaseAbilities.filter((ability) => ability.abilityType === "passive").map((ability) => ability.name);
  const weaponType = phase === "shooting" ? "ranged" : phase === "combat" ? "melee" : null;
  const armyWeaponProfiles = WEAPON_PROFILES.filter((weapon) => {
    const belongsToArmy = armyId === "skaven-crixxit" ? weapon.id.startsWith("crixxit-") || weapon.id.startsWith("deathmaster-") || weapon.id.startsWith("gutter-runners-") || weapon.id.startsWith("night-runners-") : armyId === "nighthaunt-cursed" ? weapon.id.startsWith("spirit-torment-") || weapon.id.startsWith("chainghasts-") || weapon.id.startsWith("bladegheist-") || weapon.id.startsWith("harridans-") || weapon.id.startsWith("dreadblade-") : false;
    return belongsToArmy && weapon.type === weaponType;
  });
  const structuredBlocks: ContentBlock[] = [];
  if (activeAbilityItems.length) structuredBlocks.push({ heading: "Abilities", items: activeAbilityItems });
  if (passiveAbilityItems.length) structuredBlocks.push({ heading: "Passive abilities", items: passiveAbilityItems });
  if (armyWeaponProfiles.length) structuredBlocks.push({ heading: "Weapons", items: armyWeaponProfiles.map((weapon) => weapon.name) });
  const blocks = ["charge", "combat", "end", "shooting"].includes(phase) ? structuredBlocks : baseBlocks;
  const visibleBlocks = blocks.filter((block) => block.items.length > 0)
    .filter((block) => block.heading !== "Reinforcement" || battleRound >= 3);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState<ScoreDraft>({ objectives: 0, tactics: 0, twist: 0 });
  const [scored, setScored] = useState(false);
  const [scoringOpen, setScoringOpen] = useState(false);
  const [transitionStep, setTransitionStep] = useState<number | null>(null);
  const [priorityRollConfirmed, setPriorityRollConfirmed] = useState(false);
  const [nextStarter, setNextStarter] = useState<TurnSide>("own");
  const [underdogChoice, setUnderdogChoice] = useState<TurnSide | null>(null);
  const [twistDrawn, setTwistDrawn] = useState(false);
  const [tacticsRecoveryConfirmed, setTacticsRecoveryConfirmed] = useState(false);

  useEffect(() => {
    setCollapsed({});
    setExpandedItems({});
    setDraft({ objectives: 0, tactics: 0, twist: 0 });
    setScored(false);
    setScoringOpen(false);
    if (phase !== "end") {
      setTransitionStep(null);
      setPriorityRollConfirmed(false);
      setNextStarter("own");
      setUnderdogChoice(null);
      setTwistDrawn(false);
      setTacticsRecoveryConfirmed(false);
    }
  }, [phase, turn]);

  useEffect(() => {
    const sectionState: Record<string, boolean> = {};
    const itemState: Record<string, boolean> = {};
    visibleBlocks.forEach((block, blockIndex) => {
      sectionState[`${phase}-${block.heading}-${blockIndex}`] = layoutPreset === "closed";
      block.items.forEach((item) => {
        const cleanItem = item.replace(" (unavailable)", "");
        itemState[`${viewedArmy}-${viewedRole}-${phase}-${cleanItem}`] = layoutPreset !== "tactical";
      });
    });
    setCollapsed(sectionState);
    setExpandedItems(itemState);
  }, [phase, turn, viewedArmy, viewedRole, layoutPreset]);

  const updateDraft = (key: keyof ScoreDraft, delta: number, max: number) => {
    setDraft((value) => ({ ...value, [key]: Math.max(0, Math.min(max, value[key] + delta)) }));
  };

  if (phase === "end" && transitionStep !== null) {
    const doubleTurn = nextStarter === previousSecond;
    const scoreUnderdog: TurnSide | null = leftScore === rightScore ? null : leftScore < rightScore ? "own" : "opponent";
    const tiedScores = scoreUnderdog === null;
    const resolvedUnderdog = scoreUnderdog ?? underdogChoice;
    const steps = [
      { title: "Priority roll", body: "Roll for priority to determine who gets to choose which army starts the new battle round." },
      { title: "Choose who starts", body: "" },
      ...(tiedScores ? [{ title: "Determine the Underdog", body: "" }] : []),
      { title: "Draw the Twist card", body: "" },
      { title: "Recover Battle Tactics cards", body: "" },
    ];
    const underdogStep = tiedScores ? 2 : -1;
    const twistStep = tiedScores ? 3 : 2;
    const tacticsStep = tiedScores ? 4 : 3;
    const step = steps[transitionStep];
    if (!step) return null;
    return <section className="battle-round-transition">
      <p className="battle-eyebrow">NEW BATTLE ROUND · SETUP</p>
      <h2>{step.title}</h2>
      {transitionStep === 0 && <p>{step.body}</p>}
      <div className="battle-transition-progress">{steps.map((item, index) => <span key={item.title} className={index <= transitionStep ? "is-complete" : ""} />)}</div>
      {transitionStep === 0 && <label className="battle-confirm-check"><input type="checkbox" checked={priorityRollConfirmed} onChange={(event) => setPriorityRollConfirmed(event.target.checked)} /> Priority roll completed</label>}
      {transitionStep === 1 && <div className="battle-choice-row battle-army-side-choice">
        <button type="button" className={nextStarter === "own" ? "is-selected" : ""} onClick={() => setNextStarter("own")}><span className="battle-side-label">Crixxit</span></button>
        <button type="button" className={nextStarter === "opponent" ? "is-selected" : ""} onClick={() => setNextStarter("opponent")}><span className="battle-side-label">Cursed Shacklehorde</span></button>
      </div>}
      {transitionStep === underdogStep && <div className="battle-choice-row battle-army-side-choice">
        <button type="button" className={underdogChoice === "own" ? "is-selected" : ""} onClick={() => setUnderdogChoice("own")}><span className="battle-side-label">Crixxit</span></button>
        <button type="button" className={underdogChoice === "opponent" ? "is-selected" : ""} onClick={() => setUnderdogChoice("opponent")}><span className="battle-side-label">Cursed Shacklehorde</span></button>
      </div>}
      {transitionStep === twistStep && <label className="battle-confirm-check"><input type="checkbox" checked={twistDrawn} onChange={(event) => setTwistDrawn(event.target.checked)} /> Twist card drawn and registered</label>}
      {/* Initiative and active army will be inserted here, before tactics recovery, when automation is enabled. */}
      {transitionStep === tacticsStep && <>
        <p className="battle-scoring-note">Seizing the Initiative: if the player seized the initiative, they cannot recover Battle Tactics cards this turn.</p>
        <label className="battle-confirm-check"><input type="checkbox" checked={tacticsRecoveryConfirmed} onChange={(event) => setTacticsRecoveryConfirmed(event.target.checked)} /> Battle Tactics cards recovered</label>
      </>}
      <div className="battle-transition-actions">
        <button type="button" className="battle-secondary-button" onClick={() => setTransitionStep(Math.max(0, transitionStep - 1))} disabled={transitionStep === 0}>Back</button>
        {transitionStep < tacticsStep ? <button type="button" className="battle-primary-button" disabled={(transitionStep === 0 && !priorityRollConfirmed) || (transitionStep === underdogStep && !underdogChoice) || (transitionStep === twistStep && !twistDrawn)} onClick={() => setTransitionStep(transitionStep + 1)}>Continue</button> :
          <button type="button" className="battle-primary-button" onClick={() => {
            if (resolvedUnderdog === null) return;
            onCompleteRound(nextStarter, { priorityWinner: null, seizedInitiative: false, doubleTurn, tacticsDrawBlocked: false, tacticsCardsRecovered: 0, underdog: resolvedUnderdog });
          }}>Start Round</button>}
      </div>
    </section>;
  }

  return (
    <section className="battle-phase-content" aria-live="polite">
      {visibleBlocks.length === 0 && <section className="battle-content-block battle-empty-army-list"><p>No army-specific abilities or weapon profiles are registered for this phase.</p></section>}
      {visibleBlocks.map((block, blockIndex) => {
        const key = `${phase}-${block.heading}-${blockIndex}`;
        const isCollapsed = collapsed[key] ?? false;
        return <section className="battle-content-block" key={key}>
          <button type="button" className="battle-block-toggle" aria-expanded={!isCollapsed} onClick={() => setCollapsed((value) => ({ ...value, [key]: !isCollapsed }))}>
            <h3>{block.heading}</h3><span>{isCollapsed ? "+" : "−"}</span>
          </button>
          {!isCollapsed && <div className="battle-action-list">
            {block.items.map((item) => {
              const unavailable = item.includes("(unavailable)") || phase !== currentPhase;
              const cleanItem = item.replace(" (unavailable)", "");
              const itemKey = `${viewedArmy}-${viewedRole}-${phase}-${cleanItem}`;
              const isExpanded = !!expandedItems[itemKey];
              const isMovement = block.heading === "Movement";
              const isWeapon = block.heading === "Weapons" && (phase === "shooting" || phase === "combat");
              const actionLabel = block.heading === "Charge" || block.heading === "Abilities" ? (block.heading === "Charge" ? "Charge" : "Use") : null;
              const movementOptions = ["Normal Move", "Run · Move + 1D6", "Retreat · 1D3 mortal damage"];
              const weaponLabel = cleanItem.split(" · ")[1] || cleanItem;
              // A displayed weapon name is one weapon profile, even when its name contains "and".
              const weaponOptions = [weaponLabel];
              const weaponProfile = WEAPON_PROFILES.find((profile) => profile.name === weaponLabel && (armyId === "skaven-crixxit" ? profile.id.startsWith("crixxit-") || profile.id.startsWith("deathmaster-") || profile.id.startsWith("gutter-runners-") || profile.id.startsWith("night-runners-") : profile.id.startsWith("spirit-torment-") || profile.id.startsWith("chainghasts-") || profile.id.startsWith("bladegheist-") || profile.id.startsWith("harridans-") || profile.id.startsWith("dreadblade-"))) ?? null;
              const abilityProfile = structuredAbilities.find((profile) => profile.name === cleanItem);
              const unitName = (isMovement || isWeapon) ? cleanItem.split(" · ")[0] : cleanItem;
              const groupUsed = movementOptions.some((option) => usedActions[`${itemKey}-${option}`]);
              const canUse = !!actionLabel && !unavailable && !abilityProfile?.selectableOption;
              return <article className={`battle-action-card battle-action-card-expandable ${unavailable ? "is-unavailable" : ""} ${usedActions[itemKey] || groupUsed ? "is-used" : ""}`} key={itemKey}>
                <div className="battle-action-main">
                  <span className="battle-action-marker" aria-hidden="true">{unavailable ? "—" : usedActions[itemKey] || groupUsed ? "✓" : "◆"}</span>
                  <button type="button" className="battle-item-toggle" aria-expanded={isExpanded} onClick={() => setExpandedItems((value) => ({ ...value, [itemKey]: !isExpanded }))}>
                    <span className="battle-action-name">{unitName}</span><span className="battle-item-chevron" aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                  </button>
                  {unavailable && <span className="battle-unavailable-label">Unavailable</span>}{abilityProfile?.selectableOption && <span className="battle-unavailable-label">Selection required</span>}
                  {canUse && <button type="button" className="battle-use-button" disabled={unavailable || !!usedActions[itemKey]} aria-pressed={!!usedActions[itemKey]} onClick={() => setUsedActions((value) => ({ ...value, [itemKey]: true }))}>{usedActions[itemKey] ? "Used" : actionLabel}</button>}
                </div>
                {isExpanded && <div className="battle-item-details">
                  {isMovement ? <><p>Move characteristic: 7”</p><div className="battle-option-list">{movementOptions.map((option) => {
                    const optionKey = `${itemKey}-${option}`;
                    const optionUsed = !!usedActions[optionKey] || groupUsed;
                    return <div className="battle-option-row" key={option}><span>{option}</span><button type="button" className="battle-use-button" disabled={phase !== currentPhase || groupUsed} aria-pressed={optionUsed} onClick={() => setUsedActions((value) => ({ ...value, [optionKey]: true }))}>{optionUsed ? "Used" : "Use"}</button></div>;
            })}</div></> :
                  abilityProfile ? <div className="battle-ability-profile">
                    <div className="battle-ability-meta"><span>{abilityProfile.timing}</span><span>{abilityProfile.frequency}</span></div>
                    <p><strong>Used by:</strong> {abilityProfile.user}</p>
                    <p><strong>Target:</strong> {abilityProfile.target}</p>
                    {abilityProfile.trigger && <p><strong>Requirement:</strong> {abilityProfile.trigger}</p>}
                    <p><strong>Declare:</strong> {abilityProfile.declaration}</p>
                    <p><strong>Effect:</strong> {abilityProfile.effect}</p>
                    <p><strong>Duration:</strong> {abilityProfile.duration}</p>
                    {abilityProfile.restrictions.length > 0 && <p><strong>Restrictions:</strong> {abilityProfile.restrictions.join(" ")}</p>}
                  </div> :
                  isWeapon ? <div className="battle-option-list">{weaponOptions.map((option) => {
                    const optionKey = `${itemKey}-${option}`;
                    const optionUsed = !!usedActions[optionKey];
                    return <div className="battle-weapon-profile" key={option}>
                      {weaponProfile ? <>
                        <div className="battle-weapon-stats">
                          <div><span>Range</span><strong>{weaponProfile.range}</strong></div>
                          <div><span>Attacks</span><strong>{weaponProfile.attacks}</strong></div>
                          <div><span>Hit</span><strong>{weaponProfile.hit}</strong></div>
                          <div><span>Wound</span><strong>{weaponProfile.wound}</strong></div>
                          <div><span>Rend</span><strong>{weaponProfile.rend}</strong></div>
                          <div><span>Damage</span><strong>{weaponProfile.damage}</strong></div>
                        </div>
                        <div className="battle-weapon-abilities">{weaponProfile.abilities.map((ability) => <span key={ability}>{ability}</span>)}</div>
                      </> : <p className="battle-profile-pending">Weapon profile pending official verification.</p>}
                      <div className="battle-option-row"><span>{option}</span><button type="button" className="battle-use-button" disabled={phase !== currentPhase || optionUsed} aria-pressed={optionUsed} onClick={() => setUsedActions((value) => ({ ...value, [optionKey]: true }))}>{optionUsed ? "Used" : "Use"}</button></div>
                    </div>;
                  })}</div> : <p>Information will be added here.</p>}
                </div>}
              </article>;
            })}
          </div>}
        </section>;
      })}
      {phase === "end" && <section className="battle-scoring">
        <button type="button" className="battle-score-toggle" aria-expanded={scoringOpen} onClick={() => setScoringOpen((open) => !open)}>Puntuar <span>{scoringOpen ? "−" : "+"}</span></button>
        {scoringOpen && <>
        <p className="battle-eyebrow">END OF TURN SCORING</p>
        <h3>Victory points</h3>
        {([
          ["objectives", "Objectives", 3],
          ["tactics", "Battle tactics cards", 3],
          ["twist", "Twist cards", 4],
        ] as const).map(([key, label, max]) => <div className="battle-score-row" key={key}>
          <div><strong>{label}</strong><span>0–{max} points</span></div>
          <div className="battle-score-controls">
            <button type="button" disabled={scored || draft[key] <= 0} onClick={() => updateDraft(key, -1, max)}>−</button>
            <output>{draft[key]}</output>
            <button type="button" disabled={scored || draft[key] >= max} onClick={() => updateDraft(key, 1, max)}>+</button>
          </div>
        </div>)}
        <div className="battle-score-total">Total this turn <strong>{draft.objectives + draft.tactics + draft.twist}</strong></div>
        <div className="battle-scoring-actions">
          <button type="button" className="battle-primary-button" disabled={scored} onClick={() => { onScore(draft.objectives + draft.tactics + draft.twist); setScored(true); }}>{scored ? "Scoring confirmed" : "Puntuar"}</button>
        </div>
        <p className="battle-scoring-note">Confirm your score even when all three categories are 0. You can only score once per turn.</p>
        </>}
        {scored && <div className="battle-scoring-actions battle-finish-turn">
          <button type="button" className="battle-primary-button" onClick={() => { if (turnNumber % 2 === 0 && turnNumber !== 8) setTransitionStep(0); onFinishTurn(); }}>Terminar turno</button>
        </div>}
      </section>}
    </section>
  );
}

export function BattleBody({ battleRound, turnNumber, underdog, turn, phase, roundStarter, leftScore, rightScore, leftArmyId, rightArmyId, onTurnChange, onPhaseChange, onTurnEnd, onScoreChange, onCompleteRound }: {
  battleRound: number; turnNumber: number; underdog: TurnSide; turn: TurnSide; phase: PhaseId; roundStarter: TurnSide; leftScore: number; rightScore: number; leftArmyId: string; rightArmyId: string;
  onTurnChange: (turn: TurnSide) => void; onPhaseChange: (phase: PhaseId) => void;
  onTurnEnd: (turnNumber: number, turn: TurnSide, phase: PhaseId) => void;
  onScoreChange: (turn: TurnSide, score: number) => void;
  onCompleteRound: (nextStarter: TurnSide, result: RoundSetupResult) => void;
}){
  const [viewedPhase, setViewedPhase] = useState<PhaseId>(phase);
  const [layoutPreset, setLayoutPreset] = useState<LayoutPreset>("complete");
  const [turnMenuOpen, setTurnMenuOpen] = useState(false);
  const [viewedArmy, setViewedArmy] = useState<TurnSide>(turn);
  const [usedActions, setUsedActions] = useState<Record<string, boolean>>({});
  useEffect(() => { setViewedPhase(phase); }, [phase]);
  useEffect(() => { setViewedArmy(turn); }, [turn]);
  const currentIndex = phases.findIndex((item) => item.id === phase);
  const isViewingCurrent = phase === viewedPhase;
  const viewedArmyId = viewedArmy === "own" ? leftArmyId : rightArmyId;
  const isViewingActiveArmy = viewedArmy === turn;
  const canNavigatePhases = isViewingActiveArmy;

  const returnToActiveView = () => {
    setViewedArmy(turn);
    setViewedPhase(phase);
    setTurnMenuOpen(false);
  };

  const stepPhase = (direction: -1 | 1) => {
    if (!canNavigatePhases) return;
    const nextIndex = currentIndex + direction;
    if (nextIndex >= 0 && nextIndex < phases.length) {
      const nextPhase = phases[nextIndex].id;
      onPhaseChange(nextPhase);
      setViewedPhase(nextPhase);
    } else if (direction === -1 && phase === "hero") {
      onTurnChange(turn === "own" ? "opponent" : "own");
      onPhaseChange("end");
      setViewedPhase("end");
    }
  };

  const completeRoundSetup = (nextStarter: TurnSide, result: RoundSetupResult) => {
    onCompleteRound(nextStarter, result);
    setViewedPhase("hero");
  };

  const finishTurn = () => {
    setUsedActions({});
    const nextTurnNumber = turnNumber + 1;
    if (turnNumber % 2 === 1) {
      const nextTurn = turn === "own" ? "opponent" : "own";
      onTurnEnd(nextTurnNumber, nextTurn, "hero");
      setViewedPhase("hero");
    } else if (turnNumber !== 8) {
      onTurnEnd(nextTurnNumber, turn, "end");
      setViewedPhase("end");
    } else {
      // Turn 8 terminal handling will be added separately.
      onTurnEnd(8, turn, "end");
      setViewedPhase("end");
    }
  };

  return (
    <div className="battle-body">
      <div className="battle-controls">
        <div className="battle-turn-picker">
          <button type="button" className="battle-turn-list-button" aria-expanded={turnMenuOpen} aria-haspopup="listbox" aria-label="Choose army to view" onClick={() => setTurnMenuOpen((open) => !open)}>
            <span>Viewing: {viewedArmy === "own" ? "Crixxit" : "Cursed Shacklehorde"} · {viewedArmy === turn ? "Attacker" : "Defender"}</span><span className="battle-chevron" aria-hidden="true">⌄</span>
          </button>
          {turnMenuOpen && <div className="battle-turn-menu" role="listbox" aria-label="Choose army to view">
            <button type="button" role="option" aria-selected={viewedArmy === "own"} onClick={() => { setViewedArmy("own"); setTurnMenuOpen(false); }}>{turn === "own" ? "Crixxit · Attacker" : "Crixxit · Defender"}</button>
            <button type="button" role="option" aria-selected={viewedArmy === "opponent"} onClick={() => { setViewedArmy("opponent"); setTurnMenuOpen(false); }}>{turn === "opponent" ? "Cursed Shacklehorde · Attacker" : "Cursed Shacklehorde · Defender"}</button>
          </div>}
        </div>
        <button type="button" className="battle-view-toggle battle-book-toggle" aria-label={`Modo de visualización: ${layoutPreset === "complete" ? "todo desplegado" : layoutPreset === "tactical" ? "secciones abiertas, información contraída" : "secciones contraídas, información abierta"}. Cambiar modo`} title={layoutPreset === "complete" ? "Todo desplegado" : layoutPreset === "tactical" ? "Secciones abiertas, información contraída" : "Secciones contraídas, información abierta"} aria-pressed={layoutPreset === "complete"} onClick={() => setLayoutPreset((value) => value === "complete" ? "tactical" : value === "tactical" ? "closed" : "complete")}><BookIcon preset={layoutPreset} /></button>
      </div>
      <nav className="battle-phase-nav" aria-label="Battle phases">
        {phases.map((item) => <button key={item.id} type="button" className={`${phase === item.id ? "is-current" : ""} ${viewedPhase === item.id ? "is-viewed" : ""}`} aria-current={phase === item.id ? "step" : undefined} disabled={!canNavigatePhases} onClick={() => setViewedPhase(item.id)}>
          <span>{item.label}</span>{phase === item.id && <span className="battle-current-indicator" title="Current phase" />}
        </button>)}
      </nav>
      <div className="battle-turn-meta">Turn {turnNumber} · Round {battleRound} · Underdog: {underdog === "own" ? "Crixxit" : "Cursed Shacklehorde"}</div>
      <div className={`battle-phase-pager ${isViewingCurrent && isViewingActiveArmy ? "" : "is-inspecting"}`}>
        {!isViewingActiveArmy || !isViewingCurrent
          ? <><span aria-hidden="true" /><button type="button" className="battle-back-current" onClick={returnToActiveView}>Back to active army and actual phase</button><span aria-hidden="true" /></>
          : <><button type="button" disabled={currentIndex === 0} onClick={() => stepPhase(-1)}>‹ Previous</button><span aria-hidden="true" />{phase !== "end" && <button type="button" onClick={() => stepPhase(1)}>Next ›</button>}</>}
      </div>
      {isViewingCurrent && phase === "end" ? <PhaseContent phase={viewedPhase} currentPhase={phase} turn={turn} viewedArmy={viewedArmy} armyId={viewedArmyId} turnNumber={turnNumber} layoutPreset={layoutPreset} battleRound={battleRound} roundStarter={roundStarter} leftScore={leftScore} rightScore={rightScore} usedActions={usedActions} setUsedActions={setUsedActions} onScore={(score) => onScoreChange(turn, score)} onFinishTurn={finishTurn} onCompleteRound={completeRoundSetup} /> :
        <PhaseContent phase={viewedPhase} currentPhase={phase} turn={turn} viewedArmy={viewedArmy} armyId={viewedArmyId} turnNumber={turnNumber} layoutPreset={layoutPreset} battleRound={battleRound} roundStarter={roundStarter} leftScore={leftScore} rightScore={rightScore} usedActions={usedActions} setUsedActions={setUsedActions} onScore={() => {}} onFinishTurn={finishTurn} onCompleteRound={completeRoundSetup} />}
      {isViewingCurrent && phase === "end" && <div className="battle-hidden-finish-hook" aria-hidden="true" />}
    </div>
  );
}
