import type { Metadata } from "next";
import "./globals.css";
// Contoh jika Anda nanti membuat navbar/footer di folder components:
// import Navbar from "@/components/layout/navbar";
// import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Company Profile | HRIS By Digitalisasi",
  description: "Website resmi profil perusahaan kami.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-slate-900">
        {/* <Navbar /> */}
        <main>{children}</main>
        {/* <Footer /> */}
      </body>
    </html>
  );
}