import type { Metadata } from "next";

import { PcBuilder } from "@/components/PcBuilder";

export const metadata: Metadata = {
  title: "AI PC Builder - Compatible Parts in Minutes",
  description:
    "Answer a few quick questions and get a compatible PC parts list tailored to your budget, resolution, and use case.",
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return <PcBuilder />;
}
