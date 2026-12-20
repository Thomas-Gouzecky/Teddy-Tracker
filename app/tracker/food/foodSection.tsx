"use client";

import { Clock3, Trash2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFoods } from "@/hooks/foods/use-foods";
import { useDeleteFood } from "@/hooks/foods/use-delete-food";
import { useCreateFood } from "@/hooks/foods/use-create-food";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function FoodSection() {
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
		<section className="min-w-0">
			<Card className="h-full">
				<CardHeader className="border-b">
					<CardTitle className="text-xl">
						<h2>
							Kibble / Treats <span aria-hidden="true">🥣</span>
						</h2>
					</CardTitle>
					<CardDescription>Log food and treats for Teddy.</CardDescription>
				</CardHeader>
				<CardContent className="space-y-6 pt-6">
					<div className="grid min-h-14 grid-cols-3 items-center gap-2">
						{[
							{ item: "Kibble", emoji: "🥣" },
							{ item: "Denta", emoji: "🍭" },
							{ item: "Milkbone", emoji: "🦴" },
						].map(({ item, emoji }) => (
							<Button
								key={item}
								type="button"
								className="h-12 min-w-0 gap-1 px-0 text-sm font-bold sm:text-base"
								disabled={createFoodMutation.isPending}
								onClick={() => handleAddFood(item)}
							>
								{createFoodMutation.variables !== item && <span aria-hidden="true">{emoji}</span>}
								{createFoodMutation.isPending && createFoodMutation.variables === item
									? "Adding..."
									: item}
							</Button>
						))}
					</div>
					{createFoodMutation.isError && (
						<p
							role="alert"
							className="text-sm text-destructive"
						>
							Unable to add food: {createFoodMutation.error.message}
						</p>
					)}
					<section
						aria-labelledby="food-history-heading"
						className="space-y-3"
					>
						<h3
							id="food-history-heading"
							className="font-medium"
						>
							Food history
						</h3>
						{isLoading ? (
							<p className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">
								Loading food...
							</p>
						) : isError ? (
							<p
								role="alert"
								className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-destructive"
							>
								Unable to load food: {error.message}
							</p>
						) : foods?.length ? (
							<div className="max-h-72 overflow-y-auto rounded-lg border">
								<Table className="table-fixed">
									<colgroup>
										<col />
										<col className="w-20 sm:w-28" />
										<col className="w-12 sm:w-14" />
									</colgroup>
									<TableHeader className="sticky top-0 bg-muted/50">
										<TableRow>
											<TableHead>
												<span className="flex h-10 w-full items-center leading-none">Food</span>
											</TableHead>
											<TableHead className="text-right">
												<span className="flex h-10 w-full items-center justify-end gap-1.5 leading-none">
													<Clock3
														className="size-4 shrink-0 text-muted-foreground"
														aria-hidden="true"
													/>
													Time
												</span>
											</TableHead>
											<TableHead>
												<span className="sr-only">Actions</span>
											</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{foods.map((food) => (
											<TableRow key={food.id}>
												<TableCell>
													<span className="block truncate font-medium">
														{food.item ?? "Food item"}
													</span>
												</TableCell>
												<TableCell className="text-right text-xs text-muted-foreground">
													<time dateTime={food.created_at.toISOString()}>
														{food.created_at.toLocaleTimeString("en-US", {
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
														aria-label={`Delete ${food.item}`}
														title={`Delete ${food.item}`}
														disabled={deleteFoodMutation.isPending}
														onClick={() => handleDeleteFood(food.id)}
													>
														<Trash2 aria-hidden="true" />
													</Button>
												</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							</div>
						) : (
							<p className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">
								No food or treats recorded yet.
							</p>
						)}
					</section>
					{deleteFoodMutation.isError && (
						<p
							role="alert"
							className="text-sm text-destructive"
						>
							Unable to delete food: {deleteFoodMutation.error.message}
						</p>
					)}
				</CardContent>
			</Card>
		</section>
	);
}
