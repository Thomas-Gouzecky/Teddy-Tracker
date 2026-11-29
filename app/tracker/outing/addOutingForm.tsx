import { useCreateOuting } from "@/hooks/outings/use-create-outing";

export default function AddOutingForm() {
	const createOutingMutation = useCreateOuting();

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
			<input
				type="text"
				name="person"
				placeholder="Enter person"
				className="border border-gray-300 rounded px-2 py-1 mr-2"
			/>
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
