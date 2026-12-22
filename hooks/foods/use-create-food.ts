"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { foodService } from "@/services/foodService";

export function useCreateFood() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: foodService.addFood,

		onSuccess: (food) => {
			toast.success(`${food.item ?? "Food"} added successfully`);
			queryClient.setQueryData<Food[]>(["foods"], (foods) =>
				[food, ...(foods ?? []).filter((existingFood) => existingFood.id !== food.id)],
			);
			queryClient.invalidateQueries({
				queryKey: ["foods"],
			});
		},
	});
}
