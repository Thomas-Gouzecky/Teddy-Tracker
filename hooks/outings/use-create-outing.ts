"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { outingService } from "@/services/outingService";

export function useCreateOuting() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: outingService.addOuting,

		onSuccess: () => {
			toast.success("Outing published successfully");
			queryClient.invalidateQueries({
				queryKey: ["outings", "today"],
			});
		},
	});
}
