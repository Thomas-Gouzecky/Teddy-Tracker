import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/types/database.types";

export async function proxy(request: NextRequest) {
	let response = NextResponse.next({ request });
	const supabase = createServerClient<Database>(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
		{
			cookies: {
				getAll() {
					return request.cookies.getAll();
				},
				setAll(cookiesToSet) {
					cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
					response = NextResponse.next({ request });
					cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
				},
			},
		},
	);

	const {
		data: { user },
	} = await supabase.auth.getUser();
	const pathname = request.nextUrl.pathname;

	if (!user && pathname !== "/login") {
		if (pathname.startsWith("/api/")) {
			const unauthorized = NextResponse.json({ error: "Unauthorized" }, { status: 401 });
			response.cookies.getAll().forEach((cookie) => unauthorized.cookies.set(cookie));
			return unauthorized;
		}

		const loginUrl = request.nextUrl.clone();
		loginUrl.pathname = "/login";
		loginUrl.search = "";
		const redirect = NextResponse.redirect(loginUrl);
		response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
		return redirect;
	}

	if (user && pathname === "/login") {
		const trackerUrl = request.nextUrl.clone();
		trackerUrl.pathname = "/tracker";
		trackerUrl.search = "";
		const redirect = NextResponse.redirect(trackerUrl);
		response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
		return redirect;
	}

	return response;
}

export const config = {
	matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
