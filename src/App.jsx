import { useLayoutEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import FleetOpsCaseStudy from "./pages/FleetOpsCaseStudy";
import FleetOpsAiRoadmap from "./pages/FleetOpsAiRoadmap";
import AiProjectCaseStudy from "./pages/AiProjectCaseStudy";

const App = () => {
  const { pathname, hash } = useLocation();
  const activePath = useRef();

  useLayoutEffect(() => {
    if (activePath.current === pathname) return;
    const navigated = activePath.current !== undefined;
    const frame = requestAnimationFrame(() => {
      activePath.current = pathname;
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (target) {
        target.scrollIntoView({ behavior: "instant" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
        if (navigated) document.getElementById("case-main")?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects/fleetops" element={<FleetOpsCaseStudy />} />
      <Route path="/projects/fleetops/ai" element={<FleetOpsAiRoadmap />} />
      <Route path="/projects/:projectId" element={<AiProjectCaseStudy />} />
    </Routes>
  );
};

export default App;
