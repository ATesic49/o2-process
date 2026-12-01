import Link from "next/link";
import {
  ArrowUpRight,
  Radar,
  ScanLine,
  Waves,
  Gauge,
  Activity,
  Target,
  ShieldCheck,
  Zap,
} from "lucide-react";

const metode = [
  {
    naslov: "Radarski Sistemi",
    opis: "Beskontaktno merenje nivoa materijala uz visoku preciznost i stabilnost u različitim uslovima.",
    icon: Radar,
  },
  {
    naslov: "Laser Sistemi",
    opis: "Merenje na velikim udaljenostima, idealno za visoko zapreminske materijale.",
    icon: ScanLine,
  },
  {
    naslov: "Ultrazvučni Sistemi",
    opis: "Precizno merenje nivoa materijala pomoću ultrazvučnih talasa.",
    icon: Waves,
  },
  {
    naslov: "Kapacitivni Sistemi",
    opis: "Merenje nivoa materijala kroz promenu kapaciteta.",
    icon: Gauge,
  },
  {
    naslov: "Vibroviljuškasti Sistemi",
    opis: "Merenje nivoa putem vibracija, pogodno za različite vrste materijala.",
    icon: Activity,
  },
];

const prednosti = [
  {
    naslov: "Preciznost",
    opis: "Visoka preciznost u merenju nivoa materijala.",
    icon: Target,
  },
  {
    naslov: "Sigurnost",
    opis: "Beskontaktni sistemi smanjuju rizik od oštećenja mašina i materijala.",
    icon: ShieldCheck,
  },
  {
    naslov: "Efikasnost",
    opis: "Automatizovano merenje omogućava brže i informisanije donošenje odluka.",
    icon: Zap,
  },
];

export default function MerenjeMaterijalaUSilosimaPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Merenje količine materijala
            <span className="block text-blue-700">u silosima</span>
          </h1>

          <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-8 text-gray-700">
            U kompaniji <strong>O2 Process Solutions d.o.o. Beograd</strong>,
            nudimo napredna rešenja za merenje količine materijala u silosima,
            što je ključno za efikasno upravljanje zalihama i optimizaciju
            proizvodnog procesa.
          </p>
        </div>
      </section>

      {/* METODE MERENJA */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            Metode Merenja Količine Materijala
          </h2>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-2">
            {metode.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.naslov}
                  className="relative bg-blue-950 p-8 last:md:col-span-2 last:md:after:absolute last:md:after:left-1/2 last:md:after:top-0 last:md:after:h-full last:md:after:w-px last:md:after:bg-white/15"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="mb-7 text-blue-300"
                  />

                  <h3 className="text-xl font-semibold">{item.naslov}</h3>

                  <p className="mt-3 leading-7 text-blue-100/75">{item.opis}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PREDNOSTI */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Prednosti Naših Rešenja
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {prednosti.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.naslov}
                  className="border-t-2 border-blue-700 pt-7"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="mb-6 text-blue-700"
                  />

                  <h3 className="text-xl font-semibold">{item.naslov}</h3>

                  <p className="mt-4 leading-8 text-gray-700">{item.opis}</p>
                </div>
              );
            })}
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
