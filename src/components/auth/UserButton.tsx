import { pb } from "$lib/pocketbase"
import { Component } from "solid-js"
import LogoutButton from "./LogoutButton";

const UserButton: Component = () => {
	return (
		<details class="dropdown">
			<summary class="btn btn-ghost btn-circle">
				<div class="avatar">
					<div class="rounded-full">
						<img
							src={pb.files.getURL(pb.authStore.record ?? {}, pb.authStore.record?.avatar)}
							alt={pb.authStore.record?.nombre || ""}
						/>
					</div>
				</div>
			</summary>

			<ul class="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
				<li>
					<LogoutButton />
				</li>
			</ul>
		</details>
	)
}

export default UserButton;
