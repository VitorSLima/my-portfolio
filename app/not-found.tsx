import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col justify-between" style={{ backgroundColor: "#0A0C11" }}>
      <Header />
      <main id="main-content" className="flex flex-1 items-center justify-center py-32">
        <Container className="text-center">
          <p className="font-inconsolata mb-4 text-sm font-semibold uppercase tracking-widest" style={{ color: "#4DA3F0" }}>
            404 — Not Found
          </p>
          <h1 className="font-asap text-4xl font-extrabold tracking-tight sm:text-6xl" style={{ color: "#F2F4F8" }}>
            Página não encontrada
          </h1>
          <p className="font-maven mx-auto mt-4 max-w-md text-base leading-relaxed" style={{ color: "#8B93A7" }}>
            O link que você acessou não existe ou foi movido. Verifique o endereço ou volte para o início.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#4DA3F0", color: "#06121F" }}
            >
              <ArrowLeft size={18} aria-hidden="true" />
              Voltar ao início
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
