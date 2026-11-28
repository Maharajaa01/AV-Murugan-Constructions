import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../components/AboutSection';
import { ContactSection, type EnquiryPrefill } from '../components/ContactSection';
import { HeroSection } from '../components/HeroSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { PricingEstimatorSection } from '../components/PricingEstimatorSection';
import { ProcessSection } from '../components/ProcessSection';
import { ProjectModal } from '../components/ProjectModal';
import { ServicesSection } from '../components/ServicesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { TrustSection } from '../components/TrustSection';
import type { ExecutionGrade, PortfolioProject } from '../data/siteData';
import { DEFAULT_DESCRIPTION, DEFAULT_KEYWORDS, DEFAULT_TITLE } from '../data/seo';
import { useSeo } from '../hooks/useSeo';

export default function HomePage() {
  const location = useLocation();
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useSeo({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, keywords: DEFAULT_KEYWORDS, path: '/' });

  // Arriving from another page (e.g. a service page) with a section to scroll to.
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    const id = window.setTimeout(() => {
      if (target === 'hero') window.scrollTo({ top: 0, behavior: 'smooth' });
      else scrollToSection(target);
    }, 80);
    return () => window.clearTimeout(id);
  }, [location.state, scrollToSection]);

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
    <>
      <main className="flex-1 w-full">
        <HeroSection
          onStartProject={() => scrollToSection('enquiry-form')}
          onExploreProjects={() => scrollToSection('portfolio-showcase')}
        />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection onInspectProject={setSelectedProject} />
        <TrustSection />
        <PricingEstimatorSection onLockEstimate={handleLockEstimate} />
        <ProcessSection />
        <TestimonialsSection />
        <ContactSection prefill={enquiryPrefill} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilarBuild}
      />
    </>
  );
}
