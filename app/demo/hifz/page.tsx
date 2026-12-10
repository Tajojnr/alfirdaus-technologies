import type { Metadata } from "next";
import HifzDemo from "@/components/demo/hifz/HifzDemo";

export const metadata: Metadata = {
  title: "Interactive Hifz Demo",
  description:
    "Explore an interactive demonstration of the Alfirdaus Hifz teacher and administrator dashboards using fictional demonstration data.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/demo/hifz",
  },
};

export default function HifzDemoPage() {
  return <HifzDemo />;
}