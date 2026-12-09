import manifest from "@/lib/img-manifest.json";

type Entry = { w: number; h: number; widths: number[]; alt: string };
const M = manifest as Record<string, Entry>;

type Props = {
  name: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  alt?: string;
};

/**
 * Responsive <img> over pre-generated WebP variants (images.unoptimized is on,
 * so next/image would not emit a srcset). Lazy by default.
 */
export default function Img({ name, sizes, className, priority, alt }: Props) {
  const e = M[name];
  if (!e) throw new Error(`Unknown image: ${name}`);
  const srcSet = e.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
  const fallback = e.widths.find((w) => w >= 960) ?? e.widths[e.widths.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/img/${name}-${fallback}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={e.w}
      height={e.h}
      alt={alt ?? e.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      draggable={false}
    />
  );
}
