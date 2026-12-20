"use client";

import { useState } from "react";
import { ChevronDown, UserRound } from "lucide-react";
import { useCreateOuting } from "@/hooks/outings/use-create-outing";
import { usePeople } from "@/hooks/people/use-people";
import { Button } from "@/components/ui/button";
import {
	Avatar,
	AvatarBadge,
	AvatarFallback,
	AvatarImage,
} from "@/components/ui/avatar";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
	FieldSet,
} from "@/components/ui/field";
import {
	Popover,
	PopoverContent,
	PopoverTitle,
	PopoverTrigger,
} from "@/components/ui/popover";

function getInitials(name: string) {
	return (
		name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((part) => part.charAt(0).toUpperCase())
			.join("") || "?"
	);
}

export default function AddOutingForm() {
	const createOutingMutation = useCreateOuting();
	const { data: users, isLoading, isError, error } = usePeople();
	const [personId, setPersonId] = useState<string | null>(null);
	const [pee, setPee] = useState(false);
	const [poop, setPoop] = useState(false);
	const [peoplePickerOpen, setPeoplePickerOpen] = useState(false);

	const isFormLocked = createOutingMutation.isPending;
	const isPersonSelectDisabled =
		isFormLocked || isLoading || isError || !users?.length;
	const selectedPerson = users?.find((user) => user.id === personId);

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				if (!personId || isFormLocked) {
					return;
				}

				setPeoplePickerOpen(false);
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
			className="space-y-3"
		>
			<FieldSet disabled={isFormLocked}>
				<div className="flex w-full items-center gap-2 sm:gap-3">
					<Field className="w-14 shrink-0 items-center">
						<FieldLabel htmlFor="outing-person" className="sr-only">
							Person
						</FieldLabel>
						<Popover open={peoplePickerOpen} onOpenChange={setPeoplePickerOpen}>
							<PopoverTrigger
								render={
									<Button
										id="outing-person"
										type="button"
										variant="ghost"
										className="relative size-14 rounded-full p-0 hover:bg-transparent active:not-aria-[haspopup]:translate-y-0"
										aria-label={
											selectedPerson
												? `Change person, currently ${selectedPerson.name}`
												: "Select person"
										}
										title={selectedPerson?.name ?? "Select person"}
										disabled={isPersonSelectDisabled}
									/>
								}
							>
								<Avatar className="size-14" aria-hidden="true">
									{selectedPerson ? (
										<>
											<AvatarImage
												src={selectedPerson.avatar_url ?? undefined}
												alt=""
											/>
											<AvatarFallback>
												{getInitials(selectedPerson.name)}
											</AvatarFallback>
										</>
									) : (
										<AvatarFallback>
											<UserRound className="size-4" />
										</AvatarFallback>
									)}
									<AvatarBadge className="size-4 [&>svg]:size-3">
										<ChevronDown aria-hidden="true" />
									</AvatarBadge>
								</Avatar>
							</PopoverTrigger>
							<PopoverContent
								align="start"
								className="max-h-72 w-72 overflow-y-auto"
							>
								<PopoverTitle className="px-1">Choose a person</PopoverTitle>
								<div className="grid grid-cols-4 gap-2">
									{users?.map((user) => (
										<Button
											key={user.id}
											type="button"
											variant="ghost"
											size="icon-lg"
											className={`size-12 rounded-full p-0 ${
												personId === user.id
													? "ring-2 ring-primary ring-offset-2"
													: ""
											}`}
											disabled={isFormLocked}
											aria-pressed={personId === user.id}
											aria-label={`Select ${user.name}`}
											title={user.name}
											onClick={() => {
												setPersonId(user.id);
												setPeoplePickerOpen(false);
											}}
										>
											<Avatar className="size-10" aria-hidden="true">
												<AvatarImage
													src={user.avatar_url ?? undefined}
													alt=""
												/>
												<AvatarFallback>
													{getInitials(user.name)}
												</AvatarFallback>
											</Avatar>
										</Button>
									))}
								</div>
							</PopoverContent>
						</Popover>
					</Field>

					<div className="grid min-w-0 flex-1 grid-cols-3 gap-1.5 sm:gap-3">
						<Button
							type="button"
							variant={pee ? "default" : "outline"}
							className="h-12 w-full rounded-md p-0 text-sm font-bold sm:text-base"
							aria-pressed={pee}
							disabled={isFormLocked}
							onClick={() => setPee((value) => !value)}
						>
							<span aria-hidden="true">💧</span>
							Pee
						</Button>
						<Button
							type="button"
							variant={poop ? "default" : "outline"}
							className="h-12 w-full rounded-md p-0 text-sm font-bold sm:text-base"
							aria-pressed={poop}
							disabled={isFormLocked}
							onClick={() => setPoop((value) => !value)}
						>
							<span aria-hidden="true">💩</span>
							Poop
						</Button>
						<Button
							type="submit"
							className="h-12 w-full px-1 text-sm font-bold sm:text-base"
							disabled={!personId || isPersonSelectDisabled || isFormLocked}
						>
							{isFormLocked ? "Saving..." : "Publish"}
						</Button>
					</div>
				</div>
			</FieldSet>

			{isError && (
				<FieldError>Unable to load people: {error.message}</FieldError>
			)}
			{!isLoading && !isError && users?.length === 0 && (
				<FieldDescription>
					Add a person before recording an outing.
				</FieldDescription>
			)}
			{createOutingMutation.isError && (
				<FieldError>{createOutingMutation.error.message}</FieldError>
			)}
		</form>
	);
}
