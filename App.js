import { useState } from "react";

const plan = {
  days: [
    {
      id: "mo", label: "MO", title: "Lower A", subtitle: "Kniebeuge-Fokus",
      tag: "Beine", color: "#E8FF47", time: "normale Zeit",
      exercises: [
        { name: "Kniebeuge", sets: 4, reps: "5", pause: "3 Min", note: "80% 1RM – jede Woche +2,5 kg" },
        { name: "Rumänisches Kreuzheben", sets: 3, reps: "8–10", pause: "2 Min", note: "Kontrollierte Bewegung" },
        { name: "Beinpresse", sets: 3, reps: "12", pause: "↕ Superset", note: "" },
        { name: "Wadenpresse", sets: 3, reps: "20", pause: "90 Sek", note: "Superset mit Beinpresse" },
        { name: "Plank", sets: 3, reps: "45 Sek", pause: "45 Sek", note: "" },
      ],
    },
    {
      id: "di", label: "DI", title: "Upper A", subtitle: "Push · Nüchtern",
      tag: "Brust & Schultern", color: "#FF6B35", time: "7:00 Uhr 🌅",
      earlyNote: "Intensität 70–75%. Optional: 10g EAAs um 06:30 Uhr.",
      exercises: [
        { name: "Bankdrücken", sets: 4, reps: "6–8", pause: "2 Min", note: "Kein Maximalversuch nüchtern" },
        { name: "Schrägbank Kurzhantel", sets: 3, reps: "10", pause: "↕ Superset", note: "" },
        { name: "Seitheben", sets: 3, reps: "15", pause: "90 Sek", note: "Superset mit Schrägbank" },
        { name: "Schulterdrücken", sets: 3, reps: "10", pause: "↕ Superset", note: "" },
        { name: "Trizeps Pushdown", sets: 3, reps: "12", pause: "90 Sek", note: "Superset mit Schulterdrücken" },
        { name: "Ab-Wheel / Crunches", sets: 3, reps: "10–12", pause: "45 Sek", note: "" },
      ],
    },
    {
      id: "mi", label: "MI", title: "Upper B", subtitle: "Pull · Nüchtern",
      tag: "Rücken & Bizeps", color: "#FF6B35", time: "7:00 Uhr 🌅",
      earlyNote: "Intensität 70–75%. Optional: 10g EAAs um 06:30 Uhr.",
      exercises: [
        { name: "Klimmzüge / Latzug", sets: 4, reps: "6–8", pause: "2 Min", note: "" },
        { name: "Langhantelrudern", sets: 3, reps: "8–10", pause: "2 Min", note: "" },
        { name: "KH-Rudern einarmig", sets: 3, reps: "10", pause: "↕ Superset", note: "" },
        { name: "Face Pulls", sets: 3, reps: "15", pause: "90 Sek", note: "Superset mit KH-Rudern" },
        { name: "Bizeps Curl", sets: 2, reps: "10", pause: "↕ Superset", note: "" },
        { name: "Hammer Curl", sets: 2, reps: "10", pause: "60 Sek", note: "Superset mit Bizeps Curl" },
      ],
    },
    {
      id: "do", label: "DO", title: "Lower B", subtitle: "Kreuzheben-Fokus",
      tag: "Beine & Rücken", color: "#E8FF47", time: "normale Zeit",
      exercises: [
        { name: "Kreuzheben", sets: 4, reps: "4–5", pause: "3 Min", note: "80–85% 1RM" },
        { name: "Goblet Squat", sets: 3, reps: "12–15", pause: "90 Sek", note: "Tiefe + Kontrolle" },
        { name: "Ausfallschritte", sets: 3, reps: "10/Seite", pause: "↕ Superset", note: "" },
        { name: "Beinbeuger liegend", sets: 3, reps: "10", pause: "90 Sek", note: "Superset mit Ausfallschritte" },
        { name: "Ab-Wheel Rollouts", sets: 3, reps: "8–10", pause: "60 Sek", note: "" },
      ],
    },
    {
      id: "fr", label: "FR", title: "Full Body", subtitle: "Metabolic",
      tag: "Ganzkörper", color: "#7DF9C8", time: "normale Zeit",
      note: "Kein Maximalversuch. 60 Sek Pause. Ziel: Kalorienverbrauch.",
      exercises: [
        { name: "Kettlebell Swings", sets: 4, reps: "20", pause: "60 Sek", note: "" },
        { name: "Goblet Squat", sets: 3, reps: "15", pause: "↕ Superset", note: "" },
        { name: "Push-ups", sets: 3, reps: "max", pause: "60 Sek", note: "Superset mit Goblet Squat" },
        { name: "Inverted Rows", sets: 3, reps: "15", pause: "↕ Superset", note: "" },
        { name: "KH Schulterdrücken", sets: 3, reps: "12", pause: "60 Sek", note: "Superset mit Inv. Rows" },
        { name: "Farmers Walk", sets: 3, reps: "30m", pause: "60 Sek", note: "" },
        { name: "Plank-Variation", sets: 2, reps: "45 Sek", pause: "–", note: "" },
      ],
    },
  ],
};

const nutrition = {
  overview: [
    { label: "Trainingstage (4×)", kcal: "2.700–2.800", p: "200–210g", kh: "280–300g", f: "65–75g", color: "#E8FF47" },
    { label: "Ruhetage (3×)", kcal: "2.200–2.300", p: "200g", kh: "160–180g", f: "70–80g", color: "#7DF9C8" },
    { label: "Ø Woche", kcal: "~2.500", p: "200g", kh: "~230g", f: "~70g", color: "#888" },
  ],
  trainingsday: [
    { time: "07:00", title: "Frühstück / Pre-Workout", desc: "Haferflocken 100g + Whey 40g + Banane + 15g Mandelbutter", kcal: "~650", p: "50g", kh: "80g", f: "15g" },
    { time: "11:30", title: "Post-Workout ⚡", desc: "500g Magerquark + 60g Reis (gekocht) + Beeren", kcal: "~550", p: "60g", kh: "65g", f: "5g" },
    { time: "14:30", title: "Mittagessen", desc: "200g Hähnchen + 250g Süßkartoffel + Gemüse", kcal: "~550", p: "50g", kh: "55g", f: "8g" },
    { time: "18:00", title: "Abendessen", desc: "200g Lachs + 200g Brokkoli + 150g Quinoa", kcal: "~600", p: "45g", kh: "50g", f: "22g" },
    { time: "21:30", title: "Letzte Mahlzeit", desc: "300g Skyr + 30g Casein (opt.) + Leinsamen", kcal: "~350", p: "45g", kh: "25g", f: "8g" },
  ],
  nuchternPost: {
    immediate: "40g Whey + Banane + 200ml Hafermilch → ~450 kcal | 40g P | 55g KH | 6g F",
    later: "3 Eier + 2 Scheiben Vollkornbrot + Hüttenkäse → ~450 kcal | 38g P | 35g KH | 14g F",
  },
  restday: [
    "Kohlenhydrate reduzieren: nur Gemüse, Hülsenfrüchte, 1× komplexe Stärke",
    "Fette leicht erhöhen: Eier, Avocado, Nüsse",
    "Protein identisch halten: 200g täglich",
    "Kein kompletter Verzicht auf Makros – nur Mengenanpassung",
  ],
  cardio: [
    { day: "Mittwoch", type: "LISS", duration: "45–60 Min", intensity: "60–65% HFmax", note: "Spazieren / Radfahren", color: "#7DF9C8" },
    { day: "Samstag", type: "Metabolic", duration: "35–40 Min", intensity: "Moderat", note: "Full Body Training", color: "#E8FF47" },
    { day: "Täglich", type: "NEAT", duration: "–", intensity: "–", note: "Ziel: 8.000–10.000 Schritte", color: "#888" },
  ],
};

const tracking = {
  metrics: [
    { icon: "⚖️", label: "Körpergewicht", freq: "Täglich morgens nüchtern", method: "7-Tage-Durchschnitt bilden" },
    { icon: "📏", label: "Körperumfänge", freq: "1× pro Woche", method: "Taille, Hüfte, Oberarm, Oberschenkel" },
    { icon: "🏋️", label: "Trainingsgewichte", freq: "Jede Einheit", method: "Trainingstagebuch führen" },
    { icon: "😴", label: "Wohlbefinden", freq: "Täglich", method: "1–10 Skala: Schlaf, Energie, Stimmung" },
    { icon: "📸", label: "Fortschrittsfotos", freq: "Alle 4 Wochen", method: "Gleiche Bedingungen, gleiches Licht" },
  ],
  interpretation: [
    { scenario: "Gewicht gleich, aber Taille kleiner & Kraft steigt", result: "✅ Perfekte Recomposition", color: "#7DF9C8" },
    { scenario: "Gewicht sinkt + Kraft sinkt", result: "⚠️ Zu wenig Kalorien – erhöhen", color: "#FFB347" },
    { scenario: "Gewicht steigt >1,5 kg in 2 Wochen", result: "⚠️ Ruhetagskalorien −150 kcal", color: "#FFB347" },
    { scenario: "Alles stagniert trotz korrekter Ernährung", result: "🔄 Schlaf & Stress prüfen", color: "#FF6B35" },
  ],
  phases: [
    {
      week: "Woche 4", color: "#E8FF47",
      expect: "Kraftzuwächse auf allen Lifts, Gewicht ±1 kg, etwas sichtbarer in der Mitte.",
      adjustments: [
        { trigger: "Kraft steigt nicht", action: "Kalorien an Trainingstagen +100 kcal, Schlaf prüfen" },
        { trigger: "Gewicht steigt >1,5 kg", action: "Ruhetagskalorien −150 kcal" },
        { trigger: "Alles läuft gut", action: "Nichts ändern – Progressive Overload fortsetzen" },
      ],
    },
    {
      week: "Woche 8", color: "#FF6B35",
      expect: "−1,5 bis −2% KFA, Kraft +30–50%, Körperform deutlich verändert.",
      adjustments: [
        { trigger: "Normal", action: "Trainingsvolumen: +1 Satz auf Hauptübungen" },
        { trigger: "Normal", action: "1× HIIT (20 Min Radfahren) am Samstag einführen" },
        { trigger: "Normal", action: "Deload-Woche einbauen (50–60% Volumen)" },
        { trigger: "Wenn nötig", action: "Protein auf 215–220g erhöhen" },
      ],
    },
    {
      week: "Woche 12", color: "#7DF9C8",
      expect: "Deutliche visuelle Veränderung, KFA ~14–15%, Kraft auf neuem Niveau.",
      adjustments: [
        { trigger: "KFA ~14%", action: "Minimales Defizit halten, Volumen maximieren" },
        { trigger: "Kraft stagniert", action: "2–3 Wochen +200 kcal/Tag zum Plateau brechen" },
        { trigger: "Finale 4 Wochen", action: "Feintuning Ernährung, Peak-Performance im Training" },
      ],
    },
  ],
  mistakes: [
    { title: "Zu hohes Defizit", desc: "Mehr als 500 kcal Defizit signalisiert Knappheit – Muskelabbau beginnt." },
    { title: "Zu wenig Protein", desc: "Bei Recomp unter Defizit brauchst du 2,2–2,6 g/kg als Schutzpuffer." },
    { title: "Zu viel Cardio", desc: "Krafttraining verändert die Körperzusammensetzung – Cardio unterstützt nur." },
    { title: "Nur die Waage", desc: "Stagnierendes Gewicht bei veränderter Form ist ein Sieg, kein Versagen." },
    { title: "Schlaf ignorieren", desc: "Unter 7h Schlaf: Cortisol↑, Testosteron↓, Proteinsynthese −18%." },
    { title: "Progression aufgeben", desc: "Sobald du aufhörst schwerer zu werden, gibt es kein Signal mehr für Muskelerhalt." },
    { title: "Plan zu früh wechseln", desc: "Recomp braucht 8–12 Wochen bis erste Veränderungen sichtbar sind." },
  ],
};

const Card = ({ children, style = {} }) => (
  <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 16, marginBottom: 12, ...style }}>{children}</div>
);

const SectionLabel = ({ children }) => (
  <p style={{ color: "#444", fontSize: 11, letterSpacing: "0.13em", margin: "20px 0 10px", fontFamily: "'Space Mono', monospace" }}>{children}</p>
);

const Pill = ({ children, color }) => (
  <span style={{ background: color + "18", color, border: `1px solid ${color}44`, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700, fontFamily: "monospace", whiteSpace: "nowrap" }}>{children}</span>
);

function TrainingTab() {
  const [activeDay, setActiveDay] = useState(null);
  const today = new Date().getDay();
  const dayMap = { 1: "mo", 2: "di", 3: "mi", 4: "do", 5: "fr" };
  const todayId = dayMap[today] || null;
  const selected = activeDay ? plan.days.find(d => d.id === activeDay) : null;

  if (selected) return (
    <div style={{ animation: "slideIn 0.22s ease" }}>
      <button onClick={() => setActiveDay(null)} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#888", fontSize: 13, padding: "7px 12px", cursor: "pointer", marginBottom: 16, fontFamily: "inherit" }}>‹ Zurück</button>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{ width: 44, height: 44, background: selected.color, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 12, fontWeight: 700, color: "#0D0D0D" }}>{selected.label}</span>
        </div>
        <div>
          <h2 style={{ color: "#F5F5F5", fontSize: 22, fontWeight: 700, margin: 0 }}>{selected.title}</h2>
          <div style={{ color: "#666", fontSize: 13, marginTop: 2 }}>{selected.subtitle} · {selected.time}</div>
        </div>
      </div>
      {selected.earlyNote && (
        <div style={{ background: "rgba(255,107,53,0.08)", border: "1px solid rgba(255,107,53,0.25)", borderRadius: 10, padding: "11px 13px", marginBottom: 12 }}>
          <p style={{ color: "#FF9B6B", fontSize: 12, margin: 0, lineHeight: 1.6 }}>🌅 {selected.earlyNote}</p>
        </div>
      )}
      {selected.note && (
        <div style={{ background: "rgba(125,249,200,0.06)", border: "1px solid rgba(125,249,200,0.18)", borderRadius: 10, padding: "11px 13px", marginBottom: 12 }}>
          <p style={{ color: "#7DF9C8", fontSize: 12, margin: 0, lineHeight: 1.6 }}>💡 {selected.note}</p>
        </div>
      )}
      <div style={{ display: "flex", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, overflow: "hidden", marginBottom: 16 }}>
        {[{ label: "Übungen", val: selected.exercises.length }, { label: "Ziel-Zeit", val: "≤ 60 Min" }, { label: "Fokus", val: selected.tag }].map((s, i) => (
          <div key={i} style={{ flex: 1, padding: "10px 8px", textAlign: "center", borderRight: i < 2 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
            <div style={{ color: selected.color, fontSize: 14, fontWeight: 700 }}>{s.val}</div>
            <div style={{ color: "#555", fontSize: 10, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <SectionLabel>ÜBUNGEN</SectionLabel>
      {selected.exercises.map((ex, i) => (
        <div key={i} style={{ padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
            <span style={{ color: "#F0F0F0", fontSize: 15, fontWeight: 600, flex: 1 }}>{ex.name}</span>
            <Pill color={selected.color}>{ex.sets} × {ex.reps}</Pill>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 5, flexWrap: "wrap" }}>
            <span style={{ color: "#888", fontSize: 12 }}>⏱ {ex.pause}</span>
            {ex.note && <span style={{ color: "#666", fontSize: 11, fontStyle: "italic" }}>· {ex.note}</span>}
          </div>
        </div>
      ))}
      {selected.earlyNote && (
        <Card style={{ marginTop: 20, background: "rgba(255,107,53,0.05)", border: "1px solid rgba(255,107,53,0.2)" }}>
          <p style={{ color: "#555", fontSize: 11, letterSpacing: "0.1em", margin: "0 0 8px", fontFamily: "'Space Mono',monospace" }}>POST-WORKOUT</p>
          <p style={{ color: "#888", fontSize: 12, margin: 0, lineHeight: 1.7 }}>
            <span style={{ color: "#FF9B6B" }}>Sofort:</span> {nutrition.nuchternPost.immediate}<br />
            <span style={{ color: "#FF9B6B" }}>10:30 Uhr:</span> {nutrition.nuchternPost.later}
          </p>
        </Card>
      )}
    </div>
  );

  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ color: "#F5F5F5", fontSize: 22, fontWeight: 700, margin: "0 0 4px" }}>Training</h2>
        <p style={{ color: "#555", fontSize: 13, margin: 0 }}>5 Tage · 1h pro Einheit</p>
      </div>
      <Card style={{ background: "rgba(232,255,71,0.05)", border: "1px solid rgba(232,255,71,0.15)" }}>
        <p style={{ color: "#888", fontSize: 12, margin: 0, lineHeight: 1.6 }}>
          <span style={{ color: "#E8FF47", fontWeight: 600 }}>Regel: </span>
          Wenn du in Minute 50 noch 2 Übungen vor dir hast – lass die letzte fallen, nicht die Pause vor dem Hauptlift.
        </p>
      </Card>
      <SectionLabel>WOCHENTAG WÄHLEN</SectionLabel>
      {plan.days.map(day => (
        <button key={day.id} onClick={() => setActiveDay(day.id)} style={{ background: todayId === day.id ? day.color + "10" : "rgba(255,255,255,0.03)", border: `1px solid ${todayId === day.id ? day.color + "55" : "rgba(255,255,255,0.08)"}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", textAlign: "left", width: "100%", marginBottom: 10, fontFamily: "inherit" }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: day.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 700, color: "#0D0D0D" }}>{day.label}</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#F0F0F0", fontSize: 16, fontWeight: 600 }}>{day.title}</span>
              {todayId === day.id && <span style={{ background: day.color, color: "#0D0D0D", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>HEUTE</span>}
            </div>
            <div style={{ color: "#666", fontSize: 12, marginTop: 2 }}>{day.subtitle} · {day.time}</div>
          </div>
          <span style={{ color: "#444", fontSize: 18 }}>›</span>
        </button>
      ))}
    </>
  );
}

function NutritionTab() {
  const [section, setSection] = useState("overview");
  const tabs = [{ id: "overview", label: "Makros" }, { id: "meals", label: "Mahlzeiten" }, { id: "cardio", label: "Cardio" }];
  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ color: "#F5F5F5", fontSize: 22, fontWeight: 700, margin: "0 0 4px" }}>Ernährung & Cardio</h2>
        <p style={{ color: "#555", fontSize: 13, margin: 0 }}>Recomp-Strategie für 16 Wochen</p>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setSection(t.id)} style={{ flex: 1, padding: "8px 4px", borderRadius: 10, border: "none", cursor: "pointer", background: section === t.id ? "#E8FF47" : "rgba(255,255,255,0.06)", color: section === t.id ? "#0D0D0D" : "#888", fontSize: 13, fontWeight: section === t.id ? 700 : 500, fontFamily: "inherit", transition: "all 0.15s" }}>{t.label}</button>
        ))}
      </div>
      {section === "overview" && (
        <div style={{ animation: "fadeUp 0.2s ease" }}>
          <SectionLabel>KALORIEN & MAKROS</SectionLabel>
          {nutrition.overview.map((row, i) => (
            <Card key={i} style={{ border: `1px solid ${row.color}33` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ color: "#F0F0F0", fontSize: 14, fontWeight: 600 }}>{row.label}</span>
                <Pill color={row.color}>{row.kcal} kcal</Pill>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[{ l: "Protein", v: row.p, c: "#FF9B6B" }, { l: "Kohlenhydrate", v: row.kh, c: "#7DF9C8" }, { l: "Fett", v: row.f, c: "#C8A8FF" }].map((m, j) => (
                  <div key={j} style={{ flex: 1, background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "8px 6px", textAlign: "center" }}>
                    <div style={{ color: m.c, fontSize: 14, fontWeight: 700 }}>{m.v}</div>
                    <div style={{ color: "#555", fontSize: 10, marginTop: 2 }}>{m.l}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
          <SectionLabel>RUHETAG-REGELN</SectionLabel>
          {nutrition.restday.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <span style={{ color: "#7DF9C8", fontSize: 16, flexShrink: 0 }}>—</span>
              <span style={{ color: "#999", fontSize: 13, lineHeight: 1.5 }}>{r}</span>
            </div>
          ))}
        </div>
      )}
      {section === "meals" && (
        <div style={{ animation: "fadeUp 0.2s ease" }}>
          <SectionLabel>TRAININGSTAG – MAHLZEITEN</SectionLabel>
          {nutrition.trainingsday.map((m, i) => (
            <Card key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div>
                  <span style={{ color: "#E8FF47", fontFamily: "monospace", fontSize: 12, fontWeight: 700 }}>{m.time}</span>
                  <span style={{ color: "#F0F0F0", fontSize: 14, fontWeight: 600, display: "block", marginTop: 2 }}>{m.title}</span>
                </div>
                <Pill color="#E8FF47">{m.kcal} kcal</Pill>
              </div>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 8px", lineHeight: 1.5 }}>{m.desc}</p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <Pill color="#FF9B6B">P: {m.p}</Pill>
                <Pill color="#7DF9C8">KH: {m.kh}</Pill>
                <Pill color="#C8A8FF">F: {m.f}</Pill>
              </div>
            </Card>
          ))}
          <SectionLabel>DI / MI – NÜCHTERN POST-WORKOUT</SectionLabel>
          <Card style={{ background: "rgba(255,107,53,0.05)", border: "1px solid rgba(255,107,53,0.2)" }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              <span style={{ color: "#FF9B6B", fontFamily: "monospace", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>Sofort</span>
              <span style={{ color: "#888", fontSize: 12, lineHeight: 1.5 }}>{nutrition.nuchternPost.immediate}</span>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <span style={{ color: "#FF9B6B", fontFamily: "monospace", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>10:30</span>
              <span style={{ color: "#888", fontSize: 12, lineHeight: 1.5 }}>{nutrition.nuchternPost.later}</span>
            </div>
          </Card>
        </div>
      )}
      {section === "cardio" && (
        <div style={{ animation: "fadeUp 0.2s ease" }}>
          <SectionLabel>WÖCHENTLICHE CARDIO-STRUKTUR</SectionLabel>
          {nutrition.cardio.map((c, i) => (
            <Card key={i} style={{ border: `1px solid ${c.color}33` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ color: "#F0F0F0", fontSize: 15, fontWeight: 600 }}>{c.day}</span>
                <Pill color={c.color}>{c.type}</Pill>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {c.duration !== "–" && <Pill color="#888">⏱ {c.duration}</Pill>}
                {c.intensity !== "–" && <Pill color="#888">💓 {c.intensity}</Pill>}
                <span style={{ color: "#666", fontSize: 12, alignSelf: "center" }}>{c.note}</span>
              </div>
            </Card>
          ))}
          <Card style={{ background: "rgba(125,249,200,0.05)", border: "1px solid rgba(125,249,200,0.15)", marginTop: 8 }}>
            <p style={{ color: "#7DF9C8", fontSize: 13, fontWeight: 600, margin: "0 0 6px" }}>Warum kein intensives HIIT in Phase 1?</p>
            <p style={{ color: "#888", fontSize: 12, margin: 0, lineHeight: 1.6 }}>HIIT und schweres Krafttraining konkurrieren um dieselben Regenerationsressourcen. Ab Woche 9 kann 1× moderates HIIT (20 Min) ergänzt werden.</p>
          </Card>
          <Card style={{ background: "rgba(232,255,71,0.04)", border: "1px solid rgba(232,255,71,0.15)" }}>
            <p style={{ color: "#E8FF47", fontSize: 13, fontWeight: 600, margin: "0 0 6px" }}>NEAT – unterschätzter Hebel</p>
            <p style={{ color: "#888", fontSize: 12, margin: 0, lineHeight: 1.6 }}>8.000–10.000 Schritte täglich verbrennen über die Woche mehr Kalorien als jedes strukturierte Cardio.</p>
          </Card>
        </div>
      )}
    </>
  );
}

function TrackingTab() {
  const [section, setSection] = useState("metrics");
  const tabs = [{ id: "metrics", label: "Tracking" }, { id: "phases", label: "Anpassungen" }, { id: "mistakes", label: "Fehler" }];
  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ color: "#F5F5F5", fontSize: 22, fontWeight: 700, margin: "0 0 4px" }}>Fortschritt</h2>
        <p style={{ color: "#555", fontSize: 13, margin: 0 }}>Tracking · Anpassungen · Häufige Fehler</p>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setSection(t.id)} style={{ flex: 1, padding: "8px 4px", borderRadius: 10, border: "none", cursor: "pointer", background: section === t.id ? "#7DF9C8" : "rgba(255,255,255,0.06)", color: section === t.id ? "#0D0D0D" : "#888", fontSize: 12, fontWeight: section === t.id ? 700 : 500, fontFamily: "inherit", transition: "all 0.15s" }}>{t.label}</button>
        ))}
      </div>
      {section === "metrics" && (
        <div style={{ animation: "fadeUp 0.2s ease" }}>
          <SectionLabel>WAS WÖCHENTLICH MESSEN</SectionLabel>
          {tracking.metrics.map((m, i) => (
            <Card key={i}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>{m.icon}</span>
                <div>
                  <div style={{ color: "#F0F0F0", fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{m.label}</div>
                  <div style={{ color: "#7DF9C8", fontSize: 12, marginBottom: 3 }}>⏱ {m.freq}</div>
                  <div style={{ color: "#666", fontSize: 12 }}>{m.method}</div>
                </div>
              </div>
            </Card>
          ))}
          <SectionLabel>INTERPRETATION – SZENARIEN</SectionLabel>
          {tracking.interpretation.map((s, i) => (
            <Card key={i} style={{ border: `1px solid ${s.color}33` }}>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 6px", lineHeight: 1.5 }}>{s.scenario}</p>
              <span style={{ color: s.color, fontSize: 13, fontWeight: 600 }}>{s.result}</span>
            </Card>
          ))}
        </div>
      )}
      {section === "phases" && (
        <div style={{ animation: "fadeUp 0.2s ease" }}>
          <SectionLabel>CHECK-IN ANPASSUNGEN</SectionLabel>
          {tracking.phases.map((ph, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: ph.color, flexShrink: 0 }} />
                <span style={{ color: ph.color, fontFamily: "'Space Mono',monospace", fontSize: 12, fontWeight: 700 }}>{ph.week}</span>
              </div>
              <Card style={{ border: `1px solid ${ph.color}22`, marginBottom: 8 }}>
                <p style={{ color: "#666", fontSize: 12, margin: 0, lineHeight: 1.5, fontStyle: "italic" }}>Erwartung: {ph.expect}</p>
              </Card>
              {ph.adjustments.map((a, j) => (
                <div key={j} style={{ display: "flex", gap: 10, padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ background: "rgba(255,255,255,0.07)", borderRadius: 5, padding: "2px 7px", fontSize: 11, color: "#666", flexShrink: 0, alignSelf: "flex-start" }}>{a.trigger}</span>
                  <span style={{ color: "#999", fontSize: 12, lineHeight: 1.5 }}>→ {a.action}</span>
                </div>
              ))}
            </div>
          ))}
          <Card style={{ background: "rgba(232,255,71,0.04)", border: "1px solid rgba(232,255,71,0.15)", marginTop: 8 }}>
            <p style={{ color: "#E8FF47", fontSize: 13, fontWeight: 700, margin: "0 0 6px" }}>16-Wochen Phasenübersicht</p>
            {[["1–4", "Fundament", "Bewegungsmuster & Baseline"], ["5–8", "Aufbau", "Volumen steigern, erste Ergebnisse"], ["9–12", "Intensivierung", "HIIT einführen, Deload Woche 10"], ["13–16", "Finalisierung", "Ergebnisse sichern, nächste Phase"]].map(([w, t, d]) => (
              <div key={w} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color: "#E8FF47", fontFamily: "monospace", fontSize: 11, width: 32, flexShrink: 0 }}>W{w}</span>
                <span style={{ color: "#F0F0F0", fontSize: 12, fontWeight: 600, width: 100, flexShrink: 0 }}>{t}</span>
                <span style={{ color: "#666", fontSize: 12 }}>{d}</span>
              </div>
            ))}
          </Card>
        </div>
      )}
      {section === "mistakes" && (
        <div style={{ animation: "fadeUp 0.2s ease" }}>
          <SectionLabel>HÄUFIGE FEHLER VERMEIDEN</SectionLabel>
          {tracking.mistakes.map((m, i) => (
            <Card key={i}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "#FF6B35", fontSize: 16, flexShrink: 0 }}>✕</span>
                <div>
                  <div style={{ color: "#F0F0F0", fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{m.title}</div>
                  <div style={{ color: "#777", fontSize: 12, lineHeight: 1.6 }}>{m.desc}</div>
                </div>
              </div>
            </Card>
          ))}
          <Card style={{ background: "rgba(125,249,200,0.05)", border: "1px solid rgba(125,249,200,0.2)", marginTop: 4 }}>
            <p style={{ color: "#7DF9C8", fontSize: 13, fontWeight: 700, margin: "0 0 6px" }}>Der wichtigste Satz</p>
            <p style={{ color: "#888", fontSize: 13, margin: 0, lineHeight: 1.6, fontStyle: "italic" }}>"Vertraue dem Prozess, tracke die richtigen Metriken, und ändere nie mehr als eine Variable gleichzeitig."</p>
          </Card>
        </div>
      )}
    </>
  );
}

const NAV = [
  { id: "training", label: "Training", icon: "🏋️" },
  { id: "nutrition", label: "Ernährung", icon: "🥗" },
  { id: "tracking", label: "Fortschritt", icon: "📊" },
];

export default function App() {
  const [tab, setTab] = useState("training");
  return (
    <div style={{ background: "#0D0D0D", minHeight: "100vh", maxWidth: 430, margin: "0 auto", fontFamily: "'DM Sans', sans-serif", display: "flex", flexDirection: "column" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@700&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideIn { from { opacity:0; transform:translateX(10px); } to { opacity:1; transform:translateX(0); } }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { display: none; }
        button { font-family: inherit; }
      `}</style>
      <div style={{ padding: "24px 20px 10px", borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0 }}>
        <span style={{ fontFamily: "'Space Mono',monospace", color: "#E8FF47", fontSize: 10, letterSpacing: "0.15em" }}>16-WOCHEN RECOMP · 86 KG · 17% KFA</span>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px 90px" }}>
        {tab === "training" && <TrainingTab />}
        {tab === "nutrition" && <NutritionTab />}
        {tab === "tracking" && <TrackingTab />}
      </div>
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "rgba(13,13,13,0.95)", backdropFilter: "blur(12px)", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", padding: "8px 0 14px", zIndex: 100 }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setTab(n.id)} style={{ flex: 1, background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "6px 0", fontFamily: "inherit" }}>
            <span style={{ fontSize: 20 }}>{n.icon}</span>
            <span style={{ fontSize: 11, fontWeight: tab === n.id ? 700 : 400, color: tab === n.id ? "#E8FF47" : "#555", transition: "color 0.15s" }}>{n.label}</span>
            {tab === n.id && <div style={{ width: 16, height: 2, borderRadius: 1, background: "#E8FF47", marginTop: -2 }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
