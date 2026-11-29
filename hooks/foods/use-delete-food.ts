"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { foodService } from "@/services/foodService";

export function useDeleteFood() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: foodService.deleteFood,

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["foods"],
			});
		},
	});
}
