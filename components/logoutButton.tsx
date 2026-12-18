"use client";

import { useLogout } from "@/hooks/auth/use-logout";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function LogoutButton() {
	const router = useRouter();
	const logoutMutation = useLogout();

	return (
		<div className="flex items-center gap-2">
			<Button
				type="button"
				variant="outline"
				size="sm"
				disabled={logoutMutation.isPending}
				onClick={() =>
					logoutMutation.mutate(undefined, {
						onSuccess: () => router.replace("/login"),
					})
				}
			>
				<LogOut aria-hidden="true" />
				{logoutMutation.isPending ? "Logging out..." : "Logout"}
			</Button>
			{logoutMutation.isError && (
				<span role="alert" className="text-sm text-destructive">
					{logoutMutation.error.message}
				</span>
			)}
		</div>
	);
}
