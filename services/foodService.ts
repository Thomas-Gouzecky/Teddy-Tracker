"use client";

import { createClient } from "@/lib/supabase/client";

export const foodService = {
	async getAllFoods(): Promise<Food[]> {
		const client = createClient();
		const { data, error } = await client.from("Food").select("*").order("created_at", { ascending: false });

		if (error) {
			throw new Error(`Error fetching foods: ${error.message}`);
		}

		return data.map((food) => ({
			id: food.id,
			item: food.item,
			created_at: new Date(food.created_at),
		}));
	},
	async addFood(item: string): Promise<Food> {
		const client = createClient();
		const { data, error } = await client.from("Food").insert({ item }).select().single();

		if (error) {
			throw new Error(`Error adding food: ${error.message}`);
		}

		return {
			id: data.id,
			item: data.item,
			created_at: new Date(data.created_at),
		};
	},
	async deleteFood(id: string): Promise<void> {
		const client = createClient();
		const { error } = await client.from("Food").delete().eq("id", id);

		if (error) {
			throw new Error(`Error deleting food: ${error.message}`);
		}

		return;
	},
};
