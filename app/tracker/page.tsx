"use client";

import { useEffect, useState } from "react";

export default function TrackerPage() {
	const [foods, setFoods] = useState<Food[]>([]);

	async function fetchFoods() {
		const response = await fetch("/api/v1/db/food");
		const data: Food[] = await response.json();
		setFoods(data);
	}

	useEffect(() => {
		// eslint-disable-next-line react-hooks/set-state-in-effect
		fetchFoods();
	}, []);

	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="text-4xl font-bold">Tracker Page</h1>
			<p className="mt-4 text-lg">This is the tracker page.</p>
			<ul className="mt-4">
				{foods.map((food) => (
					<li key={food.id}>
						{food.item} - {food.created_at}
					</li>
				))}
			</ul>
		</div>
	);
}
