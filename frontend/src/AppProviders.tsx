import type { ReactNode } from "react";
import { AuthProvider } from "./context/AuthContext";
import { PublicSiteDataProvider, type PublicSiteData } from "./context/PublicSiteDataContext";
import { ThemeProvider } from "./context/ThemeContext";

export function AppProviders({
  children,
  initialData,
}: {
  children: ReactNode;
  initialData?: PublicSiteData;
}) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PublicSiteDataProvider initialData={initialData}>{children}</PublicSiteDataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
