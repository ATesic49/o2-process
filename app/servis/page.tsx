"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Construction } from "lucide-react";
import UIzradi from "@/app/components/UIzradi";

export default function page() {
	useEffect(() => {
		document.body.style.overflow = "hidden";

		return () => {
			document.body.style.overflow = "";
		};
	}, []);

	return <UIzradi />;
}
