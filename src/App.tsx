/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef, useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Awards from "./components/Awards";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Footprints from "./components/Footprints";
import ParallaxDivider from "./components/ParallaxDivider";
import LymeDisease from "./components/LymeDisease";
import Team from "./components/Team";
import TeamPage from "./components/TeamPage";
import HospitalPolicyPage from "./components/HospitalPolicyPage";
import SpayAndNeuterPage from "./components/SpayAndNeuterPage";
import MedicalServicesPage from "./components/MedicalServicesPage";
import PetHealthLibraryPage from "./components/PetHealthLibraryPage";
import HowToVideosPage from "./components/HowToVideosPage";
import PetHealthCheckerPage from "./components/PetHealthCheckerPage";
import NewsPage from "./components/NewsPage";
import AppointmentPopup from "./components/AppointmentPopup";
import NewClients from "./components/NewClients";
import GenericServicePage from "./components/GenericServicePage";
import { servicesPagesData } from "./data/servicesPages";
import AdminDashboard from "./components/admin/AdminDashboard";

import { useContent } from "./context/ContentContext";

function OverlappingSection({ children, zIndex }: { children: React.ReactNode, zIndex: number }) {
  const ref = useRef(null);
  
  // Create a true scroll-linked animation for the overlapping effect
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start center"]
  });

  // Smoothly slide up as the user scrolls
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  // Fade in gradually
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.4, 1]);
  // Dynamic shadow that grows as the section overlaps the previous one
  const boxShadow = useTransform(
    scrollYProgress,
    [0, 1],
    ["0 0px 0px rgba(0,0,0,0)", "0 -40px 80px rgba(0,0,0,0.18)"]
  );

  return (
    <motion.div
      ref={ref}
      style={{ zIndex, y, opacity, boxShadow }}
      className="relative -mt-24" // Increased overlap slightly for a more dramatic stack
    >
      {/* Elegant top edge highlight to give a 3D "card" depth feel */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/60 z-50 pointer-events-none"></div>
      {children}
    </motion.div>
  );
}

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const [currentPath, setCurrentPath] = useState(window.location.pathname === '/index.html' ? '/' : window.location.pathname);
  const { getContent, loading } = useContent();

  // Deployment trigger comment: Fisher Mills Animal Hospital - Ready for Netlify
  const parallax1Image = getContent('home', 'parallax_1', 'image_url', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80');
  const parallax1Text = getContent('home', 'parallax_1', 'text', 'Compassionate Care');
  const parallax2Image = getContent('home', 'parallax_2', 'image_url', 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80');
  const parallax2Text = getContent('home', 'parallax_2', 'text', 'Expert Veterinary Services');
  const parallax3Image = getContent('home', 'parallax_3', 'image_url', 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80');
  const parallax3Text = getContent('home', 'parallax_3', 'text', 'Award Winning Hospital');
  const parallax4Image = getContent('home', 'parallax_4', 'image_url', 'https://images.unsplash.com/photo-1623387641168-d9804dd9d10e?auto=format&fit=crop&q=80');
  const parallax4Text = getContent('home', 'parallax_4', 'text', 'Book Your Appointment');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      window.scrollTo(0, 0);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey && (event.key === 'a' || event.key === 'A')) {
        event.preventDefault();
        window.history.pushState({}, '', '/admin');
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);

    // Listen for popstate to handle back/forward navigation
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      setCurrentHash(window.location.hash);
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const isNewClients = currentHash === '#new-clients';
  const isTeam = currentHash === '#team';
  const isHospitalPolicy = currentHash === '#hospital-policy';
  const isSpayAndNeuter = currentHash === '#spay-and-neuter';
  const isMedicalServices = currentHash === '#medical-services';
  const isPetHealthLibrary = currentHash === '#pet-health-library';
  const isHowToVideos = currentHash === '#how-to-videos';
  const isPetHealthChecker = currentHash === '#pet-health-checker';
  const isNews = currentHash === '#news';
  const isServicePage = currentHash in servicesPagesData;
  const isSubPage = isNewClients || isTeam || isHospitalPolicy || isSpayAndNeuter || isMedicalServices || isPetHealthLibrary || isHowToVideos || isPetHealthChecker || isNews || isServicePage;

  if (currentPath === '/admin') {
    return <AdminDashboard />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-white/20 border-t-secondary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text font-sans relative overflow-hidden">
      <AppointmentPopup />
      <Navbar alwaysSolid={isSubPage} />
      
      {isNewClients ? (
        <NewClients />
      ) : isTeam ? (
        <TeamPage />
      ) : isHospitalPolicy ? (
        <HospitalPolicyPage />
      ) : isSpayAndNeuter ? (
        <SpayAndNeuterPage />
      ) : isMedicalServices ? (
        <MedicalServicesPage />
      ) : isPetHealthLibrary ? (
        <PetHealthLibraryPage />
      ) : isHowToVideos ? (
        <HowToVideosPage />
      ) : isPetHealthChecker ? (
        <PetHealthCheckerPage />
      ) : isNews ? (
        <NewsPage />
      ) : isServicePage ? (
        <GenericServicePage {...servicesPagesData[currentHash]} pageSlug={currentHash.replace('#', '')} />
      ) : (
        <>
          <Hero />
          
          <OverlappingSection zIndex={5}>
            <LymeDisease />
          </OverlappingSection>

          <OverlappingSection zIndex={7}>
            <Team />
          </OverlappingSection>
          
          <OverlappingSection zIndex={10}>
            <ParallaxDivider 
              image={parallax1Image} 
              text={parallax1Text} 
              overlay="primary" 
              direction="left" 
              icon="paw" 
            />
          </OverlappingSection>
          
          <OverlappingSection zIndex={20}>
            <About />
          </OverlappingSection>
          
          <OverlappingSection zIndex={30}>
            <ParallaxDivider 
              image={parallax2Image} 
              text={parallax2Text} 
              overlay="secondary" 
              direction="right" 
              icon="bone" 
            />
          </OverlappingSection>
          
          <OverlappingSection zIndex={40}>
            <Services />
          </OverlappingSection>
          
          <OverlappingSection zIndex={50}>
            <ParallaxDivider 
              image={parallax3Image} 
              text={parallax3Text} 
              overlay="primary" 
              direction="left" 
              icon="heart" 
            />
          </OverlappingSection>
          
          <OverlappingSection zIndex={60}>
            <Awards />
          </OverlappingSection>

          <OverlappingSection zIndex={65}>
            <Reviews />
          </OverlappingSection>
          
          <OverlappingSection zIndex={70}>
            <ParallaxDivider 
              image={parallax4Image} 
              text={parallax4Text} 
              overlay="secondary" 
              direction="right" 
              icon="paw" 
            />
          </OverlappingSection>
          
          <OverlappingSection zIndex={80}>
            <Contact />
          </OverlappingSection>
        </>
      )}
      
      <OverlappingSection zIndex={90}>
        <Footer />
      </OverlappingSection>
      
      <Footprints />
    </div>
  );
}
