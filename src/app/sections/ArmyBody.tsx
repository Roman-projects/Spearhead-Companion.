import { useState } from "react";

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

export function ArmyBody() {
  const [side, setSide] = useState<ArmySide>("own");
  const army = armies[side];

  return (
    <section className="army-body">
      <header className="army-view-intro">
        <p className="report-eyebrow">ARMY ROSTER · DEMO DATA</p>
        <h2>Army composition</h2>
        <p>Consulta la composición y los perfiles disponibles para cada ejército de la partida.</p>
      </header>

      <div className="army-side-switch" role="group" aria-label="Select army">
        <button type="button" className={side === "own" ? "is-selected" : ""} aria-pressed={side === "own"} onClick={() => setSide("own")}>
          <span>SKAVEN</span><strong>Crixxit’s Kill-Pack</strong>
        </button>
        <button type="button" className={side === "opponent" ? "is-selected" : ""} aria-pressed={side === "opponent"} onClick={() => setSide("opponent")}>
          <span>NIGHTHAUNT</span><strong>Cursed Shacklehorde</strong>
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
      <p className="army-demo-note">Los datos visibles son material de demostración. La carga de catálogos oficiales se conectará mediante fuentes y permisos autorizados.</p>
    </section>
  );
}
