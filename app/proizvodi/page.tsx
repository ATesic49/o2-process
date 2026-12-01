import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import slika from "@/public/imgs/proizvodPlaceholder.jpg";

const proizvodi = [
  {
    broj: "01",
    naziv: "Procesna merna oprema",
    opis: "Instrumentacija i merna oprema za pouzdano praćenje i kontrolu industrijskih procesa.",
    slika: slika,
    href: "/proizvodi/procesna-merna-oprema",
  },
  {
    broj: "02",
    naziv: "Merenje nivoa",
    opis: "Specijalizovana rešenja za merenje protoka u delimično ispunjenim cevima i otvorenim kanalima.",
    slika: slika,
    href: "/proizvodi/merenje-nivoa",
  },
  {
    broj: "03",
    naziv: "Data logeri",
    opis: "Uređaji za prikupljanje, beleženje i prenos podataka sa mernih sistema.",
    slika: slika,
    href: "/proizvodi/data-logeri",
  },
  {
    broj: "04",
    naziv: "Kontroleri Displeji i Flow kompjuteri",
    opis: "Uređaji za prikaz, obradu i praćenje mernih podataka u procesnim sistemima.",
    slika: slika,
    href: "/proizvodi/kontroleri-displeji-i-flow-kompjuteri",
  },
  {
    broj: "05",
    naziv: "Pumpe",
    opis: "Pumpna oprema za različite zahteve u industrijskim i infrastrukturnim sistemima.",
    slika: slika,
    href: "/proizvodi/pumpe",
  },
  {
    broj: "06",
    naziv: "Regulacioni ventili",
    opis: "Oprema za preciznu regulaciju protoka, pritiska i drugih procesnih parametara.",
    slika: slika,
    href: "/proizvodi/regulacioni-ventili",
  },
  {
    broj: "07",
    naziv: "Oprema za tretman otpadnih voda i viška mulja",
    opis: "Tehnološka oprema namenjena procesima prečišćavanja otpadnih voda i obrade mulja.",
    slika: slika,
    href: "/proizvodi/oprema-za-tretman-otpadnih-voda-i-mulja",
  },
  {
    broj: "08",
    naziv: "Kompaktne crpne stanice",
    opis: "Kompaktna rešenja za prikupljanje i prepumpavanje otpadnih i drugih voda.",
    slika: slika,
    href: "/proizvodi/kompaktne-crpne-stanice",
  },
];

export default function ProizvodiPage() {
  return (
    <main className="min-h-screen bg-blue-50 text-gray-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-blue-950 px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">
        {/* Dekorativni element */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
            Oprema za potrebe
            <span className="block text-blue-700">savremene industrije.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-blue-100/80 md:text-lg">
            Istražite naš proizvodni program koji obuhvata procesnu i merno
            regulacionu opremu, upravljacke sisteme, kao i aplikacije za
            unapredjenje i optimizaciju postrojenja.
          </p>

          <a
            href="#kategorije"
            className="mt-10 inline-flex items-center gap-5 bg-blue-700 px-7 py-4 font-semibold text-white transition-all duration-300 hover:gap-7 hover:brightness-110"
          >
            Pregled proizvoda
            <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* UVODNI PASUS */}
      <section className="relative px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
              Naš program
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Tehnologija u službi procesa.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p className=" max-w-3xl text-lg leading-8 text-gray-700">
              O2 Process Solutions nudi širok asortiman industrijske i merne
              opreme, sisteme upravljanja namenjenih različitim procesnim
              zahtevima. Naš program obuhvata opremu i softverske aplikacije
              vrhunskog kvaliteta, svetski renoviranih kompanija.
            </p>

            <p className="mt-5 max-w-3xl text-base leading-8 text-gray-600">
              O2 Process Solutions proizvodi specijalizovane proizvode
              prilagodjene konkretnim aplikacijama klijenata kao što su
              kompaktne crpne stanice, sistemi za merenje protoka na otvorenim
              kanalima, delimično ispunjenim cevima i rečnim tokovima, kao i
              merno regulacione skidove za industrijske aplikacije.
            </p>
          </div>
        </div>
      </section>

      {/* KATEGORIJE */}
      <section
        id="kategorije"
        className="relative scroll-mt-28 px-6 pb-28 md:px-12 lg:px-20"
      >
        {/* <div
          className="pointer-events-none absolute right-0 top-0 h-full w-full -z-10 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #86efac 0px, #86efac 1px, transparent 1px, transparent 32px)",
          }}
        /> */}

        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5 border-b border-gray-300 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                Istražite ponudu
              </span>

              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                Kategorije proizvoda
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {proizvodi.map((proizvod) => (
              <Link
                key={proizvod.broj}
                href={proizvod.href}
                className="group block"
              >
                {/* SLIKA */}
                <div className="relative aspect-[16/10] overflow-hidden bg-white">
                  <Image
                    src={proizvod.slika}
                    alt={proizvod.naziv}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-blue-950/0 transition-colors duration-300 group-hover:bg-blue-950/10" />

                  {/* Strelica */}
                  <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center bg-blue-700 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <ArrowUpRight size={22} />
                  </div>
                </div>

                {/* TEKST */}
                <div className="pt-6">
                  <h3 className="max-w-xl text-xl font-semibold leading-snug tracking-tight transition-colors duration-300 group-hover:text-blue-700 md:text-2xl">
                    {proizvod.naziv}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
                    {proizvod.opis}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                    Pogledajte proizvode
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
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
