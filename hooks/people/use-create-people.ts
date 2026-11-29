"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { personService } from "@/services/personService";

export function useCreatePerson() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: personService.addPerson,

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["people"],
			});
		},
	});
}
