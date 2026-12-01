import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import slika from "@/public/imgs/proizvodPlaceholder.jpg";

const modeli = [
  {
    naziv: "LS10 i LS42",
    opis: "Pretraživanje curenja i nadzor pritiska u vodovodnim mrežama.",
    veza: "SMS, GPRS, 3G",
  },
  {
    naziv: "LS-FLOW",
    opis: "Merenje protoka i daljinsko očitavanje velikih potrošača.",
    veza: "GPRS, 3G",
  },
  {
    naziv: "LS-P",
    opis: "Nadzor pritiska uzvodno i nizvodno od regulacionih ventila.",
    veza: "SMS, GPRS, 3G",
  },
  {
    naziv: "LS-V",
    opis: "Upravljanje ventilima za regulaciju pritiska.",
    veza: "GPRS, 3G",
  },
];

const karakteristike = [
  "Konfiguracija putem SOFTOOLS-a",
  "Bluetooth i SMS dijagnostika",
  "4 digitalna ulaza (DI)",
  "2 opciona analogna ulaza (4–20 mA)",
  "Proračun dnevnog i noćnog protoka",
  "Alarmi pri dostizanju pragova",
  "Arhiviranje do 50.000 vrednosti",
  "Prenos podataka u SCADA sistem",
];

export default function BaterijskiDataLogeri() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 pb-16 pt-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h1 className="text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
                Baterijski
                <span className="block text-blue-700">data logeri</span>
              </h1>

              <p className="mt-8 text-lg leading-8 text-gray-700">
                Baterijski data logeri namenjeni su automatskom prikupljanju i
                prenosu podataka iz vodovodnih mreža. Omogućavaju praćenje
                protoka, pritiska, potrošnje i upravljanje regulacionim
                ventilima.
              </p>

              <Link
                href="#modeli"
                className="mt-10 inline-flex items-center gap-4 bg-blue-700 px-7 py-4 font-semibold text-white transition hover:brightness-110"
              >
                Pogledajte modele
                <ArrowUpRight size={19} />
              </Link>
            </div>

            {/* GLAVNA SLIKA */}
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={slika}
                alt="Baterijski data logeri"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOTOGRAFIJE */}
      <section className="bg-blue-50 px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Pregled opreme
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="relative aspect-[4/3] bg-white md:col-span-2">
              <Image
                src={slika}
                alt="Baterijski data logeri"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-contain p-4"
              />
            </div>

            <div className="grid grid-cols-2 gap-5 md:grid-cols-1">
              <div className="relative min-h-32 bg-white">
                <Image
                  src={slika}
                  alt="Primena u vodovodnim mrežama"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-contain p-3"
                />
              </div>

              <div className="relative min-h-32 bg-white">
                <Image
                  src={slika}
                  alt="Primena u kanalizacionim mrežama"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-contain p-3"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODELI */}
      <section
        id="modeli"
        className="scroll-mt-28 bg-white px-6 py-24 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Modeli i primena
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {modeli.map((model) => (
              <div
                key={model.naziv}
                className="flex flex-col justify-between border border-gray-300 bg-blue-50 p-8"
              >
                <div>
                  <h3 className="text-2xl font-semibold text-blue-700">
                    {model.naziv}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-700">{model.opis}</p>
                </div>

                <p className="mt-8 border-t border-gray-300 pt-5 text-sm text-gray-600">
                  Komunikacija: {model.veza}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KARAKTERISTIKE */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
            Tehničke karakteristike
          </h2>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-2">
            {karakteristike.map((item) => (
              <div
                key={item}
                className="flex items-start gap-5 bg-blue-950 p-7"
              >
                <Check size={20} className="mt-1 shrink-0 text-blue-300" />

                <p className="flex-1 leading-7 text-blue-100">{item}</p>
              </div>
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
