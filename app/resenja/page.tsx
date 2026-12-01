import Link from "next/link";
import { ArrowUpRight, CircleCheck, FileText } from "lucide-react";

const resenja = [
  "Unapređenje proizvodnih procesa primenom najnovijih tehnologija",
  "Upravljanje procesima",
  "Postrojenja za tretman pitkih i otpadnih voda",
  "Daljinski prenos podataka",
  "Vizuelizacija",
  "Merenje protoka na otvorenim kanalima i delimično ispunjenim cevima",
  "Baterijska napajanja uređaja i logovanje podataka",
];

const linkoviResenja = [
  {
    naziv: "Rešenja za efikasno upravljanje u sistemu vodosnabdevanja",
    href: "/resenja/resenja-za-efikasno-upravljanje-u-sistemu-vodosnabdevanja/",
  },
  {
    naziv: "Rešenja za efikasno upravljanje u kanalizacionim sistemima",
    href: "/resenja/resenja-za-efikasno-upravljanje-u-kanalizacionim-sistemima/",
  },
  {
    naziv: "Profilisana merna suženja prilagođena zahtevu klijenata",
    href: "/resenja/profilisana-merna-suzenja-prilagodjena-zahtevu-klijenata/",
  },
  {
    naziv: "Kompaktne crpne stanice po meri",
    href: "/resenja/kompaktne-crpne-stanice-po-meri/",
  },
  {
    naziv: "Honeywell rešenja",
    href: "/resenja/honeywell-resenja/",
  },
  {
    naziv: "Daljinski prenos podataka",
    href: "/resenja/daljinski-prenos-podataka/",
  },
  {
    naziv: "SCADA",
    href: "/resenja/scada/",
  },
  {
    naziv: "Software za praćenje opreme u mreži",
    href: "/resenja/software-za-pracenje-opreme-u-mrezi/",
  },
  {
    naziv: "Merenje količine materijala u silosima",
    href: "/resenja/merenje-kolicine-materijala-u-silosima/",
  },
  {
    naziv: "Kontinualno merenje nivoa mulja u sedimentacionim bazenima",
    href: "/resenja/kontinualno-merenje-nivoa-mulja-u-sedimentacionim-bazenima/",
  },
  {
    naziv: "Sistem za praćenje povratnog pranja filtera",
    href: "/resenja/sistem-za-pracenje-povratnog-pranja-filtera/",
  },
];

const dokumenti = [
  {
    naziv: "Palmer-Bowlus suženja za ovoidne cevovode",
    opis: "Merna suženja namenjena ugradnji u ovoidne cevovode.",
    href: "/MERENJE PROTOKA NA DELIMIČNO ISPUNJENOM OVOIDNOM CEVOVODU—“EGGSHAPE PIPE“.pdf",
  },
  {
    naziv: "Palmer-Bowlus suženja za različite aplikacije",
    opis: "Merna suženja prilagođena različitim aplikacijama i cevovodima.",
    href: "/MERENJE PROTOKA NA DELIMIČNO ISPUNJENOM CEVOVODU.pdf",
  },
];

export default function ResenjaPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 pb-20 pt-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Naša <span className="text-blue-700">rešenja.</span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-700">
            Inovativna i pouzdana rešenja za optimizaciju industrijskih procesa,
            upravljanje sistemima, merenje i daljinski nadzor.
          </p>
        </div>
      </section>

      {/* OBLASTI PRIMENE */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
            Oblasti primene
          </h2>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-2">
            {resenja.map((resenje) => (
              <div
                key={resenje}
                className="relative flex items-start gap-5 bg-blue-950 p-8 last:md:col-span-2 last:md:after:absolute last:md:after:left-1/2 last:md:after:top-0 last:md:after:h-full last:md:after:w-px last:md:after:bg-white/15"
              >
                <CircleCheck
                  size={24}
                  strokeWidth={1.5}
                  className="mt-1 shrink-0 text-blue-300"
                />

                <h3 className="flex-1 text-lg font-medium leading-7 text-blue-100">
                  {resenje}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MERENJE PROTOKA */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
            Specijalizovana rešenja
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Merenje protoka
          </h2>

          <p className="mt-7 max-w-4xl leading-8 text-gray-700">
            Merenje protoka u delimično ispunjenim cevima pomoću profilisanih
            mernih suženja Palmer-Bowlus, specijalno prilagođenih za svaku
            konkretnu primenu.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {dokumenti.map((dokument) => (
              <a
                key={dokument.naziv}
                href={dokument.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-5 border border-gray-300 bg-white p-7 transition-all duration-300 hover:border-blue-700 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-blue-100 text-blue-700">
                  <FileText size={24} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{dokument.naziv}</h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {dokument.opis}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                    Pogledaj dokument
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-12 border-l-2 border-blue-700 pl-6">
            <h3 className="text-xl font-semibold">
              Merenje protoka na rečnim tokovima i kanalima
            </h3>

            <p className="mt-3 leading-8 text-gray-700">
              Rešenja za merenje protoka na otvorenim vodotokovima i kanalima.
            </p>
          </div>
        </div>
      </section>

      {/* NAŠA REŠENJA */}
      <section className="bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 border-b border-gray-300 pb-6">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Naša rešenja
            </h2>

            <p className="mt-4 text-base leading-8 text-gray-600">
              Istražite specijalizovana rešenja za industrijske i
              infrastrukturne sisteme.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {linkoviResenja.map((resenje) => (
              <Link
                key={resenje.href}
                href={resenje.href}
                className="group flex items-center gap-4 border border-gray-300 bg-white px-6 py-5 transition-all duration-300 hover:border-blue-700 hover:shadow-sm"
              >
                <h3 className="flex-1 text-sm font-semibold leading-6 transition-colors duration-300 group-hover:text-blue-700 md:text-base">
                  {resenje.naziv}
                </h3>

                <ArrowUpRight
                  size={19}
                  className="shrink-0 text-blue-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAKT SEKCIJA */}
      <section className="bg-white px-6 py-20 text-gray-900 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
              O2 Process Solutions
            </span>

            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
              Potrebna vam je pomoć
            </h2>

            <p className="mt-4 max-w-xl leading-relaxed text-gray-600">
              Kontaktirajte nas za dodatne informacije o proizvodima i dostupnim
              rešenjima.
            </p>
          </div>

          <Link
            href="/kontakt"
            className="inline-flex shrink-0 items-center gap-5 px-7 py-4 font-semibold text-blue-700 transition-colors duration-300 hover:bg-blue-50"
          >
            Kontaktirajte nas
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
