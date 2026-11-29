"use client";

import { useOutings } from "@/hooks/outings/use-outings";

export default function TodaysOutingsView() {
	const { data: outings, isLoading, isError } = useOutings("today");

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (isError) {
		return <div>Error occurred while fetching outings.</div>;
	}

	return (
		<ul>
			{outings?.map((outing) => (
				<li key={outing.id}>
					{outing.person?.name ?? "Unknown person"} - {outing.created_at.toLocaleTimeString("en-US")}
				</li>
			))}
		</ul>
	);
}
