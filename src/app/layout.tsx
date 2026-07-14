import type { Metadata } from "next";
import { Toaster } from "sonner"; // If you have a sonner setup, or from "@/components/ui/sonner"
import { Providers } from "./providers";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Clean Base Project",
  description: "Next.js App Router Base",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          {children}
          <Toaster richColors theme="light" />
        </Providers>
      </body>
    </html>
  );
}
