"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";

// Keep the reserved image frame and its fallback if a file disappears after
// server rendering or the browser cannot decode an optimized response.
export function EditorialImage({ source, alt, sizes, fallback }: {
  source: string;
  alt: string;
  sizes: string;
  fallback: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? fallback : <Image src={source} alt={alt} fill sizes={sizes} loading="lazy" onError={() => setFailed(true)} />;
}
