import Link from "next/link";
import {
  ArrowUpRight,
  Radio,
  ShieldCheck,
  Zap,
  Signal,
  Battery,
  Wifi,
  Activity,
  Settings2,
  ChartNoAxesCombined,
} from "lucide-react";

const karakteristike = [
  {
    naslov: "Komunikacioni Protokoli",
    opis: "Koristimo RS232, RS485, Ethernet, WiFi, Bluetooth i LoRa za prenos podataka na velike udaljenosti.",
    icon: Radio,
  },
  {
    naslov: "Sigurnost",
    opis: "Primena kodiranja podataka i autentifikacije korisnika za zaštitu informacija.",
    icon: ShieldCheck,
  },
  {
    naslov: "Pouzdanost i Brzina",
    opis: "Stabilan prenos podataka sa minimalnim gubicima i visokom brzinom.",
    icon: Zap,
  },
];

const loraPrednosti = [
  {
    naslov: "Velika Pokrivenost",
    opis: "Pokriva udaljenosti do 15 km u ruralnim i do 3 km u urbanim područjima.",
    icon: Signal,
  },
  {
    naslov: "Niska Potrošnja Energije",
    opis: "Dugotrajno trajanje baterije, do 10 godina.",
    icon: Battery,
  },
  {
    naslov: "Visoka Pouzdanost",
    opis: "Otpornost na ometanja i stabilna veza.",
    icon: Wifi,
  },
];

const primene = [
  {
    naslov: "Nadzor Procesa",
    opis: "Realno-vremenski nadzor parametara kao što su temperatura, pritisak i protok.",
    icon: Activity,
  },
  {
    naslov: "Automatizacija",
    opis: "Upravljanje uređajima poput ventilatora, ventila i pumpnih sistema.",
    icon: Settings2,
  },
  {
    naslov: "Analiza Podataka",
    opis: "Optimizacija performansi i identifikacija problema.",
    icon: ChartNoAxesCombined,
  },
];

export default function DaljinskiPrenosPodatakaPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Daljinski prenos
            <span className="block text-blue-700">podataka</span>
          </h1>

          <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-8 text-gray-700">
            U kompaniji <strong>O2 Process Solutions d.o.o. Beograd</strong>,
            koristimo napredne tehnologije za daljinski prenos podataka kako
            bismo osigurali efikasan nadzor i upravljanje industrijskim
            procesima.
          </p>
        </div>
      </section>

      {/* KLJUČNE KARAKTERISTIKE */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            Ključne Karakteristike Daljinskog Prenosa Podataka
          </h2>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-3">
            {karakteristike.map((item) => {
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

      {/* LORA SISTEMI */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            LoRa Sistemi
          </h2>

          <p className="mt-7 max-w-4xl leading-8 text-gray-700">
            LoRa (Long Range Radio) tehnologija omogućava daljinski prenos
            podataka na velike udaljenosti uz nisku potrošnju energije.
            Prednosti LoRa sistema uključuju:
          </p>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {loraPrednosti.map((item) => {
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

      {/* PRIMENA I PREDNOSTI */}
      <section className="bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Primena i Prednosti
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {primene.map((item) => {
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
