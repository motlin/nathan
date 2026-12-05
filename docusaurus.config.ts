import type {Config} from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

process.title = "nathan.motlin.com";

const config: Config =
{
	title: "Nathan",
	tagline: "Games I made with my dad",
	favicon: "img/favicon.svg",

	url: "https://nathan.motlin.com",
	baseUrl: "/",

	organizationName: "motlin",
	projectName: "nathan",
	deploymentBranch: "gh-pages",
	trailingSlash: false,

	onBrokenLinks: "throw",

	i18n:
	{
		defaultLocale: "en",
		locales: ["en"],
	},

	markdown:
	{
		hooks:
		{
			onBrokenMarkdownLinks: "throw",
		},
	},

	presets: [
		[
			"classic",
			{
				docs: false,
				blog: false,
				theme:
				{
					customCss: "./src/css/custom.css",
				},
			} satisfies Preset.Options,
		],
	],

	themeConfig:
	{
		navbar:
		{
			title: "Nathan",
			logo:
			{
				alt: "Nathan Logo",
				src: "img/favicon.svg",
			},
			items: [
				{
					to: "/",
					label: "Games",
					position: "left",
					activeBaseRegex: "^/$",
				},
				{
					to: "/portfolio",
					label: "Portfolio",
					position: "left",
				},
				{
					href: "https://motlin.com",
					label: "Dad's site",
					position: "right",
				},
			],
		},
		footer:
		{
			style: "dark",
			links: [
				{
					label: "motlin.com",
					href: "https://motlin.com",
				},
				{
					label: "Levi's games",
					href: "https://levi.motlin.com",
				},
			],
		},
	} satisfies Preset.ThemeConfig,
};

export default config;
