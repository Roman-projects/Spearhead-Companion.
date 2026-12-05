export type PhaseId = "hero" | "movement" | "shooting" | "charge" | "combat" | "end";
export type TurnSide = "own" | "opponent";

export interface BattleEvent {
  id: string;
  type: string;
  summary: string;
  round: number;
  turnNumber: number;
  side: TurnSide | null;
  phase: PhaseId;
  points?: number;
  createdAt: string;
}

export interface BattleState {
  round: number;
  turnNumber: number;
  underdog: TurnSide;
  leftScore: number;
  rightScore: number;
  turn: TurnSide;
  roundStarter: TurnSide;
  priorityWinner: TurnSide | null;
  seizedInitiative: boolean;
  doubleTurn: boolean;
  tacticsDrawBlocked: boolean;
  tacticsCardsRecovered: number;
  phase: PhaseId;
  events: BattleEvent[];
}

export const PHASES: { id: PhaseId; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "movement", label: "Movement" },
  { id: "shooting", label: "Shooting" },
  { id: "charge", label: "Charge" },
  { id: "combat", label: "Combat" },
  { id: "end", label: "End of Turn" },
];