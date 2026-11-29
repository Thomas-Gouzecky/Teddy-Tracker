"use client";

import { useFoods } from "@/hooks/use-foods";

export default function TrackerPage() {
	const { data: foods, isLoading, isError, error } = useFoods();

	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="text-4xl font-bold">Tracker Page</h1>
			<p className="mt-4 text-lg">This is the tracker page.</p>
			<ul className="mt-4">
				{isLoading && <li>Loading...</li>}
				{isError && <li>Error: {error.message}</li>}
				{foods?.map((food) => (
					<li key={food.id}>
						{food.item} - {food.created_at}
					</li>
				))}
			</ul>
		</div>
	);
}
