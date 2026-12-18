"use client";

import FoodSection from "./food/foodSection";
import OutingSection from "./outing/outingSection";

export default function TrackerPage() {
	return (
		<main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-8">
			<header className="mb-8">
				<h1 className="text-3xl font-bold tracking-tight">Tracker</h1>
				<p className="mt-2 text-muted-foreground">
					Record outings, kibble, and treats.
				</p>
			</header>
			<div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
				<OutingSection />
				<FoodSection />
			</div>
		</main>
	);
}
