import { createClient } from "@/lib/supabase/client";

const SHARED_EMAIL = process.env.NEXT_PUBLIC_SHARED_EMAIL || "";

export const authService = {
	async signIn(password: string) {
		const supabase = createClient();

		const { data, error } = await supabase.auth.signInWithPassword({
			email: SHARED_EMAIL,
			password,
		});

		if (error) throw error;

		return data;
	},

	async signOut() {
		const supabase = createClient();

		const { error } = await supabase.auth.signOut();

		if (error) throw error;
	},
};
