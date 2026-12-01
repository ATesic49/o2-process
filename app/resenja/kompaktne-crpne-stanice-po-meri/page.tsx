import Link from "next/link";
import {
  ArrowUpRight,
  Droplets,
  Factory,
  Settings2,
  ShieldCheck,
  Wrench,
  Check,
} from "lucide-react";

const namena = [
  "Namenjene su za odvođenje atmosferskih, komunalnih i industrijskih otpadnih voda.",
  "Ugrađuju se u naseljima, delovima naselja ili kao glavne crpne stanice u manjim mestima i na svim ostalim lokacijama gde otpadne vode ne mogu da gravitiraju ka glavnim kanalizacionim kolektorima.",
  "Naše CPS funkcionišu kao sabirni bazeni i pumpne stanice koje odvode otpadne vode.",
];

const karakteristike = [
  {
    naslov: "Rešenja po meri",
    tekst:
      "Projektuju se na osnovu potreba korisnika. Svaka crpna stanica je prilagođena konkretnom zahtevu i predstavlja gotov proizvod i rešenje po meri za evakuaciju otpadnih voda.",
    icon: Settings2,
  },
  {
    naslov: "Dizajn i realizacija",
    tekst:
      "U kompaniji O2 Process Solutions nudimo kompletan dizajn, izradu i puštanje u rad CPS od strane iskusnog tima stručnjaka.",
    icon: Factory,
  },
  {
    naslov: "Elektro oprema",
    tekst:
      "Izrađujemo el. ormare i izvodimo kompletno elektro povezivanje CPS.",
    icon: Wrench,
  },
  {
    naslov: "Pouzdan rad",
    tekst:
      "Naše CPS se brzo ugrađuju,lako održavaju, efikasne su, ekonomične, bezbedne i pouzdane.",
    icon: ShieldCheck,
  },
];

export default function KompaktneCrpneStanicePoMeriPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Kompaktne crpne stanice
            <span className="block text-blue-700">po meri</span>
          </h1>

          <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-8 text-gray-700">
            CPS kao glavne crpne stanice u manjim mestima, za delove naselja, u
            industrijskim zonama i svim onim mestima gde otpadne vode ne mogu da
            gravitiraju ka glavnim kanalizacionim kolektorima.
          </p>
        </div>
      </section>

      {/* NAMENA CPS */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Čemu služe CPS?
          </h2>

          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-3">
            {namena.map((stavka) => (
              <div key={stavka} className="bg-blue-950 p-8">
                <Droplets
                  size={30}
                  strokeWidth={1.5}
                  className="mb-7 text-blue-300"
                />

                <p className="text-lg leading-8 text-blue-100">{stavka}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REŠENJA PO MERI */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-px bg-gray-300 md:grid-cols-2">
            {karakteristike.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.naslov} className="bg-blue-50 p-8">
                  <Icon
                    size={30}
                    strokeWidth={1.5}
                    className="mb-7 text-blue-700"
                  />

                  <h3 className="text-xl font-semibold">{item.naslov}</h3>

                  <p className="mt-4 leading-8 text-gray-700">{item.tekst}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REALIZOVANI PROJEKAT */}
      <section className="bg-white px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Realizovani projekat
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Kompaktna crpna stanica iz 2015. godine
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-gray-700">
              U 2015. godini ugrađena je najveća Kompaktna crpna stanica u ovom
              delu Evrope visine H = 7m, prečnika D= 1600mm, u koju su ugrađene
              pumpe i armature prečnika DN150.
            </p>
          </div>
        </div>
      </section>

      {/* DODATNE MOGUĆNOSTI */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              CPS imaju mogućnost nadogradnje
            </h2>
          </div>

          <div className="flex items-start gap-5 border-b border-gray-300 py-5">
            <Check size={19} className="mt-1 shrink-0 text-blue-700" />

            <p className="flex-1 leading-8 text-gray-700">
              Pogodne za ugradnju i puštanje u rad na projektima koji moraju da
              se izvedu u kratkom vremenskom roku.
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
