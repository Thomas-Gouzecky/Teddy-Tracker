"use client";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import AddOutingForm from "./addOutingForm";
import TodaysOutingsView from "./todaysOutingsView";

export default function OutingSection() {
	return (
		<section className="min-w-0 flex-1">
			<Card className="h-full">
				<CardHeader className="border-b">
					<CardTitle className="text-xl">
						<h2>Outings</h2>
					</CardTitle>
					<CardDescription>
						Record a bathroom break and see today&apos;s outings.
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6 pt-6">
					<AddOutingForm />
					<TodaysOutingsView />
				</CardContent>
			</Card>
		</section>
	);
}
