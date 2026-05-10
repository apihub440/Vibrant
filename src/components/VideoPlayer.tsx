import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize,
  Settings,
  X,
  Loader2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface VideoPlayerProps {
  url: string;
  title: string;
  onClose: () => void;
}

export function VideoPlayer({ url, title, onClose }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        capLevelToPlayerSize: true,
        autoStartLoad: true,
      });
      hls.loadSource(url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsBuffering(false);
        video.play().catch(() => setIsPlaying(false));
      });
      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls?.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls?.recoverMediaError();
              break;
            default:
              hls?.destroy();
              break;
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // For Safari
      video.src = url;
      video.addEventListener('loadedmetadata', () => {
        setIsBuffering(false);
        video.play().catch(() => setIsPlaying(false));
      });
    }

    return () => {
      if (hls) hls.destroy();
    };
  }, [url]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(isNaN(currentProgress) ? 0 : currentProgress);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const videoDuration = videoRef.current.duration;
      setDuration(isNaN(videoDuration) ? 0 : videoDuration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (isNaN(val)) return;

    if (videoRef.current && videoRef.current.duration) {
      const time = (val / 100) * videoRef.current.duration;
      videoRef.current.currentTime = time;
      setProgress(val);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (isNaN(val)) return;

    if (videoRef.current) {
      videoRef.current.volume = val;
      setVolume(val);
      setIsMuted(val === 0);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  const changePlaybackSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextSpeed = speeds[(currentIndex + 1) % speeds.length];
    if (videoRef.current) {
      videoRef.current.playbackRate = nextSpeed;
      setPlaybackSpeed(nextSpeed);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
      onMouseMove={handleMouseMove}
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-cosmic-accent/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div 
        ref={containerRef}
        className={cn(
          "relative w-full h-full flex items-center justify-center bg-black group transition-all duration-700"
        )}
      >
        <div className={cn(
          "relative w-full h-full flex items-center justify-center overflow-hidden bg-black",
          !isFullscreen && "shadow-[0_0_100px_rgba(0,0,0,1)]"
        )}>
          <video
            ref={videoRef}
            className="w-full h-full max-h-screen object-contain cursor-pointer"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onWaiting={() => setIsBuffering(true)}
            onPlaying={() => { setIsBuffering(false); setIsPlaying(true); }}
            onPause={() => setIsPlaying(false)}
            onClick={togglePlay}
            onDoubleClick={toggleFullscreen}
            playsInline
          />

          {/* Buffering Indicator */}
          <AnimatePresence>
            {isBuffering && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center z-10"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-cosmic-accent/20 blur-2xl rounded-full animate-pulse" />
                  <Loader2 className="w-16 h-16 text-cosmic-accent animate-spin relative" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Center Play/Pause Overlay on state change */}
          <AnimatePresence mode="wait">
            {!showControls && isPlaying ? null : (
              <motion.div 
                key={isPlaying ? 'play' : 'pause'}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
              >
                <div className="w-20 h-20 rounded-full bg-black/40 backdrop-blur-xl flex items-center justify-center border border-white/10">
                  {isPlaying ? <Play className="w-8 h-8 fill-white" /> : <Pause className="w-8 h-8 fill-white" />}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Bar Controls */}
          <div className={cn(
            "absolute top-0 inset-x-0 z-50 p-6 flex items-center justify-between bg-linear-to-b from-black/80 via-black/40 to-transparent transition-all duration-500",
            !showControls && "opacity-0 -translate-y-4 pointer-events-none"
          )}>
            <div className="flex items-center gap-4">
              <button 
                onClick={onClose}
                className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl text-white transition-all border border-white/10 hover:scale-110 active:scale-95"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="h-10 w-[1px] bg-white/10 mx-2" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-cosmic-accent mb-0.5">Now Playing</span>
                <h3 className="font-bold text-white text-base truncate max-w-[200px] sm:max-w-md">{title}</h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={toggleFullscreen}
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-xl border border-white/10 transition-all"
              >
                <Maximize className="w-4 h-4 text-cosmic-accent" />
                <span className="text-xs font-bold text-white/70">Full Screen</span>
              </button>
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                <Clock className="w-4 h-4 text-cosmic-accent" />
                <span className="text-xs font-mono text-white/70">{formatTime(videoRef.current?.currentTime || 0)}</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar Controls */}
          <div className={cn(
            "absolute inset-x-0 bottom-0 z-50 px-6 pb-8 pt-20 bg-linear-to-t from-black via-black/80 to-transparent transition-all duration-500",
            !showControls && "opacity-0 translate-y-4 pointer-events-none"
          )}>
            {/* Immersive Progress Bar */}
            <div className="relative group/progress mb-8 px-2">
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden transition-all group-hover/progress:h-2">
                <div 
                  className="h-full gradient-bg relative shadow-[0_0_20px_rgba(0,210,255,0.6)]" 
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-xl scale-0 group-hover/progress:scale-100 transition-transform" />
                </div>
              </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={isNaN(progress) ? 0 : progress}
                  onChange={handleSeek}
                  className="absolute inset-x-0 -top-2 h-6 w-full opacity-0 cursor-pointer z-10"
                />
            </div>

            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center gap-8">
                <button 
                  onClick={togglePlay} 
                  className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all shadow-lg overflow-hidden group/btn"
                >
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  {isPlaying ? <Pause className="w-6 h-6 fill-current relative" /> : <Play className="w-6 h-6 fill-current relative translate-x-0.5" />}
                </button>
                
                <div className="flex items-center gap-6">
                  <button onClick={() => skip(-10)} className="text-white/60 hover:text-white transition-all hover:scale-110">
                    <RotateCcw className="w-6 h-6" />
                  </button>
                  <button onClick={() => skip(10)} className="text-white/60 hover:text-white transition-all hover:scale-110">
                    <RotateCw className="w-6 h-6" />
                  </button>
                </div>

                <div className="h-6 w-[1px] bg-white/10 hidden sm:block" />

                <div className="hidden sm:flex items-center gap-4 group/volume">
                  <button onClick={toggleMute} className="text-white/60 hover:text-white transition-all">
                    {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                  </button>
                  <div className="w-24 h-1 relative">
                    <div className="absolute inset-x-0 h-1 bg-white/10 rounded-full" />
                    <div className="absolute inset-y-0 left-0 bg-white rounded-full" style={{ width: `${volume * 100}%` }} />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={isNaN(volume) ? 1 : volume}
                      onChange={handleVolumeChange}
                      className="absolute inset-x-0 h-6 -top-2.5 w-full opacity-0 cursor-pointer z-10"
                    />
                  </div>
                </div>

                <div className="hidden md:block text-xs font-mono text-white/50 tracking-wider">
                  <span className="text-white text-sm font-bold">{formatTime(videoRef.current?.currentTime || 0)}</span>
                  <span className="mx-2">/</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
                  {[1, 1.25, 1.5, 2].map((speed) => (
                    <button
                      key={speed}
                      onClick={() => {
                        if (videoRef.current) {
                          videoRef.current.playbackRate = speed;
                          setPlaybackSpeed(speed);
                        }
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-[10px] font-black transition-all",
                        playbackSpeed === speed 
                          ? "gradient-bg text-white shadow-lg" 
                          : "text-white/40 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>

                <div className="h-6 w-[1px] bg-white/10" />

                <button onClick={toggleFullscreen} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white/60 hover:text-white transition-all border border-white/5">
                  {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
