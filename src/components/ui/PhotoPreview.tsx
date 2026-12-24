"use client";
// Ant Design photo with full-screen preview. In its own file so the pages whose gallery has no
// preview (e.g. the home page) do not load its code: always import it with next/dynamic.
import { Image } from "antd";
import type { ImageProps } from "antd";

export const PhotoPreviewGroup = Image.PreviewGroup;

const PhotoPreview = (props: ImageProps) => <Image {...props} alt={props.alt} />;

export default PhotoPreview;
