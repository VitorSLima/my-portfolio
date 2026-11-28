import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFoundContent from "@/components/NotFoundContent";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col justify-between" style={{ backgroundColor: "#0A0C11" }}>
      <Header />
      <main id="main-content" className="flex flex-1 items-center justify-center py-32">
        <NotFoundContent />
      </main>
      <Footer />
    </div>
  );
}
