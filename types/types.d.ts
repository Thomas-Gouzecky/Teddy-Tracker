type Food = {
	id: string;
	item: string | null;
	created_at: Date;
};

type Outing = {
	id: string;
	pee: boolean;
	poop: boolean;
	person_id: string;
	person: Pick<Person, "id" | "name" | "avatar_url"> | null;
	created_at: Date;
};

type Person = {
	id: string;
	name: string;
	avatar_url: string | null;
	is_deleted: boolean;
	created_at: Date;
};
