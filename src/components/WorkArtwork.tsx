import Image from "next/image";
import { DemoVideo } from "./DemoVideo";

const artwork = {
  "portfolio-2024": { eyebrow: "PERSONAL ARCHIVE", caption: "DESIGN · INTERACTION · CODE" },
  "company-ai": { eyebrow: "IN-HOUSE PROJECT", caption: "COMPANY WEB × AI AUTOMATION" },
  "side-project": { eyebrow: "INDEPENDENT WORK", caption: "IN PROGRESS" },
} as const;

/** Uses the real portfolio capture where available; other covers identify the work without faking product UI. */
export function WorkArtwork({ id, index, videos }: { id: string; index: string; videos?: { src: string; label: string }[] }) {
  const piece = artwork[id as keyof typeof artwork] ?? artwork["side-project"];
  const cover = videos?.[0];

  return (
    <div className={`work-artwork group relative isolate aspect-[16/10] overflow-hidden rounded-xl border border-white/10 ${cover ? "bg-[#0d0e12]" : id === "portfolio-2024" ? "bg-[#d5d5d5]" : "bg-[#efeee9] text-[#17181c]"}`}>
      {cover ? (
        <DemoVideo
          src={cover.src}
          label={cover.label}
          className="work-artwork-video absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : id === "portfolio-2024" ? (
        <Image
          src="/work/portfolio-2024.jpg"
          alt="2024 포트폴리오의 메인 화면과 프로젝트 모음"
          width={1280}
          height={720}
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="work-artwork-image absolute inset-0 h-full w-full object-contain transition-transform duration-[800ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          loading="lazy"
        />
      ) : (
        <div aria-hidden="true" className="work-artwork-cover absolute inset-0 p-5 transition-transform duration-[800ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:p-8 lg:p-10">
          <div className="work-artwork-topbar flex items-center justify-between font-mono text-[9px] tracking-[0.12em] text-[#64646a] sm:text-[10px]">
            <span>{piece.eyebrow}</span>
            <span>{index} / 03</span>
          </div>
          {id === "company-ai" ? (
            <div className="work-artwork-split absolute inset-x-5 top-[25%] bottom-[19%] grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-y border-[#17181c]/20 sm:inset-x-8 sm:gap-5 lg:inset-x-10">
              <div className="work-artwork-col flex h-full flex-col justify-center border-r border-[#17181c]/15 pr-2 sm:pr-5">
                <span className="work-artwork-tag font-mono text-[8px] tracking-[0.1em] text-[#64646a] sm:text-[10px]">01 / WEB</span>
                <span className="work-artwork-label mt-2 break-keep text-[clamp(1rem,3vw,2.7rem)] font-semibold leading-[1.05] tracking-[-0.06em]">회사<br />홈페이지</span>
              </div>
              <span className="work-artwork-x font-mono text-xl text-[#1e3a8c] sm:text-3xl">×</span>
              <div className="work-artwork-col flex h-full flex-col justify-center border-l border-[#17181c]/15 pl-2 sm:pl-5">
                <span className="work-artwork-tag font-mono text-[8px] tracking-[0.1em] text-[#64646a] sm:text-[10px]">02 / AI</span>
                <span className="work-artwork-big mt-2 text-[clamp(2.3rem,7vw,6.5rem)] font-black leading-none tracking-[-0.1em] text-[#1e3a8c]">AI</span>
              </div>
            </div>
          ) : (
            <div className="work-artwork-split absolute inset-x-5 top-[27%] bottom-[19%] flex items-center border-y border-[#17181c]/15 sm:inset-x-8 lg:inset-x-10">
              <div>
                <span className="work-artwork-tag font-mono text-[9px] tracking-[0.1em] text-[#64646a] sm:text-[10px]">NOW / BUILDING</span>
                <p className="work-artwork-big mt-3 text-[clamp(2.1rem,7vw,6.5rem)] font-black leading-[0.86] tracking-[-0.085em]">SIDE<br /><span className="work-artwork-big-accent pl-[0.8em] text-[#1e3a8c]">PROJECT</span></p>
              </div>
              <span className="work-artwork-arrow absolute bottom-3 right-1 font-mono text-2xl text-[#1e3a8c] sm:text-4xl" aria-hidden="true">↗</span>
            </div>
          )}
          <div className="work-artwork-footer absolute inset-x-5 bottom-3 flex items-center justify-between border-t border-[#17181c]/15 pt-2 font-mono text-[8px] tracking-[0.1em] text-[#64646a] sm:inset-x-8 sm:bottom-4 sm:pt-3 sm:text-[9px] lg:inset-x-10">
            <span>{piece.caption}</span>
            <span>CHAE / {index}</span>
          </div>
        </div>
      )}
    </div>
  );
}
