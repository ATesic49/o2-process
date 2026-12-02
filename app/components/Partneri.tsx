import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import badger from "@/public/imgs/PartnerBadger.jpeg";
import honey from "@/public/imgs/PartnerHoneywell.jpeg";
import lac from "@/public/imgs/lacroix.jpg";
import scan from "@/public/imgs/PartnerScan.jpeg";
import flow from "@/public/imgs/PartnerFlow.jpeg";
import ati from "@/public/imgs/ati.png";
import jungPumpen from "@/public/imgs/jung-pumpen.png";
import samoa from "@/public/imgs/samoa.png";
const partners = [
	{
		name: "Honeywell",
		image: "/imgs/PartnerHoneywell.jpeg",
		description: "Industrijska merna instrumentacija.",
		href: "https://www.dinel.cz",
	},

	{
		name: "Badger Meter",
		image: badger,
		description: "Sistemi za merenje protoka.",
		href: "https://www.badgermeter.com",
	},
	{
		name: "S::CAN",
		image: scan,
		description: "Sistemi za analizu kvaliteta vode.",
		href: "https://www.s-can.at",
	},
	{
		name: "ATI",
		image: ati,
		description: "Merila protoka.",
		href: "https://www.badgermeter.com/products/water-quality-monitoring/ati/",
	},
	{
		name: "Flow-Tronic",
		image: flow,
		description: "Merila protoka.",
		href: "https://www.flow-tronic.com",
	},
	{
		name: "Lacroix",
		image: lac,
		description: "Daljinski nadzor i upravljanje.",
		href: "https://www.lacroix-group.com",
	},
	{
		name: "Jung Pumpen",
		image: jungPumpen,
		description: "Daljinski nadzor i upravljanje.",
		href: "https://www.jung-pumpen.de/en/",
	},
	{
		name: "samoa",

		image: samoa,
		description: "Daljinski nadzor i upravljanje.",
		href: "https://www.samoaindustrial.com/en",
	},
];

export default function Partners() {
	return (
		<section className="bg-gray-100 py-16 md:py-24">
			<div className="max-w-7xl mx-auto px-6">
				<div className="mb-12 text-center">
					<h2 className="text-3xl md:text-4xl font-semibold text-blue-950">
						Naši partneri
					</h2>

					<div className="w-14 h-1 bg-blue-700 mx-auto mt-4" />
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
					{partners.map((partner) => (
						<article
							key={partner.name}
							className="group bg-white border border-gray-200 hover:border-green-300 transition-colors duration-300 flex flex-col p-6"
						>
							<div className="relative w-full h-24 mb-6">
								<Image
									src={partner.image}
									alt={partner.name}
									fill
									sizes="(max-width: 640px) 90vw, 300px"
									className="object-contain p-3"
								/>
							</div>

							<div className="border-t border-gray-200 pt-5 flex flex-col flex-1">
								<h3 className="text-xl font-semibold text-blue-950">
									{partner.name}
								</h3>

								<p className="text-gray-600 text-sm mt-2 mb-5">
									{partner.description}
								</p>

								<a
									href={partner.href}
									target="_blank"
									rel="noopener noreferrer"
									className="mt-auto flex items-center gap-2 text-sm text-green-700 w-fit"
								>
									Posetite sajt
									<ArrowUpRight
										size={16}
										className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
									/>
								</a>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
