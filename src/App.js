import { useState, useEffect, useCallback } from "react";

// ─── THEME ───────────────────────────────────────────────────────────────────
const T = {
  bg: "#0A0A0F",
  surface: "#12121A",
  card: "#1A1A26",
  border: "#252535",
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  blue: "#3A7BD5",
  blueLight: "#5B9CF6",
  text: "#F0F0FF",
  textMuted: "#7070A0",
  textDim: "#4A4A70",
  success: "#2ECC71",
  danger: "#E74C3C",
  warning: "#F39C12",
};

// ─── STORAGE ─────────────────────────────────────────────────────────────────
const useStorage = (key, initial) => {
  const [val, setVal] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : initial;
    } catch { return initial; }
  });
  const save = useCallback((v) => {
    setVal(v);
    localStorage.setItem(key, JSON.stringify(v));
  }, [key]);
  return [val, save];
};

const today = () => new Date().toISOString().split("T")[0];

// ─── DATA ────────────────────────────────────────────────────────────────────
const TREINOS = {
  Segunda: {
    focus: "Peito + Ombro + Tríceps",
    icon: "💪",
    exercicios: [
      { nome: "Supino Reto com Barra", series: 4, reps: "8-10", carga: "70kg", curinga: "Supino com Halteres" },
      { nome: "Crucifixo Inclinado", series: 3, reps: "12", carga: "16kg", curinga: "Peck Deck" },
      { nome: "Desenvolvimento com Barra", series: 4, reps: "8-10", carga: "50kg", curinga: "Desenvolvimento c/ Halteres" },
      { nome: "Elevação Lateral", series: 3, reps: "15", carga: "12kg", curinga: "Cabo Lateral" },
      { nome: "Tríceps Francês", series: 3, reps: "12", carga: "30kg", curinga: "Tríceps Corda" },
      { nome: "Tríceps Mergulho", series: 3, reps: "12", carga: "Corporal", curinga: "Tríceps Banco" },
    ],
  },
  Terça: {
    focus: "Costas + Bíceps",
    icon: "🏋️",
    exercicios: [
      { nome: "Barra Fixa", series: 4, reps: "6-8", carga: "Corporal", curinga: "Pulley Frente" },
      { nome: "Remada Curvada", series: 4, reps: "8-10", carga: "60kg", curinga: "Remada Máquina" },
      { nome: "Serrote com Halter", series: 3, reps: "12", carga: "24kg", curinga: "Remada com Cabo" },
      { nome: "Levantamento Terra", series: 3, reps: "6", carga: "80kg", curinga: "Stiff" },
      { nome: "Rosca Direta", series: 3, reps: "10-12", carga: "20kg", curinga: "Rosca Alternada" },
      { nome: "Rosca Concentrada", series: 3, reps: "12", carga: "14kg", curinga: "Rosca Martelo" },
    ],
  },
  Quarta: {
    focus: "Inferiores + Core",
    icon: "🦵",
    exercicios: [
      { nome: "Agachamento Livre", series: 4, reps: "8-10", carga: "80kg", curinga: "Leg Press" },
      { nome: "Cadeira Extensora", series: 3, reps: "15", carga: "50kg", curinga: "Hack Squat" },
      { nome: "Mesa Flexora", series: 3, reps: "12", carga: "40kg", curinga: "Stiff Romeno" },
      { nome: "Panturrilha em Pé", series: 4, reps: "20", carga: "60kg", curinga: "Panturrilha Sentado" },
      { nome: "Prancha Frontal", series: 3, reps: "60s", carga: "Corporal", curinga: "Hollow Body" },
      { nome: "Abdominal Infra", series: 3, reps: "20", carga: "Corporal", curinga: "Elevação de Pernas" },
    ],
  },
  Quinta: {
    focus: "Superior Completo",
    icon: "🔥",
    exercicios: [
      { nome: "Supino Inclinado", series: 4, reps: "8-10", carga: "65kg", curinga: "Supino Inclinado Halteres" },
      { nome: "Pulldown Neutro", series: 4, reps: "10", carga: "55kg", curinga: "Remada Alta" },
      { nome: "Desenvolvimento Arnold", series: 3, reps: "10", carga: "18kg", curinga: "Press Militar" },
      { nome: "Remada Alta", series: 3, reps: "12", carga: "40kg", curinga: "Encolhimento" },
      { nome: "Tríceps Corda", series: 3, reps: "15", carga: "25kg", curinga: "Tríceps Testa" },
      { nome: "Rosca Martelo", series: 3, reps: "12", carga: "16kg", curinga: "Rosca 21" },
    ],
  },
  Sexta: {
    focus: "Ombro + Braços + Pump",
    icon: "⚡",
    exercicios: [
      { nome: "Elevação Frontal", series: 3, reps: "12", carga: "10kg", curinga: "Elevação Frontal Cabo" },
      { nome: "Crucifixo Invertido", series: 3, reps: "15", carga: "12kg", curinga: "Voador Inverso" },
      { nome: "Press Arnold", series: 4, reps: "10", carga: "16kg", curinga: "Desenvolvimento Unilateral" },
      { nome: "Curl Barra W", series: 3, reps: "10", carga: "25kg", curinga: "Rosca Scott" },
      { nome: "Tríceps Unilateral", series: 3, reps: "12", carga: "12kg", curinga: "Pushdown Reverso" },
      { nome: "Superset Rosca + Tríceps", series: 3, reps: "15+15", carga: "Leve", curinga: "Curl Máquina" },
    ],
  },
};

const REFEICOES = [
  {
    horario: "07:30", nome: "Café da Manhã", icon: "🌅",
    opcoes: [
      { desc: "Ovos mexidos (3un) + Aveia (40g) + Fruta", ptn: 28, kcal: 380 },
      { desc: "Whey (30g) + Banana + Pasta de Amendoim (20g)", ptn: 32, kcal: 420 },
      { desc: "Iogurte Grego (200g) + Granola + Mel", ptn: 20, kcal: 350 },
    ],
  },
  {
    horario: "10:30", nome: "Pré-Treino", icon: "⚡",
    opcoes: [
      { desc: "Banana + Whey (25g) + Creatina", ptn: 26, kcal: 280 },
      { desc: "Tapioca (60g) + Frango (80g)", ptn: 24, kcal: 310 },
      { desc: "Arroz de arroz (40g) + Atum (100g)", ptn: 28, kcal: 290 },
    ],
  },
  {
    horario: "13:15", nome: "Almoço", icon: "🍽️",
    opcoes: [
      { desc: "Frango grelhado (200g) + Arroz (150g) + Salada", ptn: 46, kcal: 580 },
      { desc: "Patinho moído (200g) + Batata doce (150g) + Legumes", ptn: 42, kcal: 610 },
      { desc: "Salmão (180g) + Quinoa (80g) + Brócolis", ptn: 44, kcal: 590 },
    ],
  },
  {
    horario: "16:30", nome: "Lanche da Tarde", icon: "🥜",
    opcoes: [
      { desc: "Whey (30g) + Castanhas (30g)", ptn: 30, kcal: 310 },
      { desc: "Atum (150g) + Pão integral (2 fatias)", ptn: 35, kcal: 340 },
      { desc: "Queijo cottage (200g) + Frutas vermelhas", ptn: 24, kcal: 250 },
    ],
  },
  {
    horario: "19:30", nome: "Jantar", icon: "🌙",
    opcoes: [
      { desc: "Tilápia (200g) + Batata doce (100g) + Salada verde", ptn: 40, kcal: 480 },
      { desc: "Frango (200g) + Legumes no vapor + Azeite", ptn: 44, kcal: 460 },
      { desc: "Carne vermelha magra (180g) + Arroz integral + Brócolis", ptn: 38, kcal: 520 },
    ],
  },
  {
    horario: "22:30", nome: "Ceia", icon: "🌛",
    opcoes: [
      { desc: "Caseína (30g) + Amêndoas (20g)", ptn: 26, kcal: 250 },
      { desc: "Iogurte Grego (200g) sem açúcar", ptn: 20, kcal: 180 },
      { desc: "Queijo cottage (150g) + Linhaça", ptn: 18, kcal: 170 },
    ],
  },
];

const CARDIOS = [
  { nome: "Caminhada", icon: "🚶", tempo: 30, kcal: 180 },
  { nome: "Corrida", icon: "🏃", tempo: 20, kcal: 250 },
  { nome: "Corda", icon: "🪢", tempo: 15, kcal: 200 },
  { nome: "Prancha", icon: "🧘", tempo: 5, kcal: 30 },
  { nome: "Abdominal", icon: "💥", tempo: 10, kcal: 60 },
  { nome: "HIIT", icon: "⚡", tempo: 20, kcal: 300 },
];

const DIAS_SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const getDiaSemana = () => {
  const d = new Date().getDay();
  const mapa = { 1: "Segunda", 2: "Terça", 3: "Quarta", 4: "Quinta", 5: "Sexta" };
  return mapa[d] || null;
};

const FRASES = [
  "O shape V não é um destino, é uma disciplina diária.",
  "Cada repetição é um tijolo na construção do seu corpo.",
  "A gordura não vai embora na academia. Vai na cozinha.",
  "Você está 1% melhor do que ontem. Isso é tudo que importa.",
  "Disciplina bate motivação todos os dias.",
  "Ombros largos, cintura afinada. Seja o processo.",
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
const styles = {
  app: {
    background: T.bg,
    minHeight: "100vh",
    color: T.text,
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    maxWidth: 430,
    margin: "0 auto",
    position: "relative",
    paddingBottom: 80,
  },
  header: {
    padding: "24px 20px 16px",
    background: `linear-gradient(180deg, ${T.surface} 0%, transparent 100%)`,
    borderBottom: `1px solid ${T.border}`,
  },
  card: {
    background: T.card,
    borderRadius: 16,
    padding: "16px 18px",
    border: `1px solid ${T.border}`,
    marginBottom: 12,
  },
  gold: { color: T.gold },
  goldBg: { background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})` },
  btn: {
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: 600,
    transition: "all 0.2s",
  },
  nav: {
    position: "fixed",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "100%",
    maxWidth: 430,
    background: T.surface,
    borderTop: `1px solid ${T.border}`,
    display: "flex",
    zIndex: 100,
  },
};

const GoldLine = () => (
  <div style={{
    height: 2,
    background: `linear-gradient(90deg, transparent, ${T.gold}, transparent)`,
    margin: "8px 0",
  }} />
);

const StatBadge = ({ label, value, icon, color = T.gold }) => (
  <div style={{
    background: T.card,
    borderRadius: 12,
    padding: "12px 14px",
    border: `1px solid ${T.border}`,
    flex: 1,
    minWidth: 100,
  }}>
    <div style={{ fontSize: 20 }}>{icon}</div>
    <div style={{ fontSize: 22, fontWeight: 800, color, marginTop: 4 }}>{value}</div>
    <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>{label}</div>
  </div>
);

const ProgressBar = ({ value, max, color = T.gold, height = 6 }) => {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ background: T.border, borderRadius: 99, height, overflow: "hidden" }}>
      <div style={{
        width: `${pct}%`,
        height: "100%",
        background: `linear-gradient(90deg, ${color}, ${color}CC)`,
        borderRadius: 99,
        transition: "width 0.5s ease",
      }} />
    </div>
  );
};

const CheckBtn = ({ done, onClick, label }) => (
  <button onClick={onClick} style={{
    ...styles.btn,
    padding: "8px 16px",
    background: done ? `linear-gradient(135deg, ${T.gold}, ${T.goldLight})` : "transparent",
    color: done ? "#000" : T.textMuted,
    border: `1px solid ${done ? T.gold : T.border}`,
    fontSize: 13,
    display: "flex",
    alignItems: "center",
    gap: 6,
  }}>
    {done ? "✓" : "○"} {label}
  </button>
);

// ─── SCREENS ─────────────────────────────────────────────────────────────────

// DASHBOARD
function Dashboard({ data, setData }) {
  const frase = FRASES[new Date().getDay() % FRASES.length];
  const diaAtual = getDiaSemana();
  const treino = diaAtual ? TREINOS[diaAtual] : null;
  const pesoMeta = 76;
  const pesoInicial = 80.5;
  const progresso = Math.max(0, Math.min(100, ((pesoInicial - data.peso) / (pesoInicial - pesoMeta)) * 100));

  return (
    <div style={{ padding: "0 16px" }}>
      {/* Header */}
      <div style={{ ...styles.card, background: `linear-gradient(135deg, #1A1A2E, #16213E)`, border: `1px solid ${T.gold}33` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 4 }}>PROJETO</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: T.gold, letterSpacing: -1 }}>SHAPE V</div>
            <div style={{ fontSize: 13, color: T.textMuted, marginTop: 2 }}>
              {new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: T.text }}>{data.peso}<span style={{ fontSize: 14, color: T.textMuted }}>kg</span></div>
            <div style={{ fontSize: 12, color: T.textMuted }}>Meta: {pesoMeta}kg</div>
          </div>
        </div>
        <GoldLine />
        <div style={{ fontSize: 12, color: T.gold, marginBottom: 6 }}>Progresso para meta</div>
        <ProgressBar value={progresso} max={100} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: T.textMuted }}>
          <span>{pesoInicial}kg inicial</span>
          <span style={{ color: T.gold }}>{progresso.toFixed(1)}%</span>
          <span>Meta {pesoMeta}kg</span>
        </div>
      </div>

      {/* Macros hoje */}
      <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 8, marginTop: 4 }}>NUTRIÇÃO HOJE</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <StatBadge label="Proteínas" value={`${data.ptnHoje}g`} icon="🥩" color={T.blue} />
        <StatBadge label="Calorias" value={data.kcalHoje} icon="🔥" color={T.gold} />
        <StatBadge label="Água" value={`${data.aguaHoje}L`} icon="💧" color="#5BC8F5" />
      </div>

      {/* Treino hoje */}
      <div style={{ ...styles.card, border: treino ? `1px solid ${T.gold}44` : `1px solid ${T.border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 12, color: T.textMuted }}>TREINO HOJE</div>
            <div style={{ fontWeight: 700, color: T.text, marginTop: 4 }}>
              {treino ? `${treino.icon} ${diaAtual} — ${treino.focus}` : "🛌 Descanso programado"}
            </div>
          </div>
          {treino && (
            <CheckBtn done={data.treinoFeito} onClick={() => setData({ ...data, treinoFeito: !data.treinoFeito })} label={data.treinoFeito ? "Feito" : "Pendente"} />
          )}
        </div>
      </div>

      {/* Stats rápidos */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <StatBadge label="Cigarros hoje" value={data.cigarros} icon="🚬" color={data.cigarros <= 10 ? T.success : T.danger} />
        <StatBadge label="Streak dias" value={data.streak} icon="🔥" color={T.gold} />
        <StatBadge label="Cardio" value={data.cardioFeito ? "✓" : "—"} icon="🏃" color={data.cardioFeito ? T.success : T.textMuted} />
      </div>

      {/* Frase motivacional */}
      <div style={{
        ...styles.card,
        background: `linear-gradient(135deg, ${T.card}, #1E1E30)`,
        border: `1px solid ${T.gold}22`,
        textAlign: "center",
        padding: "20px 16px",
      }}>
        <div style={{ fontSize: 20, marginBottom: 8 }}>💎</div>
        <div style={{ fontSize: 14, color: T.gold, fontStyle: "italic", lineHeight: 1.6 }}>"{frase}"</div>
      </div>

      {/* Ajustes rápidos */}
      <div style={{ ...styles.card }}>
        <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 12 }}>REGISTROS RÁPIDOS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { label: "Peso (kg)", key: "peso", step: 0.1, icon: "⚖️" },
            { label: "Cigarros hoje", key: "cigarros", step: 1, icon: "🚬" },
            { label: "Água (L)", key: "aguaHoje", step: 0.25, icon: "💧" },
          ].map(({ label, key, step, icon }) => (
            <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontSize: 13, color: T.textMuted }}>{icon} {label}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button onClick={() => setData({ ...data, [key]: Math.max(0, +(data[key] - step).toFixed(2)) })}
                  style={{ ...styles.btn, width: 32, height: 32, background: T.border, color: T.text, fontSize: 16 }}>−</button>
                <span style={{ fontSize: 16, fontWeight: 700, color: T.gold, minWidth: 40, textAlign: "center" }}>{data[key]}</span>
                <button onClick={() => setData({ ...data, [key]: +(data[key] + step).toFixed(2) })}
                  style={{ ...styles.btn, width: 32, height: 32, background: T.border, color: T.text, fontSize: 16 }}>+</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// TREINO
function Treino({ data, setData }) {
  const [diaSelected, setDiaSelected] = useState(getDiaSemana() || "Segunda");
  const [showCuringa, setShowCuringa] = useState({});
  const treino = TREINOS[diaSelected];

  const toggleExercicio = (i) => {
    const key = `${diaSelected}_${i}`;
    setData({ ...data, exerciciosDone: { ...data.exerciciosDone, [key]: !data.exerciciosDone?.[key] } });
  };

  return (
    <div style={{ padding: "0 16px" }}>
      {/* Day selector */}
      <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4, marginBottom: 12 }}>
        {Object.keys(TREINOS).map(d => (
          <button key={d} onClick={() => setDiaSelected(d)} style={{
            ...styles.btn,
            padding: "8px 14px",
            whiteSpace: "nowrap",
            background: diaSelected === d ? `linear-gradient(135deg, ${T.gold}, ${T.goldLight})` : T.card,
            color: diaSelected === d ? "#000" : T.textMuted,
            border: `1px solid ${diaSelected === d ? T.gold : T.border}`,
            fontSize: 13,
          }}>{d}</button>
        ))}
      </div>

      {/* Header treino */}
      <div style={{
        ...styles.card,
        background: `linear-gradient(135deg, #1A1A2E, #0F0F1E)`,
        border: `1px solid ${T.gold}44`,
        marginBottom: 16,
      }}>
        <div style={{ fontSize: 28 }}>{treino.icon}</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: T.gold, marginTop: 4 }}>{diaSelected}</div>
        <div style={{ fontSize: 14, color: T.textMuted }}>{treino.focus}</div>
        <GoldLine />
        <div style={{ fontSize: 12, color: T.textMuted }}>
          {treino.exercicios.filter((_, i) => data.exerciciosDone?.[`${diaSelected}_${i}`]).length} / {treino.exercicios.length} exercícios
        </div>
        <ProgressBar
          value={treino.exercicios.filter((_, i) => data.exerciciosDone?.[`${diaSelected}_${i}`]).length}
          max={treino.exercicios.length}
        />
      </div>

      {/* Lista exercícios */}
      {treino.exercicios.map((ex, i) => {
        const key = `${diaSelected}_${i}`;
        const done = data.exerciciosDone?.[key];
        return (
          <div key={i} style={{
            ...styles.card,
            border: `1px solid ${done ? T.gold + "66" : T.border}`,
            opacity: done ? 0.85 : 1,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: done ? T.gold : T.text }}>{ex.nome}</div>
                <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                  <span style={{ fontSize: 12, color: T.blue }}>📊 {ex.series} séries</span>
                  <span style={{ fontSize: 12, color: T.textMuted }}>🔁 {ex.reps} reps</span>
                  <span style={{ fontSize: 12, color: T.gold }}>⚖️ {ex.carga}</span>
                </div>
              </div>
              <button onClick={() => toggleExercicio(i)} style={{
                ...styles.btn,
                width: 36, height: 36,
                background: done ? `linear-gradient(135deg, ${T.gold}, ${T.goldLight})` : T.border,
                color: done ? "#000" : T.textMuted,
                fontSize: 16,
              }}>{done ? "✓" : "○"}</button>
            </div>
            <div style={{ marginTop: 8 }}>
              <button onClick={() => setShowCuringa({ ...showCuringa, [i]: !showCuringa[i] })} style={{
                ...styles.btn, padding: "4px 10px", background: "transparent",
                color: T.textDim, border: `1px solid ${T.border}`, fontSize: 11,
              }}>🎲 Curinga</button>
              {showCuringa[i] && (
                <div style={{ marginTop: 6, fontSize: 12, color: T.textMuted, padding: "8px 12px", background: T.border + "44", borderRadius: 8 }}>
                  Alternativa: <span style={{ color: T.gold }}>{ex.curinga}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ALIMENTAÇÃO
function Alimentacao({ data, setData }) {
  const totalPtn = REFEICOES.reduce((acc, ref, ri) => {
    const sel = data.refeicaoSel?.[ri] ?? 0;
    const feita = data.refeicaoFeita?.[ri];
    return acc + (feita ? ref.opcoes[sel].ptn : 0);
  }, 0);
  const totalKcal = REFEICOES.reduce((acc, ref, ri) => {
    const sel = data.refeicaoSel?.[ri] ?? 0;
    const feita = data.refeicaoFeita?.[ri];
    return acc + (feita ? ref.opcoes[sel].kcal : 0);
  }, 0);

  return (
    <div style={{ padding: "0 16px" }}>
      {/* Totais */}
      <div style={{ ...styles.card, background: `linear-gradient(135deg, #0F1B2D, #1A1A2E)`, border: `1px solid ${T.blue}44` }}>
        <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 10 }}>TOTAL DO DIA</div>
        <div style={{ display: "flex", gap: 8 }}>
          <StatBadge label="Proteínas" value={`${totalPtn}g`} icon="🥩" color={T.blue} />
          <StatBadge label="Meta ptn" value="160g" icon="🎯" color={T.textMuted} />
          <StatBadge label="Calorias" value={totalKcal} icon="🔥" color={T.gold} />
        </div>
        <div style={{ marginTop: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: T.textMuted, marginBottom: 4 }}>
            <span>Proteína</span><span style={{ color: T.blue }}>{totalPtn}g / 160g</span>
          </div>
          <ProgressBar value={totalPtn} max={160} color={T.blue} />
        </div>
      </div>

      {REFEICOES.map((ref, ri) => {
        const selOpcao = data.refeicaoSel?.[ri] ?? 0;
        const feita = data.refeicaoFeita?.[ri];
        const opcao = ref.opcoes[selOpcao];
        return (
          <div key={ri} style={{ ...styles.card, border: `1px solid ${feita ? T.gold + "55" : T.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 11, color: T.textMuted }}>{ref.icon} {ref.horario}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: feita ? T.gold : T.text }}>{ref.nome}</div>
              </div>
              <button onClick={() => setData({ ...data, refeicaoFeita: { ...data.refeicaoFeita, [ri]: !feita } })} style={{
                ...styles.btn, width: 34, height: 34,
                background: feita ? `linear-gradient(135deg, ${T.gold}, ${T.goldLight})` : T.border,
                color: feita ? "#000" : T.textMuted, fontSize: 15,
              }}>{feita ? "✓" : "○"}</button>
            </div>

            {/* Opções */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 8 }}>
              {ref.opcoes.map((op, oi) => (
                <button key={oi} onClick={() => setData({ ...data, refeicaoSel: { ...data.refeicaoSel, [ri]: oi } })} style={{
                  ...styles.btn,
                  padding: "8px 10px", textAlign: "left",
                  background: selOpcao === oi ? T.gold + "22" : "transparent",
                  border: `1px solid ${selOpcao === oi ? T.gold : T.border}`,
                  color: selOpcao === oi ? T.gold : T.textMuted,
                  fontSize: 12,
                }}>{op.desc}</button>
              ))}
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ fontSize: 11, color: T.blue }}>🥩 {opcao.ptn}g ptn</span>
              <span style={{ fontSize: 11, color: T.gold }}>🔥 {opcao.kcal} kcal</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// CARDIO
function Cardio({ data, setData }) {
  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ ...styles.card, background: `linear-gradient(135deg, #0F1B2D, #1A1A2E)`, border: `1px solid ${T.blue}44`, marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: T.textMuted }}>STATUS CARDIO</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: data.cardioFeito ? T.success : T.textMuted, marginTop: 4 }}>
          {data.cardioFeito ? "✓ Cardio concluído hoje!" : "— Nenhum cardio registrado"}
        </div>
        {data.cardioLog?.length > 0 && (
          <div style={{ marginTop: 8 }}>
            {data.cardioLog.map((c, i) => (
              <div key={i} style={{ fontSize: 12, color: T.textMuted }}>
                • {c.nome} — {c.tempo}min — ~{c.kcal}kcal
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 8 }}>ESCOLHA O CARDIO</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {CARDIOS.map((c, i) => {
          const done = data.cardioLog?.some(l => l.nome === c.nome);
          return (
            <button key={i} onClick={() => {
              const log = data.cardioLog || [];
              const exists = log.find(l => l.nome === c.nome);
              const newLog = exists ? log.filter(l => l.nome !== c.nome) : [...log, c];
              setData({ ...data, cardioLog: newLog, cardioFeito: newLog.length > 0 });
            }} style={{
              ...styles.btn,
              padding: "16px 12px",
              background: done ? `linear-gradient(135deg, ${T.gold}22, ${T.goldLight}11)` : T.card,
              border: `1px solid ${done ? T.gold : T.border}`,
              color: T.text,
              textAlign: "center",
            }}>
              <div style={{ fontSize: 28 }}>{c.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 6, color: done ? T.gold : T.text }}>{c.nome}</div>
              <div style={{ fontSize: 11, color: T.textMuted, marginTop: 4 }}>{c.tempo}min • ~{c.kcal}kcal</div>
              {done && <div style={{ fontSize: 12, color: T.gold, marginTop: 4 }}>✓ Feito</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// HÁBITOS
function Habitos({ data, setData }) {
  const semana = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const cigarrosData = data.cigarrosSemana || [12, 11, 9, 10, 8, 15, 12];
  const maxCig = Math.max(...cigarrosData, 15);

  return (
    <div style={{ padding: "0 16px" }}>
      {/* Cigarros */}
      <div style={{ ...styles.card }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 12, color: T.textMuted }}>🚬 CIGARROS</div>
            <div style={{ fontSize: 24, fontWeight: 900, color: data.cigarros <= 10 ? T.success : T.danger }}>{data.cigarros} hoje</div>
          </div>
          <div style={{ textAlign: "right", fontSize: 12, color: T.textMuted }}>
            <div>Meta: &lt;10/dia</div>
            <div style={{ color: T.gold }}>Meta semanal: &lt;70</div>
          </div>
        </div>
        {/* Mini chart */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 60 }}>
          {cigarrosData.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{
                width: "100%",
                height: `${(v / maxCig) * 50}px`,
                background: v <= 10 ? T.success : T.danger,
                borderRadius: "4px 4px 0 0",
                opacity: 0.8,
              }} />
              <div style={{ fontSize: 9, color: T.textMuted }}>{semana[i]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Hábitos grid */}
      {[
        { label: "Litros de Água", icon: "💧", key: "aguaHoje", meta: 3, step: 0.25, unidade: "L", cor: "#5BC8F5" },
        { label: "Horas de Sono", icon: "😴", key: "sono", meta: 8, step: 0.5, unidade: "h", cor: T.blue },
        { label: "Cervejas semana", icon: "🍺", key: "cervejas", meta: 6, step: 1, unidade: "un", cor: T.warning },
      ].map(({ label, icon, key, meta, step, unidade, cor }) => (
        <div key={key} style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 12, color: T.textMuted }}>{icon} {label.toUpperCase()}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: cor }}>{data[key] || 0} {unidade}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button onClick={() => setData({ ...data, [key]: Math.max(0, +((data[key] || 0) - step).toFixed(2)) })}
                style={{ ...styles.btn, width: 32, height: 32, background: T.border, color: T.text, fontSize: 16 }}>−</button>
              <button onClick={() => setData({ ...data, [key]: +((data[key] || 0) + step).toFixed(2) })}
                style={{ ...styles.btn, width: 32, height: 32, background: T.border, color: T.text, fontSize: 16 }}>+</button>
            </div>
          </div>
          <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 4 }}>Meta: {meta} {unidade}</div>
          <ProgressBar value={data[key] || 0} max={meta} color={cor} />
        </div>
      ))}
    </div>
  );
}

// EVOLUÇÃO
function Evolucao({ data, setData }) {
  const [novoPerso, setNovoPerso] = useState({ semana: "", peso: "" });
  const historico = data.pesoHistorico || [
    { semana: "S1", peso: 80.5 },
    { semana: "S2", peso: 80.1 },
    { semana: "S3", peso: 79.8 },
    { semana: "Atual", peso: data.peso },
  ];
  const maxPeso = Math.max(...historico.map(h => h.peso));
  const minPeso = Math.min(...historico.map(h => h.peso));
  const range = maxPeso - minPeso || 1;

  const medidas = data.medidas || { peito: 100, cintura: 85, ombros: 110, quadril: 98, braco: 36, coxa: 58 };

  return (
    <div style={{ padding: "0 16px" }}>
      {/* Gráfico peso */}
      <div style={{ ...styles.card }}>
        <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 12 }}>📈 EVOLUÇÃO DO PESO</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80, marginBottom: 8 }}>
          {historico.map((h, i) => {
            const height = 20 + ((h.peso - minPeso) / range) * 50;
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ fontSize: 9, color: T.gold }}>{h.peso}</div>
                <div style={{
                  width: "100%",
                  height: `${height}px`,
                  background: i === historico.length - 1
                    ? `linear-gradient(180deg, ${T.gold}, ${T.goldLight}88)`
                    : T.blue + "88",
                  borderRadius: "4px 4px 0 0",
                }} />
                <div style={{ fontSize: 9, color: T.textMuted }}>{h.semana}</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          <input value={novoPerso.semana} onChange={e => setNovoPerso({ ...novoPerso, semana: e.target.value })}
            placeholder="Semana (ex: S5)"
            style={{ flex: 1, background: T.border, border: "none", borderRadius: 8, padding: "8px 10px", color: T.text, fontSize: 13, fontFamily: "inherit" }} />
          <input value={novoPerso.peso} onChange={e => setNovoPerso({ ...novoPerso, peso: e.target.value })}
            placeholder="Peso kg" type="number"
            style={{ width: 80, background: T.border, border: "none", borderRadius: 8, padding: "8px 10px", color: T.text, fontSize: 13, fontFamily: "inherit" }} />
          <button onClick={() => {
            if (novoPerso.semana && novoPerso.peso) {
              const novo = [...historico, { semana: novoPerso.semana, peso: +novoPerso.peso }];
              setData({ ...data, pesoHistorico: novo, peso: +novoPerso.peso });
              setNovoPerso({ semana: "", peso: "" });
            }
          }} style={{ ...styles.btn, padding: "8px 14px", background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`, color: "#000", fontSize: 13 }}>
            +
          </button>
        </div>
      </div>

      {/* Medidas */}
      <div style={styles.card}>
        <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 12 }}>📐 MEDIDAS CORPORAIS (cm)</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {Object.entries(medidas).map(([key, val]) => (
            <div key={key} style={{ background: T.border + "55", borderRadius: 10, padding: "10px 12px" }}>
              <div style={{ fontSize: 11, color: T.textMuted, textTransform: "capitalize" }}>{key}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                <button onClick={() => setData({ ...data, medidas: { ...medidas, [key]: val - 0.5 } })}
                  style={{ ...styles.btn, width: 24, height: 24, background: T.border, color: T.text, fontSize: 12 }}>−</button>
                <span style={{ fontSize: 16, fontWeight: 700, color: T.gold, minWidth: 36, textAlign: "center" }}>{val}</span>
                <button onClick={() => setData({ ...data, medidas: { ...medidas, [key]: val + 0.5 } })}
                  style={{ ...styles.btn, width: 24, height: 24, background: T.border, color: T.text, fontSize: 12 }}>+</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fotos */}
      <div style={styles.card}>
        <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 8 }}>📸 FOTOS MENSAIS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {["Mês 1", "Mês 2", "Mês 3", "Mês 4"].map((m, i) => (
            <div key={i} style={{
              background: T.border + "44",
              borderRadius: 12,
              height: 100,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: `1px dashed ${T.border}`,
              cursor: "pointer",
            }}>
              <div style={{ fontSize: 24 }}>📷</div>
              <div style={{ fontSize: 11, color: T.textMuted, marginTop: 4 }}>{m}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: T.textDim, marginTop: 8, textAlign: "center" }}>
          Toque para adicionar foto (funcionalidade nativa no app)
        </div>
      </div>
    </div>
  );
}

// METAS
function Metas({ data, setData }) {
  const metas = [
    { id: "peso76", label: "Chegar em 76kg", icon: "⚖️", current: `${data.peso}kg`, meta: "76kg", pct: Math.min(100, ((80.5 - data.peso) / (80.5 - 76)) * 100), cor: T.gold },
    { id: "cigarro10", label: "Fumar < 10 por dia", icon: "🚬", current: `${data.cigarros}/dia`, meta: "<10/dia", pct: Math.max(0, 100 - (data.cigarros / 20) * 100), cor: T.success },
    { id: "cerveja6", label: "Máx 6 cervejas/semana", icon: "🍺", current: `${data.cervejas || 0} esta semana`, meta: "≤6/semana", pct: Math.max(0, 100 - ((data.cervejas || 0) / 6) * 100), cor: T.warning },
    { id: "treino5x", label: "Treinar 5x por semana", icon: "💪", current: `${data.treinosSemana || 3} de 5`, meta: "5x/semana", pct: ((data.treinosSemana || 3) / 5) * 100, cor: T.blue },
    { id: "proteina", label: "Bater 160g proteína/dia", icon: "🥩", current: `${data.ptnHoje}g hoje`, meta: "160g/dia", pct: Math.min(100, (data.ptnHoje / 160) * 100), cor: "#5BC8F5" },
    { id: "agua3l", label: "Beber 3L de água/dia", icon: "💧", current: `${data.aguaHoje}L`, meta: "3L/dia", pct: Math.min(100, (data.aguaHoje / 3) * 100), cor: "#5BC8F5" },
    { id: "streak30", label: "30 dias consecutivos", icon: "🔥", current: `${data.streak} dias`, meta: "30 dias", pct: Math.min(100, (data.streak / 30) * 100), cor: T.gold },
  ];

  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ ...styles.card, background: `linear-gradient(135deg, #1A1A2E, #0F0F1E)`, border: `1px solid ${T.gold}44`, marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: T.textMuted }}>SEU PROGRESSO GERAL</div>
        <div style={{ fontSize: 28, fontWeight: 900, color: T.gold, marginTop: 4 }}>
          {Math.round(metas.reduce((a, m) => a + m.pct, 0) / metas.length)}%
        </div>
        <div style={{ fontSize: 13, color: T.textMuted }}>das metas atingidas</div>
        <GoldLine />
        <ProgressBar value={metas.reduce((a, m) => a + m.pct, 0) / metas.length} max={100} height={8} />
      </div>

      {metas.map((m) => (
        <div key={m.id} style={{ ...styles.card, border: `1px solid ${m.pct >= 100 ? m.cor + "55" : T.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 12, color: T.textMuted }}>{m.icon} META</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: m.pct >= 100 ? m.cor : T.text }}>{m.label}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: m.cor }}>{Math.round(m.pct)}%</div>
              {m.pct >= 100 && <div style={{ fontSize: 11, color: m.cor }}>✓ Atingida!</div>}
            </div>
          </div>
          <ProgressBar value={m.pct} max={100} color={m.cor} height={5} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: T.textMuted }}>
            <span>Atual: {m.current}</span>
            <span>Meta: {m.meta}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── NAV ────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "dashboard", icon: "🏠", label: "Home" },
  { id: "treino", icon: "💪", label: "Treino" },
  { id: "alimentacao", icon: "🍽️", label: "Dieta" },
  { id: "cardio", icon: "🏃", label: "Cardio" },
  { id: "habitos", icon: "📊", label: "Hábitos" },
  { id: "evolucao", icon: "📈", label: "Evolução" },
  { id: "metas", icon: "🎯", label: "Metas" },
];

// ─── APP ROOT ────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("dashboard");
  const [data, setDataRaw] = useStorage("shapev_data", {
    peso: 80.5,
    cigarros: 12,
    aguaHoje: 0,
    sono: 7,
    cervejas: 0,
    ptnHoje: 0,
    kcalHoje: 0,
    streak: 7,
    treinoFeito: false,
    cardioFeito: false,
    treinosSemana: 3,
    exerciciosDone: {},
    refeicaoSel: {},
    refeicaoFeita: {},
    cardioLog: [],
    medidas: { peito: 100, cintura: 85, ombros: 110, quadril: 98, braco: 36, coxa: 58 },
    pesoHistorico: null,
    cigarrosSemana: [12, 11, 9, 10, 8, 15, 12],
  });

  // Auto-calc ptn e kcal das refeições
  const setData = useCallback((newData) => {
    const ptn = REFEICOES.reduce((acc, ref, ri) => {
      const sel = newData.refeicaoSel?.[ri] ?? 0;
      const feita = newData.refeicaoFeita?.[ri];
      return acc + (feita ? ref.opcoes[sel].ptn : 0);
    }, 0);
    const kcal = REFEICOES.reduce((acc, ref, ri) => {
      const sel = newData.refeicaoSel?.[ri] ?? 0;
      const feita = newData.refeicaoFeita?.[ri];
      return acc + (feita ? ref.opcoes[sel].kcal : 0);
    }, 0);
    setDataRaw({ ...newData, ptnHoje: ptn, kcalHoje: kcal });
  }, [setDataRaw]);

  const SCREENS = { dashboard: Dashboard, treino: Treino, alimentacao: Alimentacao, cardio: Cardio, habitos: Habitos, evolucao: Evolucao, metas: Metas };
  const ActiveScreen = SCREENS[screen];

  return (
    <div style={styles.app}>
      {/* Header */}
      <div style={styles.header}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: T.textMuted, letterSpacing: 2 }}>PROJETO</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: T.gold, letterSpacing: -0.5 }}>SHAPE V</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: T.textMuted }}>Streak</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: T.gold }}>{data.streak}🔥</div>
            </div>
            <div style={{
              width: 40, height: 40, borderRadius: 20,
              background: `linear-gradient(135deg, ${T.gold}, ${T.goldLight})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, fontWeight: 900, color: "#000",
            }}>V</div>
          </div>
        </div>
      </div>

      {/* Screen title */}
      <div style={{ padding: "16px 16px 8px" }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: T.text }}>
          {NAV_ITEMS.find(n => n.id === screen)?.icon} {NAV_ITEMS.find(n => n.id === screen)?.label === "Home" ? "Dashboard" : NAV_ITEMS.find(n => n.id === screen)?.label}
        </div>
        <div style={{ height: 1, background: `linear-gradient(90deg, ${T.gold}44, transparent)`, marginTop: 8 }} />
      </div>

      {/* Content */}
      <div style={{ paddingTop: 4 }}>
        <ActiveScreen data={data} setData={setData} />
      </div>

      {/* Bottom Nav */}
      <nav style={styles.nav}>
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => setScreen(item.id)} style={{
            ...styles.btn,
            flex: 1,
            padding: "10px 4px 8px",
            background: "transparent",
            color: screen === item.id ? T.gold : T.textDim,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            borderTop: screen === item.id ? `2px solid ${T.gold}` : "2px solid transparent",
            borderRadius: 0,
          }}>
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span style={{ fontSize: 9, fontWeight: screen === item.id ? 700 : 400 }}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
