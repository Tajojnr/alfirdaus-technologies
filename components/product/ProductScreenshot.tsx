import Image from "next/image";

type ProductScreenshotProps = {
  src: string;
  alt: string;
  label?: string;
  priority?: boolean;
  className?: string;
};

export default function ProductScreenshot({
  src,
  alt,
  label,
  priority = false,
  className = "",
}: ProductScreenshotProps) {
  return (
    <figure
      className={`relative overflow-hidden border border-white/[0.09] bg-[#080d0a] shadow-[0_30px_100px_rgba(0,0,0,0.35)] ${className}`}
    >
      <div className="flex h-11 items-center justify-between border-b border-white/[0.06] bg-white/[0.018] px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-white/15" />
          <span className="size-1.5 rounded-full bg-white/10" />
          <span className="size-1.5 rounded-full bg-white/[0.07]" />
        </div>

        {label ? (
          <span className="text-[0.55rem] font-medium uppercase tracking-[0.15em] text-white/55">
            {label}
          </span>
        ) : null}

        <span className="w-8" aria-hidden="true" />
      </div>

      <div className="relative aspect-[16/9] overflow-hidden bg-[#060a08]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover object-top"
        />
      </div>
    </figure>
  );
}