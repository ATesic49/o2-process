import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import inzenjering from "@/public/imgs/inzenje1.webp";
import inzenjering2 from "@/public/imgs/inzenje.jpg";
import inzenjering3 from "@/public/imgs/inzenje1.webp";
import inzenjering4 from "@/public/imgs/inzenje1.webp";
const slike = [
	"/imgs/inzinjering/upravljacki-sistemi.webp",
	"/imgs/inzinjering/procesne-instalacije.webp",
	"/imgs/inzinjering/konsultantske-usluge.webp",
	"/imgs/inzinjering/specijalni-sistemi-merenja.webp",
];
const oblasti = [
	{
		naslov: "Projektovanje i implementacija upravljačkih sistema",
		opis: "Razvoj i implementacija sistema za automatizaciju, nadzor i pouzdano upravljanje industrijskim procesima.",
		slika: "/imgs/inzinjering/upravljacki-sistemi.webp",
		href: "/inzenjering/projektovanje-i-implementacija-upravljackih-sistema",
	},
	{
		naslov: "Projektovanje i izrada procesnih instalacija",
		opis: "Projektovanje i realizacija procesnih instalacija prilagođenih potrebama industrijskih i infrastrukturnih postrojenja.",
		slika: "/imgs/inzinjering/procesne-instalacije.webp",
		href: "/inzenjering/projektovanje-i-izrada-procesnih-instalacija",
	},
	{
		naslov: "Konsultantske usluge",
		opis: "Stručna podrška u izboru tehnologija, planiranju i unapređenju industrijskih procesa i sistema.",
		slika: "/imgs/inzinjering/konsultantske-usluge.webp",
		href: "/inzenering/konsultantske-usluge",
	},
	{
		naslov:
			"Projektovanje, izrada i implementacija specijalnih sistema merenja",
		opis: "Razvoj i realizacija specijalizovanih mernih sistema prilagođenih konkretnim procesima i zahtevima korisnika.",
		slika: "/imgs/inzinjering/specijalni-sistemi-merenja.webp",
		href: "/inzenjering/projektovanje-izrada-i-implementacija-specijalnih-sistema-merenja",
	},
];

export default function InzinjeringPage() {
	return (
		<main className="min-h-screen bg-white text-gray-900">
			{/* HERO */}
			<section className="px-6 py-28 md:px-12 md:py-36 lg:px-20">
				<div className="mx-auto max-w-7xl text-center">
					<h1 className="mx-auto max-w-5xl text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
						Inženjering
						<span className="block text-blue-700">i tehnička rešenja</span>
					</h1>

					<p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-700">
						O2 Process Solutions pruža inženjerske usluge u oblasti industrijske
						automatizacije, procesnih instalacija i mernih sistema. Naš pristup
						zasniva se na razumevanju potreba klijenata i razvoju rešenja
						prilagođenih konkretnim industrijskim primenama.
					</p>
				</div>
			</section>

			{/* OBLASTI INŽENJERINGA */}
			<section className="bg-blue-950 px-6 py-24 text-white md:px-12 lg:px-20">
				<div className="mx-auto max-w-7xl">
					<div className="mb-14">
						<span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
							Naše usluge
						</span>

						<h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
							Oblasti inženjeringa
						</h2>

						<p className="mt-5 max-w-2xl leading-8 text-blue-100/80">
							Od projektovanja do implementacije, pružamo tehničku podršku u
							različitim fazama razvoja i realizacije industrijskih sistema.
						</p>
					</div>

					<div className="grid gap-6 md:grid-cols-2">
						{oblasti.map((oblast) => (
							<Link
								key={oblast.naslov}
								href={oblast.href}
								className="group flex flex-col overflow-hidden bg-white text-gray-900"
							>
								<div className="relative aspect-[16/10] w-full overflow-hidden bg-blue-100">
									<Image
										src={oblast.slika}
										alt={oblast.naslov}
										fill
										sizes="(max-width: 768px) 100vw, 50vw"
										className="object-cover transition-transform duration-700 group-hover:scale-105"
									/>

									<div className="absolute inset-0 bg-blue-950/10 transition-colors duration-500 group-hover:bg-transparent" />
								</div>

								<div className="flex flex-1 flex-col p-7 md:p-8">
									<div className="flex items-start justify-between gap-5">
										<h3 className="max-w-md text-xl font-semibold tracking-tight md:text-2xl">
											{oblast.naslov}
										</h3>

										<ArrowUpRight
											size={24}
											strokeWidth={1.5}
											className="shrink-0 text-blue-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
										/>
									</div>

									<p className="mt-4 flex-1 leading-7 text-gray-600">
										{oblast.opis}
									</p>

									<span className="mt-7 text-sm font-semibold text-blue-700">
										Saznajte više
									</span>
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
