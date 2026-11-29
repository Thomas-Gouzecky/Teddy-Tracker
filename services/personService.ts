"use client";

import { createClient } from "@/lib/supabase/client";

export const personService = {
	async getAllPeople(): Promise<Person[]> {
		const client = createClient();
		const { data, error } = await client
			.from("Person")
			.select("*")
			.eq("is_deleted", false)
			.order("created_at", { ascending: false });
		if (error) {
			throw new Error(error.message);
		}
		return data.map((person) => ({
			id: person.id,
			name: person.name,
			avatar_url: person.avatar_url,
			is_deleted: person.is_deleted || false,
			created_at: new Date(person.created_at),
		})) as Person[];
	},

	async addPerson({ name, avatar_url }: { name: string; avatar_url: string | null }): Promise<Person> {
		const client = createClient();
		const { data, error } = await client
			.from("Person")
			.insert({ name, avatar_url, is_deleted: false })
			.select()
			.single();
		if (error) {
			throw new Error(error.message);
		}
		return {
			id: data.id,
			name: data.name,
			avatar_url: data.avatar_url,
			is_deleted: data.is_deleted || false,
			created_at: new Date(data.created_at),
		};
	},

	async deletePerson(id: string): Promise<void> {
		const client = createClient();
		const { error } = await client.from("Person").update({ is_deleted: true }).eq("id", id);
		if (error) {
			throw new Error(error.message);
		}
	},

	async updatePerson({
		id,
		name,
		avatar_url,
	}: {
		id: string;
		name: string;
		avatar_url: string | null;
	}): Promise<Person> {
		const client = createClient();
		const { data, error } = await client.from("Person").update({ name, avatar_url }).eq("id", id).select().single();
		if (error) {
			throw new Error(error.message);
		}
		return {
			id: data.id,
			name: data.name,
			avatar_url: data.avatar_url,
			is_deleted: data.is_deleted || false,
			created_at: new Date(data.created_at),
		};
	},
};
