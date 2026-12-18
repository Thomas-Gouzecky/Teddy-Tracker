"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useLogin } from "@/hooks/auth/use-login";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
	FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
	const loginMutation = useLogin();
	const router = useRouter();
	const [showPassword, setShowPassword] = useState(false);

	return (
		<main className="flex flex-1 items-center justify-center px-4 py-12">
			<Card className="w-full max-w-md">
				<CardHeader className="border-b">
					<CardTitle className="text-xl">
						<h1>Welcome back</h1>
					</CardTitle>
					<CardDescription>
						Enter your password to access Teddy Tracker.
					</CardDescription>
				</CardHeader>
				<CardContent className="pt-6">
					<form
						className="space-y-5"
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
					>
						<FieldSet disabled={loginMutation.isPending}>
							<Field>
								<FieldLabel htmlFor="password">Password</FieldLabel>
								<div className="relative">
									<Input
										type={showPassword ? "text" : "password"}
										id="password"
										name="password"
										autoComplete="current-password"
										className="pr-9"
										required
										disabled={loginMutation.isPending}
									/>
									<Button
										type="button"
										variant="ghost"
										size="icon-xs"
										className="absolute top-1 right-1 text-muted-foreground active:not-aria-[haspopup]:translate-y-0"
										aria-label={showPassword ? "Hide password" : "Show password"}
										aria-pressed={showPassword}
										aria-controls="password"
										disabled={loginMutation.isPending}
										onClick={() => setShowPassword((visible) => !visible)}
									>
										{showPassword ? <EyeOff /> : <Eye />}
									</Button>
								</div>
								<FieldDescription>
									Your password is used to sign in to your account.
								</FieldDescription>
							</Field>
						</FieldSet>
						{loginMutation.isError && (
							<FieldError>{loginMutation.error.message}</FieldError>
						)}
						<Button
							type="submit"
							className="w-full"
							size="lg"
							disabled={loginMutation.isPending}
						>
							{loginMutation.isPending ? "Logging in..." : "Sign in"}
						</Button>
					</form>
				</CardContent>
			</Card>
		</main>
	);
}
