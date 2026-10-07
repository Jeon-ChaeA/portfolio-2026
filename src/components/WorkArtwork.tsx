const artwork = {
  "project-01": {
    eyebrow: "AI / WORKFLOW AUTOMATION",
    display: "IDEA\nTO OUTPUT",
    note: "RESEARCH  →  DOCUMENT",
    shape: "rounded-full",
    color: "bg-lamp",
  },
  "project-02": {
    eyebrow: "PRODUCT / WEB EXPERIENCE",
    display: "FROM 0\nTO 1",
    note: "SYSTEM  →  INTERFACE",
    shape: "rounded-[28%_72%_58%_42%/46%_35%_65%_54%]",
    color: "bg-accent",
  },
  "project-03": {
    eyebrow: "PORTFOLIO / 2024",
    display: "DESIGN\nMEETS CODE",
    note: "HTML  ·  CSS  ·  THREE.JS",
    shape: "rounded-[48%_52%_50%_50%]",
    color: "bg-lamp",
  },
} as const;

/** Typographic case-study cover; it does not pretend to be a product screenshot. */
export function WorkArtwork({ id, index }: { id: string; index: string }) {
  const piece = artwork[id as keyof typeof artwork] ?? artwork["project-03"];

  return (
    <div
      aria-hidden="true"
      className="work-artwork relative isolate aspect-[4/3] overflow-hidden rounded-xl border border-border bg-[#f0eee8] p-5 text-[#121318] sm:p-8 lg:p-10"
    >
      <div className="work-artwork-grid absolute inset-0 -z-10 opacity-50 [background-image:linear-gradient(rgba(18,19,24,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(18,19,24,0.045)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="work-artwork-meta flex items-start justify-between font-mono text-[9px] tracking-[0.12em] text-[#585862] sm:text-[10px]">
        <span>{piece.eyebrow}</span>
        <span>{index} / 03</span>
      </div>
      <div className="work-artwork-shapes absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <div className={`work-artwork-shape absolute h-[62%] aspect-square ${piece.shape} ${piece.color} opacity-90 transition-transform duration-700 group-hover:scale-105`} />
        <div className="work-artwork-ring absolute h-[74%] aspect-square rounded-full border border-[#121318]/15" />
        <div className="work-artwork-ring absolute h-[87%] aspect-square rounded-full border border-[#121318]/10" />
      </div>
      <div className="work-artwork-caption absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-8 lg:inset-x-10 lg:bottom-10">
        <h3 className="work-artwork-display whitespace-pre-line text-[clamp(1.8rem,6vw,4.6rem)] font-black leading-[0.88] tracking-[-0.065em] sm:text-[clamp(2.6rem,5vw,4.6rem)]">
          {piece.display}
        </h3>
        <span className="work-artwork-note shrink-0 pb-1 font-mono text-[8px] tracking-[0.08em] text-[#585862] sm:text-[10px]">
          {piece.note}
        </span>
      </div>
    </div>
  );
}
