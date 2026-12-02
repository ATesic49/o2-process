import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";

const fotografije = [
	{
		src: "/imgs/inzinjering/projektovanje-i-izrada-procesnih-instalacija/01.webp",
		alt: "Merna oprema na industrijskim cevovodima",
		izvor: "FHB 2024, slajd 9",
	},
	{
		src: "/imgs/inzinjering/projektovanje-i-izrada-procesnih-instalacija/02.webp",
		alt: "Ugrađena merna oprema na cevovodu",
		izvor: "FHB 2024, slajd 10",
	},
	{
		src: "/imgs/inzinjering/projektovanje-i-izrada-procesnih-instalacija/03.webp",
		alt: "Industrijski procesni cevovodi",
		izvor: "Sajam voda 2025, slajd 11",
	},
	{
		src: "/imgs/inzinjering/projektovanje-i-izrada-procesnih-instalacija/04.webp",
		alt: "Merna oprema instalirana na cevovodu",
		izvor: "Sajam voda 2026, slajd 8",
	},
	{
		src: "/imgs/inzinjering/projektovanje-i-izrada-procesnih-instalacija/05.webp",
		alt: "Merač protoka u spoljnoj instalaciji",
		izvor: "Sajam voda 2025, slajd 12",
	},
];

export default function Page() {
	const [uvodna, prva, druga, treca, cetvrta] = fotografije;

	return (
		<main className="min-h-screen bg-white text-gray-900">
			{/* EDITORIJALNI HERO: naslov i glavna fotografija */}
			<section className="overflow-hidden bg-white px-6 pb-20 pt-16 md:px-12 md:pb-28 md:pt-24 lg:px-20">
				<div className="mx-auto max-w-7xl">
					<Link
						href="/inzenjering"
						className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-blue-700"
					>
						<ArrowLeft size={16} /> Inženjering
					</Link>
					<div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
						<div className="lg:col-span-5">
							<span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
								<span className="h-px w-9 bg-blue-700" />
								Procesna infrastruktura
							</span>
							<h1 className="mt-7 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
								Projektovanje i izrada
								<span className="mt-2 block text-blue-700">
									procesnih instalacija
								</span>
							</h1>
							<p className="mt-7 max-w-lg text-base leading-8 text-gray-700 md:text-lg">
								Od projektovanja i povezivanja cevovoda do integracije merne i
								procesne opreme u funkcionalne industrijske sisteme.
							</p>
							<a
								href="#galerija"
								className="mt-9 inline-flex items-center gap-4 border-b border-blue-700 pb-2 text-sm font-semibold text-blue-700 transition-all hover:gap-6"
							>
								Pogledajte fotografije <ArrowUpRight size={18} />
							</a>
						</div>
						<div className="relative lg:col-span-7">
							<div className="relative aspect-[16/10] overflow-hidden bg-blue-100">
								<Image
									src={uvodna.src}
									alt={uvodna.alt}
									fill
									priority
									sizes="(max-width: 1024px) 100vw, 58vw"
									className="object-cover"
								/>
							</div>
							<div className="absolute -bottom-5 -left-5 hidden bg-blue-950 px-7 py-5 text-white md:block">
								<span className="block text-3xl font-semibold tracking-tight">
									01 / 05
								</span>
								<span className="mt-1 block text-xs uppercase tracking-[0.17em] text-blue-300">
									Fotografije iz prakse
								</span>
							</div>
							<p className="mt-5 text-sm text-gray-600 md:pl-36">
								{uvodna.alt}
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* VIZUELNA PRIČA: dve velike fotografije na svetloj pozadini */}
			<section
				id="galerija"
				className="bg-blue-50 px-6 py-20 md:px-12 md:py-28 lg:px-20"
			>
				<div className="mx-auto max-w-7xl">
					<div className="mb-12 grid gap-5 md:grid-cols-2 md:items-end">
						<div>
							<span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
								Izabrane reference
							</span>
							<h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight md:text-5xl">
								Instalacije u stvarnim uslovima
							</h2>
						</div>
						<p className="max-w-md leading-8 text-gray-700 md:justify-self-end">
							Cevovodi, armatura i merna oprema u različitim industrijskim i
							infrastrukturnim postrojenjima.
						</p>
					</div>
					<div className="grid gap-10 lg:grid-cols-12 lg:gap-9">
						<figure className="group lg:col-span-7">
							<div className="relative aspect-[16/10] overflow-hidden bg-blue-100">
								<Image
									src={prva.src}
									alt={prva.alt}
									fill
									sizes="(max-width: 1024px) 100vw, 60vw"
									className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
								/>
							</div>
							<figcaption className="mt-4 flex items-start justify-between gap-3">
								<span className="text-sm font-semibold text-gray-900">
									{prva.alt}
								</span>
								<span className="shrink-0 text-xs text-gray-600">02 / 05</span>
							</figcaption>
						</figure>
						<figure className="group lg:col-span-5 lg:pt-16">
							<div className="relative aspect-[16/10] overflow-hidden bg-blue-100">
								<Image
									src={druga.src}
									alt={druga.alt}
									fill
									sizes="(max-width: 1024px) 100vw, 40vw"
									className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
								/>
							</div>
							<figcaption className="mt-4 flex items-start justify-between gap-3">
								<span className="text-sm font-semibold text-gray-900">
									{druga.alt}
								</span>
								<span className="shrink-0 text-xs text-gray-600">03 / 05</span>
							</figcaption>
						</figure>
					</div>
				</div>
			</section>

			{/* ZAVRŠNI VIZUELNI BLOK */}
			<section className="bg-blue-950 px-6 py-20 text-white md:px-12 md:py-28 lg:px-20">
				<div className="mx-auto max-w-7xl">
					<div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
						<div>
							<span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
								Detalji iz prakse
							</span>
							<h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
								Detalji realizacije
							</h2>
						</div>
						<p className="max-w-md leading-7 text-blue-100/75">
							Primeri ugrađene opreme i mernih mesta iz prezentovanih projekata.
						</p>
					</div>
					<div className="grid gap-8 md:grid-cols-2">
						{[treca, cetvrta].map((fotografija, i) => (
							<figure
								key={fotografija.src}
								className="group"
							>
								<div className="relative aspect-[16/10] overflow-hidden bg-blue-900">
									<Image
										src={fotografija.src}
										alt={fotografija.alt}
										fill
										sizes="(max-width: 768px) 100vw, 50vw"
										className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
									/>
								</div>
								<figcaption className="mt-5 flex items-start justify-between gap-4 border-t border-white/20 pt-4">
									<span className="text-base font-medium">
										{fotografija.alt}
									</span>
									<span className="text-xs text-blue-300">0{i + 4} / 05</span>
								</figcaption>
							</figure>
						))}
					</div>
					<div className="mt-16 flex flex-col gap-5 border-t border-white/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
						<Link
							href="/inzenjering"
							className="inline-flex items-center gap-3 text-sm font-semibold text-blue-300 transition-colors hover:text-white"
						>
							<ArrowLeft size={17} /> Sve oblasti inženjeringa
						</Link>
						<Link
							href="/inzenjering/konsultantske-usluge"
							className="inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-blue-300"
						>
							Sledeća oblast: Konsultantske usluge <ArrowRight size={18} />
						</Link>
					</div>
				</div>
			</section>

			{/* STANDARDNA KONTAKT SEKCIJA */}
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
						Kontaktirajte nas <ArrowUpRight size={20} />
					</Link>
				</div>
			</section>
		</main>
	);
}
