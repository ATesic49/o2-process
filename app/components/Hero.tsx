"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import heroSlika from "@/public/imgs/hero1.jpg";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  const [imgOffset, setImgOffset] = useState(0);
  const timerRef = useRef(false);
  const heroRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-[#555759] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20"
    >
      {/* GLAVNA SLIKA */}
      <Image
        src={heroSlika}
        alt=""
        fill
        priority
        sizes="100vw"
        className="rotate-y-180 object-cover object-center"
      />

      {/* TAMNOSIVI OVERLAY */}
      <div className="pointer-events-none absolute inset-0 bg-[#353638]/65" />

      {/* SADRŽAJ */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-white/70" />

          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
            O2 Process Solutions
          </span>
        </div>

        <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-6xl">
          Inovativna rešenja prilagođena
          <span className="block text-white">potrebama korisnika</span>
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
          Vrhunska oprema, ulsuge i rešenja koja ostavljaju{" "}
          <Link
            href="/proizvodi"
            className="font-medium text-white underline decoration-white/50 underline-offset-4 transition hover:decoration-white"
          >
            savremene proizvode.
          </Link>
        </p>

        <a
          href="#kategorije"
          className="mt-10 inline-flex items-center gap-5 bg-white px-7 py-4 font-semibold text-[#555759] transition-all duration-300 hover:gap-7 hover:bg-gray-100"
        >
          Pregled proizvoda
          <ArrowRight size={19} />
        </a>
      </div>
    </div>
  );
};

export default Hero;
