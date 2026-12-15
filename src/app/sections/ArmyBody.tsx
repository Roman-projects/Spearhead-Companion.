import { useState } from "react";
import type { SpearheadOption } from "../setupCatalog";
import { getArmyRecord } from "../armyData";
import { PHASE_ABILITIES, WEAPON_PROFILES } from "../phaseCatalog";

type ArmySide = "own" | "opponent";

export function ArmyBody({ leftArmy, rightArmy }: { leftArmy: SpearheadOption; rightArmy: SpearheadOption }) {
  const [side, setSide] = useState<ArmySide>("own");
  const selected = side === "own" ? leftArmy : rightArmy;
  const record = getArmyRecord(selected.id);
  const units = record?.units ?? [];
  const weapons = WEAPON_PROFILES.filter((profile) => profile.armyId === selected.id);
  const abilities = PHASE_ABILITIES.filter((ability) => ability.armyId === selected.id);

  return (
    <section className="army-body">
      <header className="army-view-intro">
        <p className="report-eyebrow">ARMY ROSTER · {record?.dataStatus === "verified" ? "VERIFIED DATA" : "PARTIAL DATA"}</p>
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
          <div><p className="report-eyebrow">{selected.faction.toUpperCase()}</p><h3>{selected.name}</h3></div>
          <span className="army-format-tag">Spearhead</span>
        </div>

        {units.length > 0 ? (
          <>
            <div className="army-roster-summary"><strong>{units.length} perfiles de unidad</strong><span>Datos asociados a esta formación</span></div>
            <div className="army-unit-list">
              {units.map((unit, index) => (
                <div className="army-unit-row" key={unit.id}>
                  <span className="army-unit-index">{String(index + 1).padStart(2, "0")}</span>
                  <div className="army-unit-copy"><strong>{unit.name}</strong><span>{unit.role}</span></div>
                  <span className="army-unit-count">{unit.countLabel}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="army-empty-state">
            <span aria-hidden="true">♜</span>
            <strong>{record ? "Composición pendiente de completar" : "Ejército aún no importado"}</strong>
            <p>{record ? "Ya existen algunos datos de reglas para esta formación, pero su roster oficial todavía no está completo." : "Todavía no hay un paquete de datos verificado para esta formación. No mostraremos unidades de otro ejército como sustituto."}</p>
          </div>
        )}

        {weapons.length > 0 && <div className="army-weapon-section">
          <h4>Weapon profiles</h4>
          <div className="army-weapon-chips">{weapons.map((weapon) => <span key={weapon.id}>{weapon.unit}: {weapon.name}</span>)}</div>
        </div>}

        {abilities.length > 0 && <div className="army-weapon-section">
          <h4>Abilities and enhancements</h4>
          <div className="army-weapon-chips">{abilities.map((ability) => <span key={ability.id}>{ability.unit}: {ability.name}</span>)}</div>
        </div>}
      </article>
      <p className="army-demo-note">{record?.dataStatus === "verified" ? "Datos verificados con su fuente oficial." : "Los datos parciales se muestran como tales. La información faltante se completará desde la fuente oficial antes de habilitarla en una partida."}</p>
    </section>
  );
}
