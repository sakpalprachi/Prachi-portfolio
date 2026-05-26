import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import {
  Hero,
  About,
  Experience,
  Projects,
  Certifications,
  Contact,
  Footer,
} from "@/components/portfolio/sections";
import { useReveal } from "@/components/portfolio/useReveal";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Prachi Sakpal — Data Analyst & Aspiring Data Scientist" },
      {
        name: "description",
        content:
          "Portfolio of Prachi Sakpal — Data Analyst & aspiring Data Scientist based in Mumbai. Skilled in Python, SQL, Power BI, ML, NLP & FastAPI.",
      },
      { property: "og:title", content: "Prachi Sakpal — Data Analyst Portfolio" },
      {
        property: "og:description",
        content: "Dashboards, ML models, and clean analytical workflows. Open to Data Analytics & Data Science roles.",
      },
    ],
  }),
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />

        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
