export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Adaptive base gradient: warm ivory in light mode, obsidian-midnight in dark mode */}
      <div className="absolute inset-0 bg-[linear-gradient(155deg,#FAF7F0_0%,#F3EFE6_50%,#ECE6D9_100%)] dark:bg-[linear-gradient(160deg,#080A10_0%,#0B0E17_48%,#07080C_100%)] transition-colors duration-300" />

      {/* Slow drifting champagne-gold / warm amber glow */}
      <div className="ambient-orb-a absolute -top-[18%] -right-[8%] w-[52vw] max-w-[680px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(180,134,48,0.22)_0%,rgba(180,134,48,0.06)_44%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(212,175,99,0.22)_0%,rgba(212,175,99,0.06)_42%,transparent_72%)] blur-2xl" />

      {/* Slow drifting slate-indigo glow */}
      <div className="ambient-orb-b absolute top-[28%] -left-[12%] w-[56vw] max-w-[740px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,rgba(30,58,138,0.04)_44%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.2)_0%,rgba(30,58,138,0.08)_44%,transparent_72%)] blur-2xl" />

      {/* Secondary horizon glow */}
      <div className="ambient-orb-c absolute bottom-[-16%] right-[12%] w-[46vw] max-w-[620px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(154,114,37,0.14)_0%,rgba(59,130,246,0.04)_48%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(212,175,99,0.14)_0%,rgba(59,130,246,0.06)_48%,transparent_75%)] blur-2xl" />

      {/* Fine architectural grid overlay */}
      <div className="bg-architectural-grid absolute inset-0" />
    </div>
  );
}
