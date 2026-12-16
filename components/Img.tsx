import Image, { type ImageProps } from "next/image";

/**
 * next/image wrapper. Real photos (JPG/PNG/WebP) are resized and served as AVIF/WebP.
 * SVG placeholders are passed through unoptimised (they are already tiny).
 */
export default function Img(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  return <Image {...props} unoptimized={props.unoptimized ?? src.endsWith(".svg")} alt={props.alt} />;
}
