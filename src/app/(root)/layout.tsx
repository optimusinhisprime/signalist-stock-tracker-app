import Header from "@/components/Header";
import React from "react";

interface RootLayoutProps {
  children: React.ReactNode;
}
const Layout = ({ children }: RootLayoutProps) => {
  return (
    <main className="min-h-screen text-gray-400">
      <Header />
      <div className="container py-10">{children}</div>
    </main>
  );
};

export default Layout;
