"use client";

import { useState } from "react";
import { ChevronDown, UserPlus, UserRound } from "lucide-react";
import { useCreateOuting } from "@/hooks/outings/use-create-outing";
import { usePeople } from "@/hooks/people/use-people";
import AddNewUserForm from "@/app/users/addNewUserForm";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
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
	const [createUserDialogOpen, setCreateUserDialogOpen] = useState(false);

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
								className="max-h-72 w-80 max-w-[calc(100vw-2rem)] overflow-y-auto"
							>
								<div className="flex items-center justify-between px-3">
									<PopoverTitle>Choose a person</PopoverTitle>
									<Button
										type="button"
										variant="ghost"
										size="icon"
										aria-label="Create new user"
										title="Create new user"
										onClick={() => {
											setPeoplePickerOpen(false);
											setCreateUserDialogOpen(true);
										}}
									>
										<UserPlus aria-hidden="true" />
									</Button>
								</div>
								<div className="flex flex-col gap-1">
									{users?.map((user) => (
										<Button
											key={user.id}
											type="button"
											variant="ghost"
											className={`h-14 w-full justify-start gap-3 px-3 text-left ${
												personId === user.id
													? "bg-accent text-accent-foreground"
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
											<span className="min-w-0 flex-1 truncate font-medium">
												{user.name}
											</span>
										</Button>
									))}
								</div>
							</PopoverContent>
						</Popover>
						<Dialog
							open={createUserDialogOpen}
							onOpenChange={setCreateUserDialogOpen}
						>
							<DialogContent>
								<DialogHeader>
									<DialogTitle>Create a new user</DialogTitle>
									<DialogDescription>
										Add a name to create a person for tracking outings.
									</DialogDescription>
								</DialogHeader>
								<AddNewUserForm
									variant="plain"
									onSuccess={() => setCreateUserDialogOpen(false)}
								/>
							</DialogContent>
						</Dialog>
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
