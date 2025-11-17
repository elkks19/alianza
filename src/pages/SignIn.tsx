import { pb } from "$lib/pocketbase"
import { ClientResponseError } from "pocketbase";
import { useNavigate } from "@solidjs/router";
import { createSignal } from "solid-js";
import type { Component } from "solid-js";
import { toast } from "somoto";

export const SignIn: Component = () => {
	const navigate = useNavigate();
	const [loading, setLoading] = createSignal(false)

	const handleGoogleSignIn = async () => {
		setLoading(true);

		await pb
			.collection("users")
			.authWithOAuth2({ provider: "google" })
			.then(() => { navigate("/") })
			.catch((err) => {
        		if (err instanceof ClientResponseError) {
					if (err.status === 403) {
						toast.error('Acceso denegado. Contacta al administrador para obtener acceso.');
					} else {
						toast.error(`Ocurrio un error en la autenticación: ${err.message}`);
					}
				}
			});

		setLoading(false);
	}
	return (
		<div class="size-full flex items-center justify-center">
			<div class="card bg-base-100 border-[3px] border-black shadow-[8px_8px_0_0_rgba(0,0,0,0.85)] rounded-xl px-6 py-2">
				<div class="card-body gap-6">
					<h1 class="text-lg font-extrabold tracking-tight">
						Ingresar al registro de asegurados
					</h1>

					<button
						type="button"
						class="btn btn-outline btn-block rounded-md btn-sm border-2 text-xs shadow-[3px_3px_0_0_rgba(0,0,0,0.85)]"
						disabled={loading()}
						onClick={handleGoogleSignIn}
					>
						<p class="flex gap-4 justify-center items-center">
							{!loading() ? <i class="i-devicon-google"></i> : <span class="loading loading-spinner"></span> }

							Continuar con Google
						</p>
					</button>

					<div class="divider p-0 m-0"></div>

					<div class="text-center text-base-content/60 flex items-center justify-center text-xs">
						<span>Secured by</span>
						<span class="font-bold tracking-tight">Rafael Fabiani</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignIn;
