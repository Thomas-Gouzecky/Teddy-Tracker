"use client";

import { createClient } from "@/lib/supabase/client";

export const outingService = {
	async getAllOutings(): Promise<Outing[]> {
		const client = createClient();
		const { data, error } = await client
			.from("Outings")
			.select("*, person:Person(id, name, avatar_url)")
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
			person: outing.person
				? {
						id: outing.person.id,
						name: outing.person.name,
						avatar_url: outing.person.avatar_url,
					}
				: null,
			created_at: new Date(outing.created_at),
		}));
	},

	async getTodaysOutings(): Promise<Outing[]> {
		const client = createClient();
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		const { data, error } = await client
			.from("Outings")
			.select("*, person:Person(id, name, avatar_url)")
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
			person: outing.person
				? {
						id: outing.person.id,
						name: outing.person.name,
						avatar_url: outing.person.avatar_url,
					}
				: null,
			created_at: new Date(outing.created_at),
		}));
	},

	async addOuting({ pee, poop, person_id }: { pee: boolean; poop: boolean; person_id: string }): Promise<Outing> {
		const client = createClient();
		const { data, error } = await client
			.from("Outings")
			.insert({ pee, poop, person_id })
			.select("*, person:Person(id, name, avatar_url)")
			.single();
		if (error) {
			throw new Error(error.message);
		}
		return {
			id: data.id,
			pee: data.pee || false,
			poop: data.poop || false,
			person_id: data.person_id,
			person: data.person
				? {
						id: data.person.id,
						name: data.person.name,
						avatar_url: data.person.avatar_url,
					}
				: null,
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
