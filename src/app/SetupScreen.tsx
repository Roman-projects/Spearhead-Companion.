import { useState } from "react";
import { BATTLEPACKS, SPEARHEAD_CATALOG, type BattleSetup, type PlayerSide, type BattlepackId, type RealmBattlefieldId } from "./setupCatalog";

interface SetupScreenProps { onStart: (setup: BattleSetup) => void; }

function ArmyPicker({ side, value, onChange }: { side: "left" | "right"; value: string; onChange: (id: string) => void }) {
  const army = SPEARHEAD_CATALOG.find((entry) => entry.id === value);
  return (
    <section className={`setup-player setup-player--${side}`}>
      <p className="setup-player-kicker">{side === "left" ? "EJÉRCITO 1" : "EJÉRCITO 2"}</p>
      <h2>{side === "left" ? "Jugador izquierdo" : "Jugador derecho"}</h2>
      <label htmlFor={`army-${side}`}>Spearhead oficial</label>
      <select id={`army-${side}`} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Seleccionar ejército…</option>
        {SPEARHEAD_CATALOG.map((entry) => <option key={entry.id} value={entry.id}>{entry.faction} · {entry.name}</option>)}
      </select>
      {army ? <div className="setup-selected-army"><span>{army.faction}</span><strong>{army.name}</strong><a href={army.sourceUrl} target="_blank" rel="noreferrer">Referencia oficial ↗</a></div> : <p className="setup-hint">Elige una formación del catálogo.</p>}
    </section>
  );
}

export function SetupScreen({ onStart }: SetupScreenProps) {
  const [leftId, setLeftId] = useState("skaven-crixxit");
  const [rightId, setRightId] = useState("nighthaunt-cursed");
  const [battlepackId, setBattlepackId] = useState<BattlepackId | "">("");
  const [realmId, setRealmId] = useState<RealmBattlefieldId | "">("");
  const [underdog, setUnderdog] = useState<PlayerSide | "">("");
  const [attacker, setAttacker] = useState<PlayerSide | "">("");
  const leftArmy = SPEARHEAD_CATALOG.find((entry) => entry.id === leftId);
  const rightArmy = SPEARHEAD_CATALOG.find((entry) => entry.id === rightId);
  const battlepack = BATTLEPACKS.find((entry) => entry.id === battlepackId);
  const canStart = Boolean(leftArmy && rightArmy && leftId !== rightId && battlepack && realmId && underdog && attacker);
  const start = () => {
    const location = battlepack?.locations.find((entry) => entry.id === realmId);
    if (!leftArmy || !rightArmy || !battlepack || !location || !underdog || !attacker) return;
    onStart({ leftArmy, rightArmy, battlepack: battlepack.id, realm: location.id, battlefield: location.label, underdog, attacker });
  };

  return (
    <main className="setup-root">
      <div className="setup-backdrop" />
      <div className="setup-panel">
        <header className="setup-brand"><div className="setup-emblem">✥</div><div><h1>Spearhead Companion</h1><p>Warhammer Age of Sigmar</p></div></header>
        <div className="setup-title"><p>PREPARACIÓN DE BATALLA</p><h2>Reúne tus fuerzas</h2><span>Selecciona los ejércitos y el escenario para comenzar.</span></div>
        <div className="setup-armies">
          <ArmyPicker side="left" value={leftId} onChange={setLeftId} />
          <div className="setup-versus">VS</div>
          <ArmyPicker side="right" value={rightId} onChange={setRightId} />
        </div>
        {leftId && leftId === rightId && <p className="setup-error">Selecciona dos Spearheads diferentes.</p>}

        <section className="setup-field-section">
          <h3>Pack de batalla</h3>
          <p className="setup-section-hint">Elige el tablero y mazo de cartas que vais a utilizar.</p>
          <div className="setup-pack-grid">
            {BATTLEPACKS.map((pack) => <button key={pack.id} type="button" className={battlepackId === pack.id ? "is-selected" : ""} onClick={() => { setBattlepackId(pack.id); setRealmId(""); }}>
              <strong>{pack.label}</strong><span>2 lados de batalla</span>
            </button>)}
          </div>
          {battlepack && <div className="setup-battlefield">
            <label>Reino / lado del campo de batalla</label>
            <div className="setup-location-grid">
              {battlepack.locations.map((location) => <button key={location.id} type="button" className={realmId === location.id ? "is-selected" : ""} onClick={() => setRealmId(location.id)}>{location.label}</button>)}
            </div>
          </div>}
        </section>

        <section className="setup-field-section setup-choice-grid">
          <div><h3>Underdog</h3><p>¿Qué jugador comienza en desventaja?</p><div className="setup-choice-buttons">
            <button type="button" className={underdog === "own" ? "is-selected" : ""} onClick={() => setUnderdog("own")}>Ejército 1</button>
            <button type="button" className={underdog === "opponent" ? "is-selected" : ""} onClick={() => setUnderdog("opponent")}>Ejército 2</button>
          </div></div>
          <div><h3>Atacante / primer turno</h3><p>Independiente del orden de despliegue.</p><div className="setup-choice-buttons">
            <button type="button" className={attacker === "own" ? "is-selected" : ""} onClick={() => setAttacker("own")}>Ejército 1</button>
            <button type="button" className={attacker === "opponent" ? "is-selected" : ""} onClick={() => setAttacker("opponent")}>Ejército 2</button>
          </div></div>
        </section>
        <button type="button" className="setup-start-button" disabled={!canStart} onClick={start}>INICIAR BATALLA</button>
        <p className="setup-footnote">La partida comienza en ronda 1, turno 1 y puntuación 0–0. La configuración avanzada permanece oculta.</p>
        <p className="setup-catalog-note">El catálogo de formaciones se ampliará conforme validemos cada perfil oficial.</p>
      </div>
    </main>
  );
}
