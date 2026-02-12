import { useState, useEffect, useRef } from 'react';
import { SongManifest, songs as manifestSongs } from '@/utils/songManifest';
import { cn } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SkipBack, SkipForward, Play, Pause, Music } from "lucide-react";

export default function IPOD({ className }: { className?: string }) {
  const [songs] = useState<SongManifest[]>(manifestSongs);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => {
      setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [songs.length]);

  useEffect(() => {
    if (songs.length > 0 && audioRef.current) {
      audioRef.current.src = songs[currentSongIndex].audioSrc;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [currentSongIndex, songs, isPlaying]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
  };

  const handleSeek = (value: number[]) => {
    const newTime = value[0];
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const currentSong = songs[currentSongIndex];

  return (
    <div className={cn("bg-background/80 backdrop-blur-sm flex flex-col", className)}>
      {/* Header */}
      <div className="p-6 border-b border-primary/10 bg-primary/5 flex-shrink-0">
        <h2 className="text-xl text-primary flex items-center gap-2 font-bold">
          <Music className="w-5 h-5" />
          IPOD.WAV
        </h2>
        <p className="text-muted-foreground text-sm mt-1">Neural audio subsystem — streaming from local cache</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] flex-1 h-full overflow-hidden">
        {/* Current Song Display */}
        <div className="p-8 flex flex-col items-center justify-center border-r border-primary/10 h-full overflow-y-auto">
          <div className="w-64 h-64 mb-6 border-2 border-primary/20 overflow-hidden bg-muted/20 flex items-center justify-center relative group flex-shrink-0 shadow-2xl shadow-primary/10">
            {currentSong ? (
              <>
                <img
                  src={currentSong.imageSrc}
                  alt={currentSong.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={() => {}}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </>
            ) : (
              <Music className="w-16 h-16 text-muted-foreground/50" />
            )}
          </div>
          
          <h3 className="text-primary text-xl font-bold truncate max-w-full px-4 mb-6 text-center">
            {currentSong?.name || 'No Song Selected'}
          </h3>

          {/* Progress Bar */}
          <div className="w-full max-w-sm space-y-2 mb-6">
            <Slider
              value={[currentTime]}
              max={duration || 100}
              step={1}
              onValueChange={handleSeek}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground font-mono">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-4">
            <Button
              onClick={prevSong}
              variant="outline"
              size="icon"
              className="w-10 h-10 border-primary/30 hover:bg-primary/10"
            >
              <SkipBack className="w-4 h-4" />
            </Button>
            <Button
              onClick={togglePlay}
              size="icon"
              className="w-14 h-14 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 scale-100 hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </Button>
            <Button
              onClick={nextSong}
              variant="outline"
              size="icon"
              className="w-10 h-10 border-primary/30 hover:bg-primary/10"
            >
              <SkipForward className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Playlist */}
        <div className="flex flex-col min-h-0 h-full border-l border-primary/10 bg-black/20">
          <div className="p-4 border-b border-primary/10 flex-shrink-0 bg-primary/5">
            <h3 className="text-xs font-semibold text-muted-foreground font-mono tracking-wider uppercase flex items-center gap-2">
                <Music className="w-3 h-3" /> Playlist_Queue
            </h3>
          </div>
          <ScrollArea className="flex-1 h-full">
            <div className="p-2 space-y-1">
              {songs.map((song, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSongIndex(index)}
                  className={cn(
                    "w-full text-left px-3 py-3 transition-all text-sm flex items-center gap-3 group rounded-md border border-transparent",
                    index === currentSongIndex
                      ? 'bg-primary/10 text-primary font-medium border-primary/20 shadow-sm'
                      : 'text-muted-foreground hover:bg-white/5 hover:text-foreground hover:border-white/10'
                  )}
                >
                  <div className="w-10 h-10 rounded overflow-hidden flex-shrink-0 bg-muted border border-white/10 relative">
                      <img src={song.imageSrc} className="w-full h-full object-cover" alt="" />
                      {index === currentSongIndex && isPlaying && (
                         <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                             <div className="w-1.5 h-1.5 bg-primary rounded-full animate-ping" />
                         </div>
                      )}
                  </div>
                  <div className="flex-1 min-w-0">
                     <div className="truncate font-medium">{song.name}</div>
                     <div className="truncate text-xs text-muted-foreground/70">Unknown Artist</div>
                  </div>
                  {index === currentSongIndex && (
                     <div className="w-1 h-8 bg-primary/50 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      <audio ref={audioRef} preload="metadata" />
    </div>
  );
}
