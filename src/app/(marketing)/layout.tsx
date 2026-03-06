import Footer from "@/components/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/ui/Navbar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <CustomCursor />
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
