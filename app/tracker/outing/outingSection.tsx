"use client";

import AddOutingForm from "./addOutingForm";
import TodaysOutingsView from "./todaysOutingsView";

export default function OutingSection() {
	return (
		<div>
			<h2 className="text-xl font-bold">Outings</h2>
			<AddOutingForm />
			<TodaysOutingsView />
		</div>
	);
}
