"use client";

import Footer from "./Footer";
import { useFooter } from "./FooterProvider";

export default function ConditionalFooter() {
	const { sakrijFooter } = useFooter();

	return sakrijFooter ? null : <Footer />;
}
