"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { outingService } from "@/services/outingService";

export function useCreateOuting() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: outingService.addOuting,

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["outings", "today"],
			});
		},
	});
}
