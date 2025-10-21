"use client";

import BootstrapClient from "./BootstrapClient";
import "../public/styles/global.css";


import Navbar from "./navbar";
import Footer from "./footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
       <BootstrapClient />
        <Navbar />
        {children} 
        <Footer />
      </body>
    </html>
  );
}
