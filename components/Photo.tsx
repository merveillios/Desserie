import { existsSync } from "node:fs";
import { join } from "node:path";

/** URL of public/photos/<name>.jpg, or null when the file is missing (photos are kept out of git, see README). */
export function photoSrc(name: string): string | null {
  const url = `/photos/${name}.jpg`;
  return existsSync(join(process.cwd(), "public", url)) ? url : null;
}

export function Photo({
  name,
  color,
  alt = "",
  className = "",
  eager = false,
}: {
  name: string;
  color: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  const src = photoSrc(name);
  return (
    <div className={`overflow-clip ${className}`} style={{ backgroundColor: color }}>
      {src && (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          className="scroll-zoom h-full w-full object-cover"
        />
      )}
    </div>
  );
}
