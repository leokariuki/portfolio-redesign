import { MainLayout } from "@/components/layout/MainLayout";
import { Hero } from "@/components/home/Hero";
import { Highlights } from "@/components/home/Highlights";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { LatestInsights } from "@/components/home/LatestInsights";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <Highlights />
      <FeaturedWork />
      <LatestInsights />
    </MainLayout>
  );
}