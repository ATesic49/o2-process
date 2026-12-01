import Link from "next/link";
import {
  Activity,
  Settings2,
  ChartNoAxesCombined,
  ShieldCheck,
  Monitor,
  Headset,
  Wrench,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

const funkcije = [
  {
    naslov: "Realno-vremenski nadzor",
    opis: "Pratite stanje vašeg sistema u realnom vremenu pomoću naprednih alata za vizualizaciju.",
    icon: Activity,
  },
  {
    naslov: "Automatizacija procesa",
    opis: "Poboljšajte efikasnost i smanjite ljudske greške kroz automatizaciju ključnih operacija.",
    icon: Settings2,
  },
  {
    naslov: "Analiza podataka",
    opis: "Prikupljajte i analizirajte podatke kako biste optimizovali performanse i identifikovali potencijalne probleme pre nego što postanu kritični.",
    icon: ChartNoAxesCombined,
  },
];

const prednosti = [
  {
    naslov: "Fleksibilnost",
    opis: "Naši sistemi se lako prilagođavaju specifičnim potrebama vašeg postrojenja.",
    icon: Settings2,
  },
  {
    naslov: "Pouzdanost",
    opis: "Koristimo najmodernije tehnologije kako bismo osigurali stalnu i pouzdanu operativnost vaših sistema.",
    icon: ShieldCheck,
  },
  {
    naslov: "Jednostavnost korišćenja",
    opis: "Intuitivni interfejsi omogućavaju jednostavno praćenje i upravljanje procesima.",
    icon: Monitor,
  },
  {
    naslov: "Podrška i servis",
    opis: "Naš tim stručnjaka je uvek tu da vam pruži podršku i obezbedi nesmetan rad vašeg SCADA sistema.",
    icon: Headset,
  },
];

const usluge = [
  {
    naslov: "Implementacija SCADA sistema",
    opis: "Kompletna usluga od analize i dizajna do instalacije i puštanja u rad.",
    icon: Settings2,
  },
  {
    naslov: "Održavanje i podrška",
    opis: "Redovno održavanje i brza podrška kako bi vaši sistemi radili bez problema.",
    icon: Wrench,
  },
  {
    naslov: "Obuka korisnika",
    opis: "Obuka vašeg osoblja za efikasno korišćenje i upravljanje SCADA sistemom.",
    icon: GraduationCap,
  },
];

export default function ScadaPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            SCADA <span className="text-blue-700">sistemi</span>
          </h1>

          <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-8 text-gray-700">
            U kompaniji <strong>O2 PROCESS SOLUTIONS</strong>, ponosni smo na
            naša SCADA (Supervisory Control and Data Acquisition) rešenja koja
            omogućavaju superioran nadzor i kontrolu industrijskih procesa. Naša
            SCADA rešenja su dizajnirana da pružaju visoku efikasnost,
            pouzdanost i fleksibilnost u upravljanju složenim sistemima.
          </p>
        </div>
      </section>

      {/* ŠTA SU SCADA SISTEMI */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            Šta su SCADA sistemi?
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-blue-100/80">
            SCADA sistemi su ključni za nadzor i upravljanje industrijskim
            procesima. Omogućavaju prikupljanje, obradu i analizu podataka u
            realnom vremenu, čime se olakšava donošenje informisanih odluka i
            optimizacija rada postrojenja.
          </p>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-3">
            {funkcije.map((funkcija) => {
              const Icon = funkcija.icon;

              return (
                <div key={funkcija.naslov} className="bg-blue-950 p-8">
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="mb-7 text-blue-300"
                  />

                  <h3 className="text-xl font-semibold">{funkcija.naslov}</h3>

                  <p className="mt-3 leading-7 text-blue-100/75">
                    {funkcija.opis}
                  </p>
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
            Prednosti naših SCADA rešenja
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {prednosti.map((prednost) => {
              const Icon = prednost.icon;

              return (
                <div
                  key={prednost.naslov}
                  className="flex items-start gap-5 border-t-2 border-blue-700 pt-7"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="shrink-0 text-blue-700"
                  />

                  <div>
                    <h3 className="text-xl font-semibold">{prednost.naslov}</h3>

                    <p className="mt-3 leading-7 text-gray-700">
                      {prednost.opis}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* USLUGE */}
      <section className="bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Naše usluge
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {usluge.map((usluga) => {
              const Icon = usluga.icon;

              return (
                <div
                  key={usluga.naslov}
                  className="border-t-2 border-blue-700 pt-7"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="mb-6 text-blue-700"
                  />

                  <h3 className="text-xl font-semibold">{usluga.naslov}</h3>

                  <p className="mt-4 leading-8 text-gray-700">{usluga.opis}</p>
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
