import { MapPin, Phone, Smartphone, Mail, Globe } from "lucide-react";

const kontakt = [
	{
		naziv: "Adresa",
		vrednost: "Jurija Gagarina 170 11073 Beograd",
		icon: MapPin,
	},

	{
		naziv: "Telefon",
		vrednost: "+381 11 22 898 15",
		icon: Phone,
	},
	{
		naziv: "Mobilni telefon",
		vrednost: "+381 65 8665 722",
		icon: Smartphone,
	},
	{
		naziv: "Email",
		vrednost: "o2ps@o2ps.rs",
		icon: Mail,
	},
];

export default function KontaktSekcija() {
	return (
		<section className="bg-blue-50 px-6 py-24 text-blue-950 md:px-12 lg:px-20">
			<div className="mx-auto max-w-7xl">
				<div className="mb-14">
					<span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
						O2 Process Solutions
					</span>

					<h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
						Kontaktirajte nas
					</h2>

					<p className="mt-5 max-w-2xl leading-8 text-blue-950/70">
						Kontakt informacije
					</p>
				</div>

				<div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
					{kontakt.map((item) => {
						const Icon = item.icon;

						return (
							<div
								key={item.naziv}
								className="border-t-2 border-blue-800 pt-7"
							>
								<Icon
									size={28}
									strokeWidth={1.5}
									className="mb-6 text-blue-700"
								/>

								<h3 className="text-sm font-semibold uppercase tracking-wider text-blue-950/50">
									{item.naziv}
								</h3>

								<p className="mt-3 text-lg font-medium">{item.vrednost}</p>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
