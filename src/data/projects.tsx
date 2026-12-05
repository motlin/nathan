import React from "react";
import {FaGamepad} from "react-icons/fa6";
import portfolioData from "./portfolio.json";

const iconMap: Record<string, React.JSX.Element> =
{
	FaGamepad: <FaGamepad size={24} />,
};

interface Link
{
	url: string;
	label: string;
}

export interface Project
{
	id: string;
	name: string;
	repoUrl: string;
	description: string;
	links: Link[];
	techStack?: string[];
	features?: string[];
	iconUrl?: string;
	language?: string;
}

export interface ProjectSection
{
	id: string;
	title: string;
	icon: React.JSX.Element;
	projects: Project[];
}

// oxlint-disable-next-line oxc/no-map-spread -- Copies rather than mutates the shared imported portfolio JSON.
export const projectSections: ProjectSection[] = portfolioData.sections.map((section) => (
{
	...section,
	icon: iconMap[section.icon],
}));
