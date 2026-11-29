import { createClient } from "@/lib/supabase/server";

export const foodService = {
	async getAllFoods(): Promise<Food[]> {
		const client = await createClient();
		const { data, error } = await client.from("Food").select("*").order("created_at", { ascending: false });

		if (error) {
			throw new Error(`Error fetching foods: ${error.message}`);
		}

		return data.map((food) => ({
			id: food.id,
			item: food.item,
			created_at: food.created_at,
		}));
	},
};
