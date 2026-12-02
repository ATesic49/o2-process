"use client";

import o from "@/public/imgs/O.svg";
import dva from "@/public/imgs/2.svg";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { listaMenija } from "./listeMenija";
import { ArrowLeft, ArrowRight } from "lucide-react";

const linkovi = [
	"proizvodi",
	"rešenja",
	"servis",
	"inženjering",
	"partneri",
	"industrije",
	"o nama",
	"kontakt",
];

function handleSlug(text: string): string {
	return text
		.toLowerCase()
		.replace(/đ/g, "dj")
		.replace(/š/g, "s")
		.replace(/č/g, "c")
		.replace(/ć/g, "c")
		.replace(/ž/g, "z")
		.replace(/[^a-z0-9\s-]/g, "")
		.trim()
		.replace(/[\s-]+/g, "-");
}

function handleCategorySlug(text: string): string {
	if (text === "inženjering") return "inzenjering";
	return handleSlug(text);
}

export default function MobileNav() {
	const pathname = usePathname();

	const [otvoren, setOtvoren] = useState(false);
	const [aktivna, setAktivna] = useState<number | null>(null);

	// Zatvaranje menija pri promeni stranice
	useEffect(() => {
		setOtvoren(false);
		setAktivna(null);
	}, [pathname]);

	// Zaključavanje pozadinskog scroll-a i Escape taster
	useEffect(() => {
		if (!otvoren) return;

		const previousBody = document.body.style.overflow;
		const previousHtml = document.documentElement.style.overflow;

		document.body.style.overflow = "hidden";
		document.documentElement.style.overflow = "hidden";

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setOtvoren(false);
				setAktivna(null);
			}
		};

		window.addEventListener("keydown", handleEscape);

		return () => {
			document.body.style.overflow = previousBody;
			document.documentElement.style.overflow = previousHtml;
			window.removeEventListener("keydown", handleEscape);
		};
	}, [otvoren]);

	const zatvori = () => {
		setOtvoren(false);
		setAktivna(null);
	};

	const toggle = () => {
		if (otvoren) {
			zatvori();
		} else {
			setOtvoren(true);
			setAktivna(null);
		}
	};

	const aktivnaKategorija = aktivna !== null ? linkovi[aktivna] : null;

	const aktivnaLista = aktivna !== null ? listaMenija[aktivna] : null;

	return (
		<header className="fixed left-0 top-0 z-50 w-full bg-gray-700 text-white lg:hidden">
			{/* GORNJI NAVBAR */}
			<div className="relative z-20 flex h-16 items-center justify-between border-b border-white/10 px-6">
				<Link
					href="/"
					onClick={zatvori}
					aria-label="O2 Process Solutions - Početna"
					className="flex items-end gap-1 py-6 font-logo font-bold duration-200"
				>
					<Image
						src={o}
						alt="O"
						width={25.02}
						height={63.22}
						className="inline h-[63px] w-[25px]"
					/>

					<Image
						src={dva}
						alt="2"
						width={12.84}
						height={20}
						className="box-content inline-block h-[20px] w-[10.84px] py-[6px]"
					/>
				</Link>

				{/* HAMBURGER */}
				<button
					type="button"
					onClick={toggle}
					aria-label={otvoren ? "Zatvori meni" : "Otvori meni"}
					aria-expanded={otvoren}
					aria-controls="mobile-menu"
					className="relative flex h-10 w-10 items-center justify-center"
				>
					<span
						className={`absolute h-0.5 w-7 bg-white transition-all duration-300 ${
							otvoren ? "rotate-45" : "-translate-y-2"
						}`}
					/>

					<span
						className={`absolute h-0.5 w-7 bg-white transition-opacity duration-200 ${
							otvoren ? "opacity-0" : "opacity-100"
						}`}
					/>

					<span
						className={`absolute h-0.5 w-7 bg-white transition-all duration-300 ${
							otvoren ? "-rotate-45" : "translate-y-2"
						}`}
					/>
				</button>
			</div>

			{/* MOBILNI MENI */}
			<AnimatePresence>
				{otvoren && (
					<motion.div
						id="mobile-menu"
						initial={{ opacity: 0, y: -15 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -15 }}
						transition={{ duration: 0.22 }}
						className="fixed inset-x-0 bottom-0 top-16 z-10 h-[calc(100dvh-4rem)] overflow-y-auto overscroll-y-contain bg-gray-200 text-gray-900 touch-pan-y [-webkit-overflow-scrolling:touch]"
						style={{ WebkitOverflowScrolling: "touch" }}
					>
						<div className="flex min-h-full flex-col px-6 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
							<AnimatePresence
								mode="wait"
								initial={false}
							>
								{aktivna === null ? (
									/* GLAVNI MENI */
									<motion.div
										key="glavni"
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: -20 }}
										transition={{ duration: 0.18 }}
										className="flex flex-col"
									>
										<p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-gray-600">
											Navigacija
										</p>

										{linkovi.map((link, index) => {
											const podmeni = listaMenija[index];

											const imaPodmeni =
												Array.isArray(podmeni) && podmeni.length > 1;

											const href = `/${handleCategorySlug(link)}`;

											return (
												<div
													key={link}
													className="border-b border-gray-300"
												>
													<div className="flex items-center justify-between gap-3">
														<Link
															href={href}
															onClick={zatvori}
															className="flex-1 py-4 text-2xl font-semibold capitalize transition-colors hover:text-blue-700"
														>
															{link}
														</Link>

														{imaPodmeni && (
															<button
																type="button"
																onClick={() => setAktivna(index)}
																aria-label={`Otvori podmeni: ${link}`}
																className="flex h-12 w-12 shrink-0 items-center justify-center text-blue-700 transition-transform active:translate-x-1"
															>
																<ArrowRight
																	size={24}
																	strokeWidth={1.5}
																/>
															</button>
														)}
													</div>
												</div>
											);
										})}
									</motion.div>
								) : (
									/* PODMENI */
									<motion.div
										key={`podmeni-${aktivna}`}
										initial={{ opacity: 0, x: 25 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: 25 }}
										transition={{ duration: 0.18 }}
										className="flex flex-col"
									>
										<button
											type="button"
											onClick={() => setAktivna(null)}
											className="mb-8 flex w-fit items-center gap-3 text-sm font-semibold text-blue-700"
										>
											<ArrowLeft
												size={20}
												strokeWidth={1.5}
											/>
											Nazad
										</button>

										{aktivnaKategorija && (
											<Link
												href={`/${handleCategorySlug(aktivnaKategorija)}`}
												onClick={zatvori}
												className="mb-6 text-3xl font-bold capitalize text-gray-900"
											>
												{aktivnaKategorija}
											</Link>
										)}

										<div className="flex flex-col">
											{aktivnaLista?.map((item, i) => {
												const category = handleCategorySlug(
													aktivnaKategorija ?? "",
												);

												const slug = handleSlug(item.ime);

												return (
													<Link
														key={`${category}-${i}`}
														href={`/${category}/${slug}`}
														onClick={zatvori}
														className="flex items-center justify-between gap-4 border-b border-gray-300 py-4 text-lg font-medium text-gray-700 transition-colors hover:text-blue-700"
													>
														<span>{item.ime}</span>

														<ArrowRight
															size={17}
															strokeWidth={1.5}
															className="shrink-0 text-blue-700"
														/>
													</Link>
												);
											})}
										</div>
									</motion.div>
								)}
							</AnimatePresence>

							{/* FOOTER */}
							<div className="mt-auto pt-12">
								<div className="border-t border-gray-300 pt-6">
									<p className="font-logo text-3xl font-bold text-gray-900">
										O2
									</p>

									<p className="mt-2 text-xs tracking-widest text-gray-600">
										PROCESS SOLUTIONS
									</p>
								</div>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</header>
	);
}
