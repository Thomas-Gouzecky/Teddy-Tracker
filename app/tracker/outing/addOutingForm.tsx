"use client";

import { useState } from "react";
import { useCreateOuting } from "@/hooks/outings/use-create-outing";
import { usePeople } from "@/hooks/people/use-people";
import { Button } from "@/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
	FieldSet,
} from "@/components/ui/field";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export default function AddOutingForm() {
	const createOutingMutation = useCreateOuting();
	const { data: users, isLoading, isError, error } = usePeople();
	const [personId, setPersonId] = useState<string | null>(null);
	const [pee, setPee] = useState(false);
	const [poop, setPoop] = useState(false);

	const isFormLocked = createOutingMutation.isPending;
	const isPersonSelectDisabled =
		isFormLocked || isLoading || isError || !users?.length;

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				if (!personId || isFormLocked) {
					return;
				}

				createOutingMutation.mutate(
					{ pee, poop, person_id: personId },
					{
						onSuccess: () => {
							setPersonId(null);
							setPee(false);
							setPoop(false);
						},
					},
				);
			}}
			className="space-y-4"
		>
			<FieldSet disabled={isFormLocked}>
				<div className="grid grid-cols-2 gap-3">
					<Field className="col-span-2">
						<FieldLabel htmlFor="outing-person">Person</FieldLabel>
						<Select
							value={personId}
							onValueChange={setPersonId}
							disabled={isPersonSelectDisabled}
						>
							<SelectTrigger id="outing-person" className="w-full">
								<SelectValue
									placeholder={
										isLoading ? "Loading people..." : "Select a person"
									}
								/>
							</SelectTrigger>
							<SelectContent>
								{users?.map((user) => (
									<SelectItem key={user.id} value={user.id}>
										{user.name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						{isError && (
							<FieldError>
								Unable to load people: {error.message}
							</FieldError>
						)}
						{!isLoading && !isError && users?.length === 0 && (
							<FieldDescription>
								Add a person before recording an outing.
							</FieldDescription>
						)}
					</Field>

					<Button
						type="button"
						variant={pee ? "default" : "outline"}
						className="size-14 justify-self-center rounded-full p-0"
						aria-pressed={pee}
						disabled={isFormLocked}
						onClick={() => setPee((value) => !value)}
					>
						Pee
					</Button>
					<Button
						type="button"
						variant={poop ? "default" : "outline"}
						className="size-14 justify-self-center rounded-full p-0"
						aria-pressed={poop}
						disabled={isFormLocked}
						onClick={() => setPoop((value) => !value)}
					>
						Poop
					</Button>
				</div>
			</FieldSet>

			{createOutingMutation.isError && (
				<FieldError>{createOutingMutation.error.message}</FieldError>
			)}
			<Button
				type="submit"
				className="w-full"
				disabled={!personId || isPersonSelectDisabled || isFormLocked}
			>
				{isFormLocked ? "Publishing..." : "Publish"}
			</Button>
		</form>
	);
}
