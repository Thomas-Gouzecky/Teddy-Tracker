import { foodService } from "@/services/foodService";

export async function GET(): Promise<Response> {
	const foods = await foodService.getAllFoods();
	return new Response(JSON.stringify(foods), {
		headers: {
			"Content-Type": "application/json",
		},
	});
}
