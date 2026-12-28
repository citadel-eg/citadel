import type { Metadata } from "next";
import { Alexandria, Lalezar } from "next/font/google";
import { FelQahwaLanding } from "./FelQahwaLanding";
import "./fel-qahwa.css";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["500", "700", "800"],
  variable: "--font-fq-body",
});

const lalezar = Lalezar({
  subsets: ["arabic", "latin"],
  weight: ["400"],
  variable: "--font-fq-display",
});

export const metadata: Metadata = {
  title: "ف القهوة • مافيا القهوة — Fel Qahwa",
  description:
    "موبايل واحد، والشلة كلها بتلعب! حمّل لعبة مافيا القهوة (Android APK) أوفلاين من 5 لـ 10 لاعبين — من Citadel.",
  icons: {
    icon: [{ url: "/fel-qahwa/branding/app_icon.png", type: "image/png" }],
  },
  openGraph: {
    title: "ف القهوة • مافيا القهوة | Citadel",
    description:
      "One phone. The whole squad plays! Download Fel Qahwa Android APK (100% offline, 5–10 players).",
    images: [{ url: "/fel-qahwa/branding/app_icon.png", width: 512, height: 512 }],
  },
};

export default function FelQahwaPage() {
  return (
    <div className={`${alexandria.variable} ${lalezar.variable} fq-root`}>
      <FelQahwaLanding />
    </div>
  );
}
