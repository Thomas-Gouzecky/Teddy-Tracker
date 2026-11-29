"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { foodService } from "@/services/foodService";

export function useCreateFood() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: foodService.addFood,

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["foods"],
			});
		},
	});
}
