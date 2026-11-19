const COLORS = [
  "oklch(0.56 0.16 245)",
  "#6b0000",
  "#14213d",
  "oklch(0.6 0.16 150)",
  "oklch(0.82 0.1 225)",
];

export function burstConfetti(x: number, y: number) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const count = 22;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const distance = 70 + Math.random() * 90;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 40;
    const rotate = Math.random() * 720 - 360;
    const size = 6 + Math.random() * 5;
    const color = COLORS[i % COLORS.length];
    const shape = Math.random() > 0.5 ? "50%" : "2px";

    el.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size * (Math.random() > 0.5 ? 1 : 2.4)}px;
      background: ${color};
      border-radius: ${shape};
      pointer-events: none;
      z-index: 2000;
      opacity: 1;
      transform: translate(-50%, -50%);
      --dx: ${dx}px;
      --dy: ${dy}px;
      --rot: ${rotate}deg;
      animation: confettiPop ${0.7 + Math.random() * 0.5}s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    `;
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}
