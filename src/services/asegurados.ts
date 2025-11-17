import { pb } from "$lib/pocketbase"

export const getAsegurados = async (page: number, limit: number) => {
	const data = await pb.collection('asegurados').
		getList(page, limit);

	return data.items;
}
