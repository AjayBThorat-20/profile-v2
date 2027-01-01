"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import Navbar from "../Header/navbar";
import Footer from "../Footer/footer";
import ChapterRail from "../UI/ChapterRail";
import RevealObserver from "../UI/RevealObserver";
import ScrollProgressBar from "../UI/ScrollProgressBar";
import ObservatoryAssistant from "../assistant/ObservatoryAssistant";

const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
  const theme = useAppSelector((state) => state.theme.mode);
  const pathname = usePathname();

  const [prevPathname, setPrevPathname] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setHasNavigated(true);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const isHome = pathname === "/";

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-250 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider focus:rounded-sm focus:shadow-lg"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      {isHome && <ChapterRail />}
      <RevealObserver />

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 w-full min-h-[calc(100vh-4rem)] outline-none"
      >
        <div
          key={pathname}
          className={`w-full min-h-full ${hasNavigated ? "page-transition" : ""}`}
        >
          {children}
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <ObservatoryAssistant />
    </div>
  );
};

export default DefaultLayout;
