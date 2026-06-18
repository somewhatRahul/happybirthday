import { useState, useEffect } from 'react';
import Lenis from 'lenis';

// Core Components
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import BackgroundSystem from './components/BackgroundSystem';

// Sections
import HeroSection from './sections/HeroSection';
import BirthdayCountdown from './sections/BirthdayCountdown';
import MemoryConstellation from './sections/MemoryConstellation';
import MagicalLibrary from './sections/MagicalLibrary';
import LoveMeter from './sections/LoveMeter';
import PrincessCastle from './sections/PrincessCastle';
import RollercoasterRide from './sections/RollercoasterRide';
import SecretVault from './sections/SecretVault';
import GiftBoxes from './sections/GiftBoxes';
import ReasonsWall from './sections/ReasonsWall';
import PhotoGalaxy from './sections/PhotoGalaxy';
import WishTree from './sections/WishTree';
import FutureTimeline from './sections/FutureTimeline';
import FinalSection from './sections/FinalSection';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (!loaded) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loaded]);

  return (
    <>
      <CustomCursor />
      
      {!loaded ? (
        <LoadingScreen onComplete={() => setLoaded(true)} />
      ) : (
        <div className="relative min-h-screen text-white select-none">
          {/* Dynamic background layers */}
          <BackgroundSystem />

          {/* Section Narrative flow */}
          <HeroSection />
          <BirthdayCountdown />
          <MemoryConstellation />
          <PhotoGalaxy />
          <PrincessCastle />
          <MagicalLibrary />
          <RollercoasterRide />
          <LoveMeter />
          <GiftBoxes />
          <ReasonsWall />
          <WishTree />
          <SecretVault />
          <FutureTimeline />
          <FinalSection />
        </div>
      )}
    </>
  );
}
