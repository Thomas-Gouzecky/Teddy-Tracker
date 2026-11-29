"use client";

import { useState } from "react";
import AddNewUserForm from "./addNewUserForm";

export default function AddNewUserButton() {
	const [showForm, setShowForm] = useState(false);
	return (
		<div>
			<button
				className="bg-blue-500 text-white px-4 py-2 rounded"
				onClick={() => setShowForm(!showForm)}
			>
				{showForm ? "Cancel" : "Add New User"}
			</button>
			{showForm && <AddNewUserForm />}
		</div>
	);
}
