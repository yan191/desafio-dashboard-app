import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";

import { AuthStoreHydration } from "@/features/auth/components/auth-store-hydration";

import { siteConfig } from "@/config/site";
import { fontSans } from "@/config/fonts";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body
        className={clsx(
          "min-h-screen text-foreground bg-background font-sans antialiased",
          fontSans.variable,
        )}
      >
        <AuthStoreHydration />
        <main className="flex flex-col min-h-full">
          {children}
        </main>
      </body>
    </html>
  );
}
