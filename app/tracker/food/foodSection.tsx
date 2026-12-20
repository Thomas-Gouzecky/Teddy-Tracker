"use client";

import { Trash2 } from "lucide-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFoods } from "@/hooks/foods/use-foods";
import { useDeleteFood } from "@/hooks/foods/use-delete-food";
import { useCreateFood } from "@/hooks/foods/use-create-food";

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
						<h2>Kibble / Treats</h2>
					</CardTitle>
					<CardDescription>
						Log food and treats for Teddy.
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4 pt-6">
					<div className="grid grid-cols-3 gap-2">
						{["Kibble", "Denta", "Milkbone"].map((item) => (
							<Button
								key={item}
								type="button"
								className="h-12 min-w-0 px-1 text-sm font-bold sm:text-base"
								disabled={createFoodMutation.isPending}
								onClick={() => handleAddFood(item)}
							>
								{createFoodMutation.isPending &&
								createFoodMutation.variables === item
									? "Adding..."
									: item}
							</Button>
						))}
					</div>
					{createFoodMutation.isError && (
						<p role="alert" className="text-sm text-destructive">
							Unable to add food: {createFoodMutation.error.message}
						</p>
					)}
					<ul className="divide-y rounded-lg border">
						{isLoading && (
							<li className="px-3 py-4 text-sm text-muted-foreground">
								Loading...
							</li>
						)}
						{isError && (
							<li role="alert" className="px-3 py-4 text-sm text-destructive">
								Error: {error.message}
							</li>
						)}
						{foods?.map((food) => (
							<li
								key={food.id}
								className="flex items-center justify-between gap-3 px-3 py-2"
							>
								<div className="min-w-0">
									<p className="truncate text-sm font-medium">
										{food.item ?? "Food item"}
									</p>
									<time
										dateTime={food.created_at.toISOString()}
										className="text-xs text-muted-foreground"
									>
										{food.created_at.toLocaleTimeString("en-US", {
											hour: "numeric",
											minute: "2-digit",
										})}
									</time>
								</div>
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
							</li>
						))}
						{!isLoading && !isError && !foods?.length && (
							<li className="px-3 py-6 text-center text-sm text-muted-foreground">
								No food or treats recorded yet.
							</li>
						)}
					</ul>
				</CardContent>
			</Card>
		</section>
	);
}
