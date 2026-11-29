"use client";

import { useCreateFood } from "@/hooks/foods/use-create-food";

export function CreateFood() {
	const createFood = useCreateFood();

	function handleSubmit() {
		createFood.mutate("Chicken");
	}

	return (
		<button
			onClick={handleSubmit}
			disabled={createFood.isPending}
		>
			{createFood.isPending ? "Adding..." : "Add Food"}
		</button>
	);
}
