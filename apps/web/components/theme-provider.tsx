"use client";

import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Only the internal style guide follows the saved or system theme. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isStyleGuide = usePathname() === "/styleguide";
  return (
    <NextThemesProvider
      attribute="class"
      forcedTheme={isStyleGuide ? undefined : "light"}
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
