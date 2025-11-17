import { getAsegurados } from "@/services/asegurados"
import { Asegurado } from "@models/index"
import { Component, createSignal, For, onMount } from "solid-js"
import Card from "./Card";
import { pb } from "$lib/pocketbase";

const List: Component = () => {
	const [page, setPage] = createSignal(1)
	const [limit, setLimit] = createSignal(10)
	const [asegurados, setAsegurados] = createSignal([] as Asegurado[])

	onMount(async () => {
		console.log("VALID:", pb.authStore.isValid)
		console.log("MODEL:", pb.authStore.model)
		setAsegurados(await getAsegurados(page(), limit()))
	})

	return (
		<ul class="list bg-base-100 rounded-box shadow-md">
  			<li class="p-4 pb-2 text-xs opacity-60 tracking-wide">
				Lista de asegurados
			</li>

			<For each={asegurados()}>
				{(asegurado) => <Card asegurado={asegurado} />}
			</For>
		</ul>
	);
}

export default List


