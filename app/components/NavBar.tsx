"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import NavMeni from "./NavMeni";
import { listaMenija } from "./listeMenija";
import { usePathname } from "next/navigation";
import { useHeroThreshold } from "./useHeroTreshold";
import o from "@/public/imgs/O.svg";
import dva from "@/public/imgs/2.svg";
import MobileNav from "./MobileNav";
import Image from "next/image";
import processS from "@/public/imgs/process-solutions.svg";
const list = [
  "proizvodi",
  "rešenja",
  "servis",
  "inženjering",
  "partneri",
  "industrije",
  "o nama",
  "kontakt",
];
function handleSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/đ/g, "dj")
    .replace(/š/g, "s")
    .replace(/č/g, "c")
    .replace(/ć/g, "c")
    .replace(/ž/g, "z")
    .trim()
    .replace(/\s+/g, "-");
}
const nasaLista: string[] = [];
nasaLista.push(list[0]);
nasaLista.push(list[1]);
nasaLista.push(list[3]);
nasaLista.push(list[5]);

const NavBar = () => {
  const isPastHero = useHeroThreshold({
    heroId: "hero", // ID u Hero sekciji
    navbarId: "navbar", // ID na ovom divu ispod
    onlyOnPath: "/", // radi samo na home strani
  });

  const pathname = usePathname();
  const [otvoren, setOtvoren] = useState(pathname != "/" || false);
  useEffect(() => {
    setOtvoren(false);
  }, [pathname]);
  const [birac, setBirac] = useState(0);
  const navbarRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!otvoren) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target as Node)
      ) {
        setOtvoren(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [otvoren]);
  useEffect(() => {
    if (otvoren) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [otvoren]);
  return (
    <div
      id="navbar"
      className="lg:flex gap-8 justify-end items-center text-white sticky top-0 hidden py-8 bg-[#555759] duration-100 px-8 z-40 shadow"
    >
      {/* LEVI BELI DEO NAVBARA */}
      <div className="absolute left-0 top-0 h-full w-[345px] bg-white bg-white [clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]" />
      <NavMeni
        ime={nasaLista[birac]}
        birac={birac}
        setBirac={setBirac}
        otvoren={otvoren}
        setOtvoren={setOtvoren}
      ></NavMeni>
      <>
        <Link
          href={"/"}
          className={`text-9xl absolute font-bold  left-8 font-logo gap-1 ${otvoren || isPastHero ? "scale-50 bottom-1/2 translate-y-1/2" : "scale-100 bottom-0 translate-y-1/2 "} duration-200  flex items-end `}
        >
          <Image
            src={o}
            alt="O"
            width={50.02}
            height={126.22}
            className="w-[50.02px] h-[126.22px] inline "
          />

          <Image
            src={dva}
            alt="O"
            width={20.84}
            height={40}
            className={`w-[20.84px] h-[40px] inline-block py-[13px] box-content ${otvoren || isPastHero ? " scale-150 pl-1" : ""}`}
          />
        </Link>
        <Image
          className=" left-28 top-3 opacity-80 absolute "
          src={processS}
          alt="process Solutions"
        />
        <div
          className={` overflow-hidden translate-y-full left-0  h-32 absolute bottom-0 ${isPastHero && "absolute"} w-max`}
        >
          <div
            className={`z-0 ${otvoren || isPastHero ? "opacity-0" : "opacity-100"} duration-50  text-blue-50 text-9xl absolute font-bold bottom-0.5 -translate-y-1/2 left-8 font-logo drop-shadow-lg  flex items-end gap-1 hidden`}
          >
            <Image
              src={o}
              alt="O"
              width={50.02}
              height={126.22}
              className={` z-20 w-[50.02px] h-[126.22px] brightness-0 invert-90  duration-200 ${otvoren || isPastHero ? "scale-50 -translate-y-12" : ""} `}
            />
            <Image
              src={dva}
              alt="O"
              width={20.84}
              height={40}
              className={`w-[20.84px] h-[40px] inline-block py-[13px] box-content invert-90 brightness-0`}
            />
            {/* <Link href={"/"}>
							O <span className="text-6xl absolute -bottom-2">2</span>
						</Link> */}
          </div>
        </div>
      </>
      {list.map((li) => {
        if (nasaLista.includes(li)) {
          const nadjiBirac = list.indexOf(li);
          return (
            <Link
              key={li}
              className="capitalize text- flex gap-1 w-max font-semibold text-white items-center-safe "
              href={`/${handleSlug(li.replaceAll(" ", "-"))}`}
            >
              {li}
              <svg
                onClick={(e) => {
                  setBirac(nadjiBirac);

                  if (nadjiBirac === birac) {
                    setOtvoren(!otvoren);
                  } else if (otvoren) {
                    setOtvoren(false);
                    setTimeout(() => setOtvoren(true), 200);
                  }
                  if (!otvoren) {
                    setOtvoren(true);
                  }

                  e.preventDefault();
                }}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className={`size-4 translate-y-px ${otvoren && nadjiBirac == birac ? "rotate-180" : ""} duration-200`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </Link>
          );
        }

        return (
          <Link
            key={li}
            className="capitalize text font-semibold text-white w-max"
            href={`/${li.replaceAll(" ", "-")}`}
          >
            {li}
          </Link>
        );
      })}
    </div>
  );
};

export default NavBar;
