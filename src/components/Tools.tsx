"use client";

import { motion } from "framer-motion";
import { Code, Palette, Layers, Zap, Shield, Cloud, Database, Activity } from "lucide-react";

const tools = [
	{
		title: "Developer Friendly",
		description:
			"Built with Next.js, TypeScript, and Tailwind CSS for speed and flexibility.",
		icon: Code,
		link: "#dev",
		button: "Open",
	},
	{
		title: "Beautifully Designed",
		description:
			"Modern, responsive, and accessible UI components out of the box.",
		icon: Palette,
		link: "#design",
		button: "Open",
	},
	{
		title: "Extendable",
		description:
			"Easily customize and extend components to fit your unique project needs.",
		icon: Layers,
		link: "#extend",
		button: "Open",
	},
	{
		title: "Fast Performance",
		description:
			"Optimized for speed and smooth user experience.",
		icon: Zap,
		link: "#performance",
		button: "Open",
	},
	{
		title: "Secure",
		description:
			"Built with best practices for security and reliability.",
		icon: Shield,
		link: "#security",
		button: "Open",
	},
	{
		title: "Cloud Ready",
		description:
			"Deploy seamlessly to any cloud provider with minimal configuration.",
		icon: Cloud,
		link: "#cloud",
		button: "Open",
	},
	{
		title: "Robust Database",
		description:
			"Integrated with modern databases for scalable data management.",
		icon: Database,
		link: "#database",
		button: "Open",
	},
	{
		title: "Real-time Analytics",
		description:
			"Monitor your app’s performance and usage in real-time.",
		icon: Activity,
		link: "#analytics",
		button: "Open",
	},
];

export default function Tools() {
	return (
		<section className="py-20 px-6 text-center max-w-6xl mx-auto">
			{/* Section heading */}
			<motion.h2
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				viewport={{ once: true }}
				className="text-3xl font-bold mb-6 text-foreground"
			>
				Our Tools
			</motion.h2>

			<motion.p
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.2 }}
				viewport={{ once: true }}
				className="text-gray-600 max-w-2xl mx-auto mb-12"
			>
				Power-packed features to help you build beautiful and performant apps.
			</motion.p>

			{/* Staggered cards with hover scale */}
			<motion.div
				initial="hidden"
				whileInView="show"
				variants={{
					hidden: {},
					show: {
						transition: { staggerChildren: 0.2 },
					},
				}}
				viewport={{ once: true }}
				className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
			>
				{tools.map((tool, idx) => {
					const Icon = tool.icon;
					return (
						<motion.div
							key={idx}
							variants={{
								hidden: { opacity: 0, y: 40 },
								show: { opacity: 1, y: 0 },
							}}
							transition={{ duration: 0.6, ease: "easeOut" }}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.98 }}
							className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-background text-foreground shadow-sm hover:shadow-lg transition flex flex-col items-center"
						>
							<Icon className="w-8 h-8 text-blue-600 mb-3" />
							<h3 className="text-lg font-semibold mb-1 text-foreground">
								{tool.title}
							</h3>
							<p className="text-gray-600 text-xs mb-3">
								{tool.description}
							</p>
							<a
								href={tool.link}
								className="mt-auto px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-medium text-sm"
							>
								{tool.button}
							</a>
						</motion.div>
					);
				})}
			</motion.div>
		</section>
	);
}
