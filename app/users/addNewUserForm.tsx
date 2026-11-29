"use client";

import { useCreatePerson } from "@/hooks/people/use-create-people";

export default function AddNewUserForm() {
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
			{ onSuccess: () => form.reset() },
		);
	};

	return (
		<div className="bg-white p-4 rounded shadow-md">
			<h2 className="text-xl font-bold mb-4">Add New User</h2>
			<form onSubmit={handleSubmit}>
				<div className="mb-4">
					<label
						htmlFor="name"
						className="block text-gray-700 font-bold mb-2"
					>
						Name
					</label>
					<input
						type="text"
						id="name"
						name="name"
						required
						className="border border-gray-300 rounded px-2 py-1 w-full"
					/>
				</div>
				<button
					type="submit"
					disabled={createPersonMutation.isPending}
					className="bg-blue-500 text-white px-4 py-2 rounded"
				>
					{createPersonMutation.isPending ? "Adding..." : "Add User"}
				</button>
			</form>
			{createPersonMutation.isError && (
				<p role="alert" className="mt-2 text-red-600">
					{createPersonMutation.error.message}
				</p>
			)}
		</div>
	);
}
