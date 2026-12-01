import Link from "next/link";
import Image from "next/image";

import o from "@/public/imgs/O.svg";
import dva from "@/public/imgs/2.svg";

export default function Footer() {
	return (
		<footer className="bg-gray-900 text-gray-300 px-8">
			<div className="max-w-7xl mx-auto px-6 py-2">
				<div className="flex flex-col md:flex-row items-end justify-between gap-5">
					<Link
						href="/"
						className="flex items-end gap-1 brightness-0 invert-90 pt-1"
					>
						<Image
							src={o}
							alt="O"
							width={10}
							height={50.48}
							className="w-[20px] h-[50.48px]"
						/>

						<Image
							src={dva}
							alt="2"
							width={8.34}
							height={16}
							className="w-[8.34px] h-[16px] mb-[5.2px]"
						/>
					</Link>

					<nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
						{[
							{ name: "Početna", href: "/" },
							{ name: "Proizvodi", href: "/proizvodi" },
							{ name: "O nama", href: "/o-nama" },
							{ name: "Kontakt", href: "/kontakt" },
						].map((item) => (
							<Link
								key={item.href}
								href={item.href}
								className="hover:text-green-300 transition-colors"
							>
								{item.name}
							</Link>
						))}
					</nav>
				</div>

				<div className="border-t border-gray-800 mt-4 pt-4 text-center text-xs text-gray-400">
					© {new Date().getFullYear()} O₂ Process Solutions. Sva prava
					zadržana.
				</div>
			</div>
		</footer>
	);
}
