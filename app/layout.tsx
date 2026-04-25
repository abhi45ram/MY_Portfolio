import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

// Replace with your GA4 Measurement ID from https://analytics.google.com
// Format: G-XXXXXXXXXX  — leave empty string to disable GA4
const GA_MEASUREMENT_ID = "";

export const metadata: Metadata = {
  title: "Abhishek Ramgoliyan — Software Engineer",
  description: "Full-Stack Software Engineer specializing in Java Spring Boot, RestFull React, Angular & Microservices. IIIT Jabalpur graduate with experience at Yulu, IBEE Hosting, and Gothia Digital.",
  keywords: ["Software Engineer", "Java", "Spring Boot", "React", "Angular", "Full Stack"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Vercel Analytics — activates automatically on Vercel deployment */}
        <Analytics />
        {/* Google Analytics GA4 — works on Vercel, Netlify, anywhere */}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
