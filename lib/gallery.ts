import manifest from "./gallery-manifest.json";

/**
 * Photos live in /public/gallery/<id>.webp.
 * lib/gallery-manifest.json is written by the process-gallery.ps1 script and
 * lists the photos that exist (with their real size), so a photo only appears
 * on the site once its file has been processed.
 * Alt text and captions: edit freely to match what each photo really shows.
 */
type Size = { w: number; h: number };
const sizes = manifest as Record<string, Size | undefined>;

export type Photo = {
  id: string;
  kind: "image" | "video";
  /** The media file: the image itself, or the .mp4 for videos */
  src: string;
  /** Image shown on the tile (same as src for photos, a still frame for videos) */
  poster: string;
  alt: string;
  caption: string;
  w: number;
  h: number;
};

type Entry = Omit<Photo, "kind" | "src" | "poster" | "w" | "h"> & {
  kind?: "video";
};

const catalogue: Entry[] = [
  {
    id: "hq",
    alt: "Muhammad Jauwad Tajuddeen inside the Alfirdaus Technologies headquarters",
    caption: "Inside our headquarters",
  },
  {
    id: "office-in-action",
    alt: "Muhammad Jauwad Tajuddeen working in the Alfirdaus office",
    caption: "Building in the office",
  },
  {
    id: "research-meeting",
    alt: "A meeting with Qur'an teachers during research for the Hifz management system",
    caption: "Listening to Qur'an teachers, shaping the Hifz system",
  },
  {
    id: "pilot-with-teacher",
    alt: "Muhammad Jauwad Tajuddeen with a teacher during a pilot test of Alfirdaus systems",
    caption: "Piloting our systems with a teacher",
  },
  {
    id: "team-at-work",
    alt: "The Alfirdaus developers working together",
    caption: "Our developers at work",
  },
  {
    id: "presentation",
    alt: "Muhammad Jauwad Tajuddeen presenting to an audience",
    caption: "In a presentation",
  },
  {
    id: "presentation-2",
    alt: "Muhammad Jauwad Tajuddeen presenting, shown from another angle",
    caption: "Presenting, from another angle",
  },
  {
    id: "yalerima-dev",
    alt: "A developer from Yalerima Technologies Limited at work",
    caption: "Yalerima Technologies Limited, in action",
  },
  {
    id: "yalerima-founder",
    alt: "The founder of Yalerima Technologies Limited",
    caption: "The founder of Yalerima Technologies Limited",
  },
  {
    id: "yalerima-session",
    kind: "video",
    alt: "Yalerima Technologies Limited leading a session",
    caption: "Yalerima Technologies Limited in a session",
  },
];

export const photos: Photo[] = catalogue.flatMap((p) => {
  const size = sizes[p.id];
  return size
    ? [
        {
          ...p,
          kind: p.kind ?? "image",
          src: `/gallery/${p.id}.${p.kind === "video" ? "mp4" : "webp"}`,
          poster: `/gallery/${p.id}.webp`,
          w: size.w,
          h: size.h,
        } satisfies Photo,
      ]
    : [];
});
