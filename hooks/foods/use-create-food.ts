"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { foodService } from "@/services/foodService";

export function useCreateFood() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: foodService.addFood,

		onSuccess: (food) => {
			queryClient.setQueryData<Food[]>(["foods"], (foods) =>
				[food, ...(foods ?? []).filter((existingFood) => existingFood.id !== food.id)],
			);
			queryClient.invalidateQueries({
				queryKey: ["foods"],
			});
		},
	});
}
