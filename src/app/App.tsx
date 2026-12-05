import { useState } from "react";
import { AppShell } from "./AppShell";
import { SetupScreen } from "./SetupScreen";
import type { MainSection } from "./navigation";
import type { BattleState } from "./battleState";
import type { BattleSetup } from "./setupCatalog";

function createInitialBattleState(setup: BattleSetup): BattleState {
  return {
    round: 1,
    turnNumber: 1,
    leftScore: 0,
    rightScore: 0,
    underdog: setup.underdog,
    turn: setup.attacker,
    roundStarter: setup.attacker,
    priorityWinner: null,
    seizedInitiative: false,
    doubleTurn: false,
    tacticsDrawBlocked: false,
    tacticsCardsRecovered: 0,
    phase: "hero",
    events: [],
  };
}

export default function App() {
  const [activeSection, setActiveSection] = useState<MainSection>("battle");
  const [setup, setSetup] = useState<BattleSetup | null>(null);
  const [battleState, setBattleState] = useState<BattleState | null>(null);

  const startBattle = (nextSetup: BattleSetup) => {
    setSetup(nextSetup);
    setBattleState(createInitialBattleState(nextSetup));
    setActiveSection("battle");
  };

  if (!setup || !battleState) return <SetupScreen onStart={startBattle} />;

  return (
    <AppShell
      activeSection={activeSection}
      onSectionChange={setActiveSection}
      battleState={battleState}
      onBattleStateChange={setBattleState}
      setup={setup}
    />
  );
}
