'use client';

import React, { useRef, useState } from 'react';
import { Play, Pause, Video, Sun, CheckCircle2 } from 'lucide-react';

interface ProductVideoPlayerProps {
  videoUrl: string;
}

export const ProductVideoPlayer: React.FC<ProductVideoPlayerProps> = ({ videoUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-warm p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-full bg-forest-light text-forest">
            <Video className="w-4 h-4 text-forest" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-charcoal">Verified Daylight Video (10-30s)</h4>
            <p className="text-xs text-charcoal-muted">Raw, unedited inspection clip shot in natural light</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-[#FAF7F2] text-forest border border-warm px-2.5 py-1 rounded-full">
          <Sun className="w-3.5 h-3.5 text-amber-500" />
          <span>Natural Light</span>
        </span>
      </div>

      {/* Video Container */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-black group">
        <video
          ref={videoRef}
          src={videoUrl}
          playsInline
          loop
          onEnded={() => setIsPlaying(false)}
          className="w-full h-full object-cover cursor-pointer"
          onClick={togglePlay}
        />

        {/* Play/Pause overlay button */}
        <button
          onClick={togglePlay}
          className={`absolute inset-0 m-auto w-14 h-14 rounded-full bg-forest/80 hover:bg-forest text-white flex items-center justify-center backdrop-blur-sm transition-all shadow-lg ${
            isPlaying ? 'opacity-0 group-hover:opacity-80' : 'opacity-100 scale-100'
          }`}
          aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-1" />}
        </button>

        <div className="absolute bottom-2 left-2 bg-black/65 backdrop-blur-md text-[10px] text-white px-2.5 py-0.5 rounded-full flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>Verified Unaltered Source</span>
        </div>
      </div>
    </div>
  );
};

