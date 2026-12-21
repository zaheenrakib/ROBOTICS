import { useState, useEffect } from 'react';
import { YOUTUBE_VIDEOS, extractYouTubeId } from '../data/presentation';
import type { YouTubeVideoSlot } from '../data/presentation';

const STORAGE_KEY = 'robotics-presentation-youtube-urls';

export default function VideoGallery() {
  const [videos, setVideos] = useState<YouTubeVideoSlot[]>(YOUTUBE_VIDEOS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [draftUrl, setDraftUrl] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const [error, setError] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Hydrate any locally pasted preview links on client
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const overrides = JSON.parse(saved) as Record<string, { url: string; title?: string }>;
      setVideos((prev) =>
        prev.map((video) => {
          // Always prioritize hardcoded URLs in data/presentation.ts when present
          if (video.url.trim()) return video;
          const match = overrides[video.id];
          if (!match) return video;
          return {
            ...video,
            url: match.url,
            title: match.title?.trim() || video.title,
          };
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, []);

  const activeVideo = videos[activeIndex];
  const activeId = extractYouTubeId(activeVideo.url);

  const handleSaveLink = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeId(draftUrl);
    if (!id) {
      setError('Please enter a valid YouTube link (watch?v=, youtu.be/, or /shorts/).');
      return;
    }

    const updatedUrl = draftUrl.trim();
    const updatedTitle = draftTitle.trim() || activeVideo.title;

    setVideos((prev) => {
      const next = prev.map((v, i) =>
        i === activeIndex ? { ...v, url: updatedUrl, title: updatedTitle } : v
      );
      try {
        const stored: Record<string, { url: string; title: string }> = {};
        next.forEach((item) => {
          if (item.url.trim()) {
            stored[item.id] = { url: item.url, title: item.title };
          }
        });
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    setDraftUrl('');
    setDraftTitle('');
    setError('');
    setIsAdding(false);
    setIsPlaying(false);
  };

  return (
    <div className="glass-strong rounded-2xl p-5 md:p-7 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            Featured Media
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
            Robotics Video Showcase
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsAdding((v) => !v);
            setError('');
          }}
          className="px-4 py-2 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg)] text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer self-start sm:self-auto"
        >
          {isAdding ? 'Cancel' : activeId ? 'Change Video Link' : '+ Paste YouTube Link'}
        </button>
      </div>

      {/* Inline URL paste form */}
      {isAdding && (
        <form
          onSubmit={handleSaveLink}
          className="mb-5 p-4 rounded-xl border border-[var(--glass-border)] bg-[rgba(5,8,19,0.85)] space-y-3"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder={`Optional title (default: ${activeVideo.title})`}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d152b] border border-[var(--glass-border)] text-sm text-white placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent-cyan)]"
            />
            <input
              type="text"
              value={draftUrl}
              onChange={(e) => setDraftUrl(e.target.value)}
              placeholder="Paste YouTube URL (e.g. https://youtu.be/...)"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d152b] border border-[var(--glass-border)] text-sm text-white placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent-cyan)]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[var(--muted)]">
              Saved in your browser right away. Send links in chat to hardcode them in <code className="text-[var(--accent-cyan)]">data/presentation.ts</code>.
            </span>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[var(--accent)] text-[#050813] text-xs font-bold hover:brightness-110 transition cursor-pointer"
            >
              Embed Video
            </button>
          </div>
          {error && <p className="text-xs text-[var(--accent-rose)]">{error}</p>}
        </form>
      )}

      {/* Main 16:9 Stage */}
      <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-[var(--glass-border)] bg-[#050813] mb-4">
        {activeId ? (
          isPlaying ? (
            <iframe
              key={activeId}
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${activeId}?autoplay=1&rel=0`}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full group">
              <img
                src={`https://i.ytimg.com/vi/${activeId}/hqdefault.jpg`}
                alt={activeVideo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/40 to-[#040711]/25 flex flex-col items-center justify-center p-6 text-center">
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="w-20 h-20 rounded-full bg-[var(--accent)] text-[#040711] flex items-center justify-center shadow-[0_0_40px_rgba(57,255,20,0.5)] hover:scale-105 transition-transform cursor-pointer mb-4"
                  aria-label={`Play ${activeVideo.title}`}
                >
                  <svg className="w-9 h-9 ml-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="px-4 py-2 rounded-lg bg-[rgba(5,8,19,0.85)] border border-[var(--accent)] text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#040711] transition-colors cursor-pointer"
                  >
                    Play Embedded
                  </button>
                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[var(--accent-cyan)] text-[#040711] text-xs font-bold hover:brightness-110 transition"
                  >
                    Watch on YouTube ↗
                  </a>
                </div>
                <p className="text-[11px] text-[#cfdbee] mt-3 max-w-md">
                  If YouTube asks to sign in inside the embed (common on VPNs or campus Wi-Fi), use{' '}
                  <span className="text-white font-semibold">Watch on YouTube ↗</span> in a signed-in tab.
                </p>
              </div>
            </div>
          )
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.12),transparent_65%)]">
            <div className="w-16 h-16 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-[var(--accent-cyan)]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-white mb-1">{activeVideo.title}</h4>
            <p className="text-sm text-[var(--muted)] max-w-md mb-4">
              {activeVideo.description} Send your YouTube URLs in chat or click{' '}
              <span className="text-[var(--accent)] font-medium">+ Paste YouTube Link</span> above to embed instantly.
            </p>
            <code className="text-[11px] px-3 py-1.5 rounded-md bg-black/40 border border-[var(--glass-border)] text-[var(--accent-cyan)]">
              data/presentation.ts → YOUTUBE_VIDEOS[{activeIndex}].url
            </code>
          </div>
        )}
      </div>

      {/* Active video info bar */}
      {activeId && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5 px-1">
          <div>
            <h4 className="text-base font-bold text-white">{activeVideo.title}</h4>
            <p className="text-xs text-[var(--muted)] mt-0.5">
              {activeVideo.channel ? `${activeVideo.channel} • ` : ''}
              {activeVideo.description}
            </p>
          </div>
          <a
            href={activeVideo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-xs font-medium text-[var(--accent-cyan)] hover:text-[var(--accent)] transition-colors"
          >
            Open on YouTube ↗
          </a>
        </div>
      )}

      {/* Slot selector tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {videos.map((video, idx) => {
          const isSelected = idx === activeIndex;
          const hasLink = Boolean(extractYouTubeId(video.url));
          return (
            <button
              key={video.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setIsPlaying(false);
                setError('');
              }}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-[var(--accent)] bg-[rgba(57,255,20,0.08)]'
                  : 'border-[var(--glass-border)] bg-[rgba(5,8,19,0.55)] hover:border-[var(--accent-cyan)]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                  {video.category}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    hasLink ? 'bg-[var(--accent)]' : 'bg-[var(--muted)]/40'
                  }`}
                  title={hasLink ? 'Video embedded' : 'Waiting for URL'}
                />
              </div>
              <div className="text-sm font-semibold text-white truncate">{video.title}</div>
              <div className="text-xs text-[var(--muted)] mt-0.5 truncate">
                {hasLink ? (video.channel || 'Ready to play') : 'Drop YouTube URL'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
