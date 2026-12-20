"use client";

import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { outingService } from "@/services/outingService";

export function useOutings(scope: "all" | "today" = "all") {
	const queryClient = useQueryClient();
	const query = useQuery(getQuery(scope));

	useEffect(() => {
		const supabase = createClient();
		const channel = supabase
			.channel("outing-table-changes")
			.on("postgres_changes", { event: "*", schema: "public", table: "Outings" }, () => {
				void queryClient.invalidateQueries({ queryKey: ["outings"] });
			})
			.subscribe((status, error) => {
				if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
					console.error("Outing realtime subscription failed:", error ?? status);
				}
			});
		return () => {
			void supabase.removeChannel(channel);
		};
	}, [queryClient]);

	return query;
}

function getQuery(scope: "all" | "today"): {
	queryKey: string[];
	queryFn: () => Promise<Outing[]>;
	enabled: boolean;
} {
	if (scope === "all") {
		return {
			queryKey: ["outings"],
			queryFn: outingService.getAllOutings,
			enabled: true,
		};
	} else if (scope === "today") {
		return {
			queryKey: ["outings", "today"],
			queryFn: outingService.getTodaysOutings,
			enabled: true,
		};
	} else {
		throw new Error(`Invalid scope: ${scope}`);
	}
}
