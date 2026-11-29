"use client";

import { useLogin } from "@/hooks/auth/use-login";
import { useRouter } from "next/navigation";

export default function LoginPage() {
	const loginMutation = useLogin();
	const router = useRouter();
	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="text-4xl font-bold">Login Page</h1>
			<p className="mt-4 text-lg">This is the login page.</p>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					const formData = new FormData(e.currentTarget);
					const password = formData.get("password");
					if (typeof password !== "string" || !password) {
						return;
					}

					loginMutation.mutate(password, {
						onSuccess: () => {
							router.replace("/tracker");
							router.refresh();
						},
					});
				}}
				className="mt-4"
			>
				<label
					htmlFor="password"
					className="block text-sm font-medium text-gray-700"
				>
					Password
				</label>
				<input
					type="password"
					id="password"
					name="password"
					required
					className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
				/>
				<button
					type="submit"
					disabled={loginMutation.isPending}
					className="mt-4 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
				>
					{loginMutation.isPending ? "Logging in..." : "Login"}
				</button>
			</form>
			{loginMutation.isError && (
				<p role="alert" className="mt-2 text-red-600">
					{loginMutation.error.message}
				</p>
			)}
		</div>
	);
}
