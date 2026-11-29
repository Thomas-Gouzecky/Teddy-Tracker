"use client";

import FoodSection from "./food/foodSection";
import OutingSection from "./outing/outingSection";

export default function TrackerPage() {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1 className="text-4xl font-bold">Tracker Page</h1>
			<p className="mt-4 text-lg">This is the tracker page.</p>
			<div className="mt-8 w-full max-w-2xl flex flex-row gap-4">
				<OutingSection />
				<FoodSection />
			</div>
		</div>
	);
}
