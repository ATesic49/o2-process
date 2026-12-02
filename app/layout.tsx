import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins, Oswald } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";
import NavBar from "./components/NavBar";
import Footer from "./Footer";
import MobileNav from "./components/MobileNav";
import { FooterProvider } from "./FooterProvider";
import ConditionalFooter from "./ConditionalFooter";
const aptos = localFont({
	src: [
		{
			path: "./fonts/Aptos.ttf",
			weight: "400",
			style: "normal",
		},
		{
			path: "./fonts/Aptos-Bold.ttf",
			weight: "700",
			style: "normal",
		},
		{
			path: "./fonts/Aptos-Italic.ttf",
			weight: "400",
			style: "italic",
		},
	],
	variable: "--font-aptos",
	display: "swap",
});
const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});
const robotoMono = Poppins({
	subsets: ["latin"],
	weight: ["100", "300", "400", "500", "600", "700"],
});
const oswald = Oswald({
	variable: "--font-osfalt",
	subsets: ["latin"],
});
const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://www.o2ps.rs"),

	title: {
		default: "O2 Process Solutions – Tailor Made Solutions",
		template: "%s | O2 Process Solutions",
	},

	description:
		"O2 Process Solutions – proizvodi, usluge i inovativna rešenja u oblasti procesnih merenja, industrijske automatizacije, procesne opreme, regulacije, nadzora i upravljanja, telemetrije i tretmana pitkih i otpadnih voda.",

	keywords: [
		"O2 Process Solutions",
		"O2PS",
		"procesna merna oprema",
		"procesna merenja",
		"industrijska automatizacija",
		"procesni inženjering",
		"SCADA sistemi",
		"telemetrija",
		"merenje protoka",
		"vodosnabdevanje",
		"tretman otpadnih voda",
		"kompaktne crpne stanice",
	],

	applicationName: "O2 Process Solutions",

	openGraph: {
		type: "website",
		locale: "sr_RS",
		siteName: "O2 Process Solutions",
		title: "O2 Process Solutions – Tailor Made Solutions",
		description:
			"Inovativna rešenja za procesna merenja, industrijsku automatizaciju, inženjering i upravljanje industrijskim procesima.",
		url: "https://www.o2ps.rs",
	},

	robots: {
		index: true,
		follow: true,
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={` ${aptos.className} ${oswald.variable}  antialiased bg-gray-50 brightness-95`}
			>
				<FooterProvider>
					<MobileNav />

					<NavBar />

					{children}
					<ConditionalFooter />
				</FooterProvider>
			</body>
		</html>
	);
}
