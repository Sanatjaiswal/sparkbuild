"use client";

import React, { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";

interface ResilientImageProps extends Omit<ImageProps, "src" | "onError"> {
  src: string;
  fallbackSrc?: string;
}

/**
 * Wraps next/image with eager loading and bounded retry-on-error so transient
 * network or CDN hiccups never leave a broken image icon in card grids.
 */
export default function ResilientImage({
  src,
  alt,
  fallbackSrc = "/images/mp-hospital-building.jpg",
  loading = "eager",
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
      onError={handleError}
    />
  );
}
