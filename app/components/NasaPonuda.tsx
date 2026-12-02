"use client";

import React, { useState } from "react";
import Kartica from "./Kartica";
import PouzdanPartner from "./PouzdanPartner";

const NasaPonuda = () => {
	const [hoverState1, setHoverState1] = useState(false);
	const [hoverState2, setHoverState2] = useState(false);
	const [hoverState3, setHoverState3] = useState(false);

	return (
		<div className="bg-blue-50 py-16 flex flex-col px-8 gap-16">
			<div className=" text-center">
				<h2 className="text-3xl md:text-4xl font-semibold text-blue-950">
					Naše ponude
				</h2>

				<div className="w-14 h-1 bg-blue-700 mx-auto mt-4" />
			</div>

			<div className="md:grid md:grid-cols-3 mb-12 md:mb-0 px-4  md:px-16 gap-16  w-full ">
				{/* <div className="px-6 pb-28 md:px-12 lg:px-20"> */}
				<Kartica naslov="Merno-regulaciona oprema" />
				<Kartica naslov="Industrijska Automatizacija i Sistemski Inženjering" />
				<Kartica naslov="Servisna Podrška" />
				<Kartica naslov="Specijalizovana Rešenja" />
				<Kartica
					naslov="Procesna Oprema"
					href="/proizvodi/procesna-merna-oprema"
				/>
				<Kartica naslov="Procesni Inženjering i Proizvodnja" />
			</div>

			<div className="md:grid md:grid-cols-3 pl-8">
				<PouzdanPartner
					naslov="Inovacije"
					text="Koje svakodnevni posao čine lakšim"
					tudjiState={hoverState2 || hoverState3}
					setHoverState={setHoverState1}
					color="bg-blue-500"
					index="z-[3]"
				/>

				<PouzdanPartner
					naslov="Rešenja po meri"
					text="Prilagođena konkretnim zahtevima klijenata"
					tudjiState={hoverState1 || hoverState3}
					setHoverState={setHoverState2}
					color="bg-[#94BDD0]"
					index="z-[2]"
				/>

				<PouzdanPartner
					naslov="Vrhunska oprema"
					text="Koja povećava nivo pouzdanosti i sigurnosti"
					tudjiState={hoverState1 || hoverState2}
					color="bg-[#C4DEE9]"
					setHoverState={setHoverState3}
					index="z-[1]"
				/>
			</div>
		</div>
	);
};

export default NasaPonuda;
