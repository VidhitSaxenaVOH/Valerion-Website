// import type { Metadata, Viewport } from "next";
// import { Jost } from "next/font/google";
// import "./globals.css";
// import { ThemeProvider } from "@/components/ThemeProvider";
// import Navbar from "@/components/Navbar";

// const jost = Jost({
//   subsets: ["latin"],
//   variable: "--font-jost",
//   display: "swap",
// });

// export const metadata: Metadata = {
//   title: "Valerion Health — Revenue Cycle Management",
//   description: "Onshore Expertise, Offshore Efficiency. Valerion Health delivers end-to-end RCM solutions that protect your revenue, ensure compliance, and prevent denials.",
// };

// export const viewport: Viewport = {
//   width: "device-width",
//   initialScale: 1,
//   // Allow users to zoom — never lock accessibility scaling
//   maximumScale: 5,
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html
//       lang="en"
//       suppressHydrationWarning
//       className={`h-full antialiased ${jost.variable}`}
//       style={
//         {
//           "--font-helvetica-neue": '"Helvetica Neue", Helvetica, Arial, sans-serif',
//           "--font-helvatica-neue": '"Helvetica Neue", Helvetica, Arial, sans-serif',
//         } as React.CSSProperties
//       }
//     >
//       <head>
//         {/* Warm up the connection to the demo-asset host so GIFs start sooner */}
//         <link rel="preconnect" href="https://voh-tool-assets-654240962242-ap-south-1-an.s3.ap-south-1.amazonaws.com" crossOrigin="" />
//         <link rel="dns-prefetch" href="https://voh-tool-assets-654240962242-ap-south-1-an.s3.ap-south-1.amazonaws.com" />
//         {/* Prevent flash of wrong theme — runs before React hydrates */}
//         <script
//           dangerouslySetInnerHTML={{
//             __html: `try{var t=localStorage.getItem('theme')||'dark';document.documentElement.classList.add(t);}catch(e){}`,
//           }}
//         />
//       </head>
//       <body className="min-h-full flex flex-col bg-white dark:bg-[#303841] text-[#303841] dark:text-[#EEEEEE] transition-colors duration-300 font-[family-name:var(--font-jost)]">
//         <ThemeProvider>
//           <Navbar />
//           {children}</ThemeProvider>
//       </body>
//     </html>
//   );
// }


import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Valerion Health — Revenue Cycle Management",
  description:
    "Onshore Expertise, Offshore Efficiency. Valerion Health delivers end-to-end RCM solutions that protect your revenue, ensure compliance, and prevent denials.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`h-full antialiased ${jost.variable}`}
      style={
        {
          "--font-jost": '"Jost"',
          "--font-helvetica-neue":
            '"Helvetica Neue", Helvetica, Arial, sans-serif',
          "--font-helvatica-neue":
            '"Helvetica Neue", Helvetica, Arial, sans-serif',
        } as React.CSSProperties
      }
    >
      <head>
        {/* Warm up the connection to the demo-asset host so GIFs start sooner */}
        <link
          rel="preconnect"
          href="https://voh-tool-assets-654240962242-ap-south-1-an.s3.ap-south-1.amazonaws.com"
          crossOrigin=""
        />
        <link
          rel="dns-prefetch"
          href="https://voh-tool-assets-654240962242-ap-south-1-an.s3.ap-south-1.amazonaws.com"
        />

        {/* Prevent flash of wrong theme — runs before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('theme') || 'dark';
                document.documentElement.classList.add(t);
              } catch (e) {}
            `,
          }}
        />
      </head>

      <body className="min-h-full flex flex-col bg-white dark:bg-[#303841] text-[#303841] dark:text-[#EEEEEE] transition-colors duration-300 font-[family-name:var(--font-jost)]">
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}