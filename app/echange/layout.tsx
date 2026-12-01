import Link from "next/link";
import type { ReactNode } from "react";

export default function EchangeLayout({ children }: { children: ReactNode }) {
	return (
		<div className="relative min-h-screen">
			<Link
				href="/historique"
				aria-label="Historique"
				title="Historique"
				className="fixed right-6 top-6 z-50 flex h-11 w-11 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 hover:text-gray-900"
			>
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					className="h-11 w-11"
				>
					<circle cx="12" cy="12" r="10" />
					<circle cx="12" cy="9" r="3" />
					<path strokeLinecap="round" d="M6.5 19a5.5 5.5 0 0 1 11 0" />
				</svg>
			</Link>
			{children}
		</div>
	);
}
