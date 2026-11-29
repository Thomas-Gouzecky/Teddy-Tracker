"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/auth/use-auth";
import LogoutButton from "@/components/logoutButton";

export default function Navbar() {
	const isAuthenticated = useAuth();

	return (
		<nav className="bg-gray-800 p-4">
			<div className="container mx-auto flex items-center justify-between">
				<div className="text-white font-bold text-lg">Teddy Tracker</div>
				<div className="space-x-4">
					<Link
						href="/"
						className="text-gray-300 hover:text-white"
					>
						Home
					</Link>
					<Link
						href="/tracker"
						className="text-gray-300 hover:text-white"
					>
						Tracker
					</Link>
					{isAuthenticated === null ? null : isAuthenticated ? (
						<LogoutButton />
					) : (
						<Link
							href="/login"
							className="text-gray-300 hover:text-white"
						>
							Login
						</Link>
					)}
				</div>
			</div>
		</nav>
	);
}
