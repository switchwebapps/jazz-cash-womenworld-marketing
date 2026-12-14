import { Bebas_Neue, Poppins } from "next/font/google";

export const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

export const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});
