import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection, type EnquiryPrefill } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LogoIntroOverlay } from './components/LogoIntroOverlay';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingEstimatorSection } from './components/PricingEstimatorSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustSection } from './components/TrustSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import type { ExecutionGrade, PortfolioProject } from './data/siteData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceId: string) => {
      setEnquiryPrefill({
        serviceId,
        notes: undefined,
        estimateSummary: undefined,
      });
      scrollToSection('enquiry-form');
    },
    [scrollToSection]
  );

  const handleLockEstimate = useCallback(
    ({
      areaSqFt,
      grade,
      estimatedTotal,
    }: {
      areaSqFt: number;
      grade: ExecutionGrade;
      estimatedTotal: number;
    }) => {
      const formattedTotal = `₹${estimatedTotal.toLocaleString('en-IN')}`;
      const formattedArea = areaSqFt.toLocaleString('en-IN');
      const summary = `${formattedArea} sq.ft · ${grade.label} Grade (₹${grade.rate.toLocaleString('en-IN')}/sq.ft) · Est. ${formattedTotal}`;
      setEnquiryPrefill({
        serviceId: 'building_construction',
        areaSqFt,
        estimateSummary: summary,
        notes: `Requested ${grade.label} turnkey construction estimate for approx. ${formattedArea} sq.ft (${formattedTotal}). Please arrange a site assessment.`,
      });
      scrollToSection('enquiry-form');
    },
    [scrollToSection]
  );

  const handleRequestSimilarBuild = useCallback(
    (project: PortfolioProject) => {
      setSelectedProject(null);
      const numericArea = parseInt(project.areaSqFt.replace(/\D/g, ''), 10);
      setEnquiryPrefill({
        serviceId: project.category === 'interior' ? 'interior_decoration' : 'building_construction',
        areaSqFt: Number.isFinite(numericArea) ? numericArea : undefined,
        notes: `Interested in a build similar to "${project.title}" (${project.categoryLabel}, ${project.areaSqFt}).`,
        estimateSummary: `Reference Project: ${project.title} (${project.areaSqFt})`,
      });
      scrollToSection('enquiry-form');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface relative">
      <LogoIntroOverlay />
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1 w-full">
        <HeroSection
          onStartProject={() => scrollToSection('enquiry-form')}
          onExploreProjects={() => scrollToSection('portfolio-showcase')}
        />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <PortfolioSection onInspectProject={setSelectedProject} />
        <TrustSection />
        <PricingEstimatorSection onLockEstimate={handleLockEstimate} />
        <ProcessSection />
        <TestimonialsSection />
        <ContactSection prefill={enquiryPrefill} />
      </main>

      <Footer onNavigate={scrollToSection} />
      <WhatsAppButton />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilarBuild}
      />
    </div>
  );
}
