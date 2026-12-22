"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { foodService } from "@/services/foodService";

export function useDeleteFood() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: foodService.deleteFood,

		onSuccess: () => {
			toast.success("Food deleted successfully");
			queryClient.invalidateQueries({
				queryKey: ["foods"],
			});
		},
	});
}
