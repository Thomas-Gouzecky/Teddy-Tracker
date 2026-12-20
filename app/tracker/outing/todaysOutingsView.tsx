"use client";

import {
	Check,
	Clock3,
	Minus,
	Trash2,
	UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
} from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useDeleteOuting } from "@/hooks/outings/use-delete-outing";
import { useOutings } from "@/hooks/outings/use-outings";

function getInitials(name: string) {
	return (
		name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((part) => part.charAt(0).toUpperCase())
			.join("") || "?"
	);
}

function OutingStatusIcon({
	active,
	label,
}: {
	active: boolean;
	label: string;
}) {
	return (
		<span
			role="img"
			aria-label={`${label}: ${active ? "Yes" : "No"}`}
			title={`${label}: ${active ? "Yes" : "No"}`}
			className={active ? "text-primary" : "text-muted-foreground"}
		>
			{active ? (
				<Check className="mx-auto size-4" aria-hidden="true" />
			) : (
				<Minus className="mx-auto size-4" aria-hidden="true" />
			)}
		</span>
	);
}

export default function TodaysOutingsView() {
	const { data: outings, isLoading, isError, error } = useOutings("today");
	const deleteOutingMutation = useDeleteOuting();

	return (
		<section aria-labelledby="todays-outings-heading" className="space-y-3">
			<h3 id="todays-outings-heading" className="font-medium">
				Today&apos;s outings <span aria-hidden="true">🐾</span>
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
					<Table className="table-fixed [&_th]:px-1 [&_td]:p-1 sm:[&_th]:px-2 sm:[&_td]:p-2">
						<colgroup>
							<col />
							<col className="w-14 sm:w-20" />
							<col className="w-16 sm:w-20" />
							<col className="w-20 sm:w-28" />
							<col className="w-12 sm:w-14" />
						</colgroup>
						<TableHeader className="sticky top-0 bg-muted/50">
							<TableRow>
								<TableHead>
									<span className="flex h-10 w-full items-center gap-1.5 leading-none">
										<UserRound className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
										Person
									</span>
								</TableHead>
								<TableHead className="text-center">
									<span className="flex h-10 w-full items-center justify-center gap-1.5 leading-none">
										<span className="text-base leading-none" aria-hidden="true">💧</span>
										Pee
									</span>
								</TableHead>
								<TableHead className="text-center">
									<span className="flex h-10 w-full items-center justify-center gap-1.5 leading-none">
										<span className="text-base leading-none" aria-hidden="true">💩</span>
										Poop
									</span>
								</TableHead>
								<TableHead className="text-right">
									<span className="flex h-10 w-full items-center justify-end gap-1.5 leading-none">
										<Clock3 className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
										Time
									</span>
								</TableHead>
								<TableHead className="text-right">
									<span className="sr-only">Actions</span>
								</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{outings.map((outing) => {
								const personName = outing.person?.name ?? "Unknown person";

								return (
									<TableRow key={outing.id}>
										<TableCell>
											<div className="flex min-w-0 items-center gap-2">
												<Avatar size="sm" aria-hidden="true">
													<AvatarImage
														src={outing.person?.avatar_url ?? undefined}
														alt=""
													/>
													<AvatarFallback>
														{getInitials(personName)}
													</AvatarFallback>
												</Avatar>
												<span className="truncate font-medium">
													{personName}
												</span>
											</div>
										</TableCell>
										<TableCell className="text-center">
											<OutingStatusIcon active={outing.pee} label="Pee" />
										</TableCell>
										<TableCell className="text-center">
											<OutingStatusIcon active={outing.poop} label="Poop" />
										</TableCell>
										<TableCell className="text-right text-xs text-muted-foreground">
											<time dateTime={outing.created_at.toISOString()}>
												{outing.created_at.toLocaleTimeString("en-US", {
													hour: "numeric",
													minute: "2-digit",
												})}
											</time>
										</TableCell>
										<TableCell className="text-right">
											<Button
												type="button"
												variant="ghost"
												size="icon-lg"
												className="text-muted-foreground hover:text-destructive"
												aria-label={`Delete outing for ${personName}`}
												title={`Delete outing for ${personName}`}
												disabled={deleteOutingMutation.isPending}
												onClick={() =>
													deleteOutingMutation.mutate(outing.id)
												}
											>
												<Trash2 aria-hidden="true" />
											</Button>
										</TableCell>
									</TableRow>
								);
							})}
						</TableBody>
					</Table>
				</div>
			) : (
				<p className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">
					No outings recorded today.
				</p>
			)}
			{deleteOutingMutation.isError && (
				<p role="alert" className="text-sm text-destructive">
					Unable to delete outing: {deleteOutingMutation.error.message}
				</p>
			)}
		</section>
	);
}
