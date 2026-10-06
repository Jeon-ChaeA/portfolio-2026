import { about } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <Reveal>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {about.lead}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              {about.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-5 md:pt-2">
          <Reveal delay={0.1}>
            <ul className="divide-y divide-border border-t border-border">
              {about.practice.map((item) => (
                <li key={item.k} className="flex gap-6 py-4">
                  <span className="w-16 shrink-0 font-medium text-fg">
                    {item.k}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {item.v}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
