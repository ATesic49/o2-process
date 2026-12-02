import Image from "next/image";
import Link from "next/link";

import honeywell from "@/public/imgs/PartnerHoneywell.jpeg";
import badger from "@/public/imgs/PartnerBadger.jpeg";
import lacroix from "@/public/imgs/lacroix.jpg";
import scan from "@/public/imgs/PartnerScan.jpeg";
import flow from "@/public/imgs/PartnerFlow.jpeg";
import { JSX } from "react";

export type typeListaMeni = {
	ime: string;

	desno: JSX.Element;
};

import procesnaMernaOpremaImg from "@/public/imgs/nav/procesna-merna-oprema.webp";
import upravljackoNadzorniSistemiImg from "@/public/imgs/nav/upravljacko-nadzorni-sistemi.webp";
import plcRtuImg from "@/public/imgs/nav/plc-rtu.webp";
import elektroOrmaniImg from "@/public/imgs/nav/upravljacki-elektro-ormani.webp";
import dataLogeriImg from "@/public/imgs/nav/data-logeri.jpg";
import kontroleriDisplejiFlowImg from "@/public/imgs/nav/kontroleri-displeji-flow-kompjuteri.webp";
import regulacioniVentiliImg from "@/public/imgs/nav/regulacioni-ventili.webp";
import tretmanOtpadnihVodaImg from "@/public/imgs/nav/tretman-otpadnih-voda-i-mulja.webp";
import pumpeImg from "@/public/imgs/nav/pumpe.webp";
import kompaktneCrpneStaniceImg from "@/public/imgs/nav/kompaktne-crpne-stanice.webp";
const MegaMenuSlika = ({
	src,
	alt,
	href,
	naslov,
}: {
	src: any;
	alt: string;
	href: string;
	naslov: string;
}) => {
	return (
		<Link
			href={href}
			className="group block h-full w-full"
		>
			<div className="flex h-full min-h-[320px] flex-col overflow-hidden rounded-sm border border-[#D6D8DA] bg-white">
				<div className="relative flex-1 overflow-hidden bg-[#F3F4F5]">
					<Image
						src={src}
						alt={alt}
						fill
						className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
				</div>

				<div className="flex items-center justify-between border-t border-[#E3E5E7] px-5 py-4">
					<div>
						<p className="text-sm font-semibold text-[#353638]">{naslov}</p>
						<p className="mt-1 text-xs text-[#6B6D70]">Pogledajte više</p>
					</div>

					<span className="text-xl text-[#168BAA] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
						↗
					</span>
				</div>
			</div>
		</Link>
	);
};
export const listaMenija = [
	[
		{
			ime: "Procesna Merna Oprema",
			desno: (
				<MegaMenuSlika
					src={procesnaMernaOpremaImg}
					alt="Procesna merna oprema"
					href="/proizvodi/procesna-merna-oprema"
					naslov="Procesna merna oprema"
				/>
			),
		},

		{
			ime: "Upravljačko-nadzorni sistemi",
			desno: (
				<MegaMenuSlika
					src={upravljackoNadzorniSistemiImg}
					alt="Upravljačko-nadzorni sistemi"
					href="/proizvodi/upravljacko-nadzorni-sistemi"
					naslov="Upravljačko-nadzorni sistemi"
				/>
			),
		},

		{
			ime: "PLC-RTU",
			desno: (
				<MegaMenuSlika
					src={plcRtuImg}
					alt="PLC RTU"
					href="/proizvodi/plc-rtu"
					naslov="PLC / RTU"
				/>
			),
		},

		{
			ime: "Upravljački elektro-ormani",
			desno: (
				<MegaMenuSlika
					src={elektroOrmaniImg}
					alt="Upravljački elektro-ormani"
					href="/proizvodi/upravljacki-elektro-ormani"
					naslov="Upravljački elektro-ormani"
				/>
			),
		},

		{
			ime: "Data Logeri",
			desno: (
				<MegaMenuSlika
					src={dataLogeriImg}
					alt="Data logeri"
					href="/proizvodi/data-logeri"
					naslov="Data logeri"
				/>
			),
		},

		{
			ime: "Kontroleri Displeji i Flow Kompjuteri",
			desno: (
				<MegaMenuSlika
					src={kontroleriDisplejiFlowImg}
					alt="Kontroleri, displeji i flow kompjuteri"
					href="/proizvodi/displeji-i-flow-kompjuteri"
					naslov="Kontroleri, displeji i flow kompjuteri"
				/>
			),
		},

		{
			ime: "Regulacioni Ventili",
			desno: (
				<MegaMenuSlika
					src={regulacioniVentiliImg}
					alt="Regulacioni ventili"
					href="/proizvodi/regulacioni-ventili"
					naslov="Regulacioni ventili"
				/>
			),
		},

		{
			ime: "Oprema za Tretman Otpadnih Voda i Mulja",
			desno: (
				<MegaMenuSlika
					src={tretmanOtpadnihVodaImg}
					alt="Oprema za tretman otpadnih voda i mulja"
					href="/proizvodi/oprema-za-tretman-otpadnih-voda-i-viska-mulja"
					naslov="Tretman otpadnih voda i mulja"
				/>
			),
		},

		{
			ime: "Pumpe",
			desno: (
				<MegaMenuSlika
					src={pumpeImg}
					alt="Pumpe"
					href="/proizvodi/pumpe"
					naslov="Pumpe"
				/>
			),
		},

		{
			ime: "Kompaktne Crpne Stanice",
			desno: (
				<MegaMenuSlika
					src={kompaktneCrpneStaniceImg}
					alt="Kompaktne crpne stanice"
					href="/proizvodi/kompaktne-crpne-stanice"
					naslov="Kompaktne crpne stanice"
				/>
			),
		},
	],

	[
		{
			ime: "Rešenja za efikasno upravljanje u sistemu vodosnabdevanja",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/vodosnabdevanje.webp"
					alt="Rešenja za efikasno upravljanje u sistemu vodosnabdevanja"
					href="/resenja/resenja-za-efikasno-upravljanje-u-sistemu-vodosnabdevanja"
					naslov="Rešenja za efikasno upravljanje u sistemu vodosnabdevanja"
				/>
			),
		},
		{
			ime: "Rešenja za efikasno upravljanje u kanalizacionim sistemima",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/kanalizacioni-sistemi.webp"
					alt="Rešenja za efikasno upravljanje u kanalizacionim sistemima"
					href="/resenja/resenja-za-efikasno-upravljanje-u-kanalizacionim-sistemima"
					naslov="Rešenja za efikasno upravljanje u kanalizacionim sistemima"
				/>
			),
		},
		{
			ime: "Kompaktne crpne stanice",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/kompaktne-crpne-stanice.webp"
					alt="Kompaktne crpne stanice"
					href="/resenja/kompaktne-crpne-stanice"
					naslov="Kompaktne crpne stanice"
				/>
			),
		},
		{
			ime: "Honeywell rešenja",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/honeywell-resenja.webp"
					alt="Honeywell rešenja"
					href="/resenja/honeywell-resenja"
					naslov="Honeywell rešenja"
				/>
			),
		},
		{
			ime: "Daljinski prenos podataka",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/daljinski.jpg"
					alt="Daljinski prenos podataka"
					href="/resenja/daljinski-prenos-podataka"
					naslov="Daljinski prenos podataka"
				/>
			),
		},
		{
			ime: "SCADA",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/scada.webp"
					alt="SCADA"
					href="/resenja/scada"
					naslov="SCADA"
				/>
			),
		},
		{
			ime: "Software za praćenje opreme u mreži",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/software-za-pracenje-opreme-u-mrezi.webp.jpeg"
					alt="Software za praćenje opreme u mreži"
					href="/resenja/software-za-pracenje-opreme-u-mrezi"
					naslov="Software za praćenje opreme u mreži"
				/>
			),
		},
		{
			ime: "Merenje količine materijala u silosima",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/merenje-kolicine-materijala-u-silosima.webp"
					alt="Merenje količine materijala u silosima"
					href="/resenja/merenje-kolicine-materijala-u-silosima"
					naslov="Merenje količine materijala u silosima"
				/>
			),
		},
		{
			ime: "Kontinualno merenje nivoa mulja u sedimentacionim bazenima",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/kontinualno-merenje-nivoa-mulja.webp"
					alt="Kontinualno merenje nivoa mulja u sedimentacionim bazenima"
					href="/resenja/kontinualno-merenje-nivoa-mulja-u-sedimentacionim-bazenima"
					naslov="Kontinualno merenje nivoa mulja u sedimentacionim bazenima"
				/>
			),
		},
		{
			ime: "Sistem za praćenje povratnog pranja filtera",
			desno: (
				<MegaMenuSlika
					src="/imgs/nav-resenja/sistem-za-pracenje-povratnog-pranja-filtera.webp"
					alt="Sistem za praćenje povratnog pranja filtera"
					href="/resenja/sistem-za-pracenje-povratnog-pranja-filtera"
					naslov="Sistem za praćenje povratnog pranja filtera"
				/>
			),
		},
	],

	[],

	[
		{
			ime: "Projektovanje i implementacija upravljačkih sistema",
			desno: (
				<MegaMenuSlika
					src="/imgs/inzinjering/upravljacki-sistemi.webp"
					alt="Projektovanje i implementacija upravljačkih sistema"
					href="/inzinjering/projektovanje-i-implementacija-upravljackih-sistema"
					naslov="Projektovanje i implementacija upravljačkih sistema"
				/>
			),
		},
		{
			ime: "Projektovanje i izrada procesnih instalacija",
			desno: (
				<MegaMenuSlika
					src="/imgs/inzinjering/procesne-instalacije.webp"
					alt="Projektovanje i izrada procesnih instalacija"
					href="/inzinjering/projektovanje-i-izrada-procesnih-instalacija"
					naslov="Projektovanje i izrada procesnih instalacija"
				/>
			),
		},
		{
			ime: "Konsultantske usluge",
			desno: (
				<MegaMenuSlika
					src="/imgs/inzinjering/konsultantske-usluge.webp"
					alt="Konsultantske usluge"
					href="/inzinjering/konsultantske-usluge"
					naslov="Konsultantske usluge"
				/>
			),
		},
		{
			ime: "Projektovanje, izrada i implementacija specijalnih sistema merenja",
			desno: (
				<MegaMenuSlika
					src="/imgs/inzinjering/specijalni-sistemi-merenja.webp"
					alt="Projektovanje, izrada i implementacija specijalnih sistema merenja"
					href="/inzinjering/projektovanje-izrada-i-implementacija-specijalnih-sistema-merenja"
					naslov="Projektovanje, izrada i implementacija specijalnih sistema merenja"
				/>
			),
		},
	],

	[],

	[],
	[],

	[],
];
