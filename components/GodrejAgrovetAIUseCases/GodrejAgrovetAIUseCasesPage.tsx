"use client";

import { useEffect, useState } from "react";
import styles from "./GodrejAgrovetAIUseCasesPage.module.css";
import { updatedOn, useCases, type UseCase } from "./content";

const effortColors = {
  "Low-Medium": "#2E8B57",
  Medium: "#C9852F",
  "Medium-High": "#CC6B3D",
  High: "#C44E4E",
} as const;

const mobileQuery = "(max-width: 1120px)";

const overviewItems = [
  {
    label: "Problem",
    note: "What is broken today and why it matters.",
  },
  {
    label: "Solution",
    note: "What should actually be built and how it helps.",
  },
  {
    label: "KPIs",
    note: "Expected targets and value creation over time.",
  },
  {
    label: "Pilot",
    note: "A practical starting scope for fast validation.",
  },
];

const priorityThemes = [
  {
    label: "01",
    title: "Feed and nutrition",
    note: "Formulation, feed efficiency, aqua advisory, and livestock health offer the strongest near-term margin upside.",
  },
  {
    label: "02",
    title: "Farmer and field systems",
    note: "Crop advisory, oil palm intelligence, field sales, and traceability can deepen farmer relationships and improve execution quality.",
  },
  {
    label: "03",
    title: "Supply chain and plants",
    note: "Dairy planning, procurement, routing, quality, and plant intelligence can reduce waste and improve operating control.",
  },
] as const;

export default function GodrejAgrovetAIUseCasesPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isMobileLayout, setIsMobileLayout] = useState(false);
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(mobileQuery);

    const syncLayout = () => {
      const nextIsMobileLayout = mediaQuery.matches;

      setIsMobileLayout(nextIsMobileLayout);
      setSelectedId((current) => {
        if (nextIsMobileLayout) {
          return current;
        }

        return current ?? useCases[0]?.id ?? null;
      });

      if (!nextIsMobileLayout) {
        setIsMobileModalOpen(false);
      }
    };

    syncLayout();

    mediaQuery.addEventListener("change", syncLayout);

    return () => {
      mediaQuery.removeEventListener("change", syncLayout);
    };
  }, []);

  useEffect(() => {
    if (!isMobileLayout || !isMobileModalOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileModalOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMobileLayout, isMobileModalOpen]);

  const selectedCase =
    selectedId === null ? null : useCases.find((item) => item.id === selectedId) ?? null;

  const handleSelectUseCase = (id: number) => {
    setSelectedId(id);

    if (isMobileLayout) {
      setIsMobileModalOpen(true);
    }
  };

  const closeMobileModal = () => {
    setIsMobileModalOpen(false);
  };

  return (
    <div className={styles.page}>
      <main className={styles.shell}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>Godrej Agrovet x Codewave</div>
            <h1 className={styles.title}>12 AI Use Cases - Strategic Opportunity Map</h1>
            <p className={styles.subtitle}>
              A focused set of AI opportunities across feed, dairy, crop protection, oil palm,
              manufacturing, and farmer ecosystems.
            </p>
            <div className={styles.heroMeta}>
              <span className={styles.heroMetaLabel}>Prepared</span>
              <span className={styles.heroMetaValue}>{updatedOn}</span>
              <span className={styles.heroMetaLabel}>Focus</span>
              <span className={styles.heroMetaValue}>
                Business value, farmer value, and pilot readiness
              </span>
            </div>

            <div className={styles.heroThemes}>
              <div className={styles.heroThemesHeader}>
                <span className={styles.heroThemesLabel}>Priority themes</span>
              </div>

              <div className={styles.heroThemesGrid}>
                {priorityThemes.map((theme) => (
                  <div key={theme.label} className={styles.themeCard}>
                    <div className={styles.themeLabel}>{theme.label}</div>
                    <h3 className={styles.themeTitle}>{theme.title}</h3>
                    <p className={styles.themeNote}>{theme.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.heroPanel}>
            <div className={styles.panelLabel}>Opportunity set</div>
            <h2 className={styles.panelTitle}>
              High-value opportunities across core businesses and new growth areas.
            </h2>
            <p className={styles.panelCopy}>
              The portfolio spans margin improvement, farmer engagement, supply chain,
              manufacturing, and digital growth opportunities.
            </p>
            <div className={styles.portfolioGrid}>
              {overviewItems.map((item) => (
                <div key={item.label} className={styles.portfolioStat}>
                  <span className={styles.portfolioValue}>{item.label}</span>
                  <div className={styles.portfolioCaption}>{item.note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.workspace}>
          <div className={styles.listPane}>
            <div className={styles.toolbar}>
              <div>
                <h2 className={styles.toolbarTitle}>Use case list</h2>
                <p className={styles.toolbarCopy}>
                  Prioritized by expected value, implementation effort, and pilot readiness.
                </p>
              </div>
            </div>

            <div className={styles.cards}>
              {useCases.map((useCase) => {
                const isActive = useCase.id === selectedId;

                return (
                  <button
                    key={useCase.id}
                    className={`${styles.opportunityCard} ${isActive ? styles.opportunityCardActive : ""}`}
                    onClick={() => handleSelectUseCase(useCase.id)}
                    type="button"
                  >
                    <div className={styles.rank}>{useCase.rank}</div>

                    <div>
                      <div className={styles.cardTop}>
                        <div>
                          <div className={styles.cardMeta}>
                            {useCase.vertical} | {useCase.revenueShare} revenue
                          </div>
                          <h3 className={styles.cardTitle}>{useCase.title}</h3>
                        </div>

                        <span
                          className={`${styles.pill} ${styles.ghostPill}`}
                          style={{ color: useCase.verticalColor }}
                        >
                          {useCase.impactScore}/10 impact
                        </span>
                      </div>

                      <p className={styles.cardSummary}>{truncate(useCase.problem, 150)}</p>

                      <div className={styles.cardFooter}>
                        <span
                          className={`${styles.pill} ${styles.ghostPill}`}
                          style={{ color: effortColors[useCase.effort] }}
                        >
                          {useCase.effort} effort
                        </span>
                        <span className={`${styles.pill} ${styles.ghostPill}`}>
                          {useCase.kpis[0]?.timeframe} to first value
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedCase ? (
            <aside className={styles.detailPane}>
              <UseCaseDetail useCase={selectedCase} />
            </aside>
          ) : null}
        </section>
      </main>

      {selectedCase ? (
        <div
          aria-hidden={!isMobileModalOpen}
          className={`${styles.mobileOverlay} ${isMobileModalOpen ? styles.mobileOverlayOpen : ""}`}
        >
          <button
            aria-label="Close use case details"
            className={styles.mobileBackdrop}
            onClick={closeMobileModal}
            type="button"
          />

          <div
            aria-labelledby="mobile-use-case-title"
            aria-modal="true"
            className={styles.mobileSheet}
            role="dialog"
          >
            <div className={styles.mobileSheetHeader}>
              <div className={styles.mobileSheetHandle} />
              <button
                className={styles.mobileCloseButton}
                onClick={closeMobileModal}
                type="button"
              >
                Close
              </button>
            </div>

            <div className={styles.mobileSheetBody}>
              <UseCaseDetail titleId="mobile-use-case-title" useCase={selectedCase} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function UseCaseDetail({ titleId, useCase }: { titleId?: string; useCase: UseCase }) {
  return (
    <>
      <div className={styles.detailTop}>
        <div className={styles.detailMeta}>
          <span className={styles.detailRank}>#{useCase.rank}</span>
          <span className={`${styles.pill} ${styles.ghostPill}`}>{useCase.vertical}</span>
          <span className={`${styles.pill} ${styles.ghostPill}`}>{useCase.revenueShare} revenue</span>
        </div>

        <h2 className={styles.detailTitle} id={titleId}>
          {useCase.title}
        </h2>
        <p className={styles.detailSummary}>
          Impact {useCase.impactScore}/10 | {useCase.effort} effort
        </p>
      </div>

      <div className={styles.detailSections}>
        <section className={styles.detailCard}>
          <div className={styles.sectionLabel}>Problem</div>
          <p className={styles.detailCardCopy}>{useCase.problem}</p>
        </section>

        <section className={styles.detailCard}>
          <div className={styles.sectionLabel}>Proposed solution</div>
          <p className={styles.detailAccent}>{useCase.solution}</p>
        </section>

        <section className={styles.detailCard}>
          <div className={styles.sectionLabel}>Expected KPI targets</div>
          <div className={styles.metrics}>
            {useCase.kpis.map((kpi) => (
              <div key={kpi.metric} className={styles.metricCard}>
                <div className={styles.metricLabel}>{kpi.metric}</div>
                <span className={styles.metricTarget}>{kpi.target}</span>
                <div className={styles.metricNote}>{kpi.impact}</div>
                <div className={styles.metricNote}>{kpi.timeframe}</div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.detailCard}>
          <div className={styles.sectionLabel}>Pilot scope</div>
          <p className={styles.detailCardCopy}>{useCase.pilotScope}</p>
        </section>

        <section className={styles.detailCard}>
          <div className={styles.sectionLabel}>What gets built</div>
          <p className={styles.detailCardCopy}>{useCase.buildScope}</p>
        </section>
      </div>
    </>
  );
}

function truncate(value: string, maxLength: number) {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength).trim()}...`;
}
