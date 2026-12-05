import React from "react";
import styles from "./ProjectCard.module.css";
import {Project} from "../../data/projects";
import {FaGithub, FaGamepad} from "react-icons/fa6";
import {SiTypescript, SiReact} from "react-icons/si";
import Link from "@docusaurus/Link";

interface ProjectCardProps
{
	project: Project;
}

const languageIcons: Record<string, React.ComponentType> =
{
	TypeScript: SiTypescript,
};

const techStackIcons: Record<string, React.ComponentType> =
{
	React: SiReact,
};

function renderIconForKey(icons: Partial<Record<string, React.ComponentType>>, key: string | undefined)
{
	const icon = key ? icons[key] : undefined;
	if (!icon) return null;
	return <span className={styles.linkIcon}>{React.createElement(icon)}</span>;
}

export function ProjectCard({project}: ProjectCardProps): React.JSX.Element
{
	const playLink = project.links.find((link) => link.label === "Play");
	const mainLink = playLink?.url ?? project.repoUrl;

	const links = project.links;

	const handleCardClick = (e: React.MouseEvent) =>
	{
		// Don't navigate if clicking on text or interactive elements
		const target = e.target;
		if (window.getSelection()?.toString())
		{
			return;
		}
		if (
			target instanceof Element &&
			(target.tagName === "A" || target.closest("a") || target.classList.contains(styles.matrixBadge))
		)
		{
			return;
		}

		window.open(mainLink, "_blank", "noopener,noreferrer");
	};

	return (
		// oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- Mouse and touch only today; keyboard support would be a behavior change.
		<div className={styles.projectCard} onClick={handleCardClick}>
			<div className={styles.project}>
				<div className={styles.projectContent}>
					<div className={styles.projectHeader}>
						{project.iconUrl && (
							<div className={styles.projectLogo}>
								<img
									src={project.iconUrl}
									alt={`${project.name} logo`}
									className={styles.projectLogoImg}
								/>
							</div>
						)}
						<span className={styles.projectTitle}>{project.name}</span>
					</div>

					<div className={styles.projectDescription}>
						<div className={styles.descriptionText}>{project.description}</div>
					</div>

					<div className={styles.badgesMatrix}>
						{links.length > 0 && (
							<>
								<div className={styles.matrixLabel}>Links</div>
								<div className={styles.matrixValues}>
									{links.map((link) => (
										<Link
											key={link.label}
											href={link.url}
											className={styles.matrixBadge}
											onClick={(e) =>
											{
												e.stopPropagation();
											}}
										>
											{link.label === "GitHub" && <FaGithub className={styles.linkIcon} />}
											{link.label === "Play" && <FaGamepad className={styles.linkIcon} />}
											{link.label}
										</Link>
									))}
								</div>
							</>
						)}

						{project.features && project.features.length > 0 && (
							<>
								<div className={styles.matrixLabel}>Features</div>
								<div className={styles.matrixValues}>
									{project.features.map((feature) => (
										<span key={feature} className={styles.matrixBadge}>
											{feature}
										</span>
									))}
								</div>
							</>
						)}

						{project.techStack && project.techStack.length > 0 && (
							<>
								<div className={styles.matrixLabel}>Tech Stack</div>
								<div className={styles.matrixValues}>
									{project.techStack.map((tech) => (
										<span key={tech} className={styles.matrixBadge}>
											{renderIconForKey(techStackIcons, tech)}
											{tech}
										</span>
									))}
								</div>
							</>
						)}

						{project.language && (
							<>
								<div className={styles.matrixLabel}>Language</div>
								<div className={styles.matrixValues}>
									<span className={styles.matrixBadge}>
										{renderIconForKey(languageIcons, project.language)}
										{project.language}
									</span>
								</div>
							</>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
