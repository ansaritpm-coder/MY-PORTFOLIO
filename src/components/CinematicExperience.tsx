import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CinematicCanvas } from './3d/CinematicCanvas';
import { TacticalHUD } from './ui/TacticalHUD';
import { LoadingScreen } from './ui/LoadingScreen';
import { Scene1Intro } from './scenes/Scene1Intro';
import { Scene2Bullet } from './scenes/Scene2Bullet';
import { Scene3FullStack } from './scenes/Scene3FullStack';
import { Scene4ZaraxCEO } from './scenes/Scene4ZaraxCEO';
import { Scene5FaceName } from './scenes/Scene5FaceName';
import { Scene6Skills } from './scenes/Scene6Skills';
import { PortfolioSection } from './portfolio/PortfolioSection';
import { sound } from '../audio/soundEngine';

export const CinematicExperience: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentScene, setCurrentScene] = useState<number>(1);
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
      if (window.scrollY === 0 && deltaY < -60) {
        if (!isThrottled.current) {
          isThrottled.current = true;
          setCurrentScene(6);
          sound.playTacticalBeep(650);
          setTimeout(() => {
            isThrottled.current = false;
          }, 800);
        }
      }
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
      // If user is inside the portfolio (scene 7), let normal scrolling happen unless scrolling up at top
      if (currentScene === 7) {
        if (window.scrollY === 0 && e.deltaY < -40) {
          if (!isThrottled.current) {
            isThrottled.current = true;
            setCurrentScene(6);
            sound.playTacticalBeep(650);
            setTimeout(() => {
              isThrottled.current = false;
            }, 800);
          }
        }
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
          <LoadingScreen
            onStart={() => {
              setHasStarted(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* 3D Cinematic Canvas (Active in background across all scenes) */}
      <CinematicCanvas
        currentScene={currentScene}
        scrollProgress={(currentScene - 1) / 6}
        mouseX={mouseX}
        mouseY={mouseY}
      />

      {/* Military CRT Scanline & Grain Overlay */}
      <div className="fixed inset-0 scanlines opacity-40 pointer-events-none z-20" />

      {/* Tactical HUD (Corner reticles, mission clock, compass, scene navigation) */}
      {hasStarted && (
        <TacticalHUD
          currentScene={currentScene}
          onSelectScene={(sceneId) => setCurrentScene(sceneId)}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      )}

      {/* Cinematic Scene Overlays 1 to 6 */}
      {hasStarted && currentScene <= 6 && (
        <AnimatePresence mode="wait">
          {renderSceneOverlay()}
        </AnimatePresence>
      )}

      {/* Scene 7: Full Developer Portfolio Section */}
      {hasStarted && currentScene === 7 && (
        <motion.div
          key="portfolio"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-20"
        >
          <PortfolioSection onBackToCinematic={() => setCurrentScene(1)} />
        </motion.div>
      )}
    </div>
  );
};
