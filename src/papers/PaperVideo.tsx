import type { ReactNode } from "react";
import clsx from "clsx";

export interface PaperVideoProps {
  /** Anchor ID for table-of-contents linking (default: "video"). */
  id?: string;
  /** Section heading (default: "Video Presentation"). */
  title?: string;
  /**
   * Video URL — accepts YouTube (`watch?v=`, `youtu.be/`, `/embed/`),
   * Vimeo, or direct `.mp4` / `.webm` video file URLs.
   */
  src: string;
  /** Optional poster thumbnail URL for direct HTML5 `<video>` files. */
  posterUrl?: string;
  /** Optional WebVTT captions track URL for HTML5 `<video>` accessibility. */
  captionsUrl?: string;
  /** Optional explanatory caption below the video player. */
  caption?: ReactNode;
  className?: string;
}

function toEmbedUrl(raw: string): { kind: "iframe" | "video"; url: string } {
  const ytWatch = raw.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/,
  );
  if (ytWatch) {
    return {
      kind: "iframe",
      url: `https://www.youtube-nocookie.com/embed/${ytWatch[1]}`,
    };
  }
  const vimeo = raw.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) {
    return {
      kind: "iframe",
      url: `https://player.vimeo.com/video/${vimeo[1]}`,
    };
  }
  return { kind: "video", url: raw };
}

/**
 * Responsive 16:9 paper video presentation component supporting YouTube
 * (privacy-enhanced embed), Vimeo, and direct HTML5 MP4/WebM files.
 */
export function PaperVideo({
  id = "video",
  title = "Video Presentation",
  src,
  posterUrl,
  captionsUrl,
  caption,
  className,
}: PaperVideoProps) {
  const resolved = toEmbedUrl(src);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={clsx(
        "pb:rounded-2xl pb:border pb:border-slate-200/90 pb:bg-white pb:p-4 pb:shadow-xs sm:pb:p-6",
        className,
      )}
    >
      <div className="pb:mb-3 pb:flex pb:flex-wrap pb:items-center pb:justify-between pb:gap-2">
        <h2
          id={`${id}-heading`}
          className="pb:m-0 pb:text-base pb:font-bold pb:tracking-tight pb:text-slate-900 sm:pb:text-lg"
        >
          {title}
        </h2>
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="pb:text-xs pb:font-semibold pb:text-teal-800 pb:no-underline hover:pb:underline"
        >
          Open video ↗
        </a>
      </div>

      <div className="pb:relative pb:aspect-video pb:w-full pb:overflow-hidden pb:rounded-xl pb:bg-slate-950">
        {resolved.kind === "iframe" ? (
          <iframe
            src={resolved.url}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="pb:h-full pb:w-full pb:border-0"
          />
        ) : (
          <video
            src={resolved.url}
            poster={posterUrl}
            controls
            playsInline
            className="pb:h-full pb:w-full pb:object-contain"
          >
            {captionsUrl && (
              <track
                kind="captions"
                src={captionsUrl}
                srcLang="en"
                label="English captions"
                default
              />
            )}
          </video>
        )}
      </div>

      {caption && (
        <p className="pb:m-0 pb:mt-3 pb:text-xs pb:leading-relaxed pb:text-slate-600 sm:pb:text-sm">
          {caption}
        </p>
      )}
    </section>
  );
}
