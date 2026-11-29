"use client";

import { useLogout } from "@/hooks/auth/use-logout";
import { Button } from "@base-ui/react/button";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
	const router = useRouter();
	const logoutMutation = useLogout();

	return (
		<>
			<Button
				type="button"
				disabled={logoutMutation.isPending}
				onClick={() =>
					logoutMutation.mutate(undefined, {
						onSuccess: () => router.replace("/login"),
					})
				}
			>
				{logoutMutation.isPending ? "Logging out..." : "Logout"}
			</Button>
			{logoutMutation.isError && (
				<span role="alert" className="ml-2 text-red-300">
					{logoutMutation.error.message}
				</span>
			)}
		</>
	);
}
