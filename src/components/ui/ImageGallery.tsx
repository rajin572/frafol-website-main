"use client";
import React, { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import GalleryCard from "../shared/GalleryCard";

const PhotoPreviewGroup = dynamic(() => import("./PhotoPreview").then((m) => m.PhotoPreviewGroup));

// The server cannot know the screen width and always renders one column.
const ONE_COLUMN = { 0: 1 };
const noSubscription = () => () => {};

interface ImageGalleryProps<T> {
  data: T[];
  columnsCountBreakPoints?: { [key: number]: number };
  showOnlyImage?: boolean;
  arrayOfImages?: boolean;
  photoView?: boolean;
}

const ImageGallery = <T,>({
  data,
  columnsCountBreakPoints,
  showOnlyImage = false,
  arrayOfImages = false,
  photoView = false,
}: ImageGalleryProps<T>) => {
  // First browser render = same single column as the server, then the real count. Otherwise React
  // throws away the server HTML of the gallery on desktop (hydration error).
  const hydrated = useSyncExternalStore(noSubscription, () => true, () => false);

  const gallery = (
    <ResponsiveMasonry columnsCountBreakPoints={hydrated ? columnsCountBreakPoints : ONE_COLUMN}>
      <Masonry gutter="10px">
        {data?.map((item, index) => (
          <GalleryCard
            showOnlyImage={showOnlyImage}
            key={index}
            index={index}
            gallery={item}
            arrayOfImages={arrayOfImages}
            photoView={photoView}
          />
        ))}
      </Masonry>
    </ResponsiveMasonry>
  );

  return photoView ? <PhotoPreviewGroup>{gallery}</PhotoPreviewGroup> : gallery;
};

export default ImageGallery;
