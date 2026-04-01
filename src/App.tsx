import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00ffff] selection:bg-[#ff00ff]/30 overflow-x-hidden static-overlay font-sans">
      {/* Background Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#00ffff 1px, transparent 1px), linear-gradient(90deg, #00ffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen gap-12">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, skewX: 20 }}
          animate={{ opacity: 1, skewX: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase animate-tearing">
            <span className="text-[#ff00ff] drop-shadow-[0_0_10px_#ff00ff]">
              VOID
            </span>
            <span className="text-[#00ffff] ml-4 drop-shadow-[0_0_10px_#00ffff] animate-glitch">
              RUNNER
            </span>
          </h1>
          <p className="text-[#00ffff]/60 font-mono text-xs tracking-[0.2em] uppercase">
            [ PROTOCOL: SNAKE_OS // AUDIO_STREAM: ACTIVE ]
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-7xl">
          {/* Sidebar / Info - Left */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 space-y-8 hidden lg:block"
          >
            <div className="p-6 border-2 border-[#00ffff]/30 bg-black/80 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-[#00ffff]/50 animate-pulse" />
              <h4 className="text-[10px] font-mono text-[#ff00ff] uppercase tracking-widest mb-4">CORE_METRICS</h4>
              <ul className="space-y-4 text-[10px] font-mono text-[#00ffff]/80">
                <li className="flex justify-between border-b border-[#00ffff]/10 pb-1">
                  <span>NEURAL_LINK</span>
                  <span className="text-[#ff00ff]">SYNCED</span>
                </li>
                <li className="flex justify-between border-b border-[#00ffff]/10 pb-1">
                  <span>ENTROPY_LVL</span>
                  <span className="text-[#ff00ff]">STABLE</span>
                </li>
                <li className="flex justify-between border-b border-[#00ffff]/10 pb-1">
                  <span>GRID_FREQ</span>
                  <span className="text-[#00ffff]">666Hz</span>
                </li>
              </ul>
            </div>

            <div className="p-6 border-2 border-[#ff00ff]/30 bg-black/80 backdrop-blur-sm">
              <h4 className="text-[10px] font-mono text-[#00ffff] uppercase tracking-widest mb-4">LOG_ENTRIES</h4>
              <p className="text-[9px] text-[#00ffff]/60 leading-relaxed font-mono">
                &gt; INITIALIZING GRID...<br/>
                &gt; FRAGMENT_COLLECTION: ENABLED<br/>
                &gt; WARNING: AVOID SELF_COLLISION<br/>
                &gt; ENJOY THE VOID.
              </p>
            </div>
          </motion.div>

          {/* Game Center */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20 }}
            className="lg:col-span-6 flex justify-center"
          >
            <SnakeGame />
          </motion.div>

          {/* Music Player - Right */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3 flex justify-center lg:justify-end"
          >
            <MusicPlayer />
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center">
          <p className="text-[8px] font-mono text-[#00ffff]/40 uppercase tracking-[0.8em] animate-pulse">
            TERMINAL_ID: 0x7F-VOID-2026
          </p>
        </footer>
      </main>
    </div>
  );
}
