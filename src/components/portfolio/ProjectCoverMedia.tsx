import React, { useState } from 'react';
import { LAST_PORTFOLIO_COVER_IMPORT } from '../../assets/videos/portfolioLastProjectVideo';

interface ProjectCoverMediaProps {
  thumbnail: string;
  videoUrl?: string;
  videoSourceType?: 'cloudinary' | 'local-import';
  alt: string;
  className?: string;
}

export const ProjectCoverMedia: React.FC<ProjectCoverMediaProps> = ({
  thumbnail,
  videoUrl,
  videoSourceType,
  alt,
  className = '',
}) => {
  const [videoCoverReady, setVideoCoverReady] = useState(false);

  const shouldUseVideoFrame =
    videoSourceType === 'local-import' &&
    Boolean(videoUrl) &&
    !LAST_PORTFOLIO_COVER_IMPORT;

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      <img
        src={thumbnail}
        alt={alt}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        className={`w-full h-full object-cover ${className}`}
      />
      {shouldUseVideoFrame && (
        <video
          src={videoUrl}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onContextMenu={(e) => e.preventDefault()}
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            if (vid.duration && Number.isFinite(vid.duration) && vid.duration > 1.2) {
              vid.currentTime = 1;
            }
          }}
          onSeeked={() => setVideoCoverReady(true)}
          onLoadedData={(e) => {
            const vid = e.currentTarget;
            if (!vid.duration || !Number.isFinite(vid.duration) || vid.duration <= 1.2) {
              setVideoCoverReady(true);
            }
          }}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-300 ${
            videoCoverReady ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
};
