import React, { useState, useEffect } from "react";
import Hero from "./components/Hero.jsx";
import Skills from "./components/Skills.jsx";
import Works from "./components/Works.jsx";
import BlogSection from "./components/BlogSection.jsx";
import EmailSection from "./components/EmailSection.jsx";
import Footer from "./components/Footer.jsx";
import FloatingNav from "./components/FloatingNav.jsx";
import AboutPage from "./components/AboutPage.jsx";
import ProjectsPage from "./components/ProjectsPage.jsx";
import ProjectDetailPage from "./components/ProjectDetailPage.jsx";
import { projects, allProjects } from "./data/projects.js";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "#about") {
        setCurrentPage("about");
      } else if (hash === "#projects" || hash === "#all-works") {
        setCurrentPage("projects");
      } else if (hash.startsWith("#project-")) {
        const projectId = hash.replace("#project-", "");
        const found =
          projects.find((p) => p.id === projectId) ||
          allProjects.find((p) => p.id === projectId);
        if (found) {
          setSelectedProject(found);
          setCurrentPage(`project-${projectId}`);
        } else {
          setCurrentPage("home");
        }
      } else {
        setCurrentPage("home");
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("has-appeared");
        observer.unobserve(entry.target);
      }
    });
    document
      .querySelectorAll("[data-appear]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [currentPage]);

  const navigateTo = (page) => {
    setCurrentPage(page);
    if (page === "about") {
      window.location.hash = "about";
    } else if (page === "projects") {
      window.location.hash = "projects";
    } else if (page.startsWith("project-")) {
      window.location.hash = page;
    } else {
      window.history.pushState(null, "", window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    navigateTo(`project-${project.id}`);
  };

  // If user navigates to About Page (Hero 'Read More →')
  if (currentPage === "about") {
    return <AboutPage onBack={() => navigateTo("home")} />;
  }

  // If user navigates to All Projects Page (Works 'See all →')
  if (currentPage === "projects") {
    return <ProjectsPage onBack={() => navigateTo("home")} />;
  }

  // If user navigates to a Project Detail / Read More Page (e.g. StockSphere)
  if (currentPage.startsWith("project-") && selectedProject) {
    return (
      <ProjectDetailPage
        project={selectedProject}
        onBack={() => navigateTo("home")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f8] text-[#161616] flex flex-col font-sans selection:bg-neutral-900 selection:text-white">
      {/* Centered Main Container matching reference layout padding and width */}
      <main className="w-full mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col gap-[clamp(4rem,20svh,14rem)] lg:gap-[30vh]">
        {/* Hero Section */}
        <Hero onOpenReadMore={() => navigateTo("about")} />

        {/* Skills Section (2 columns, border rows, matching reference image) */}
        <Skills />

        {/* Works Section */}
        <Works
          onSelectProject={handleSelectProject}
          onSeeAll={() => navigateTo("projects")}
        />

        {/* <BlogSection /> */}

        {/* Email Copy Section */}
        <EmailSection />

        <Footer copyrightOnly />
      </main>

      {/* Floating 2-button Nav (visible > 150vh) & Popup Menu */}
      <FloatingNav />
    </div>
  );
}
