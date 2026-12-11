"use client";

import React from "react";
import { SmoothScrollProvider } from "@/components/core/SmoothScrollProvider";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteHero } from "@/components/site/SiteHero";
import {
  SiteAbout,
  SiteContact,
  SiteExperience,
  SiteFooter,
  SiteProjects,
  SiteSkills,
} from "@/components/site/SiteSections";

export function PortfolioApp() {
  return (
    <SmoothScrollProvider>
      <div className="site-bg relative min-h-screen font-sans">
        <div className="site-glow" aria-hidden="true" />
        <SiteNav />
        <main id="main-content" className="relative z-10">
          <SiteHero />
          <SiteAbout />
          <SiteSkills />
          <SiteExperience />
          <SiteProjects />
          <SiteContact />
        </main>
        <div className="relative z-10">
          <SiteFooter />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
