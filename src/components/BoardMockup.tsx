import type { Project } from "@/lib/projects";
import styles from "./BoardMockup.module.css";

type Card = { emoji: string; title: string; ai?: boolean; done?: boolean };

const COLUMNS: { name: string; cards: Card[] }[] = [
  {
    name: "Plan",
    cards: [
      { emoji: "🦁", title: "Sprint 44 plan", ai: true },
      { emoji: "🐰", title: "Acceptance criteria", ai: true },
    ],
  },
  {
    name: "Build",
    cards: [
      { emoji: "🐨", title: "Read-only spaces", ai: true },
      { emoji: "🐱", title: "Lock the editor", ai: true },
      { emoji: "🙂", title: "Review the PR" },
    ],
  },
  {
    name: "Ship",
    cards: [{ emoji: "🐧", title: "QA: roles × doors", ai: true }],
  },
  {
    name: "Learn",
    cards: [
      { emoji: "📈", title: "v3.4.0 notes", done: true },
      { emoji: "🦁", title: "Sprint 43 report", ai: true, done: true },
    ],
  },
];

export default function BoardMockup({
  palette,
  compact,
}: {
  palette: Project["palette"];
  compact?: boolean;
}) {
  return (
    <div
      className={`${styles.window} ${compact ? styles.compact : ""}`}
      style={
        {
          "--board-accent": palette.primary,
          "--board-green": palette.secondary,
          "--board-cream": palette.tertiary,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className={styles.chrome}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>board.heydango.com</span>
      </div>
      <div className={styles.app}>
        <div className={styles.topbar}>
          <span className={styles.brand}>🍡 Dango Board</span>
          <span className={styles.sprint}>Sprint 43 · 21/22 pts</span>
        </div>
        <div className={styles.columns}>
          {COLUMNS.map((col) => (
            <div key={col.name} className={styles.column}>
              <div className={styles.colHead}>
                {col.name}
                <span>{col.cards.length}</span>
              </div>
              {col.cards.map((card) => (
                <div key={card.title} className={`${styles.card} ${card.done ? styles.done : ""}`}>
                  <span className={styles.cardTitle}>{card.title}</span>
                  <span className={styles.cardMeta}>
                    <span className={styles.avatar}>{card.emoji}</span>
                    {card.ai && <span className={styles.aiTag}>AI</span>}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.gate}>Nothing ships without your “ship it”</div>
      </div>
    </div>
  );
}
