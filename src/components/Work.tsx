import { ArrowUpRight, PlayCircle } from "@phosphor-icons/react/dist/ssr";
import { archivedWork, caseStudies } from "@/lib/profile";
import { Reveal, RevealText } from "./Reveal";
import { WorkArtwork } from "./WorkArtwork";

function ProjectDetails({ project, featured = false }: { project: (typeof caseStudies)[number]; featured?: boolean }) {
  return (
    <div className="work-details">
      <div className="work-index flex items-center gap-3 font-mono text-[10px] tracking-[0.09em] text-white/65 sm:text-xs">
        <span className="work-index-num text-lamp">{project.index}</span>
        <span aria-hidden="true" className="work-index-rule h-px w-8 bg-white/25" />
        <span>{project.category}</span>
      </div>

      <h3 className={`work-item-title mt-4 font-bold leading-[1.12] tracking-[-0.035em] text-white ${featured ? "text-[clamp(1.8rem,3vw,2.6rem)]" : "text-[clamp(1.5rem,2.3vw,2rem)]"}`}>
        {project.href ? (
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="work-item-link group/link inline-flex items-baseline gap-2 transition-colors hover:text-lamp focus-visible:text-lamp">
            {project.title}
            <ArrowUpRight aria-hidden="true" size={featured ? 22 : 18} className="work-item-arrow shrink-0 text-white/72 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-hover/link:text-lamp" />
          </a>
        ) : project.title}
      </h3>

      <p className="work-summary mt-4 max-w-[58ch] break-keep text-sm leading-[1.8] text-white/75 sm:text-base">{project.summary}</p>

      {(project.role || project.focus || project.status) && (
        <dl className={`work-dl mt-6 border-t border-white/20 pt-4 ${featured ? "space-y-3" : "space-y-2"}`}>
          {project.role && <div className="work-dl-row grid grid-cols-[3.5rem_1fr] gap-3 sm:grid-cols-[4rem_1fr] sm:gap-4"><dt className="work-dl-label font-mono text-[10px] tracking-[0.06em] text-white/72 sm:text-xs">역할</dt><dd className="work-dl-value break-keep text-sm leading-[1.7] text-white/85">{project.role}</dd></div>}
          {project.focus && <div className="work-dl-row grid grid-cols-[3.5rem_1fr] gap-3 sm:grid-cols-[4rem_1fr] sm:gap-4"><dt className="work-dl-label font-mono text-[10px] tracking-[0.06em] text-white/72 sm:text-xs">포인트</dt><dd className="work-dl-value break-keep text-sm leading-[1.7] text-lamp">{project.focus}</dd></div>}
          {project.status && <div className="work-dl-row grid grid-cols-[3.5rem_1fr] gap-3 sm:grid-cols-[4rem_1fr] sm:gap-4"><dt className="work-dl-label font-mono text-[10px] tracking-[0.06em] text-white/72 sm:text-xs">상태</dt><dd className="work-dl-value break-keep text-sm leading-[1.7] text-white/85">{project.status}</dd></div>}
        </dl>
      )}

      {project.stack.length > 0 && (
        <ul className="work-stack mt-5 flex flex-wrap gap-2" aria-label="사용 기술">
          {project.stack.map((item) => <li key={item} className="work-stack-chip rounded-full border border-white/25 px-3 py-1.5 font-mono text-[10px] text-white/75 sm:text-xs">{item}</li>)}
        </ul>
      )}

      {project.videos && project.videos.length > 0 && (
        <ul className="work-clips mt-6 grid grid-cols-2 gap-3">
          {project.videos.map((clip) => (
            <li key={clip.src} className="work-clip">
              <div className="work-clip-frame aspect-video overflow-hidden rounded-lg border border-white/15 bg-[#0d0e12]">
                <video
                  src={clip.src}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={clip.label}
                  className="work-clip-video h-full w-full object-cover"
                />
              </div>
              <p className="work-clip-label mt-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] text-white/75 sm:text-[11px]">
                <PlayCircle aria-hidden="true" size={14} className="work-clip-icon text-lamp" />
                {clip.label}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Work() {
  const [featured, ...selected] = caseStudies;

  return (
    <section id="work" className="work-section overflow-hidden px-6 py-24 text-white sm:px-10 sm:py-32 lg:px-12" style={{ backgroundColor: "var(--work-bg)" }}>
      <div className="work-container mx-auto w-full max-w-[1200px]">
        <div className="work-header mb-12 border-b border-white/20 pb-8 sm:mb-16 sm:pb-10">
          <h2 className="work-title font-sans max-w-[12ch] text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.08] tracking-[-0.055em]">
            <RevealText>주요<br className="work-title-break sm:hidden" /> 프로젝트<span className="work-title-dot text-lamp">.</span></RevealText>
          </h2>
          <p className="work-intro-text mt-6 max-w-[46ch] break-keep text-sm leading-7 text-white/75 sm:text-base">2024년의 포트폴리오에서 지금 진행 중인 제품까지, 작업의 흐름을 세 가지 사례로 보여줍니다.</p>
        </div>

        {featured && (
          <Reveal delay={0.12}>
            <article className="work-feature grid gap-7 border-b border-white/20 pb-11 sm:pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="work-media group lg:col-span-7">
                <WorkArtwork id={featured.id} index={featured.index} />
              </div>
              <div className="work-body lg:col-span-5">
                <ProjectDetails project={featured} featured />
              </div>
            </article>
          </Reveal>
        )}

        <div className="work-selected grid gap-x-10 gap-y-12 pt-11 sm:grid-cols-2 sm:pt-14 lg:gap-x-14">
          {selected.map((project, index) => (
            <Reveal key={project.id} from="scale" delay={index * 0.06}>
              <article className="work-item group h-full">
                <div className="work-media mb-6 overflow-hidden rounded-xl transition-transform duration-500 group-hover:-translate-y-1">
                  <WorkArtwork id={project.id} index={project.index} />
                </div>
                <ProjectDetails project={project} />
              </article>
            </Reveal>
          ))}
        </div>

        <div className="work-archive mt-16 border-t border-white/20 pt-7 sm:mt-20 sm:pt-8">
          <div className="work-archive-head">
            <h3 className="work-archive-title font-semibold tracking-[-0.02em] text-white">이전 작업 바로가기</h3>
          </div>
          <ul className="work-archive-list mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {archivedWork.map((item, index) => (
              <li key={item.title} className="work-archive-item border-t border-white/15">
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="work-archive-link group flex min-h-14 flex-col items-start gap-2 py-3 transition-colors hover:text-lamp focus-visible:text-lamp lg:flex-row lg:items-start lg:justify-between">
                  <span className="work-archive-link-main flex min-w-0 items-baseline gap-3">
                    <span className="work-archive-index font-mono text-[10px] tabular-nums text-white/72">{String(index + 1).padStart(2, "0")}</span>
                    <span className="work-archive-name text-sm font-medium">{item.title}</span>
                  </span>
                  <span className="work-archive-cat flex max-w-full items-center gap-2 font-mono text-[9px] tracking-[0.07em] text-white/72 group-hover:text-lamp">
                    {item.category}<ArrowUpRight aria-hidden="true" size={14} className="work-archive-arrow transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
