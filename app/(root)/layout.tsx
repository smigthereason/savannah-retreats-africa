import Navbar from "@/components/Landing-Page/Navbar";
import Footer from "@/components/Landing-Page/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navbar />
      <div className="min-h-screen overflow-hidden">{children}</div>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
