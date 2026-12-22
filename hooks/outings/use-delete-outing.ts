"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { outingService } from "@/services/outingService";

export function useDeleteOuting() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: outingService.deleteOuting,

        onSuccess: () => {
            toast.success("Outing deleted successfully");
            queryClient.invalidateQueries({
                queryKey: ["outings", "today"],
            });
        },
    });
}
