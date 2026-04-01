import React, { useState, useRef, useEffect } from 'react';
import { TRACKS } from '../constants';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-md bg-black border-4 border-[#ff00ff] p-6 shadow-[0_0_20px_#ff00ff] relative overflow-hidden font-mono">
      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_2px,3px_100%] z-50" />

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex flex-col gap-6">
        {/* Album Art */}
        <div className="relative group self-center">
          <div className={`absolute inset-0 bg-[#00ffff] blur-md opacity-20 group-hover:opacity-40 transition-opacity ${isPlaying ? 'animate-pulse' : ''}`} />
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className={`relative w-32 h-32 object-cover border-2 border-[#00ffff] grayscale contrast-125 transition-transform duration-500 ${isPlaying ? 'scale-105' : 'scale-100'}`}
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute -bottom-2 -right-2 bg-[#ff00ff] p-1 shadow-lg">
              <Music className="w-4 h-4 text-black animate-bounce" />
            </div>
          )}
        </div>

        {/* Track Info */}
        <div className="flex-1 min-w-0 text-center">
          <h3 className="text-sm font-bold text-[#00ffff] truncate drop-shadow-md animate-glitch">
            &gt; {currentTrack.title}
          </h3>
          <p className="text-[#ff00ff] text-[10px] uppercase tracking-wider mt-1">
            [ ARTIST: {currentTrack.artist} ]
          </p>
          <div className="mt-6 flex items-center gap-4 text-[#00ffff]/60">
            <Volume2 className="w-4 h-4" />
            <div className="flex-1 h-2 bg-[#00ffff]/10 border border-[#00ffff]/30 overflow-hidden">
              <div 
                className="h-full bg-[#00ffff] shadow-[0_0_10px_#00ffff] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-10">
        <button 
          onClick={handlePrev}
          className="p-2 text-[#00ffff] hover:text-[#ff00ff] transition-all hover:scale-110 active:scale-95 group"
        >
          <SkipBack className="w-8 h-8 fill-current drop-shadow-[0_0_5px_#00ffff]" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-16 h-16 flex items-center justify-center bg-[#00ffff] text-black hover:bg-[#ff00ff] transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_15px_#00ffff] animate-glitch border-2 border-black"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 fill-current" />
          ) : (
            <Play className="w-8 h-8 fill-current ml-1" />
          )}
        </button>

        <button 
          onClick={handleNext}
          className="p-2 text-[#00ffff] hover:text-[#ff00ff] transition-all hover:scale-110 active:scale-95 group"
        >
          <SkipForward className="w-8 h-8 fill-current drop-shadow-[0_0_5px_#00ffff]" />
        </button>
      </div>

      {/* Playlist Preview */}
      <div className="mt-8 pt-6 border-t-2 border-[#ff00ff]/20">
        <div className="flex flex-col gap-2">
          {TRACKS.map((track, idx) => (
            <div 
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`flex items-center gap-3 p-2 cursor-pointer transition-all border-l-2 ${
                idx === currentTrackIndex ? 'bg-[#00ffff]/10 border-[#00ffff] text-[#00ffff]' : 'hover:bg-white/5 border-transparent text-gray-600'
              }`}
            >
              <div className="text-[10px] font-bold">
                {idx + 1}.
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-medium truncate uppercase">{track.title}</p>
              </div>
              {idx === currentTrackIndex && isPlaying && (
                <div className="flex gap-0.5 items-end h-3">
                  <div className="w-1 bg-[#ff00ff] animate-[music-bar_0.8s_ease-in-out_infinite]" />
                  <div className="w-1 bg-[#ff00ff] animate-[music-bar_1.2s_ease-in-out_infinite]" />
                  <div className="w-1 bg-[#ff00ff] animate-[music-bar_0.6s_ease-in-out_infinite]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
