import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

/** 회전 원형 배지 — 링은 돌고, 센터는 솔리드 액센트 버튼(호버 시 확대). */
export function CircleBadge({
  id,
  text = "FROM DESIGNER TO ENGINEER · ",
  href = "#work",
  className = "",
}: {
  id: string;
  text?: string;
  href?: string;
  className?: string;
}) {
  return (
    <a href={href} aria-label="작업 보기" className={`group block h-28 w-28 ${className}`}>
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none"
        aria-hidden="true"
      >
        <defs>
          <path
            id={id}
            d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
            fill="none"
          />
        </defs>
        <text className="fill-current font-mono text-[8.5px] uppercase tracking-[0.12em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-fg transition-transform duration-300 ease-out group-hover:scale-110">
          <ArrowUpRight size={17} weight="bold" />
        </span>
      </span>
    </a>
  );
}
