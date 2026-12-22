"use client";

import { useCreatePerson } from "@/hooks/people/use-create-people";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type AddNewUserFormProps = {
	onSuccess?: () => void;
	variant?: "card" | "plain";
};

export default function AddNewUserForm({
	onSuccess,
	variant = "card",
}: AddNewUserFormProps) {
	const createPersonMutation = useCreatePerson();

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = event.currentTarget;
		const name = new FormData(form).get("name");
		if (typeof name !== "string" || !name.trim()) {
			return;
		}

		createPersonMutation.mutate(
			{ name: name.trim(), avatar_url: null },
			{
				onSuccess: () => {
					form.reset();
					onSuccess?.();
				},
			},
		);
	};

	return (
		<div
			className={
				variant === "card"
					? "space-y-4 rounded-lg border bg-card p-4 shadow-sm"
					: "space-y-4"
			}
		>
			{variant === "card" && (
				<h2 className="text-xl font-bold">Add New User</h2>
			)}
			<form onSubmit={handleSubmit} className="space-y-4">
				<Field>
					<FieldLabel htmlFor="new-user-name">Name</FieldLabel>
					<Input
						type="text"
						id="new-user-name"
						name="name"
						autoComplete="name"
						required
					/>
				</Field>
				<Button type="submit" disabled={createPersonMutation.isPending}>
					{createPersonMutation.isPending ? "Adding..." : "Add User"}
				</Button>
			</form>
			{createPersonMutation.isError && (
				<FieldError>{createPersonMutation.error.message}</FieldError>
			)}
		</div>
	);
}
