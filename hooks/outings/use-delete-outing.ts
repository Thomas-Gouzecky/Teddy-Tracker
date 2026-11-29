"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { outingService } from "@/services/outingService";

export function useDeleteOuting() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: outingService.deleteOuting,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["outings", "today"],
            });
        },
    });
}
