import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/features/auth/AuthContext";
import { ThemeProvider } from "@/features/theme/ThemeContext";
import { SearchProvider } from "@/features/search/SearchContext";
import AuthGate from "@/features/auth/components/AuthGate";

export const metadata: Metadata = {
  title: "PlanFlow - Enterprise Planning & KPI Management System",
  description: "Enterprise Project Planning, Task Workflows, Requirement Traceability, and Developer Personal KPI Performance Evaluation System.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
                  var root = document.documentElement;
                  root.classList.toggle('dark', theme === 'dark');
                  root.classList.toggle('light', theme === 'light');
                  root.dataset.theme = theme;
                  root.style.colorScheme = theme;
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-slate-50 dark:bg-[#121214] text-slate-900 dark:text-zinc-100 font-sans h-screen flex overflow-hidden selection:bg-blue-600/30 selection:text-blue-200 transition-colors">
        <ThemeProvider>
          <SearchProvider>
            <AuthProvider>
              <AuthGate>{children}</AuthGate>
            </AuthProvider>
          </SearchProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
