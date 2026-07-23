import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } 
from "@/components/theme-provider";
export const metadata = {

  metadataBase: new URL("https://ranim-portfolio-l17t02dsp-rnmm226s-projects.vercel.app"),
title:
"Ranim Dridi | Software Engineer",

description:
"Full Stack Developer and AI enthusiast building intelligent applications.",


openGraph:{

title:
"Ranim Dridi Portfolio",

description:
"AI-powered applications and modern web experiences.",

url:
"https://your-domain.vercel.app",

siteName:
"Ranim Dridi Portfolio",

images:[
{
url:"/og-image.png",
width:1200,
height:630
}
]

}

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}