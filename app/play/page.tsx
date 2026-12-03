import type { Metadata } from "next";
import PlayHub from "@/components/PlayHub";
import { playListings } from "@/lib/quizzes";
import "./play.css";

export const metadata: Metadata = { title: "படித்து விளையாடு · Learn & Play", description: "பாடப் பயிற்சி, சொல் பொருத்தம், படிப்படியான தீர்வுகள் — Tamil learning games." };

export default function PlayPage() {
  return <PlayHub subjects={playListings()} />;
}
