"use client";

import { useEffect } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Articles from "@/components/Articles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />

      {/* Persistent sidebar text — desktop only */}
      <div className="hidden lg:flex fixed left-5 top-0 bottom-0 items-center z-30 pointer-events-none">
        <span className="sidebar-text sidebar-text-left">Reach out</span>
      </div>
      <div className="hidden lg:flex fixed right-5 top-0 bottom-0 items-center z-30 pointer-events-none">
        <span className="sidebar-text">© Joseph Chimezie</span>
      </div>

      <main>
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Services />
        <div className="section-divider" />
        <Work />
        <div className="section-divider" />
        <Experience />
        <div className="section-divider" />
        <Testimonials />
        <div className="section-divider" />
        <Articles />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
