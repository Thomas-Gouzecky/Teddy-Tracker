"use client";

import { useQuery } from "@tanstack/react-query";
import { foodService } from "@/services/foodService";

export function useFoods() {
	return useQuery({
		queryKey: ["foods"],
		queryFn: foodService.getAllFoods,
		enabled: true,
	});
}
