import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  FlaskConical,
  ChartNoAxesCombined,
  Cpu,
  Monitor,
  Fuel,
  Gauge,
  BadgeCheck,
  Lightbulb,
  SlidersHorizontal,
  Headset,
} from "lucide-react";

const procesniInstrumenti = [
  {
    naslov: "Bezpapirni pisači",
    opis: "omogućavaju efikasno upravljanje podacima bez potrebe za papirom, koristeći digitalne tehnologije.",
    icon: FileText,
  },
  {
    naslov: "Analitički Instrumenti i Senzori",
    opis: "Merenje kritičnih parametara procesa kao što su pH/ORP, disolventni kiseonik, ugljen-dioksid i provodljivost.",
    icon: FlaskConical,
  },
  {
    naslov: "Rekorderi",
    opis: "Kružni i bezpapirni rekorderi za zapis parametara procesa.",
    icon: ChartNoAxesCombined,
  },
  {
    naslov: "PLC i RTU",
    opis: "Industrijski kontroleri i programeri za precizno i pouzdano upravljanje temperaturama i promenljivim faktorima.",
    icon: Cpu,
  },
  {
    naslov: "SCADA",
    opis: "sistem nadzora i upravljanja procesima.",
    icon: Monitor,
  },
];

const sistemi = [
  {
    naslov: "Sistemi za Merenje Nafte i Gasa",
    opis: "Precizna merenja za transfer nafte i gasa između kupaca i prodavaca.",
    icon: Fuel,
  },
  {
    naslov: "Sistemi za Merenje Pritiska, Temperature, Nivoa i Protoka",
    opis: "Upravljanje i sigurnost u industrijskim postrojenjima.",
    icon: Gauge,
  },
];

const prednosti = [
  {
    naslov: "Kvalitet i Pouzdanost",
    opis: "Svi Honeywell proizvodi prolaze rigorozne testove kako bi obezbedili vrhunske performanse.",
    icon: BadgeCheck,
  },
  {
    naslov: "Inovativna Tehnologija",
    opis: "Koristeći najnovija tehnološka dostignuća, Honeywell rešenja pružaju maksimalnu efikasnost i sigurnost.",
    icon: Lightbulb,
  },
  {
    naslov: "Prilagodljivost",
    opis: "Naša rešenja su prilagođena specifičnim potrebama i zahtevima različitih industrija.",
    icon: SlidersHorizontal,
  },
  {
    naslov: "Podrška i Servis",
    opis: "Naš tim stručnjaka je uvek na raspolaganju za konsultacije, podršku i održavanje.",
    icon: Headset,
  },
];

export default function HoneywellResenjaPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Honeywell <span className="text-blue-700">rešenja</span>
          </h1>

          <div className="mx-auto mt-8 max-w-4xl space-y-5 text-center text-lg leading-8 text-gray-700">
            <p>
              <strong>O2 Process Solutions d.o.o. Beograd</strong> je sistem
              integrator za <strong>Honeywell</strong> (PMC). Pružamo širok
              spektar vrhunskih Honeywell rešenja koja zadovoljavaju različite
              industrijske potrebe. Honeywell je sinonim za kvalitet, pouzdanost
              i inovacije.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESNI INSTRUMENTI */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            Honeywell Program
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Procesni Instrumenti
          </h2>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-2">
            {procesniInstrumenti.map((item) => {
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

      {/* SISTEMI ZA MERENJE I KONTROLU */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Sistemi za Merenje i Kontrolu
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:gap-20">
            {sistemi.map((item) => {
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

                  <h3 className="text-2xl font-semibold">{item.naslov}</h3>

                  <p className="mt-4 leading-8 text-gray-700">{item.opis}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PREDNOSTI */}
      <section className="bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Prednosti Honeywell Rešenja
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {prednosti.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.naslov}
                  className="flex items-start gap-5 border-t-2 border-blue-700 pt-7"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="shrink-0 text-blue-700"
                  />

                  <div>
                    <h3 className="text-xl font-semibold">{item.naslov}</h3>

                    <p className="mt-3 leading-7 text-gray-700">{item.opis}</p>
                  </div>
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
              Kontaktirajte nas
            </h2>

            <p className="mt-4 max-w-xl leading-relaxed text-gray-600">
              Ukoliko imate bilo kakva pitanja ili su vam potrebne dodatne
              informacije, slobodno nas kontaktirajte. Naš tim je tu da vam
              pomogne u izboru najprikladnijih Honeywell rešenja za vaše
              potrebe.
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
