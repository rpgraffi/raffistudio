"use client";

import { PageTransitionWrapper } from "@/components/layout/PageTransition";
import { Patch } from "@/components/projects/Patches";
import { CompanyWelcome } from "@/components/site/CompanyWelcome";
import { Folder } from "@/components/site/projects/Folder";
import { Hero } from "@/components/site/hero/Hero";
import { ReviewStack } from "@/components/site/reviews/ReviewStack";
import { ToolsSection } from "@/components/site/tools/ToolsSection";
import {
  homeProjectCards,
  type HomeProjectCard,
} from "@/features/home/projectCards";
import { Analytics } from "@vercel/analytics/next";
import Image from "next/image";

const PROJECT_PATCH_CLASS = "w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20";

function HomeProjectFolder({ project }: { project: HomeProjectCard }) {
  return (
    <Folder
      className="w-full"
      href={project.href}
      title={project.title}
      loc_and_time={project.locAndTime}
      tags={project.tags}
      patches={project.patches.map((patch) => (
        <Patch
          key={patch.id}
          src={patch.src}
          alt={patch.alt}
          className={PROJECT_PATCH_CLASS}
        />
      ))}
      card={
        <Image
          src={project.card.src}
          alt={project.card.alt}
          fill
          className="object-contain"
        />
      }
      logo={
        <div className={project.logo.className}>
          <Image
            src={project.logo.src}
            alt={project.logo.alt}
            fill
            className="object-contain"
          />
        </div>
      }
    />
  );
}

export default function Home() {
  return (
    <PageTransitionWrapper>
      <main className="min-h-screen relative flex flex-col gap-12 items-center overflow-x-hidden">
        <Analytics />
        {/* <GlassRuler /> */}
        <CompanyWelcome />
        <Hero />

        {/* Tools Section — WebGL stream of tool icons funneling into a folder */}
        <ToolsSection />

        {/* Projects Section */}
        <section className="w-full max-w-site mx-auto px-8 py-32">
          <h2 className="text-balance text-4xl tracking-tight md:text-6xl text-center md:mb-32">
            My Work
          </h2>
          <div className="grid grid-cols-1 auto-rows-[70vh] place-items-center md:flex md:flex-wrap md:auto-rows-auto md:justify-center md:gap-52">
            {homeProjectCards.map((project) => (
              <HomeProjectFolder key={project.href} project={project} />
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <ReviewStack />

      </main>
    </PageTransitionWrapper>
  );
}
