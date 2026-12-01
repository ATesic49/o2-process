"use client";

import Link from "next/link";
import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { typeListaMeni } from "./listeMenija";
import { listaMenija as listaMenij } from "./listeMenija";
import NavPreview from "./NavPreview";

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

const max = 8;

const Kartica = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex col-span-2 justify-start w-full items-center text-left text-balance -py-1 my-2">
      {children}
    </div>
  );
};

const NavMeni = ({
  otvoren,
  ime,
  birac,
  setBirac,
}: {
  birac: number;
  setBirac: Dispatch<SetStateAction<number>>;
  ime: string;
  otvoren: boolean;
  setOtvoren: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [desnoState, setDesnoState] = useState(0);
  const [fade, setFade] = useState(false);
  const listaMenija = listaMenij[birac];

  useEffect(() => {
    setFade(true);
    const t = setTimeout(() => setFade(false), 200);
    return () => clearTimeout(t);
  }, [desnoState]);

  return (
    <AnimatePresence>
      {otvoren && (
        <motion.div
          className="absolute right-0 top-full h-screen z-1000 grid grid-cols-4 md:p-8 lg left-0 gap-4 gap-x-8 overflow-hidden text-[#353638]"
          style={{
            background:
              "linear-gradient(to right, #E8E9EA calc(25% - 8px), #FFFFFF calc(25% - 8px))",
          }}
        >
          {/* LEVA KOLONA - GLAVNE KATEGORIJE */}
          <div className="flex border-r border-[#C5C7C9] flex-col gap-4 h-auto items-start font-medium md:text-lg">
            {list.map((li, i) => (
              <Link
                key={i}
                className={`${
                  birac == i
                    ? "font-extrabold text-[#168BAA]"
                    : "text-[#555759] hover:text-[#168BAA]"
                } capitalize`}
                onMouseOver={() => setBirac(i)}
                href={`/${handleSlug(li.replaceAll(" ", "-"))}`}
              >
                {li}
              </Link>
            ))}
          </div>{" "}
          {listaMenija.length > 1 ? (
            <>
              {birac == 1 ? (
                <>
                  {/* DRUGA KOLONA - REŠENJA */}
                  <div className="flex flex-col gap-4 h-auto items-start justify-start">
                    <>
                      {listaMenija.map((element, i) => {
                        if (i < max)
                          return (
                            <Link
                              onMouseOver={() => setDesnoState(i)}
                              key={i}
                              href={`/${handleSlug(list[birac].replaceAll(" ", "-"))}/${handleSlug(element.ime.replaceAll(" ", "-"))}`}
                              className={
                                desnoState == i
                                  ? "font-medium text-[#168BAA]"
                                  : "text-[#555759] hover:text-[#168BAA]"
                              }
                            >
                              {element.ime}
                            </Link>
                          );
                      })}
                    </>
                  </div>{" "}
                  {/* TREĆA KOLONA - REŠENJA */}
                  <div className="flex flex-col gap-4 h-auto items-start justify-start">
                    <>
                      {listaMenija.map((element, i) => {
                        if (i >= max)
                          return (
                            <Link
                              onMouseOver={() => setDesnoState(i)}
                              key={i}
                              href={`/${handleSlug(list[birac].replaceAll(" ", "-"))}/${handleSlug(element.ime.replaceAll(" ", "-"))}`}
                              className={
                                desnoState == i
                                  ? "font-medium text-[#168BAA]"
                                  : "text-[#555759] hover:text-[#168BAA]"
                              }
                            >
                              {element.ime}
                            </Link>
                          );
                      })}
                    </>
                  </div>{" "}
                  {/* DESNA KOLONA - OPIS */}
                  <div>
                    {listaMenija[desnoState]
                      ? listaMenija[desnoState].desno
                      : "dasd"}
                  </div>
                </>
              ) : (
                <>
                  {/* DRUGA KOLONA - PROIZVODI I OSTALE KATEGORIJE */}
                  <div className="flex flex-col gap-4 h-auto items-start justify-start">
                    <>
                      {listaMenija.map((element, i) => {
                        return (
                          <Link
                            onMouseOver={() => setDesnoState(i)}
                            key={i}
                            href={`/${handleSlug(list[birac].replaceAll(" ", "-"))}/${handleSlug(element.ime.replaceAll(" ", "-"))}`}
                            className={
                              desnoState == i
                                ? "font-medium text-[#168BAA]"
                                : "text-[#555759] hover:text-[#168BAA]"
                            }
                          >
                            {element.ime}
                          </Link>
                        );
                      })}
                    </>
                  </div>{" "}
                  {/* DESNI DEO - OPIS PROIZVODA */}
                  <div className="col-span-2">
                    {listaMenija[desnoState]
                      ? listaMenija[desnoState].desno
                      : "dasd"}
                  </div>
                </>
              )}
            </>
          ) : (
            /* SEKCIJE BEZ PODMENIJA - SERVIS, O NAMA, KONTAKT... */
            <NavPreview birac={birac} />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NavMeni;
