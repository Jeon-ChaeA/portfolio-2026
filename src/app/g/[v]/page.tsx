import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { HeroOversized } from "@/components/heroes/HeroOversized";
import { HeroDark } from "@/components/heroes/HeroDark";
import { HeroEditorial } from "@/components/heroes/HeroEditorial";
import { HeroBC } from "@/components/heroes/HeroBC";
import { HeroBD } from "@/components/heroes/HeroBD";
import { HeroCD } from "@/components/heroes/HeroCD";

const variants: Record<string, React.ReactNode> = {
  a: <Hero />,
  b: <HeroOversized />,
  c: <HeroDark />,
  d: <HeroEditorial />,
  e: <HeroBC />,
  f: <HeroBD />,
  g: <HeroCD />,
};

export default async function Page({
  params,
}: {
  params: Promise<{ v: string }>;
}) {
  const { v } = await params;
  const node = variants[v];
  if (!node) notFound();
  return <>{node}</>;
}
