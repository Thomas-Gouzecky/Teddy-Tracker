"use client";

import { personService } from "@/services/personService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdatePeople() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: personService.updatePerson,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["people"],
			});
		},
	});
}
