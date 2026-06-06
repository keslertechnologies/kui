// src/components/layout/Sidebar.tsx

"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

export interface SidebarLink {
	label: string;
	href: string;
	onClick?: () => void;
	isActive?: boolean;
	children?: SidebarLink[];
}

export interface SidebarSection {
	title?: string;
	links: SidebarLink[];
}

export interface SidebarProps {
	/**
	 * Navigation sections with titles and links (supports up to 3 levels of nesting)
	 */
	sections?: SidebarSection[];
	/**
	 * When true, items with children can be collapsed/expanded
	 */
	collapsible?: boolean;
	/**
	 * Additional CSS classes for the root container
	 */
	className?: string;
}

function hasActiveDescendant(link: SidebarLink): boolean {
	if (link.isActive) return true;
	return link.children?.some(hasActiveDescendant) ?? false;
}

function buildInitialExpanded(sections: SidebarSection[]): Set<string> {
	const expanded = new Set<string>();
	sections.forEach((section, si) => {
		section.links.forEach((link, li) => {
			const key = `${si}:${li}`;
			if (hasActiveDescendant(link)) {
				expanded.add(key);
				link.children?.forEach((child, ci) => {
					if (hasActiveDescendant(child)) {
						expanded.add(`${key}:${ci}`);
					}
				});
			}
		});
	});
	return expanded;
}

const depthStyles = [
	"kui:px-3 kui:py-2 kui:text-sm kui:font-medium",
	"kui:px-3 kui:py-1.5 kui:text-sm",
	"kui:px-3 kui:py-1 kui:text-xs",
] as const;

interface LinkItemProps {
	link: SidebarLink;
	depth: number;
	itemKey: string;
	collapsible: boolean;
	expanded: Set<string>;
	onToggle: (key: string) => void;
}

function LinkItem({
	link,
	depth,
	itemKey,
	collapsible,
	expanded,
	onToggle,
}: LinkItemProps) {
	const hasChildren = !!link.children?.length && depth < 2;
	const isExpanded = expanded.has(itemKey);

	return (
		<>
			<a
				href={link.href}
				onClick={(e) => {
					if (hasChildren && collapsible) {
						e.preventDefault();
						onToggle(itemKey);
						return;
					}
					if (link.onClick) {
						e.preventDefault();
						link.onClick();
					}
				}}
				className={cn(
					"kui:flex kui:items-center kui:gap-2 kui:rounded-lg kui:hover:bg-accent kui:hover:text-accent-foreground kui:transition-colors",
					depthStyles[depth],
					link.isActive
						? "kui:bg-accent kui:text-accent-foreground"
						: "kui:text-foreground/70",
				)}
			>
				<span className="kui:flex-1">{link.label}</span>
				{hasChildren &&
					collapsible &&
					(isExpanded ? (
						<ChevronDown className="kui:h-3.5 kui:w-3.5 kui:shrink-0 kui:opacity-60" />
					) : (
						<ChevronRight className="kui:h-3.5 kui:w-3.5 kui:shrink-0 kui:opacity-60" />
					))}
			</a>
			{hasChildren && (!collapsible || isExpanded) && (
				<div className="kui:ml-3 kui:border-l kui:border-border kui:flex kui:flex-col kui:gap-0.5">
					{link.children?.map((child, ci) => (
						<LinkItem
							key={child.href}
							link={child}
							depth={depth + 1}
							itemKey={`${itemKey}:${ci}`}
							collapsible={collapsible}
							expanded={expanded}
							onToggle={onToggle}
						/>
					))}
				</div>
			)}
		</>
	);
}

export function Sidebar({
	sections = [],
	collapsible = false,
	className,
}: SidebarProps) {
	const [expanded, setExpanded] = useState<Set<string>>(() =>
		buildInitialExpanded(sections),
	);

	const handleToggle = useCallback((key: string) => {
		setExpanded((prev) => {
			const next = new Set(prev);
			if (next.has(key)) {
				next.delete(key);
			} else {
				next.add(key);
			}
			return next;
		});
	}, []);

	return (
		<div
			className={cn(
				"kui:p-4 kui:flex kui:flex-col kui:h-full kui:bg-sidebar kui:text-sidebar-foreground",
				className,
			)}
		>
			<div className="kui:flex-1 kui:overflow-y-auto kui:space-y-8">
				{sections.map((section, si) => (
					<div key={section.title ?? section.links[0]?.href}>
						{section.title && (
							<h3 className="kui:text-xs kui:font-medium kui:tracking-widest kui:text-muted-foreground kui:mb-2 kui:uppercase">
								{section.title}
							</h3>
						)}
						<nav className="kui:flex kui:flex-col kui:gap-0.5">
							{section.links.map((link, li) => (
								<LinkItem
									key={link.href}
									link={link}
									depth={0}
									itemKey={`${si}:${li}`}
									collapsible={collapsible}
									expanded={expanded}
									onToggle={handleToggle}
								/>
							))}
						</nav>
					</div>
				))}
			</div>
		</div>
	);
}
