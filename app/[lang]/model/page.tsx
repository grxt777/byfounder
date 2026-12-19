import type { Metadata } from "next";
import { pageLang, type LangParams } from "@/lib/dict";
import RevenueModel from "@/components/RevenueModel";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return { title: (await pageLang(params)).d.model.title, robots: { index: false } };
}

export default async function Model({ params }: LangParams) {
  const t = (await pageLang(params)).d.model;
  return (
    <section className="band">
      <div className="wrap">
        <h1>{t.h1}</h1>
        <p className="lead">{t.lead}</p>
        <RevenueModel />
      </div>
    </section>
  );
}
