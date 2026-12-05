import { useState } from "react";
import type { SpearheadOption } from "../setupCatalog";

type ArmySide = "own" | "opponent";

const armies = {
  own: {
    faction: "SKAVEN",
    name: "Crixxit’s Kill-Pack",
    format: "Spearhead",
    units: [
      { name: "Deathmaster Crixxit", count: "1 modelo", role: "Héroe" },
      { name: "Deathmaster", count: "1 modelo", role: "Héroe" },
      { name: "Gutter Runners", count: "2 unidades", role: "Infantería" },
      { name: "Night Runners", count: "1 unidad", role: "Infantería" },
    ],
    weapons: ["Blades of Thirteen Cuts", "Weeping Blade", "Eshin Specialist Blades", "Poisoned Blades", "Slings and Poisoned Stars"],
  },
  opponent: {
    faction: "NIGHTHAUNT",
    name: "Cursed Shacklehorde",
    format: "Spearhead",
    units: [],
    weapons: [],
  },
};

export function ArmyBody({ leftArmy, rightArmy }: { leftArmy: SpearheadOption; rightArmy: SpearheadOption }) {
  const [side, setSide] = useState<ArmySide>("own");
  const selected = side === "own" ? leftArmy : rightArmy;
  const demo = armies[side];
  const army = { ...demo, faction: selected.faction.toUpperCase(), name: selected.name, units: selected.id === "skaven-crixxit" && side === "own" ? demo.units : [], weapons: selected.id === "skaven-crixxit" && side === "own" ? demo.weapons : [] };

  return (
    <section className="army-body">
      <header className="army-view-intro">
        <p className="report-eyebrow">ARMY ROSTER · DEMO DATA</p>
        <h2>Army composition</h2>
        <p>Consulta la composición y los perfiles disponibles para cada ejército de la partida.</p>
      </header>

      <div className="army-side-switch" role="group" aria-label="Select army">
        <button type="button" className={side === "own" ? "is-selected" : ""} aria-pressed={side === "own"} onClick={() => setSide("own")}>
          <span>{leftArmy.faction.toUpperCase()}</span><strong>{leftArmy.name}</strong>
        </button>
        <button type="button" className={side === "opponent" ? "is-selected" : ""} aria-pressed={side === "opponent"} onClick={() => setSide("opponent")}>
          <span>{rightArmy.faction.toUpperCase()}</span><strong>{rightArmy.name}</strong>
        </button>
      </div>

      <article className="army-roster-card">
        <div className="army-roster-heading">
          <div><p className="report-eyebrow">{army.faction}</p><h3>{army.name}</h3></div>
          <span className="army-format-tag">{army.format}</span>
        </div>
        {army.units.length ? (
          <>
            <div className="army-roster-summary"><strong>{army.units.length} perfiles</strong><span>Composición de demostración</span></div>
            <div className="army-unit-list">
              {army.units.map((unit, index) => (
                <div className="army-unit-row" key={unit.name}>
                  <span className="army-unit-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="army-unit-copy"><strong>{unit.name}</strong><span>{unit.role}</span></div>
                  <span className="army-unit-count">{unit.count}</span>
                </div>
              ))}
            </div>
            <div className="army-weapon-section">
              <h4>Weapon profiles</h4>
              <div className="army-weapon-chips">{army.weapons.map((weapon) => <span key={weapon}>{weapon}</span>)}</div>
            </div>
          </>
        ) : (
          <div className="army-empty-state">
            <span aria-hidden="true">♜</span>
            <strong>Lista pendiente de importar</strong>
            <p>En la demo funcional podrás cargar esta lista desde un archivo o mediante un formato compartido compatible.</p>
          </div>
        )}
      </article>
      <p className="army-demo-note">La composición detallada se habilitará cuando el perfil oficial de este Spearhead esté incorporado y verificado.</p>
    </section>
  );
}
