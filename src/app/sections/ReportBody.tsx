import type { BattleState } from "../battleState";
import { PHASES } from "../battleState";

interface ReportBodyProps { battleState: BattleState }

export function ReportBody({ battleState }: ReportBodyProps) {
  const total = battleState.leftScore + battleState.rightScore;
  const leftShare = total === 0 ? 50 : Math.round((battleState.leftScore / total) * 100);
  const rightShare = total === 0 ? 50 : 100 - leftShare;
  const phase = PHASES.find((item) => item.id === battleState.phase)?.label ?? "Hero";
  const leader = battleState.leftScore === battleState.rightScore
    ? "Empate"
    : battleState.leftScore > battleState.rightScore ? "Crixxit’s Kill-Pack" : "Cursed Shacklehorde";

  return (
    <section className="report-body">
      <header className="report-intro">
        <p className="report-eyebrow">MATCH ANALYTICS · LIVE</p>
        <h2>Battle report</h2>
        <p>Una lectura visual del enfrentamiento, actualizada con el estado actual de la partida.</p>
      </header>

      <section className="report-score-card">
        <div className="report-score-topline"><span>LIVE SCORE</span><span>ROUND {battleState.round} / 4</span></div>
        <div className="report-score-versus">
          <div><span className="report-faction">SKAVEN</span><strong>{battleState.leftScore}</strong><span>Crixxit’s Kill-Pack</span></div>
          <span className="report-versus">VS</span>
          <div><span className="report-faction">NIGHTHAUNT</span><strong>{battleState.rightScore}</strong><span>Cursed Shacklehorde</span></div>
        </div>
        <div className="report-score-track"><span style={{ width: `${leftShare}%` }} /><span style={{ width: `${rightShare}%` }} /></div>
        <div className="report-score-legend"><span><i className="report-dot report-dot--left" />SKAVEN · {leftShare}%</span><span><i className="report-dot report-dot--right" />NIGHTHAUNT · {rightShare}%</span></div>
      </section>

      <div className="report-stat-grid">
        <article className="report-stat"><span>ROUND</span><strong>{battleState.round}</strong><small>of 4</small></article>
        <article className="report-stat"><span>TURN</span><strong>{battleState.turnNumber}</strong><small>of 8</small></article>
        <article className="report-stat"><span>ACTIVE PHASE</span><strong className="report-stat-phase">{phase}</strong><small>{battleState.turn === "own" ? "Skaven turn" : "Nighthaunt turn"}</small></article>
      </div>

      <section className="report-section">
        <div className="report-section-heading"><div><p className="report-eyebrow">MATCH STATUS</p><h3>Current advantage</h3></div><span className="report-leader-tag">{leader}</span></div>
        <p className="report-status-copy">{battleState.leftScore === battleState.rightScore ? "Ambos ejércitos están igualados en el marcador." : `${leader} lleva la ventaja por ${Math.abs(battleState.leftScore - battleState.rightScore)} puntos.`}</p>
        <div className="report-comparison-row"><span>Score difference</span><strong>{Math.abs(battleState.leftScore - battleState.rightScore)} VP</strong></div>
        <div className="report-comparison-row"><span>Underdog marker</span><strong>{battleState.underdog === "own" ? "Crixxit’s Kill-Pack" : "Cursed Shacklehorde"}</strong></div>
        <div className="report-comparison-row"><span>Priority / round starter</span><strong>{battleState.roundStarter === "own" ? "Skaven" : "Nighthaunt"}</strong></div>
      </section>

      <section className="report-section">
        <div className="report-section-heading"><div><p className="report-eyebrow">BATTLE JOURNAL</p><h3>Live match snapshot</h3></div><span className="report-live-indicator">● LIVE</span></div>
        <div className="report-timeline">
          <div className="report-timeline-item"><span className="report-timeline-marker" /><div><strong>Current phase</strong><p>{phase} phase · {battleState.turn === "own" ? "Skaven" : "Nighthaunt"} turn</p></div><time>Now</time></div>
          <div className="report-timeline-item"><span className="report-timeline-marker" /><div><strong>Round {battleState.round}</strong><p>Round currently in progress</p></div><time>Active</time></div>
          <div className="report-timeline-item"><span className="report-timeline-marker" /><div><strong>Match started</strong><p>Battle state loaded in this demo session</p></div><time>Start</time></div>
        </div>
        <p className="report-disclaimer">Este informe es una vista en vivo del estado actual. La cronología histórica detallada, los eventos por unidad y la exportación del informe se habilitarán al incorporar el registro persistente de eventos.</p>
      </section>
    </section>
  );
}
