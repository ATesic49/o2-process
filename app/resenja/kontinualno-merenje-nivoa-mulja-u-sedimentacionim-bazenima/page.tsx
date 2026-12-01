import Link from "next/link";
import { ArrowUpRight, Waves, Monitor, Activity } from "lucide-react";

export default function MerenjeNivoaMuljaPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Kontinualno merenje nivoa mulja
            <span className="block text-blue-700">
              u sedimentacionim bazenima
            </span>
          </h1>
        </div>
      </section>

      {/* MERENJE NIVOA MULJA */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <Waves
                size={30}
                strokeWidth={1.5}
                className="mb-6 text-blue-300"
              />

              <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
                Precizno merenje nivoa mulja
              </h2>
            </div>

            <div>
              <p className="leading-8 text-blue-100/80">
                Badgemeter EchoSmart senzori se koriste za kontinuirano merenje
                u realnom vremenu nivoa mulja u sedimentacionim bazenima.
                Uređaji koriste ultrazvučne signale za precizno praćenje
                različitih slojeva u vodi, omogućavajući neprekidno praćenje i
                optimizaciju procesa prečišćavanja. Takođe, mogu se prilagoditi
                da prate različite vrste mulja i sedimentnih slojeva.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KORIŠĆENJE I PODEŠAVANJE */}
      <section className="bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Monitor
              size={30}
              strokeWidth={1.5}
              className="mb-6 text-blue-700"
            />

            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Jednostavno korišćenje i podešavanje
            </h2>
          </div>

          <div>
            <p className="leading-8 text-gray-700">
              Senzori su dizajnirani da budu izuzetno jednostavni za upotrebu.
              Sa velikim i intuitivnim ekranom, omogućavaju brz i lak unos
              parametara, dok softverski tasteri sa uputstvima za podešavanje
              čine rad sa uređajem lakšim i bržim. Automatizovano pokretanje
              omogućava brzi početak rada, dok adaptivni algoritmi omogućavaju
              neprekidno praćenje i preciznost merenja tokom vremena.
            </p>
          </div>
        </div>
      </section>

      {/* KONTINUIRANI NADZOR */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Activity
              size={30}
              strokeWidth={1.5}
              className="mb-6 text-blue-700"
            />

            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Kontinuirani nadzor nivoa mulja
            </h2>
          </div>

          <div>
            <p className="leading-8 text-gray-700">
              EchoSmart senzori prate nivo mulja 24/7, 365 dana u godini, i mogu
              detektovati kompaktne slojeve, kao i raspršene čestice (fluff ili
              slojevi ostataka). Takođe, prilagođeni su za praćenje nivoa mulja
              u različitim tipovima objekata.
            </p>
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
