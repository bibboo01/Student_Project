import type { Metadata } from "next";
import "./globals.css";

import Header from "./component/Header";
import Footer from "./component/Footer";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "ระบบรับสมัครนักเรียน",
  description: "ระบบจัดการการรับสมัครนักเรียน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen">
        <Providers>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
