'use client';

import { useEffect, useRef, useState } from 'react';

function formatTime(seconds) {
  if (isNaN(seconds)) return '00:00';
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${m}:${s}`;
}

export default function MoviePlayer({ src, onPlay, poster }) {
  const videoRef = useRef(null);
  const playedOnce = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => {
      setIsPlaying(true);
      if (!playedOnce.current) {
        playedOnce.current = true;
        if (onPlay) onPlay();
      }
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
    };

    const handleDurationChange = () => {
      setDuration(video.duration);
    };

    const handleVolumeChange = () => {
      setVolume(video.volume);
      setIsMuted(video.muted);
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('durationchange', handleDurationChange);
    video.addEventListener('volumechange', handleVolumeChange);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('durationchange', handleDurationChange);
      video.removeEventListener('volumechange', handleVolumeChange);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [onPlay]);

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  const rewind10Seconds = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(videoRef.current.currentTime - 10, 0);
  };

  const forward10Seconds = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.min(
      videoRef.current.currentTime + 10,
      videoRef.current.duration || Infinity
    );
  };

  const enterFullscreen = () => {
    if (!videoRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      videoRef.current.requestFullscreen();
    }
  };

  const handleProgressChange = (e) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Number(e.target.value);
  };

  const handleVolumeChangeInput = (e) => {
    if (!videoRef.current) return;
    const vol = Number(e.target.value);
    videoRef.current.volume = vol;
    videoRef.current.muted = vol === 0;
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
  };

  return (
    <div className="mt-6 max-w-3xl mx-auto px-4">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="rounded-xl w-full shadow-lg bg-black"
        controls={false}
      />

      {/* Controls */}
      <div className="flex flex-col space-y-2 mt-3 bg-neutral-800 rounded-md p-3">
        {/* Progress bar */}
        <input
          type="range"
          min={0}
          max={duration}
          step="0.1"
          value={currentTime}
          onChange={handleProgressChange}
          className="w-full accent-blue-600"
          aria-label="Seek video"
        />
        <div className="flex justify-between text-xs text-gray-300 font-mono">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        {/* Buttons row */}
        <div className="flex items-center justify-between space-x-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={rewind10Seconds}
              aria-label="Rewind 10 seconds"
              className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded"
              type="button"
            >
              ⏪ 10s
            </button>
            <button
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-1 rounded"
              type="button"
            >
              {isPlaying ? '⏸ Pause' : '▶ Play'}
            </button>
            <button
              onClick={forward10Seconds}
              aria-label="Forward 10 seconds"
              className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded"
              type="button"
            >
              10s ⏩
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded"
              type="button"
            >
              {isMuted ? '🔈' : '🔊'}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step="0.01"
              value={volume}
              onChange={handleVolumeChangeInput}
              className="w-24 accent-blue-600"
              aria-label="Volume control"
            />
            <button
              onClick={enterFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded"
              type="button"
            >
              ⛶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}