"use client";
import React, { useState } from "react";
import { Link } from "@/navigation";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";

export default function FooterPages({ title, pages, staticLinks = [] }) {
	const [pagesOpen, setPagesOpen] = useState(false);
	const isMobile = useMediaQuery("(max-width: 768px)");
	const staticPaths = staticLinks.map((link) => link.href);
	// console.log(isMobile);
	return (
		<div className="footer-widget">
			<div className="flex justify-between items-center">
				<h5>{title}</h5>
				<button
					onClick={() => setPagesOpen(!pagesOpen)}
					className={`text-slate-400 lg:hidden`}
				>
					{!pagesOpen ? <BsChevronDown size={16} /> : <BsChevronUp size={16} />}
				</button>
			</div>

			<div className="flex flex-col mt-4">

				{staticLinks?.map((link) => (
					<Link key={link.href} href={link.href}>
						{link.label}
					</Link>
				))}
			</div>
			{(!isMobile || pagesOpen) && (
				<ul className="footer-list">
					{pages?.filter((page) => !staticPaths.includes(page?.path))
						.map((page) => (
							<li key={page?.path}>
								<Link href={page?.path}>{page?.name}</Link>
							</li>
						))}
				</ul>
			)}
		</div>
	);
}
