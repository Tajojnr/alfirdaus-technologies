import Image from "next/image";

/**
 * The Alfirdaus mark as the hero centrepiece.
 * The PNG is transparent, so it sits directly on the dark page with a
 * soft gold glow behind it. It rises in once, then floats gently.
 */
export default function HeroMark() {
  return (
    <div className="hero-mark-in relative mx-auto aspect-square w-[min(68vw,17rem)] sm:w-[19rem] lg:w-full lg:max-w-[28rem]">
      {/* Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-[18%] bg-[radial-gradient(closest-side,rgba(232,192,104,0.2),rgba(201,160,61,0.07)_55%,transparent_75%)]"
      />

      <div className="hero-mark-float relative h-full w-full">
        <Image
          src="/brand/alfirdaus-mark.png"
          alt="Alfirdaus Technologies logo mark"
          width={1254}
          height={1254}
          priority
          sizes="(min-width: 1024px) 448px, (min-width: 640px) 304px, 68vw"
          className="h-full w-full object-contain drop-shadow-[0_28px_60px_rgba(201,160,61,0.28)]"
        />
      </div>
    </div>
  );
}
