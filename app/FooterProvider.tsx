"use client";

import { createContext, useContext, useState } from "react";

const FooterContext = createContext({
	sakrijFooter: false,
	setSakrijFooter: (_value: boolean) => {},
});

export function FooterProvider({ children }: { children: React.ReactNode }) {
	const [sakrijFooter, setSakrijFooter] = useState(false);

	return (
		<FooterContext.Provider value={{ sakrijFooter, setSakrijFooter }}>
			{children}
		</FooterContext.Provider>
	);
}

export function useFooter() {
	return useContext(FooterContext);
}
