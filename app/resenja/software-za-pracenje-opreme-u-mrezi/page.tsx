import Link from "next/link";
import {
  ArrowUpRight,
  Monitor,
  Activity,
  Settings2,
  Network,
} from "lucide-react";

const prednosti = [
  {
    naslov: "Centralizovani nadzor",
    opis: "Jednostavno upravljanje celokupnom opremom iz jednog sistema.",
    icon: Monitor,
  },
  {
    naslov: "Precizno praćenje",
    opis: "Detaljni uvid u status i performanse svakog uređaja.",
    icon: Activity,
  },
  {
    naslov: "Automatizacija",
    opis: "Optimizacija procesa uz pomoć pametnih upozorenja i analitike.",
    icon: Settings2,
  },
  {
    naslov: "Skalabilnost",
    opis: "Rešenje prilagođeno mrežama svih veličina i kompleksnosti.",
    icon: Network,
  },
];

export default function SoftwareZaPracenjeOpremePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Software za praćenje
            <span className="block text-blue-700">opreme u mreži</span>
          </h1>

          <p className="mx-auto mt-8 max-w-4xl text-center text-lg font-semibold leading-8 text-gray-700">
            Softver za Praćenje Opreme u Mreži
          </p>
        </div>
      </section>

      {/* KLJUČNE PREDNOSTI */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            Ključne prednosti našeg softvera uključuju:
          </h2>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-2">
            {prednosti.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.naslov} className="bg-blue-950 p-8">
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

      {/* OPIS SOFTVERA */}
      <section className="bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <h2 className="max-w-sm text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl">
              Nadzor i upravljanje
              <span className="block text-blue-700">opremom u mreži.</span>
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p className="max-w-3xl border-l-2 border-blue-200 pl-6 text-lg leading-9 text-gray-700 md:pl-8">
              Naš softver za praćenje opreme u mreži pruža inovativno i efikasno
              rešenje za nadzor i upravljanje svim uređajima unutar vaše
              infrastrukture. Bez obzira na složenost vaše mreže, omogućavamo
              vam da u realnom vremenu pratite performanse, identifikujete
              potencijalne probleme i brzo reagujete na bilo kakve prekide.
            </p>
          </div>
        </div>
      </section>

      {/* ZAVRŠNA SEKCIJA */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl border-l-4 border-blue-700 pl-6 md:pl-10">
            <p className="text-xl font-medium leading-9 text-gray-900 md:text-2xl md:leading-10">
              Uz naš softver, povećavate efikasnost, smanjujete troškove
              održavanja i osiguravate kontinuitet rada vaše mreže.
            </p>

            <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
              Kontaktirajte nas danas i otkrijte kako možemo unaprediti vaše
              poslovanje!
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
