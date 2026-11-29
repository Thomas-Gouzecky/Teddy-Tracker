"use client";

import { createClient } from "@/lib/supabase/client";

export const outingService = {
	async getAllOutings(): Promise<Outing[]> {
		const client = createClient();
		const { data, error } = await client.from("Outings").select("*").order("created_at", { ascending: false });
		if (error) {
			throw new Error(error.message);
		}

		// map the data to the Outing type, converting created_at to a Date object
		return data.map((outing) => ({
			id: outing.id,
			pee: outing.pee || false,
			poop: outing.poop || false,
			person_id: outing.person_id,
			created_at: new Date(outing.created_at),
		}));
	},

	async getTodaysOutings(): Promise<Outing[]> {
		const client = createClient();
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		const { data, error } = await client
			.from("Outings")
			.select("*")
			.gte("created_at", today.toISOString())
			.order("created_at", { ascending: false });

		if (error) {
			throw new Error(error.message);
		}

		// map the data to the Outing type, converting created_at to a Date object
		return data.map((outing) => ({
			id: outing.id,
			pee: outing.pee || false,
			poop: outing.poop || false,
			person_id: outing.person_id,
			created_at: new Date(outing.created_at),
		}));
	},

	async addOuting({ pee, poop, person_id }: { pee: boolean; poop: boolean; person_id: string }): Promise<Outing> {
		const client = createClient();
		const { data, error } = await client.from("Outings").insert({ pee, poop, person_id }).select().single();
		if (error) {
			throw new Error(error.message);
		}
		return {
			id: data.id,
			pee: data.pee || false,
			poop: data.poop || false,
			person_id: data.person_id,
			created_at: new Date(data.created_at),
		};
	},

	async deleteOuting(id: string): Promise<void> {
		const client = createClient();
		const { error } = await client.from("Outings").delete().eq("id", id);
		if (error) {
			throw new Error(error.message);
		}

		return;
	},
};
