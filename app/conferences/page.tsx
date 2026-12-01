import type { Metadata } from "next";
import SectionPage from "@/components/SectionPage";

export const metadata: Metadata = {
  title: "AI Conference Deadlines — CVPR, ICML, ACL, NeurIPS and more",
  description:
    "Paper submission deadlines for AI, ML, computer vision, NLP, robotics and data-mining conferences.",
  alternates: { canonical: "/conferences" },
};

export default function Conferences() {
  return <SectionPage section="conferences" />;
}
