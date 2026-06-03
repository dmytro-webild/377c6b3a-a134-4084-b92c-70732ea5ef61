import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'American Pediatric Dental Group | Gentle Care for Children',
  description: 'Premier pediatric dental clinic in Pembroke Pines offering compassionate, child-friendly dentistry for all ages. Book an appointment today!',
  keywords: ["pediatric dentist Pembroke Pines, kids dentistry, children's dentist, family dental care, special needs dentistry, dental emergencies, child dental clinic Florida, American Pediatric Dental Group"],
  openGraph: {
    "title": "American Pediatric Dental Group | Gentle Care for Children",
    "description": "Premier pediatric dental clinic in Pembroke Pines offering compassionate, child-friendly dentistry for all ages. Book an appointment today!",
    "url": "/",
    "siteName": "American Pediatric Dental Group",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/smiling-happy-woman-looking-through-hand-frame_23-2148193885.jpg",
        "alt": "Smiling child with bright teeth"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "American Pediatric Dental Group | Gentle Care for Children",
    "description": "Premier pediatric dental clinic in Pembroke Pines offering compassionate, child-friendly dentistry for all ages. Book an appointment today!",
    "images": [
      "http://img.b2bpic.net/free-photo/smiling-happy-woman-looking-through-hand-frame_23-2148193885.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
