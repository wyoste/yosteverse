"use client";

import { type ReactNode, useState } from "react";
import { ChatPane } from "@/components/yoste/ChatPane";
import { Journal } from "@/components/yoste/Journal";
import { SectionId, SectionNav } from "@/components/yoste/SectionNav";
import styles from "./yoste.module.css";

interface PageProps {
  id: SectionId;
  active: boolean;
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

function Page({ id, active, children, title, subtitle }: PageProps) {
  return (
    <section
      className={`${styles.page} ${active ? styles.pageActive : ""}`}
      id={id}
      aria-hidden={!active}
    >
      {title ? <h2>{title}</h2> : null}
      {subtitle ? <p className={styles.muted}>{subtitle}</p> : null}
      {children}
    </section>
  );
}

const musicItems = ["Albums in progress", "Lyric notebooks", "Live takes and drafts"];
const gardenItems = ["Zone 8b plantings", "Seasonal experiments", "Propagation notes"];

export default function YostePage() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  return (
    <div className={styles.shell}>
      <header className={styles.banner}>
        <div className={styles.inner}>
          <h1 className={styles.title}>Yoste</h1>
          <SectionNav active={activeSection} onSelect={setActiveSection} />
        </div>
      </header>

      <main className={styles.wrap}>
        <Page
          id="home"
          active={activeSection === "home"}
          title="VirtuWill"
          subtitle="Local-first creative assistant powered by your journals and LLaVA."
        >
          <div className={styles.sectionBlock}>
            <p className={styles.muted}>
              Keep everything in one place: chat about music drafts, pull in travel memories, and write daily notes without
              hopping tabs.
            </p>
            <ChatPane />
          </div>
        </Page>

        <Page
          id="music"
          active={activeSection === "music"}
          title="Music"
          subtitle="Albums, demos, lyrics, and works in progress."
        >
          <ul>
            {musicItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Page>

        <Page
          id="travel"
          active={activeSection === "travel"}
          title="Travel"
          subtitle="Trips, reflections, photos, and journals."
        >
          <p>
            Swap between journal cards and chat to annotate photos or capture prompts about the day&apos;s trail before they fade.
          </p>
        </Page>

        <Page
          id="resume"
          active={activeSection === "resume"}
          title="Resume"
          subtitle="Professional experience, projects, and skills."
        >
          <p className={styles.muted}>(Later: PDF embed or structured resume)</p>
        </Page>

        <Page
          id="garden"
          active={activeSection === "garden"}
          title="Garden"
          subtitle="Zone 8b garden plans, experiments, and progress notes."
        >
          <ul>
            {gardenItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Page>

        <Page id="journal" active={activeSection === "journal"}>
          <Journal />
        </Page>
      </main>
    </div>
  );
}
