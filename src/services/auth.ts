import { pb } from '$lib/pocketbase';
import { useNavigate } from '@solidjs/router';

export const authMiddleware = (path: string) => {
  	const navigate = useNavigate();

	if (path === "/sign-in") {
		if (pb.authStore.isValid) {
			navigate("/");
		}
	} else {
		if (!pb.authStore.isValid) {
			navigate("/sign-in");
		}
	}
}
