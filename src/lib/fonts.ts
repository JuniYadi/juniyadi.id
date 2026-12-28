import { JetBrains_Mono, Sora } from "next/font/google";

export const landingSans = Sora({ subsets: ["latin"], weight: ["400", "700", "800"], variable: "--font-landing" });
export const landingMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-landing-mono" });
