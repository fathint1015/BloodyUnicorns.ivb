import { CursorGlow } from "@/components/CursorGlow";
import { LoadingScreen } from "@/components/LoadingScreen";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { StickyNav } from "@/components/StickyNav";
import { useEffect, useState } from "react";

import { BrandVisibilitySection } from "@/pages/BrandVisibilitySection";
import { CompeteInSection } from "@/pages/CompeteInSection";
import { ContactSection } from "@/pages/ContactSection";
import { ContentPowerSection } from "@/pages/ContentPowerSection";
import { FooterSection } from "@/pages/FooterSection";
import { HeroSection } from "@/pages/HeroSection";
import { HighlightsSection } from "@/pages/HighlightsSection";
import { JerseySection } from "@/pages/JerseySection";
import { PerformanceSection } from "@/pages/PerformanceSection";
import { ProductsSection } from "@/pages/ProductsSection";
import { SocialMediaSection } from "@/pages/SocialMediaSection";
import { SponsorsSection } from "@/pages/SponsorsSection";
import { SponsorshipSection } from "@/pages/SponsorshipSection";
import { SquadSection } from "@/pages/SquadSection";
import { TeamOwnerSection } from "@/pages/TeamOwnerSection";
import { WhoWeAreSection } from "@/pages/WhoWeAreSection";
import { WhyPartnerSection } from "@/pages/WhyPartnerSection";

/** Thin red gradient divider between sections */
function Divider() {
  return <div className="section-divider-red" aria-hidden="true" />;
}

/** Compact signature strip — shown between Hero and Who We Are */
function SignatureStrip() {
  return (
    <div
      style={{ background: "#0d0d0d" }}
      className="w-full flex flex-col items-center justify-center py-5 px-4"
      aria-label="Team tagline"
    >
      {/* Top accent line */}
      <div
        aria-hidden="true"
        style={{
          height: 1,
          width: 120,
          background:
            "linear-gradient(90deg, transparent, #ff1a1a, transparent)",
          marginBottom: "0.85rem",
          opacity: 0.7,
        }}
      />

      <p
        style={{
          fontFamily: "Bricolage Grotesque, sans-serif",
          fontWeight: 800,
          fontSize: "clamp(0.9rem, 2.2vw, 1.2rem)",
          letterSpacing: "0.28em",
          color: "#c0c0c0",
          textTransform: "uppercase",
          textShadow: "0 0 18px rgba(255,26,26,0.45)",
          lineHeight: 1,
        }}
      >
        50<span style={{ color: "#ff1a1a" }}>+</span> Matches
        <span style={{ color: "#ff1a1a", margin: "0 0.5em" }}>·</span>
        One Outcome
        <span style={{ color: "#ff1a1a" }}>.</span>
      </p>

      {/* Bottom accent line */}
      <div
        aria-hidden="true"
        style={{
          height: 1,
          width: 120,
          background:
            "linear-gradient(90deg, transparent, #ff1a1a, transparent)",
          marginTop: "0.85rem",
          opacity: 0.7,
        }}
      />
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  // Prevent scroll during loading
  useEffect(() => {
    if (!loaded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  return (
    <div className="relative min-h-screen bg-background">
      {/* Global interactive overlays */}
      <CursorGlow />
      <ScrollProgressBar />
      <StickyNav />

      {/* Loading gate */}
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {/* Main content — rendered in background, revealed after loading */}
      <main
        className="transition-smooth"
        style={{ opacity: loaded ? 1 : 0 }}
        aria-hidden={!loaded}
      >
        <HeroSection />
        <Divider />
        <SignatureStrip />
        <WhoWeAreSection />
        <Divider />
        <TeamOwnerSection />
        <Divider />
        <CompeteInSection />
        <Divider />
        <SquadSection />
        <Divider />
        <PerformanceSection />
        <Divider />
        <JerseySection />
        <Divider />
        <ContentPowerSection />
        <Divider />
        <WhyPartnerSection />
        <Divider />
        <BrandVisibilitySection />
        <Divider />
        <SponsorshipSection />
        <Divider />
        <SocialMediaSection />
        <Divider />
        <SponsorsSection />
        <Divider />
        <HighlightsSection />
        <Divider />
        <ProductsSection />
        <Divider />
        <ContactSection />
        <Divider />
        <FooterSection />
      </main>
    </div>
  );
}
