import Link from "next/link";
import { ArrowUpRight, Waves, Activity } from "lucide-react";

export default function PracenjePovratnogPranjaFilteraPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* UVOD */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="mx-auto max-w-5xl text-center text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
            Sistem za Praćenje
            <span className="block text-blue-700">
              Povratnog Pranja Filtera
            </span>
          </h1>
        </div>
      </section>

      {/* PRAĆENJE PROCESA */}
      <section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Waves size={30} strokeWidth={1.5} className="mb-6 text-blue-300" />

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Praćenje procesa povratnog pranja filtera
            </h2>
          </div>

          <div>
            <p className="leading-8 text-blue-100/80">
              Badgermeter FilterSmart je napredni sistem za praćenje procesa
              povratnog pranja filtera “backwash”, koji pruža precizna merenja
              ključnih parametara kao što su ekspanzija medijuma i zamućenje. Za
              razliku od tradicionalnih metoda koje se oslanjaju na protok i
              vreme, Badgermeter FilterSmart omogućava operatorima da tačno
              prate i optimizuju rad filterskog postrojenja uz pomoć 24/7
              monitoringa. Ovaj sistem eliminiše potrebu za obimnim ručnim
              prikupljanjem podataka, štedeći vreme i resurse.
            </p>
          </div>
        </div>
      </section>

      {/* EFIKASNOST I OPTIMIZACIJA */}
      <section className="bg-blue-50 px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Activity
              size={30}
              strokeWidth={1.5}
              className="mb-6 text-blue-700"
            />

            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Efikasnost i optimizacija rada filtera
            </h2>
          </div>

          <div>
            <p className="leading-8 text-gray-700">
              Badgermeter FilterSmart je jednostavan za upotrebu, omogućava
              smanjenje potrošnje vode, uštede u trajanju procesa povratnog
              pranja, kao i produženo vreme rada filtera. Takođe, sistem pomaže
              u otkrivanju skrivenih problema kao što su formiranje grudvi od
              blata, curenje ventila ili neispravan rad pumpi.Sa visokom
              ponovljivošću merenja zamućenosti, Badgermeter FilterSmart
              pokazuje izuzetnu pouzdanost u radu, sa senzorima koji ne
              zahtevaju kalibraciju. Pored toga, uređaj se lako prilagođava
              promenama temperature vode i pomaže u optimizaciji protoka
              vazduha. Sa svim ovim prednostima, FilterSmart omogućava
              efikasnije upravljanje filterima, uštede u vodi i energiji, te
              poboljšava celokupnu efikasnost postrojenja za tretman vode.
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
