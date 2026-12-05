import React from "react";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import {ProjectSection} from "@site/src/components/portfolio/ProjectSection";
import {projectSections} from "@site/src/data/projects";

export default function Portfolio()
{
	return (
		<Layout title="Portfolio" description="Games Nathan made with his dad">
			<main className="container margin-vert--lg">
				<Heading as="h1">Portfolio</Heading>
				<p className="text--lg margin-bottom--lg">Games I made with my dad.</p>

				{projectSections.map((section) => (
					<ProjectSection key={section.id} section={section} />
				))}
			</main>
		</Layout>
	);
}
