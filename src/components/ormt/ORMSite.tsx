
"use client";

import { useEffect, useState } from "react";

import Header from "./Header";
import Footer from "./Footer";

import HomePage from "./pages/Homepage";
import ScorecardPage from "./pages/ScorecardPage";
import ProjectPage from "./pages/ProjectPage";
import GetInvolvedPage from "./pages/GetInvolvedPage";
import AboutPage from "./pages/AboutPage";
import SourcesPage from "./pages/SourcesPage";
import PrivacyPage from "./pages/PrivacyPage";
import AskQuestion from "./AskQuestion";

type Page =
  | "home"
  | "scorecard"
  | "campus"
  | "get-involved"
  | "about"
  | "sources"
  | "privacy";

const pageTitles: Record<Page, string> = {
  home: "On Rocky Mount’s Terms",
  scorecard: "The Terms · On Rocky Mount’s Terms",
  campus: "The Campus · On Rocky Mount’s Terms",
  "get-involved": "Get Involved · On Rocky Mount’s Terms",
  about: "About · On Rocky Mount’s Terms",
  sources: "Sources · On Rocky Mount’s Terms",
  privacy: "Privacy · On Rocky Mount’s Terms",
};

const anchorPages: Record<string, Page> = {
  signup: "get-involved",
  council: "get-involved",
  email: "get-involved",
  speak: "get-involved",
  s1: "sources",
};

const validPages: Page[] = [
  "home",
  "scorecard",
  "campus",
  "get-involved",
  "about",
  "sources",
  "privacy",
];

function resolvePage(hash: string): Page {
  // Keep old #project links working by redirecting them to Campus.
  if (hash === "project") {
    return "campus";
  }

  if (validPages.includes(hash as Page)) {
    return hash as Page;
  }

  return anchorPages[hash] ?? "home";
}

export default function ORMSite() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [targetAnchor, setTargetAnchor] = useState<string | null>(null);

  useEffect(() => {
    function handleRoute() {
      const hash = window.location.hash.replace(/^#/, "");
      const nextPage = resolvePage(hash);

      setCurrentPage(nextPage);
      setTargetAnchor(anchorPages[hash] ? hash : null);

      document.title = pageTitles[nextPage];

      if (!anchorPages[hash]) {
        window.scrollTo({
          top: 0,
          behavior: "auto",
        });
      }
    }

    handleRoute();

    window.addEventListener("hashchange", handleRoute);

    return () => {
      window.removeEventListener("hashchange", handleRoute);
    };
  }, []);

  useEffect(() => {
    if (!targetAnchor) return;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetAnchor);

      target?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [currentPage, targetAnchor]);

  return (
    <div className="flex min-h-screen flex-col bg-parchment">
      <a
        href="#main"
        className="absolute left-[-9999px] top-2 z-[100] bg-forest px-4 py-3 font-bold text-parchment focus:left-4"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="min-w-0 flex-1">
        {currentPage === "home" && <HomePage />}

        {currentPage === "scorecard" && <ScorecardPage />}

        {currentPage === "campus" && <ProjectPage />}

        {currentPage === "get-involved" && <GetInvolvedPage />}

        {currentPage === "about" && <AboutPage />}

        {currentPage === "sources" && <SourcesPage />}

        {currentPage === "privacy" && <PrivacyPage />}
      </main>

      <Footer />
      <AskQuestion />
    </div>
  );
}
