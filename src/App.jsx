import React from 'react';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import Projects from './components/Projects';
import Marquee from './components/Marquee';
import CallToAction from './components/CallToAction';
import VolatileTrailer from './components/VolatileTrailer';
import LiquidBackground from './components/LiquidBackground';
import TrustedBy from './components/TrustedBy'; // ✅ new import
import Footer from './components/Footer'; // adjust path as needed
// import BackgroundVideo from './components/BackgroundVideo';
import { useEffect } from 'react';
import ReactGA from 'react-ga4';

// Scroll Depth Tracking Hook
function useScrollDepth() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollDepth = Math.round(
        (window.scrollY + window.innerHeight) / document.body.scrollHeight * 100
      );
      if (scrollDepth > 25) {
        ReactGA.event({ category: 'Scroll', action: '25% Depth', value: 25 });
      }
      if (scrollDepth > 50) {
        ReactGA.event({ category: 'Scroll', action: '50% Depth', value: 50 });
      }
      if (scrollDepth > 75) {
        ReactGA.event({ category: 'Scroll', action: '75% Depth', value: 75 });
      }
      if (scrollDepth === 100) {
        ReactGA.event({ category: 'Scroll', action: '100% Depth', value: 100 });
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
}

function App() {
  useScrollDepth();
  useEffect(() => {
    // Track initial pageview
    ReactGA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search });

    // Track pageview on SPA navigation (hash or popstate)
    const trackPageView = () => {
      ReactGA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search });
    };
    window.addEventListener('popstate', trackPageView);
    window.addEventListener('hashchange', trackPageView);
    return () => {
      window.removeEventListener('popstate', trackPageView);
      window.removeEventListener('hashchange', trackPageView);
    };
  }, []);

  // Global error tracking
  useEffect(() => {
    const handleError = (e) => {
      ReactGA.event({
        category: 'Error',
        action: e.message,
        label: e.filename
      });
    };
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  // Example: To track a custom event, use this function in your components
  // ReactGA.event({ category: 'User', action: 'Clicked Button', label: 'Hero CTA' });

  return (
    <>
      {/* <BackgroundVideo /> */}
      <LiquidBackground />
      <div className="relative z-10 min-h-screen bg-black text-white font-sans overflow-visible">
        <Hero />
        <WhatWeDo />
        <Projects />
        <VolatileTrailer />
        <TrustedBy /> {/* ✅ new component added here */}
        <CallToAction />
        <Footer />
      </div>
    </>
  );
}

export default App;
