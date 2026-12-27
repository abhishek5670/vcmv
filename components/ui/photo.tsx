"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * next/image with a loading state: a blurred preview (from the static import)
 * under a soft moving sheen, removed once the photo has arrived.
 * `sheen={false}` keeps only the blurred preview, for a photo seen before the page is interactive.
 * Always fills its parent, which must be `relative` with a fixed shape.
 */
export default function Photo({
  alt,
  sheen = true,
  ...props
}: Omit<ImageProps, "fill" | "placeholder"> & { sheen?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Image
        quality={90}
        {...props}
        alt={alt}
        fill
        placeholder={typeof props.src === "object" ? "blur" : "empty"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
      {sheen && !loaded && <span aria-hidden="true" className="skeleton pointer-events-none absolute inset-0" />}
    </>
  );
}
