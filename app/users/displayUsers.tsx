"use client";

import { usePeople } from "@/hooks/people/use-people";

export default function DisplayUsers() {
	const { data: users, isLoading, isError } = usePeople();

	return (
		<div>
			{isLoading ? (
				<div>Loading...</div>
			) : isError ? (
				<div>Error occurred while fetching users.</div>
			) : (
				<div>
					{users?.map((user) => (
						<div key={user.id}>{user.name}</div>
					))}
				</div>
			)}
		</div>
	);
}
