import { Component, For } from "solid-js"
import UserButton from "./auth/UserButton";

interface Props {
	selectedPage: Pages;
}

interface Link {
	name: string;
	href: string;
	page: Pages;
}

const NavbarItems: Component<Props> = (props) => {
	const links: Link[] = [
		{ name: 'Dashboard', href: '/', page: 'dashboard' },
		{ name: 'Asegurados', href: '/asegurados', page: 'asegurados' },
		{ name: 'Seguros', href: '/seguros', page: 'seguros' },
	];

	return (
		<For each={links}>
			{(link) => (
				<li class={props.selectedPage === link.page ? 'menu-active' : ''}>
					<a href={link.href}>
						{link.name}
					</a>
				</li>
			)}
		</For>
	)

}

const Navbar: Component<Props> = (props) => {
	return (
		<div class="navbar bg-base-100 shadow-sm">
			<div class="navbar-start">
				<div class="dropdown">
					<div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
						<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
					</div>
					<ul
						tabindex="-1"
						class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
					>
						<NavbarItems selectedPage={props.selectedPage} />
					</ul>
				</div>
			</div>

			<div class="navbar-center hidden lg:flex">
				<ul class="menu menu-horizontal px-1">
					<NavbarItems selectedPage={props.selectedPage} />
				</ul>
			</div>

			<div class="navbar-end">
				<UserButton />
			</div>
		</div>
	)
}

export default Navbar;
