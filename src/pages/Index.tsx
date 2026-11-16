import { lazy, Suspense } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";

// Below-the-fold sections load after the hero so the main thread stays free
// for first paint and the LCP image.
const MissionVision = lazy(() => import("@/components/MissionVision").then((m) => ({ default: m.MissionVision })));
const Leadership = lazy(() => import("@/components/Leadership").then((m) => ({ default: m.Leadership })));
const Podcast = lazy(() => import("@/components/Podcast").then((m) => ({ default: m.Podcast })));
const MusicProduction = lazy(() => import("@/components/MusicProduction").then((m) => ({ default: m.MusicProduction })));
const DigitalAgency = lazy(() => import("@/components/DigitalAgency").then((m) => ({ default: m.DigitalAgency })));
const CallToAction = lazy(() => import("@/components/CallToAction").then((m) => ({ default: m.CallToAction })));

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <div id="home">
          <Hero />
        </div>
        <Suspense fallback={null}>
          <div id="mission">
            <MissionVision />
          </div>
          <div id="leadership">
            <Leadership />
          </div>
          <div id="music-production">
            <MusicProduction />
          </div>
          <div id="podcast">
            <Podcast />
          </div>
          <div id="services">
            <DigitalAgency />
          </div>
          <div id="join">
            <CallToAction />
          </div>
        </Suspense>
      </main>
    </div>
  );
};

export default Index;
