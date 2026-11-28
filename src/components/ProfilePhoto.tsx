"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";

interface ProfilePhotoProps {
  size?: "lg" | "md";
  priority?: boolean;
}

/**
 * Real profile photo with a graceful "JA" initials fallback.
 * If /images/jakaria-akber-profile.jpg is missing or fails to load,
 * the initials avatar is shown instead — never a fake portrait.
 */
export default function ProfilePhoto({ size = "lg", priority = false }: ProfilePhotoProps) {
  const [failed, setFailed] = useState(false);
  const sizeClass =
    size === "lg"
      ? "h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80"
      : "h-40 w-40 sm:h-48 sm:w-48";

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`Profile photo of ${site.name} (photo unavailable)`}
        className={`${sizeClass} flex items-center justify-center rounded-full bg-teal-600 text-6xl font-bold text-white ring-4 ring-teal-500/30`}
      >
        {site.initials}
      </div>
    );
  }

  return (
    <Image
      src={site.profilePhoto}
      alt={`Portrait of ${site.name}, ${site.shortTitle}`}
      width={1024}
      height={1024}
      priority={priority}
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-full border-4 border-white object-cover shadow-2xl ring-4 ring-teal-500/30 dark:border-slate-800`}
    />
  );
}
