import type { ReactNode } from "react";

export default function EchangeLayout({ children }: { children: ReactNode }) {
	return (
		<div className="relative min-h-screen">
			{children}
		</div>
	);
}
