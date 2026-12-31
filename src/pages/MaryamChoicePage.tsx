import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link2, Upload, Video, Volume2 } from 'lucide-react';
import { PageShell } from '../components/PageShell';
import type { MaryamChoice } from '../data/maryam';
import {
  getVideoEntry,
  getYouTubeEmbedUrl,
  saveVideoBlob,
  saveVideoUrl,
  type StoredVideo,
} from '../utils/videoStore';

interface MaryamChoicePageProps {
  choice: MaryamChoice;
  onBack: () => void;
}

const AUTOPLAY_DELAY_SECONDS = 3;

export function MaryamChoicePage({ choice, onBack }: MaryamChoicePageProps) {
  const storageKey = `circle-${choice.id}`;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const shouldAutoplayRef = useRef(true);

  const [video, setVideo] = useState<StoredVideo | null>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(AUTOPLAY_DELAY_SECONDS);
  const [needsUnmute, setNeedsUnmute] = useState(false);

  // Start the 3-second countdown immediately when entering the page
  useEffect(() => {
    shouldAutoplayRef.current = true;
    setSecondsLeft(AUTOPLAY_DELAY_SECONDS);
    setNeedsUnmute(false);

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [storageKey]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getVideoEntry(storageKey)
      .then((stored) => {
        if (!active) return;
        setVideo(stored);
      })
      .catch(() => {
        if (!active) return;
        setError('Could not load saved video.');
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [storageKey]);

  useEffect(() => {
    if (video?.type === 'file') {
      const nextUrl = URL.createObjectURL(video.blob);
      setObjectUrl(nextUrl);
      return () => {
        URL.revokeObjectURL(nextUrl);
      };
    }
    setObjectUrl(null);
    return undefined;
  }, [video]);

  const youtubeEmbedUrl =
    video?.type === 'url' ? getYouTubeEmbedUrl(video.url) : null;

  const isDelayActive = secondsLeft > 0;
  const mediaSrc =
    video?.type === 'url' && !youtubeEmbedUrl ? video.url : objectUrl;

  // Trigger autoplay once the 3-second countdown finishes for HTML5 video
  useEffect(() => {
    if (
      isDelayActive ||
      loading ||
      !video ||
      youtubeEmbedUrl ||
      !mediaSrc ||
      !shouldAutoplayRef.current
    ) {
      return;
    }

    const el = videoRef.current;
    if (!el) return;

    shouldAutoplayRef.current = false;
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback to muted autoplay if the browser requires a fresh gesture for audio
        el.muted = true;
        setNeedsUnmute(true);
        el.play().catch(() => {
          // Leave native controls visible so the user can press play manually
        });
      });
    }
  }, [isDelayActive, loading, video, youtubeEmbedUrl, mediaSrc]);

  const handleUnmute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    setNeedsUnmute(false);
    el.play().catch(() => {
      // Ignore if playback cannot resume
    });
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setError('Please choose a valid video file.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const saved = await saveVideoBlob(storageKey, file);
      shouldAutoplayRef.current = false;
      setSecondsLeft(0);
      setNeedsUnmute(false);
      setVideo(saved);
      setUrlInput('');
    } catch {
      setError('Could not save this video in your browser storage.');
    } finally {
      setSaving(false);
    }
  };

  const handleUrlSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!urlInput.trim()) return;

    setSaving(true);
    setError(null);
    try {
      const saved = await saveVideoUrl(storageKey, urlInput);
      shouldAutoplayRef.current = false;
      setSecondsLeft(0);
      setNeedsUnmute(false);
      setVideo(saved);
      setUrlInput('');
    } catch {
      setError('Please enter a valid http:// or https:// video or YouTube link.');
    } finally {
      setSaving(false);
    }
  };

  const youtubeSrcWithAutoplay =
    youtubeEmbedUrl && !isDelayActive
      ? `${youtubeEmbedUrl}?autoplay=1&controls=0&modestbranding=1&rel=0&playsinline=1`
      : null;

  return (
    <PageShell onBack={onBack}>
      <div className="flex-1 w-full flex flex-col items-center">
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Choose video file"
        />

        <div className="flex-1 w-full max-w-5xl flex flex-col items-center justify-center py-6 gap-5">
          {loading ? (
            <div className="w-full py-20 flex items-center justify-center text-sm text-[#9CA3AF]">
              Loading...
            </div>
          ) : video ? (
            <div className="relative w-full flex items-center justify-center">
              {youtubeEmbedUrl ? (
                isDelayActive ? (
                  <div className="w-full py-20 flex items-center justify-center">
                    <span
                      key={secondsLeft}
                      className={`anim-count-tick font-mono-index text-6xl sm:text-7xl font-medium ${choice.textClass}`}
                      aria-live="polite"
                    >
                      {secondsLeft}
                    </span>
                  </div>
                ) : (
                  <div className="anim-video-in w-full max-w-3xl aspect-video">
                    <iframe
                      src={youtubeSrcWithAutoplay ?? youtubeEmbedUrl}
                      title={`Video ${choice.id}`}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                )
              ) : mediaSrc ? (
                <>
                  <video
                    ref={videoRef}
                    key={mediaSrc}
                    src={mediaSrc}
                    playsInline
                    preload="auto"
                    className={`max-w-full max-h-[75vh] w-auto h-auto bg-[#000000] transition-opacity duration-700 ease-out ${
                      isDelayActive ? 'opacity-0' : 'opacity-100 anim-video-in'
                    }`}
                  />
                  {isDelayActive && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#000000]">
                      <span
                        key={secondsLeft}
                        className={`anim-count-tick font-mono-index text-6xl sm:text-7xl font-medium ${choice.textClass}`}
                        aria-live="polite"
                      >
                        {secondsLeft}
                      </span>
                    </div>
                  )}
                  {!isDelayActive && needsUnmute && (
                    <button
                      type="button"
                      onClick={handleUnmute}
                      className="anim-fade-up absolute top-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#000000]/80 hover:bg-[#000000] border border-[#374151] text-xs font-medium text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      <span>Unmute</span>
                    </button>
                  )}
                </>
              ) : null}
            </div>
          ) : (
            <div
              className={`anim-pop-in w-full max-w-xl rounded-lg border border-dashed ${choice.ringClass} bg-[#0B0B0D] p-8 flex flex-col items-center gap-6`}
            >
              <Video
                className={`w-10 h-10 stroke-[1.5] ${choice.textClass}`}
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#111827] hover:bg-[#1F2937] border border-[#374151] text-sm font-medium text-[#FFFFFF] transition-colors cursor-pointer disabled:opacity-50"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>{saving ? 'Saving...' : 'Upload video file'}</span>
              </button>

              <div className="w-full flex items-center gap-3 text-xs text-[#6B7280]">
                <span className="h-px flex-1 bg-[#262626]" />
                <span>or paste link</span>
                <span className="h-px flex-1 bg-[#262626]" />
              </div>

              <form onSubmit={handleUrlSubmit} className="w-full flex flex-col sm:flex-row gap-2.5">
                <label className="relative flex-1 block">
                  <span className="sr-only">Video or YouTube link</span>
                  <Link2
                    className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://youtube.com/... or .mp4 link"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#000000] border border-[#262626] rounded-md text-sm text-[#F5F5F5] placeholder:text-[#6B7280] focus:outline-none focus:border-[#60A5FA]"
                  />
                </label>

                <button
                  type="submit"
                  disabled={saving || !urlInput.trim()}
                  className="px-5 py-2.5 rounded-md bg-[#006BFF] hover:bg-[#1D4ED8] text-sm font-medium text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save link
                </button>
              </form>
            </div>
          )}

          {error && (
            <p role="alert" className="text-sm text-[#F87171] text-center">
              {error}
            </p>
          )}
        </div>
      </div>
    </PageShell>
  );
}
