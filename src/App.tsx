import { useState, useEffect } from 'react';
import { Scene } from './components/Scene';
import { ControlPanel } from './components/ControlPanel';
import { useHandTracking } from './hooks/useHandTracking';
import { AppState, AppMode } from './types';

function App() {
  const [mode, setMode] = useState<AppMode>('FORMED');
  const { videoRef, canvasRef, gesture, handPos, results } = useHandTracking(true);
  
  // Stats (mock for now, or use drei Stats)
  const [stats, setStats] = useState({ fps: 60, particles: 2500, uptime: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(s => ({ ...s, uptime: s.uptime + 1, fps: Math.floor(55 + Math.random() * 5) }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Gesture Control
  useEffect(() => {
    if (gesture === 'OPEN') {
      setMode('CHAOS');
    } else if (gesture === 'PINCH' || gesture === 'FIST') {
      setMode('FORMED');
    }
  }, [gesture]);

  const appState: AppState = {
    mode,
    handDetected: !!results && results.multiHandLandmarks.length > 0,
    gesture,
    handPosition: handPos,
    stats,
    settings: {
      spin: 0.2,
      scale: 1.1,
      density: 4.298,
      distortion: 0.008,
      fieldRadius: 22.59,
      showSkeleton: true,
      handTrackingEnabled: true
    }
  };

  return (
    <div className="relative w-full h-screen bg-[#0b3529] overflow-hidden">
      {/* Background Video Feed */}
      <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
        <video 
          ref={videoRef} 
          className="w-full h-full object-cover transform -scale-x-100" 
          playsInline 
          muted 
        />
      </div>

      {/* Skeleton Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full object-cover transform -scale-x-100" 
        />
      </div>

      {/* 3D Scene */}
      <div className="absolute inset-0 z-1">
        <Scene state={appState} />
      </div>

      {/* GLSOFT brand overlay */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none text-center select-none">
        <div className="flex justify-center gap-1.5 mb-2" aria-hidden="true">
          <span className="block w-3 h-3 bg-[#d9534a]" />
          <span className="block w-3 h-3 rounded-full bg-[#f2a7c3]" />
          <span className="block w-0 h-0 border-l-[7px] border-r-[7px] border-b-[12px] border-l-transparent border-r-transparent border-b-[#f6ead2]" />
          <span className="block w-3 h-3 bg-[#f2c14e] rotate-45" />
          <span className="block w-3 h-3 rounded-full bg-[#d9534a]" />
        </div>
        <div className="text-[#f6ead2] text-2xl sm:text-4xl font-bold tracking-wide" style={{ fontFamily: 'Georgia, serif', textShadow: '0 2px 12px rgba(0,0,0,0.55)' }}>Merry Christmas</div>
        <div className="text-[#f2c14e] text-sm sm:text-lg font-bold tracking-[0.35em] mt-1" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.55)' }}>GLSOFT™</div>
      </div>

      {/* HUD */}
      <ControlPanel 
        state={appState} 
        onToggleMode={() => setMode(m => m === 'FORMED' ? 'CHAOS' : 'FORMED')} 
      />
    </div>
  );
}

export default App;
