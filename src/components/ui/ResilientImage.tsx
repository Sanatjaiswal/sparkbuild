"use client";

import React, { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";

interface ResilientImageProps extends Omit<ImageProps, "src" | "onError"> {
  src: string;
  fallbackSrc?: string;
}

/**
 * Wraps next/image with lazy loading, async decoding, and bounded retry-on-error
 * so initial page loads stay fast without leaving broken image icons in card grids.
 */
export default function ResilientImage({
  src,
  alt,
  fallbackSrc = "/images/mp-hospital-building.jpg",
  loading = "lazy",
  decoding = "async",
  ...props
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [retries, setRetries] = useState(0);

  useEffect(() => {
    setCurrentSrc(src);
    setRetries(0);
  }, [src]);

  const handleError = () => {
    if (retries < 2) {
      const nextRetry = retries + 1;
      const sep = src.includes("?") ? "&" : "?";
      setRetries(nextRetry);
      setCurrentSrc(`${src}${sep}retry=${nextRetry}`);
    } else if (currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={handleError}
    />
  );
}
