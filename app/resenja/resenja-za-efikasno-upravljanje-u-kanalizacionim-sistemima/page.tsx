import Link from "next/link";
import {
  ArrowUpRight,
  Activity,
  Gauge,
  Droplets,
  ShieldCheck,
  Battery,
  Radio,
  Bluetooth,
  Workflow,
} from "lucide-react";

const mogucnosti = [
  {
    naslov: "Samodijagnostika",
    icon: ShieldCheck,
  },
  {
    naslov: "Nadzor protoka, nivoa i prepunjavanja",
    icon: Gauge,
  },
  {
    naslov:
      "U kombinaciji sa specijano dizajniranim mernim profilima može da direktno meri protok",
    icon: Droplets,
  },
  {
    naslov: "Kontinualno dijagnostika sistema",
    icon: Activity,
  },
  {
    naslov: "Autonomna kontrola uzorkivača…",
    icon: Workflow,
  },
];

export default function KanalizacioniSistemiPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Rešenja za efikasno upravljanje u
            <span className="block text-blue-700">
              kanalizacionim sistemima
            </span>
          </h1>
        </div>
      </section>

      {/* SISTEM ZA PRIKUPLJANJE PODATAKA */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            Data Logeri dizajnirani da prikupljaju podatke na sistemu fekalne i
            kišne kanalizacije
          </span>

          <h2 className="mt-5 max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            Sistem za prikupljnje podataka i monitoring
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-blue-100/80">
            Inovativni i jednostavni za instalaciju, SOFREL LT i LT-US logeri
            podataka pružaju efikasno i ekonmično rešenje za daljinsko
            upravljanje i dijagnostiku kanlizacione mreže
          </p>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-2">
            {mogucnosti.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.naslov}
                  className="relative flex items-start gap-5 bg-blue-950 p-8 last:md:col-span-2 last:md:after:absolute last:md:after:left-1/2 last:md:after:top-0 last:md:after:h-full last:md:after:w-px last:md:after:bg-white/15"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="mb-7 text-blue-300"
                  />

                  <h3 className="text-xl font-semibold leading-8">
                    {item.naslov}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* UGRADNJA */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-4xl">
            GSM/GPRS logeri podataka su specijalno dizajnirani da budu
            instalirani u zatvorenim šahtovima
          </h2>

          <div className="mt-14 grid gap-14 md:grid-cols-2 lg:gap-20">
            <div>
              <ShieldCheck
                size={30}
                strokeWidth={1.5}
                className="mb-6 text-blue-700"
              />

              <p className="leading-8 text-gray-700">
                Naši LT logeri su specijalno dizajnirani da budu instalirani u
                šahtovima koji su podložni plavljenju.
              </p>

              <p className="mt-5 leading-8 text-gray-700">
                Njihovi čvrstina i veoma robustan dizajn konekcije garantuju
                potpunu vodonepropusnost (IP68). Njihov prsten za pritezanje
                omogućava korisniku pristup SIM kartici i bateriju na licu
                mesta.
              </p>
            </div>

            <div>
              <Battery
                size={30}
                strokeWidth={1.5}
                className="mb-6 text-blue-700"
              />

              <p className="leading-8 text-gray-700">
                Napaja ih litijumska baterija sa trajanjem baterije do 10
                godina.
              </p>

              <p className="mt-5 leading-8 text-gray-700">
                Njihovi GSM komunikacioni režimi (SMS ili GPRS) zasnivaju se na
                internoj anteni visokih performansi specijalno dizajnirana za
                upotrebu u zatvorenom šahtu (eksterna antena se može koristiti
                ako je prijem GSM signala i inače loš na toj lokaciji).
              </p>

              <p className="mt-5 leading-8 text-gray-700">
                Uređaji su proizvedeni po najzahtevnijim standardima kvaliteta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* POUZDANOST PRENOSA */}
      <section className="bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Radio size={30} strokeWidth={1.5} className="mb-6 text-blue-700" />

            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Pouzdanost prenosa
            </h2>
          </div>

          <div className="space-y-5 leading-8 text-gray-700">
            <p>
              Iako je pokrivenost GSM široko govoreći sasvim adekvatna iznad
              zemlje, nivo prijema se lako može smanjiti za 30 dB u podzemnim
              instalacijama, kao što su prelivne ili merne šahte.
            </p>

            <p>
              LACROIX Sofrel se oslanjao na svoju stručnost u elektronici i
              telekomunikacijama i uložio je puno u razvoj antene vrlo visoke
              performanse.
            </p>

            <p>
              SOFREL LT logeri podataka prenose svoje istorijske vrednosti i
              bilanse/izveštavanja svakog dana na jednu ili dve PCWin2 SCADA
              centralne stanice, na softver za nadzor, OPC servere ili LS web
              servere. Operater može potom izvaditi snimljene podatke i
              sastaviti svoje operativne izvještaje.
            </p>

            <p>
              Prilikom promene stanja na digitalnom ulazu (DI, prekoračenje
              nivoa zadate vrednosti, greška senzora), loger može izdati alarm
              na mobilni telefon.
            </p>
          </div>
        </div>
      </section>

      {/* INSTALACIJA I ODRŽAVANJE */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Bluetooth
              size={30}
              strokeWidth={1.5}
              className="mb-6 text-blue-700"
            />

            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Lako se instalira i koristi
            </h2>
          </div>

          <div className="space-y-5 leading-8 text-gray-700">
            <p>
              Lokalno održavanje se aktivira pomoću ključa za aktiviranje. Kada
              se aktivira, vizuelna dijagnoza sa LED dioda različitih boja vam
              omogućava da kontrolišete uključenje/isključenje, prisustvo SIM
              kartice, vezu sa GSM mrežom i nivo prijema. Veoma praktična
              Bluetooth veza omogućava tehničaru da radi na konfiguraciji a da
              pritom bude izvan šahte. On može da sprovede test GSM komunikacije
              (traži GSM operatora koji nudi najbolju pokrivenost, testira
              pozicioniranje LT u šahtu itd.). Podaci se takođe mogu obrađivati
              na sajtu putem Bluetooth veze.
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
