"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { getMediaUrl } from "@/utils/mediaUrl";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

const PhotoPreview = dynamic(() => import("../ui/PhotoPreview"));

interface GalleryCardProps {
  gallery: any;
  showOnlyImage?: boolean;
  arrayOfImages?: boolean;
  photoView?: boolean;
  previewGroup?: boolean;
  // Position in the gallery. Only used to vary the height of the grey placeholder.
  index?: number;
}

// Height of the grey placeholder while a photo is still loading. The real height is only known once
// the photo has arrived, so the ratios are cycled by position: the grid then looks like a masonry
// from the start, instead of a blank area where photos pop in one by one.
const PLACEHOLDER_RATIOS = ["4 / 5", "1 / 1", "4 / 3", "3 / 4", "5 / 4", "2 / 3"];

const GalleryCard = ({
  gallery,
  showOnlyImage = false,
  arrayOfImages = false,
  photoView = false,
  index = 0,
}: GalleryCardProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Waits for the photo inside the box (next/image or the Ant Design preview image). A photo that is
  // already complete (cached, or loaded before the page was hydrated) is detected at once.
  useEffect(() => {
    const img = boxRef.current?.querySelector("img");
    if (!img) {
      setLoaded(true);
      return;
    }
    if (img.complete && img.naturalWidth > 0) {
      setLoaded(true);
      return;
    }
    const done = () => setLoaded(true); // also on error: a broken photo must not pulse forever
    img.addEventListener("load", done);
    img.addEventListener("error", done);
    return () => {
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
    };
  }, []);

  const photo = arrayOfImages ? getMediaUrl(gallery) : getMediaUrl(gallery?.image);

  const content = (
    <div
      ref={boxRef}
      className={cn(
        "relative group w-full",
        // While loading: a pulsing grey box of a fixed ratio, the (invisible) photo fills it.
        !loaded && "animate-pulse motion-reduce:animate-none rounded-lg bg-gray-200 [&_img]:absolute [&_img]:inset-0 [&_img]:size-full"
      )}
      style={!loaded ? { aspectRatio: PLACEHOLDER_RATIOS[index % PLACEHOLDER_RATIOS.length] } : undefined}
    >
      {photoView ? (
        <PhotoPreview
          // Grid: a resized copy (1080px). Full-screen preview, or when the optimiser fails: the original.
          src={photo ? getImageProps({ src: photo, alt: "", width: 540, height: 540 }).props.src : photo}
          fallback={photo}
          preview={{ src: photo }}
          loading="lazy"
          alt={gallery?.name ? gallery?.name : gallery || "gallery Image"}
          className="w-full h-full object-cover rounded-lg"
        />
      ) : (
        <Image
          width={2000}
          height={2000}
          sizes="(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw"
          src={photo}
          alt={gallery?.name ? gallery?.name : gallery?.name || "gallery Image"}
          className="w-full h-full object-cover rounded-lg"
        />
      )}

      {!showOnlyImage && (
        <div className="opacity-0 group-hover:opacity-100 group-focus:opacity-100 absolute inset-0 bg-gradient-to-b from-[#0000001A] via-[#0000005A] to-[#000000AA] flex flex-col justify-end p-5 rounded-lg transition-all duration-300">
          <p className="text-primary-color text-base sm:text-lg lg:text-xl font-semibold mb-3 cursor-pointer">
            {gallery?.name}
          </p>
        </div>
      )}
    </div>
  );
  return (
    // w-full: the masonry puts each card in a flex row, where the width would otherwise come from the
    // photo inside (0 while only the grey placeholder is there).
    <div className="w-full">
      {!showOnlyImage ? (
        <Link href={`/professionals/${gallery?.userId}`}>{content}</Link>
      ) : (
        content
      )}
    </div>
  );
};

export default GalleryCard;
