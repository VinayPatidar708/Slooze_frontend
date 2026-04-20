"use client";

import { ThemeProvider } from "next-themes";
import { ApolloProvider } from "@apollo/client";
import { apolloClient } from "@/lib/apollo";
import { AuthProvider } from "@/context/AuthContext";
import { ToastContainer } from "@/components/ui/Toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <ApolloProvider client={apolloClient}>
        <AuthProvider>
          {children}
          <ToastContainer />
        </AuthProvider>
      </ApolloProvider>
    </ThemeProvider>
  );
}
