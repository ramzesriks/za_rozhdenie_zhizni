import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import DirectorWelcomeSection from "@/components/DirectorWelcomeSection";
import { AboutSection } from "@/components/AboutSection";
import { TeamSection } from "@/components/TeamSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { DocumentsSection } from "@/components/DocumentsSection";
import { DonationSection } from "@/components/DonationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { AnimatedSlogan } from "@/components/AnimatedSlogan";
const Index = () => {
  const [showSlogan, setShowSlogan] = useState(true);
  const [hasSeenSlogan, setHasSeenSlogan] = useState(false);

  useEffect(() => {
    // Check if user has already seen the slogan in this session
    const seen = sessionStorage.getItem("hasSeenSlogan");
    if (seen) {
      setShowSlogan(false);
      setHasSeenSlogan(true);
    }
  }, []);

  const handleSloganComplete = () => {
    setShowSlogan(false);
    setHasSeenSlogan(true);
    sessionStorage.setItem("hasSeenSlogan", "true");
  };

  return (
    <div className="min-h-screen">
      {showSlogan && !hasSeenSlogan && (
        <AnimatedSlogan onComplete={handleSloganComplete} />
      )}
      <Header />
      <main>
        <HeroSection />
        <DirectorWelcomeSection />
        <AboutSection />
        <TeamSection />
        <ProjectsSection />
        <DocumentsSection />
        <DonationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
