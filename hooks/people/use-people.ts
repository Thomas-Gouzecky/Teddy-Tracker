"use client";

import { createClient } from "@/lib/supabase/client";
import { personService } from "@/services/personService";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

export function usePeople() {
	const queryClient = useQueryClient();
	const query = useQuery({
		queryKey: ["people"],
		queryFn: personService.getAllPeople,
		enabled: true,
	});

	useEffect(() => {
		const supabase = createClient();
		const channel = supabase
			.channel("person-table-changes")
			.on("postgres_changes", { event: "*", schema: "public", table: "Person" }, () => {
				void queryClient.invalidateQueries({ queryKey: ["people"] });
			})
			.subscribe((status, error) => {
				if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
					console.error("Person realtime subscription failed:", error ?? status);
				}
			});

		return () => {
			void supabase.removeChannel(channel);
		};
	}, [queryClient]);

	return query;
}
