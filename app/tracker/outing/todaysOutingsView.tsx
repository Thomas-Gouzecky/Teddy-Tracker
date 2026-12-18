"use client";

import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useOutings } from "@/hooks/outings/use-outings";

export default function TodaysOutingsView() {
	const { data: outings, isLoading, isError, error } = useOutings("today");

	return (
		<section aria-labelledby="todays-outings-heading" className="space-y-3">
			<h3 id="todays-outings-heading" className="font-medium">
				Today&apos;s outings
			</h3>
			{isLoading ? (
				<div className="space-y-2" aria-label="Loading outings">
					<Skeleton className="h-10 w-full" />
					<Skeleton className="h-10 w-full" />
				</div>
			) : isError ? (
				<p role="alert" className="text-sm text-destructive">
					Unable to load outings: {error.message}
				</p>
			) : outings?.length ? (
				<div className="max-h-72 overflow-y-auto rounded-lg border">
					<div className="grid grid-cols-[minmax(0,1fr)_auto_auto_auto] gap-2 border-b bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
						<span>Person</span>
						<span>Pee</span>
						<span>Poop</span>
						<span>Time</span>
					</div>
					<ul className="divide-y">
						{outings.map((outing) => (
							<li
								key={outing.id}
								className="grid grid-cols-[minmax(0,1fr)_auto_auto_auto] items-center gap-2 px-3 py-2"
							>
								<span className="min-w-0 truncate text-sm font-medium">
									{outing.person?.name ?? "Unknown person"}
								</span>
								<Badge variant={outing.pee ? "secondary" : "outline"}>
									{outing.pee ? "Yes" : "No"}
								</Badge>
								<Badge variant={outing.poop ? "secondary" : "outline"}>
									{outing.poop ? "Yes" : "No"}
								</Badge>
								<time
									dateTime={outing.created_at.toISOString()}
									className="whitespace-nowrap text-xs text-muted-foreground"
								>
									{outing.created_at.toLocaleTimeString("en-US", {
										hour: "numeric",
										minute: "2-digit",
									})}
								</time>
							</li>
						))}
					</ul>
				</div>
			) : (
				<p className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">
					No outings recorded today.
				</p>
			)}
		</section>
	);
}
