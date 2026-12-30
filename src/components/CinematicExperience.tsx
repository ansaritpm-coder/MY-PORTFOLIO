import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PortfolioSection } from './portfolio/PortfolioSection';
import { sound } from '../audio/soundEngine';

const CinematicCanvas = lazy(() =>
  import('./3d/CinematicCanvas').then((m) => ({ default: m.CinematicCanvas }))
);
const TacticalHUD = lazy(() =>
  import('./ui/TacticalHUD').then((m) => ({ default: m.TacticalHUD }))
);
const LoadingScreen = lazy(() =>
  import('./ui/LoadingScreen').then((m) => ({ default: m.LoadingScreen }))
);
const Scene1Intro = lazy(() =>
  import('./scenes/Scene1Intro').then((m) => ({ default: m.Scene1Intro }))
);
const Scene2Bullet = lazy(() =>
  import('./scenes/Scene2Bullet').then((m) => ({ default: m.Scene2Bullet }))
);
const Scene3FullStack = lazy(() =>
  import('./scenes/Scene3FullStack').then((m) => ({ default: m.Scene3FullStack }))
);
const Scene4ZaraxCEO = lazy(() =>
  import('./scenes/Scene4ZaraxCEO').then((m) => ({ default: m.Scene4ZaraxCEO }))
);
const Scene5FaceName = lazy(() =>
  import('./scenes/Scene5FaceName').then((m) => ({ default: m.Scene5FaceName }))
);
const Scene6Skills = lazy(() =>
  import('./scenes/Scene6Skills').then((m) => ({ default: m.Scene6Skills }))
);

export const CinematicExperience: React.FC = () => {
  // Render full crawlable portfolio immediately on load; 3D cinematic intro is opt-in via button
  const [hasStarted, setHasStarted] = useState(true);
  const [currentScene, setCurrentScene] = useState<number>(7);
  const [mouseX, setMouseX] = useState<number>(0);
  const [mouseY, setMouseY] = useState<number>(0);
  const isThrottled = useRef(false);
  const touchStartY = useRef<number>(0);
  const touchStartX = useRef<number>(0);

  // Track mouse coordinates for 3D parallax
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    setMouseX(x);
    setMouseY(y);
  }, []);

  // Track touch move for 3D parallax on mobile
  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0 && currentScene <= 6) {
      const touch = e.touches[0];
      const x = (touch.clientX / window.innerWidth) * 2 - 1;
      const y = (touch.clientY / window.innerHeight) * 2 - 1;
      setMouseX(x);
      setMouseY(y);
    }
  }, [currentScene]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      touchStartY.current = e.touches[0].clientY;
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.changedTouches.length === 0) return;
    const endY = e.changedTouches[0].clientY;
    const endX = e.changedTouches[0].clientX;
    const deltaY = touchStartY.current - endY;
    const deltaX = touchStartX.current - endX;

    // In portfolio section, let native touch scrolling happen
    if (currentScene === 7) {
      return;
    }

    // Significant vertical swipe
    if (Math.abs(deltaY) > 40 && Math.abs(deltaY) > Math.abs(deltaX)) {
      if (isThrottled.current) return;
      isThrottled.current = true;

      if (deltaY > 0) {
        // Swiped UP -> advance to next scene
        setCurrentScene((prev) => {
          const next = Math.min(7, prev + 1);
          sound.playTacticalBeep(600 + next * 60);
          return next;
        });
      } else {
        // Swiped DOWN -> go back to previous scene
        setCurrentScene((prev) => {
          const next = Math.max(1, prev - 1);
          sound.playTacticalBeep(500 + next * 60);
          return next;
        });
      }

      setTimeout(() => {
        isThrottled.current = false;
      }, 700);
    }
  };

  // Mouse wheel advances scene by scene smoothly
  useEffect(() => {
    if (!hasStarted) return;

    const handleWheel = (e: WheelEvent) => {
      // If user is inside the portfolio (scene 7), let normal scrolling happen
      if (currentScene === 7) {
        return;
      }

      e.preventDefault();

      if (isThrottled.current) return;

      if (e.deltaY > 25) {
        // Scroll forward
        isThrottled.current = true;
        setCurrentScene((prev) => {
          const next = Math.min(7, prev + 1);
          sound.playTacticalBeep(600 + next * 60);
          return next;
        });
        setTimeout(() => {
          isThrottled.current = false;
        }, 900);
      } else if (e.deltaY < -25) {
        // Scroll backwards
        isThrottled.current = true;
        setCurrentScene((prev) => {
          const next = Math.max(1, prev - 1);
          sound.playTacticalBeep(500 + next * 60);
          return next;
        });
        setTimeout(() => {
          isThrottled.current = false;
        }, 900);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [hasStarted, currentScene]);

  // Keyboard navigation support (ArrowDown / ArrowUp / Space / PageDown)
  useEffect(() => {
    if (!hasStarted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentScene === 7) return;

      if (['ArrowDown', 'ArrowRight', 'Space', 'PageDown'].includes(e.code)) {
        e.preventDefault();
        setCurrentScene((prev) => Math.min(7, prev + 1));
        sound.playTacticalBeep(750);
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.code)) {
        e.preventDefault();
        setCurrentScene((prev) => Math.max(1, prev - 1));
        sound.playTacticalBeep(650);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, currentScene]);

  // Render current active cinematic scene overlay
  const renderSceneOverlay = () => {
    switch (currentScene) {
      case 1:
        return <Scene1Intro key="scene-1" />;
      case 2:
        return <Scene2Bullet key="scene-2" />;
      case 3:
        return <Scene3FullStack key="scene-3" />;
      case 4:
        return <Scene4ZaraxCEO key="scene-4" />;
      case 5:
        return <Scene5FaceName key="scene-5" />;
      case 6:
        return <Scene6Skills key="scene-6" />;
      default:
        return null;
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-screen min-h-screen bg-[#050706] overflow-x-hidden touch-pan-y"
    >
      {/* Loading Boot Screen */}
      <AnimatePresence>
        {!hasStarted && (
          <Suspense fallback={null}>
            <LoadingScreen
              onStart={() => {
                setHasStarted(true);
              }}
            />
          </Suspense>
        )}
      </AnimatePresence>

      {/* 3D Cinematic Canvas & Tactical HUD (Lazy-loaded only for scenes 1-6) */}
      {currentScene <= 6 && (
        <Suspense fallback={null}>
          <CinematicCanvas
            currentScene={currentScene}
            scrollProgress={(currentScene - 1) / 6}
            mouseX={mouseX}
            mouseY={mouseY}
          />
          {hasStarted && (
            <TacticalHUD
              currentScene={currentScene}
              onSelectScene={(sceneId) => setCurrentScene(sceneId)}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          )}
        </Suspense>
      )}

      {/* Military CRT Scanline & Grain Overlay */}
      <div className="fixed inset-0 scanlines opacity-40 pointer-events-none z-20" />

      {/* Cinematic Scene Overlays 1 to 6 */}
      {hasStarted && currentScene <= 6 && (
        <Suspense fallback={null}>
          <AnimatePresence mode="wait">
            {renderSceneOverlay()}
          </AnimatePresence>
        </Suspense>
      )}

      {/* Scene 7: Full Developer Portfolio Section (rendered immediately on initial load) */}
      {hasStarted && currentScene === 7 && (
        <motion.div
          key="portfolio"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-20"
        >
          <PortfolioSection
            onBackToCinematic={() => {
              window.scrollTo({ top: 0 });
              setCurrentScene(1);
            }}
          />
        </motion.div>
      )}
    </div>
  );
};
