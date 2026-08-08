import Footer from "@/components/Home/Footer";
import { Sidebar } from "@/components/sidebar";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen">
        <div className="flex-1">{children}</div>
        <Footer />
      </main>
    </div>
  );
};

export default Layout;