import { Route, Switch } from "wouter";
import Navbar from "./components/Navbar";
import HeroSection from "./sections/HeroSection";
import ProblemSection from "./sections/ProblemSection";
import SolutionSection from "./sections/SolutionSection";
import FeaturesSection from "./sections/FeaturesSection";
import ArchitectureFlow from "./components/ArchitectureFlow";
import DemoAnalyzer from "./sections/DemoAnalyzer";
import MobileShowcase from "./components/MobileShowcase";
import TechStack from "./sections/TechStack";
import TeamSection from "./components/TeamSection";
import DashboardPreview from "./sections/DashboardPreview";
import About from "./sections/About";
import Footer from "./sections/Footer";
import DemoPage from "./pages/DemoPage";

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ArchitectureFlow />
        <FeaturesSection />
        <DemoAnalyzer />
        <MobileShowcase />
        <TechStack />
        <DashboardPreview />
        <TeamSection />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <div className="static-glow-bg transition-colors duration-300" style={{ minHeight: "100vh", backgroundColor: "var(--bg)" }}>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/demo" component={DemoPage} />
      </Switch>
    </div>
  );
}
