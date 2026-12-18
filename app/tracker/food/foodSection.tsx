"use client";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
					<form
						onSubmit={(e) => {
							e.preventDefault();
							const formData = new FormData(e.currentTarget);
							const item = formData.get("item") as string;
							handleAddFood(item);
							e.currentTarget.reset();
						}}
						className="flex flex-col gap-2 sm:flex-row"
					>
						<Input
							type="text"
							name="item"
							placeholder="Enter food or treat"
							className="sm:flex-1"
						/>
						<Button type="submit">Add Food</Button>
					</form>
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
									variant="outline"
									size="sm"
									onClick={() => handleDeleteFood(food.id)}
								>
									Delete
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
