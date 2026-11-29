"use client";

import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { foodService } from "@/services/foodService";

export function useFoods() {
	const queryClient = useQueryClient();
	const query = useQuery({
		queryKey: ["foods"],
		queryFn: foodService.getAllFoods,
		enabled: true,
	});

	useEffect(() => {
		const supabase = createClient();
		const channel = supabase
			.channel("food-table-changes")
			.on(
				"postgres_changes",
				{ event: "*", schema: "public", table: "Food" },
				() => {
					void queryClient.invalidateQueries({ queryKey: ["foods"] });
				},
			)
			.subscribe((status, error) => {
				if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
					console.error("Food realtime subscription failed:", error ?? status);
				}
			});

		return () => {
			void supabase.removeChannel(channel);
		};
	}, [queryClient]);

	return query;
}
