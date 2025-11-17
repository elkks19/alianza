import { pb } from "$lib/pocketbase";
import { Component } from "solid-js";

const LogoutButton: Component = () => {
	return (
		<button
			class="btn btn-error btn-ghost btn-sm"
			onclick={() => {
				pb.authStore.clear();
				window.location.reload();
			}}
		>
			Cerrar sesión
			<i class="i-lucide-log-out"></i>
		</button>
	);
}

export default LogoutButton;
