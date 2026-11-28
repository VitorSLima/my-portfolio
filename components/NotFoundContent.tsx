"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Container from "./Container";
import { useLanguage } from "@/lib/LanguageContext";

export default function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <Container className="text-center">
      <p
        className="font-inconsolata mb-4 text-sm font-semibold uppercase tracking-widest"
        style={{ color: "#4DA3F0" }}
      >
        {t.notFound.eyebrow}
      </p>
      <h1
        className="font-asap text-4xl font-extrabold tracking-tight sm:text-6xl"
        style={{ color: "#F2F4F8" }}
      >
        {t.notFound.title}
      </h1>
      <p
        className="font-maven mx-auto mt-4 max-w-md text-base leading-relaxed"
        style={{ color: "#8B93A7" }}
      >
        {t.notFound.description}
      </p>
      <div className="mt-8 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#4DA3F0", color: "#06121F" }}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          {t.notFound.backHome}
        </Link>
      </div>
    </Container>
  );
}
