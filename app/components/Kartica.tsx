import Image from "next/image";
import React from "react";
import slika from "@/public/imgs/uslugaCev.jpg";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const Kartica = ({
	naslov,
	href,
	trece,
}: {
	naslov: string;
	href?: string;
	trece?: string;
}) => {
	return (
		<div className="grid grid-cols-1 gap-x-8 gap-y-14  border-2 aspect-[5/6] mb-8 md:mb-0 border-gray-900/60  relative">
			<Link
				href={href ? href : "/"}
				className="group block"
			>
				{/* SLIKA */}
				<div className="relative aspect-[16/10] overflow-hidden bg-white">
					<Image
						src={slika}
						alt={""}
						fill
						sizes="(max-width: 768px) 100vw, 50vw"
						className="object-cover transition-transform duration-700 group-hover:scale-105"
					/>

					<div className="absolute inset-0 bg-blue-950/0 transition-colors duration-300 group-hover:bg-blue-950/10" />

					{/* Strelica */}
					<div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center bg-blue-700 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
						<ArrowUpRight size={22} />
					</div>
				</div>

				{/* TEKST */}
				<div className="pt-6 flex flex-col h-11/24  justify-between  p-4">
					<h3 className="max-w-xl text-xl font-semibold leading-snug tracking-tight text-gray-900 transition-colors duration-300 group-hover:text-blue-700 md:text-2xl">
						{naslov}
					</h3>

					{/* <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
					</p> */}

					<div className=" inline-flex items-center gap-2  text-sm font-semibold text-blue-700">
						{trece ? trece : "Pogledaj više"}
						<ArrowUpRight
							size={17}
							className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
						/>
					</div>
				</div>
			</Link>
		</div>
	);
};

export default Kartica;
