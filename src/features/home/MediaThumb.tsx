import Image from "next/image";
import type { Media } from "@/content/types";
import { cn } from "@/utils/cn";

/** Static preview of an image or the first frame of a video. */
export default function MediaThumb({
  media,
  sizes,
  className,
  priority,
}: {
  media: Media;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  if (media.type === "video") {
    return (
      <video
        src={`${media.src}#t=0.8`}
        muted
        playsInline
        preload="metadata"
        aria-label={media.alt}
        className={cn("h-full w-full object-cover object-top", className)}
      />
    );
  }
  return (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover object-top", className)}
    />
  );
}
