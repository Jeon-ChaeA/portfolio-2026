import type { ReactNode } from "react";
import { ScrollProgress } from "./ScrollProgress";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollProgress />
      {children}
    </>
  );
}
