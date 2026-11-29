"use client";

import { useCreateOuting } from "@/hooks/outings/use-create-outing";
import { usePeople } from "@/hooks/people/use-people";

export default function AddOutingForm() {
	const createOutingMutation = useCreateOuting();
	const { data: users, isLoading, isError } = usePeople();

	function handleAddOuting(pee: boolean, poop: boolean, person_id: string) {
		createOutingMutation.mutate({ pee, poop, person_id });
	}

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				const formData = new FormData(e.currentTarget);
				const person = formData.get("person") as string;
				const pee = formData.get("pee") === "true";
				const poop = formData.get("poop") === "true";
				handleAddOuting(pee, poop, person);
				e.currentTarget.reset();
			}}
			className="mt-4"
		>
			<div>
				{/* Render radio buttons for each person */}
				{users?.map((user) => (
					<div key={user.id}>
						<input
							type="radio"
							name="person"
							value={user.id}
							id={`person-${user.id}`}
							className="border border-gray-300 rounded px-2 py-1 mr-2"
						/>
						<label htmlFor={`person-${user.id}`}>{user.name}</label>
					</div>
				))}
			</div>
			<input
				id="pee"
				type="radio"
				name="pee"
				value="false"
			/>
			<label htmlFor="pee">Pee</label>
			<input
				id="poop"
				type="radio"
				name="poop"
				value="false"
			/>
			<label htmlFor="poop">Poop</label>
			<button
				type="submit"
				className="bg-blue-500 text-white px-4 py-2 rounded"
			>
				Add Outing
			</button>
		</form>
	);
}
