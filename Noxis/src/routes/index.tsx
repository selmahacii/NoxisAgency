import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Bento } from "@/components/site/Bento";
import { Hero } from "@/components/site/Hero";
import { CallToAction, Faq, Process } from "@/components/site/Sections";
import { Showcase } from "@/components/site/Showcase";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Noxis Studio : sites, e-commerce, BTP et ERP sur mesure à Alger" },
      { name: "description", content: "Noxis Studio conçoit à Alger des sites vitrines, des boutiques en ligne, des solutions BTP et des ERP sur mesure." },
    ],
  }),
});

function Home() {
  return (
    <Layout>
      <Hero />
      <Showcase />
      <Bento />
      <Process />
      <Faq />
      <CallToAction />
    </Layout>
  );
}
