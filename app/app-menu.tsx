"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Settings, LogOut, Laptop, Moon, Palette, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "@/hooks/auth/use-auth";
import { useLogout } from "@/hooks/auth/use-logout";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
const MENU_INSET = 24;
const DRAG_THRESHOLD = 8;

type DragState = {
	pointerId: number;
	offsetX: number;
	offsetY: number;
	left: number;
	top: number;
	startX: number;
	startY: number;
	moved: boolean;
};

const cornerClasses: Record<Corner, string> = {
	"top-left": "top-6 left-6",
	"top-right": "top-6 right-6",
	"bottom-left": "bottom-6 left-6",
	"bottom-right": "bottom-6 right-6",
};

export default function AppMenu() {
	const isAuthenticated = useAuth();
	const router = useRouter();
	const logoutMutation = useLogout();
	const { setTheme, theme } = useTheme();
	const [menuOpen, setMenuOpen] = useState(false);
	const [corner, setCorner] = useState<Corner>("top-right");
	const [position, setPosition] = useState<{ left: number; top: number } | null>(null);
	const [isDragging, setIsDragging] = useState(false);
	const hasPosition = position !== null;
	const menuRef = useRef<HTMLDivElement>(null);
	const dragRef = useRef<DragState | null>(null);
	const suppressClickRef = useRef(false);

	useEffect(() => {
		if (!hasPosition || isDragging) return;

		function handleResize() {
			const rect = menuRef.current?.getBoundingClientRect();
			if (!rect) return;

			const maxLeft = Math.max(MENU_INSET, window.innerWidth - rect.width - MENU_INSET);
			const maxTop = Math.max(MENU_INSET, window.innerHeight - rect.height - MENU_INSET);
			setPosition({
				left: corner.endsWith("left") ? MENU_INSET : maxLeft,
				top: corner.startsWith("top") ? MENU_INSET : maxTop,
			});
		}

		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, [corner, hasPosition, isDragging]);

	function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
		if (event.button !== 0 || menuOpen) return;

		const rect = event.currentTarget.getBoundingClientRect();
		dragRef.current = {
			pointerId: event.pointerId,
			offsetX: event.clientX - rect.left,
			offsetY: event.clientY - rect.top,
			left: rect.left,
			top: rect.top,
			startX: event.clientX,
			startY: event.clientY,
			moved: false,
		};
		event.currentTarget.querySelector("button")?.setPointerCapture(event.pointerId);
	}

	function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== event.pointerId) return;

		if (!drag.moved) {
			if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) <= DRAG_THRESHOLD) return;
			drag.moved = true;
			setIsDragging(true);
			setMenuOpen(false);
		}

		const rect = event.currentTarget.getBoundingClientRect();
		const maxLeft = Math.max(MENU_INSET, window.innerWidth - rect.width - MENU_INSET);
		const maxTop = Math.max(MENU_INSET, window.innerHeight - rect.height - MENU_INSET);
		drag.left = Math.max(MENU_INSET, Math.min(maxLeft, event.clientX - drag.offsetX));
		drag.top = Math.max(MENU_INSET, Math.min(maxTop, event.clientY - drag.offsetY));
		setPosition({ left: drag.left, top: drag.top });
	}

	function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== event.pointerId) return;

		if (drag.moved) {
			const rect = event.currentTarget.getBoundingClientRect();
			const maxLeft = Math.max(MENU_INSET, window.innerWidth - rect.width - MENU_INSET);
			const maxTop = Math.max(MENU_INSET, window.innerHeight - rect.height - MENU_INSET);
			const positions: { corner: Corner; left: number; top: number }[] = [
				{ corner: "top-left", left: MENU_INSET, top: MENU_INSET },
				{ corner: "top-right", left: maxLeft, top: MENU_INSET },
				{ corner: "bottom-left", left: MENU_INSET, top: maxTop },
				{ corner: "bottom-right", left: maxLeft, top: maxTop },
			];
			const nearest = positions.reduce(
				(best, position) => {
					const distance = Math.hypot(position.left - drag.left, position.top - drag.top);
					const bestDistance = Math.hypot(best.left - drag.left, best.top - drag.top);
					return distance < bestDistance ? position : best;
				},
				positions.find((position) => position.corner === corner) ?? positions[0],
			);
			setCorner(nearest.corner);
			setPosition({ left: nearest.left, top: nearest.top });
			suppressClickRef.current = true;
			window.setTimeout(() => {
				suppressClickRef.current = false;
			}, 0);
		}

		dragRef.current = null;
		setIsDragging(false);
	}

	return (
		<motion.div
			ref={menuRef}
			className={position ? "fixed z-50 touch-none" : `fixed ${cornerClasses[corner]} z-50 touch-none`}
			animate={position ?? undefined}
			transition={isDragging ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
			onPointerDown={handlePointerDown}
			onPointerMove={handlePointerMove}
			onPointerUp={handlePointerUp}
			onPointerCancel={handlePointerUp}
			onClickCapture={(event) => {
				if (suppressClickRef.current) {
					event.preventDefault();
					event.stopPropagation();
					suppressClickRef.current = false;
				}
			}}
		>
			<DropdownMenu
				open={menuOpen}
				onOpenChange={setMenuOpen}
			>
				<DropdownMenuTrigger
					render={
						<Button
							variant="default"
							size="icon"
							className="size-12 touch-none cursor-grab active:cursor-grabbing sm:size-10 lg:size-9"
							aria-label="Open app menu"
							title="Drag to move"
						/>
					}
				>
					<Settings
						aria-hidden="true"
						className="size-6 sm:size-5 lg:size-5"
					/>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					side={corner.startsWith("top") ? "bottom" : "top"}
					align={corner.endsWith("right") ? "end" : "start"}
					className="w-40"
				>
					<DropdownMenuSub>
						<DropdownMenuSubTrigger>
							<Palette aria-hidden="true" />
							Theme
						</DropdownMenuSubTrigger>
						<DropdownMenuSubContent>
							<DropdownMenuRadioGroup
								value={theme ?? "system"}
								onValueChange={(value) => setTheme(value ?? "system")}
							>
								<DropdownMenuRadioItem value="light">
									<Sun aria-hidden="true" />
									Light
								</DropdownMenuRadioItem>
								<DropdownMenuRadioItem value="dark">
									<Moon aria-hidden="true" />
									Dark
								</DropdownMenuRadioItem>
								<DropdownMenuRadioItem value="system">
									<Laptop aria-hidden="true" />
									System
								</DropdownMenuRadioItem>
							</DropdownMenuRadioGroup>
						</DropdownMenuSubContent>
					</DropdownMenuSub>
					{isAuthenticated === true && (
						<>
							<DropdownMenuSeparator />
							<DropdownMenuItem
								variant="destructive"
								disabled={logoutMutation.isPending}
								onClick={() =>
									logoutMutation.mutate(undefined, {
										onSuccess: () => router.replace("/login"),
										onError: () => setMenuOpen(true),
									})
								}
							>
								<LogOut aria-hidden="true" />
								{logoutMutation.isPending ? "Logging out..." : "Log out"}
							</DropdownMenuItem>
							{logoutMutation.isError && (
								<p
									role="alert"
									className="px-1.5 py-1 text-sm text-destructive"
								>
									{logoutMutation.error.message}
								</p>
							)}
						</>
					)}
				</DropdownMenuContent>
			</DropdownMenu>
		</motion.div>
	);
}
