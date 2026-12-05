import { useEffect, useState } from "react";
import { AppShell } from "./AppShell";
import type { MainSection } from "./navigation";
import type { BattleState } from "./battleState";

const STORAGE_KEY = "spearhead-companion.demo-battle.v1";

const initialBattleState: BattleState = {
  round: 1, turnNumber: 1, leftScore: 0, rightScore: 0, underdog: "own", turn: "own",
  roundStarter: "own", priorityWinner: null, seizedInitiative: false, doubleTurn: false,
  tacticsDrawBlocked: false, tacticsCardsRecovered: 0, phase: "hero", events: [],
};

function loadBattleState(): BattleState {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<BattleState>;
      return { ...initialBattleState, ...parsed, events: parsed.events ?? [] };
    }
  } catch { /* Start clean if storage is unavailable or invalid. */ }
  return initialBattleState;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<MainSection>("battle");
  const [battleState, setBattleState] = useState<BattleState>(loadBattleState);

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(battleState)); } catch { /* Local persistence is best-effort until account sync is connected. */ }
  }, [battleState]);

  return (
    <AppShell
      activeSection={activeSection}
      onSectionChange={setActiveSection}
      battleState={battleState}
      onBattleStateChange={setBattleState}
    />
  );
}