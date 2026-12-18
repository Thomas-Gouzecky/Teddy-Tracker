"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/auth/use-auth";
import LogoutButton from "@/components/logoutButton";
import { ThemeToggle } from "@/components/theme-toggle";
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
	const isAuthenticated = useAuth();

	return (
		<nav className="border-b bg-background px-4">
			<div className="container mx-auto flex min-h-16 flex-wrap items-center gap-4">
				<Link href="/" className="text-lg font-bold">
					Teddy Tracker
				</Link>
				<NavigationMenu className="flex-1 justify-start">
					<NavigationMenuList className="justify-start">
						<NavigationMenuItem>
							<NavigationMenuLink render={<Link href="/" />}>
								Home
							</NavigationMenuLink>
						</NavigationMenuItem>
						<NavigationMenuItem>
							<NavigationMenuLink render={<Link href="/users" />}>
								Users
							</NavigationMenuLink>
						</NavigationMenuItem>
						<NavigationMenuItem>
							<NavigationMenuLink render={<Link href="/tracker" />}>
								Tracker
							</NavigationMenuLink>
						</NavigationMenuItem>
					</NavigationMenuList>
				</NavigationMenu>
				<div className="ml-auto flex items-center gap-2">
					<ThemeToggle />
					{isAuthenticated === null ? null : isAuthenticated ? (
						<LogoutButton />
					) : null}
				</div>
			</div>
		</nav>
	);
}
