"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * next/image with a loading state: a blurred preview (from the static import)
 * under a soft moving sheen, removed once the photo has arrived.
 * Always fills its parent, which must be `relative` with a fixed shape.
 */
export default function Photo({ alt, ...props }: Omit<ImageProps, "fill" | "placeholder">) {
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
      {!loaded && <span aria-hidden="true" className="skeleton pointer-events-none absolute inset-0" />}
    </>
  );
}
