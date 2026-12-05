import React from "react";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import PageCards, {type PageItem} from "@site/src/components/PageCards";

const games: PageItem[] = [
	{
		title: "Capybara Run Run",
		description: "A pixel-art arcade game: help a capybara dodge the swords falling from the sky",
		link: "https://capybara.motlin.com/",
		iconUrl: "/img/capybara-favicon.svg",
		previewUrl: "https://capybara.motlin.com/og.jpg",
	},
];

export default function Home()
{
	return (
		<Layout title="Nathan's Games" description="Games Nathan made with his dad">
			<main className="container margin-vert--lg">
				<Heading as="h1">🎮 Nathan's Games</Heading>
				<p className="text--lg margin-bottom--lg">Games I made with my dad.</p>

				<PageCards pages={games} buttonLabel="Play" />
			</main>
		</Layout>
	);
}
