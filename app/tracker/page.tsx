"use client";

import { useFoods } from "@/hooks/foods/use-foods";
import { useDeleteFood } from "@/hooks/foods/use-delete-food";
import { useCreateFood } from "@/hooks/foods/use-create-food";

export default function TrackerPage() {
	const { data: foods, isLoading, isError, error } = useFoods();
	const deleteFoodMutation = useDeleteFood();
	const createFoodMutation = useCreateFood();

	function handleDeleteFood(id: string) {
		deleteFoodMutation.mutate(id);
	}

	function handleAddFood(item: string) {
		createFoodMutation.mutate(item);
	}
	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="text-4xl font-bold">Tracker Page</h1>
			<p className="mt-4 text-lg">This is the tracker page.</p>
			{/* Add a form to add new food items */}
			<form
				onSubmit={(e) => {
					e.preventDefault();
					const formData = new FormData(e.currentTarget);
					const item = formData.get("item") as string;
					handleAddFood(item);
					e.currentTarget.reset();
				}}
				className="mt-4"
			>
				<input
					type="text"
					name="item"
					placeholder="Enter food item"
					className="border border-gray-300 rounded px-2 py-1 mr-2"
				/>
				<button
					type="submit"
					className="bg-blue-500 text-white px-4 py-2 rounded"
				>
					Add Food
				</button>
			</form>
			<ul className="mt-4">
				{isLoading && <li>Loading...</li>}
				{isError && <li>Error: {error.message}</li>}
				{foods?.map((food) => (
					<li key={food.id}>
						{food.item} - {food.created_at}
						{/* Delete button for each food item */}
						<button
							className="bg-red-500 text-white px-4 py-2 rounded"
							onClick={() => handleDeleteFood(food.id)}
						>
							Delete
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}
