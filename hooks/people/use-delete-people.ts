"use client";

import { personService } from "@/services/personService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeletePeople() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: personService.deletePerson,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["people"],
			});
		},
	});
}
